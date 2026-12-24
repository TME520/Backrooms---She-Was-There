"""Backrooms 0.6.4. Python 3.9+, standard library only."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import secrets
import shutil
import tempfile
import threading
import webbrowser
import zlib
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

ROOT = Path(__file__).resolve().parent
HOME = Path.home() / "Backrooms"
GAME = ROOT / "Backrooms.html"
LIMIT = 32 * 1024 * 1024
PHOTO = re.compile(r"Backrooms-\d{4}-\d\d-\d\dT\d\d-\d\d-\d\d-\d{3}Z-\d\d\.png")

def atomic(path, data):
    fd, name = tempfile.mkstemp(dir=path.parent, prefix=".writing-")
    try:
        with os.fdopen(fd, "wb") as f:
            f.write(data)
            f.flush()
            os.fsync(f.fileno())
        if Path(name).read_bytes() != data:
            raise OSError("Vérification impossible")
        os.replace(name, path)
        if os.name == "posix":
            directory = os.open(path.parent, os.O_RDONLY)
            try:
                os.fsync(directory)
            finally:
                os.close(directory)
    finally:
        Path(name).unlink(missing_ok=True)

def encode_record(raw):
    crc, seq, body = raw.split("|", 2)
    if not re.fullmatch(r"[1-9][0-9]{0,15}", seq) or not isinstance(json.loads(body), dict):
        raise ValueError("Format")
    check = zlib.crc32((seq+"|"+body).encode("utf-16le"))
    if crc != "%08x" % check:
        raise ValueError("CRC")
    return ('{"crc32":"'+crc+'","sequence":'+seq+',"state":'+body+'}').encode()

def decode_record(data):
    if data is None:
        return None
    try:
        x = data.decode()
        header, body = x[:-1].split(',"state":', 1)
        meta = json.loads(header+'}')
        raw = str(meta['crc32'])+'|'+str(meta['sequence'])+'|'+body
        if encode_record(raw) == data:
            return raw
    except (ValueError, KeyError, TypeError, RecursionError):
        pass
    return ""

class Disk:
    def __init__(self, root):
        self.saves, self.photos = root / "saves", root / "screenshots"
        for p in (self.saves,self.photos):
            p.mkdir(parents=True,exist_ok=True)
        self.files = [self.saves / ("save_%d.json"%i) for i in range(3)]
        self.lock = threading.Lock()

    def snapshot(self):
        records = [p.read_bytes() if p.exists() else None for p in self.files]
        rev = hashlib.sha256(b''.join(hashlib.sha256(x).digest() if x is not None else bytes(32) for x in records)).hexdigest()
        return rev, records

    def commit(self, slot, raw, expected):
        data = encode_record(raw)
        with self.lock:
            current, records = self.snapshot()
            if current != expected:
                return None
            atomic(self.files[slot],data)
            rev, updated = self.snapshot()
            if updated[slot] != data:
                raise OSError("Relecture impossible")
            return rev

class Handler(BaseHTTPRequestHandler):
    def log_message(self,*args):
        pass

    def reply(self, status, data=b"", mime="application/json", path=None):
        self.send_response(status)
        self.send_header("Content-Type",mime)
        self.send_header("Content-Length",str(path.stat().st_size if path else len(data)))
        self.send_header("Cache-Control","no-store")
        self.send_header("Referrer-Policy","no-referrer")
        self.send_header("X-Frame-Options","DENY")
        self.send_header("X-Content-Type-Options","nosniff")
        self.end_headers()
        if path:
            with path.open("rb") as src:
                shutil.copyfileobj(src,self.wfile)
        else:
            self.wfile.write(data)

    def do_GET(self):
        self.dispatch(False)

    def do_POST(self):
        self.dispatch(True)

    def dispatch(self, write):
        svc=self.server
        if (self.headers.get("Host")!=svc.host or not self.path.startswith(svc.prefix)
            or self.headers.get("Origin",svc.origin)!=svc.origin
            or (write and self.headers.get("X-Backrooms")!="063")):
            return self.reply(403)
        route=self.path[len(svc.prefix):]
        db=svc.disk
        try:
            if not write:
                if route=="jeu":
                    return self.reply(200,mime="text/html; charset=utf-8",path=GAME)
                if route=="state":
                    with db.lock:
                        rev, records=db.snapshot()
                    return self.reply(200,json.dumps(dict(rev=rev,slots=list(map(decode_record,records)))).encode())
                if PHOTO.fullmatch(route):
                    p=db.photos/route
                    if p.is_file() and not p.is_symlink():
                        return self.reply(200,mime="image/png",path=p)
                return self.reply(404)
            size=int(self.headers.get("Content-Length","0"))
            if not 0<size<=LIMIT:
                return self.reply(413)
            self.connection.settimeout(15)
            data=self.rfile.read(size)
            if len(data)!=size:
                return self.reply(400)
            if re.fullmatch(r"slot[012]",route):
                rev=db.commit(int(route[-1]),data.decode(),self.headers.get("X-Revision"))
                return self.reply(200,json.dumps(rev).encode()) if rev else self.reply(409)
            if PHOTO.fullmatch(route) and data.startswith(b"\x89PNG\r\n\x1a\n"):
                with db.lock:
                    if (db.photos/route).exists():
                        return self.reply(409)
                    atomic(db.photos/route,data)
                return self.reply(204)
            return self.reply(404)
        except (ValueError,RecursionError):
            return self.reply(400)
        except OSError:
            return self.reply(500)

def server(root):
    db=Disk(root)
    s=ThreadingHTTPServer(("127.0.0.1",0),Handler)
    s.disk=db
    s.host="127.0.0.1:%d"%s.server_port
    s.origin="http://"+s.host
    s.prefix="/"+secrets.token_urlsafe(24)+"/"
    return s

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--config",action="store_true")
    parser.add_argument("--data",type=Path)
    parser.add_argument("--no-browser",action="store_true")
    args=parser.parse_args()
    HOME.mkdir(exist_ok=True)
    settings=HOME/"settings.json"
    root=args.data or (Path(json.loads(settings.read_text(encoding="utf8"))["directory"]) if settings.exists() else HOME)
    if args.config:
        print("Dossier actuel :",root)
        answer=input("Nouveau dossier des sauvegardes et photos (Entrée = défaut) : ").strip().strip('"')
        root=Path(answer).expanduser().resolve() if answer else HOME
        Disk(root)
        atomic(settings,json.dumps({"directory":str(root)},indent=2).encode())
        print("Dossier choisi :",root,"\nLes anciennes données restent dans leur dossier.")
        return
    if not GAME.is_file():
        raise SystemExit("Extraire le ZIP complet avant de lancer le jeu.")
    with server(root.expanduser().resolve()) as svc:
        url=svc.origin+svc.prefix+"jeu"
        print("Backrooms 0.6.4\nSauvegardes :",svc.disk.saves,"\nPhotos :",svc.disk.photos)
        print("Garder cette fenêtre ouverte pendant la partie. Ctrl+C pour arrêter.\n",url,flush=True)
        if not args.no_browser:
            threading.Thread(target=webbrowser.open,args=(url,),daemon=True).start()
        try:
            svc.serve_forever()
        except KeyboardInterrupt:
            pass

if __name__=="__main__":
    main()
