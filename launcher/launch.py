import sys, os, json, threading, subprocess, shutil, webbrowser, traceback
from pathlib import Path
APP=Path(__file__).resolve().parent
sys.path.insert(0,str(APP))
import lanceur as game
WIN=os.name=='nt'
if WIN:
    import ctypes
    ctypes.windll.shell32.SetCurrentProcessExplicitAppUserModelID('Backrooms.SheWasThere')
    ctypes.windll.user32.SetProcessDPIAware()
import tkinter as tk
from tkinter import filedialog,messagebox
NAME='Backrooms — She Was There'
HOME=game.HOME
CONFIG=HOME/'settings.json'
BG='#100f11'
TEXT='#fff0d3'
GOLD='#e8ba7e'
FONT='Segoe UI' if WIN else 'DejaVu Sans'
service=None
def host_env():
    env=os.environ.copy()
    for k in ('TCL_LIBRARY','TK_LIBRARY','PYTHONHOME','PYTHONPATH','APPDIR','APPIMAGE','ARGV0','OWD'):
        env.pop(k,None)
    return env

def shortcut(menu):
    if WIN:
        target=APP.parent/'Backrooms.exe'
        code="""$ErrorActionPreference='Stop'
$ws=New-Object -ComObject WScript.Shell
$base=[Environment]::GetFolderPath('FOLDER')
$file=Join-Path $base 'Backrooms - She Was There.lnk'
$link=$ws.CreateShortcut($file)
$link.TargetPath=$env:SWT_TARGET
$link.WorkingDirectory=Split-Path $env:SWT_TARGET
$link.IconLocation=$env:SWT_TARGET+',0'
$link.Save()""".replace('FOLDER','Programs' if menu else 'DesktopDirectory')
        ps=Path(os.environ['SystemRoot'])/'System32/WindowsPowerShell/v1.0/powershell.exe'
        subprocess.run([str(ps),'-NoProfile','-NonInteractive','-Command',code],env=dict(host_env(),SWT_TARGET=str(target)),check=True,creationflags=subprocess.CREATE_NO_WINDOW)
    else:
        target=Path(os.environ['APPIMAGE']).resolve()
        data=Path(os.environ.get('XDG_DATA_HOME',Path.home()/'.local/share'))
        icon=data/'icons/backrooms-swt.png'
        icon.parent.mkdir(parents=True,exist_ok=True)
        game.atomic(icon,(APP/'backrooms.png').read_bytes())
        if menu: folder=data/'applications'
        else:
            folder=Path.home()/'Desktop'
            if shutil.which('xdg-user-dir'):
                p=subprocess.check_output(['xdg-user-dir','DESKTOP'],text=True,env=host_env()).strip()
                if p:folder=Path(p)
        folder.mkdir(parents=True,exist_ok=True)
        dest=folder/'backrooms-swt.desktop'
        if any(c in str(target)+str(icon) for c in '\n\r'):raise ValueError('Chemin non pris en charge')
        arg=''.join(('\\'+c if c in '\\"$\x60' else c) for c in str(target)).replace('%','%%').replace('\\','\\\\')
        content='[Desktop Entry]\nType=Application\nName='+NAME+'\nExec="'+arg+'"\nIcon='+str(icon)+'\nTerminal=false\nCategories=Game;AdventureGame;\n'
        game.atomic(dest,content.encode())
        dest.chmod(0o755)
    status.set('Raccourci créé dans le menu.' if menu else 'Raccourci créé sur le bureau.')

def browse():
    p=base/'saves'
    p.mkdir(parents=True,exist_ok=True)
    if WIN: os.startfile(str(p))
    else: subprocess.Popen(['xdg-open',str(p)],env=host_env())

def play():
    global service
    if service is None:
        service=game.server(base)
        threading.Thread(target=service.serve_forever,daemon=True).start()
    url=service.origin+service.prefix+'jeu'
    status.set('Partie ouverte   ·   Gardez le lanceur ouvert pour sauvegarder.')
    def open_game():
        try:
            if WIN: os.startfile(url)
            elif shutil.which('xdg-open'): subprocess.run(['xdg-open',url],check=True,env=host_env())
            elif not webbrowser.open(url):raise OSError()
        except Exception:
            def fallback():
                root.clipboard_clear()
                root.clipboard_append(url)
                messagebox.showinfo(NAME,'Lien copié. Ouvrez-le dans votre navigateur.\n'+url)
            root.after(0,fallback)
    threading.Thread(target=open_game,daemon=True).start()

def stop():
    global service
    if service:
        if not messagebox.askokcancel(NAME,'Fermez d’abord l’onglet du jeu.\nArrêter le service de sauvegarde ?',parent=root):return False
        service.shutdown()
        service.server_close()
        service=None
    return True

def close():
    if stop():root.destroy()

def button(parent,label,action,primary=False):
    b=tk.Button(parent,text=label,command=action,bg=GOLD if primary else '#262328',fg=BG if primary else TEXT,activebackground=TEXT,activeforeground=BG,relief='flat',overrelief='flat',cursor='hand2',font=(FONT,-15,'bold' if primary else 'normal'),highlightthickness=1,highlightbackground='#655541',highlightcolor=GOLD,bd=0,padx=13,pady=10)
    b.bind('<Return>',lambda e:b.invoke())
    b.bind('<Enter>',lambda e:b.config(bg=TEXT if primary else '#473a2f'))
    b.bind('<Leave>',lambda e:b.config(bg=GOLD if primary else '#262328'))
    return b

def settings():
    page=tk.Toplevel(root,bg=BG)
    page.title('Paramètres')
    page.transient(root)
    page.grab_set()
    def label(t,c=TEXT):
        tk.Label(page,text=t,bg=BG,fg=c,font=(FONT,-14),wraplength=480,justify='left').pack(anchor='w',padx=22,pady=8)
    def row(*items):
        r=tk.Frame(page,bg=BG);r.pack(fill='x',padx=18,pady=7)
        for name,fn in items:button(r,name,fn).pack(side='left',fill='x',expand=True,padx=4)
    label('SAUVEGARDES ET PHOTOS',GOLD)
    path=tk.StringVar(value=str(base))
    tk.Entry(page,textvariable=path,state='readonly',readonlybackground='#262328',fg=TEXT,font=(FONT,-14),bd=5,relief='flat').pack(fill='x',padx=22)
    def change(p):
        global base
        if not p or Path(p)==base:return
        if not messagebox.askyesno(NAME,'Utiliser ce dossier ?\n'+str(p)+'\n\nLes fichiers existants restent à leur emplacement actuel.',parent=page):return
        if not stop():return
        game.Disk(Path(p))
        HOME.mkdir(exist_ok=True,parents=True)
        game.atomic(CONFIG,json.dumps({'directory':str(p)},indent=2).encode())
        base=Path(p);path.set(str(base));status.set('Dossier de données enregistré.')
    row(('Choisir un dossier…',lambda:change(filedialog.askdirectory(parent=page,initialdir=str(base if base.exists() else Path.home())))),('Par défaut',lambda:change(HOME)))
    label('RACCOURCIS',GOLD)
    label('Placez le jeu à son emplacement définitif avant de créer les raccourcis.')
    def make(menu):
        shortcut(menu);messagebox.showinfo(NAME,status.get(),parent=page)
    row(('Bureau',lambda:make(False)),('Menu des applications',lambda:make(True)))
    button(page,'Retour',page.destroy,True).pack(pady=16)
    page.bind('<Escape>',lambda e:page.destroy())
    page.update_idletasks()
    page.geometry('+%d+%d'%(max(0,root.winfo_x()+(root.winfo_width()-page.winfo_width())//2),max(0,root.winfo_y()+40)))
    page.focus_set()

def run():
    global root,status,base
    root=tk.Tk(className='Backrooms')
    root.title(NAME)
    root.configure(bg=BG)
    root.report_callback_exception=lambda typ,val,tb:messagebox.showerror(NAME,str(val),parent=root)
    base=HOME
    if CONFIG.exists():
        try:base=Path(json.loads(CONFIG.read_text(encoding='utf8'))['directory']).expanduser().resolve()
        except Exception:messagebox.showwarning(NAME,'Configuration illisible. Vérifiez le dossier dans Paramètres.')
    icon=tk.PhotoImage(file=str(APP/'backrooms.png'))
    root.iconphoto(True,icon)
    if WIN:root.iconbitmap(str(APP/'icon.ico'))
    art=tk.PhotoImage(file=str(APP/'title.png'))
    if root.winfo_screenwidth()<820 or root.winfo_screenheight()<580:art=art.subsample(2)
    root.art=art
    tk.Label(root,image=art,bg=BG,bd=0).pack()
    r=tk.Frame(root,bg=BG)
    r.pack(padx=14,pady=(0,12),fill='x')
    for i,(name,fn) in enumerate([('Jouer',play),('Paramètres',settings),('Ouvrir les sauvegardes',browse),('Quitter',close)]):
        btn=button(r,name,fn,i==0)
        btn.grid(row=i//2 if art.width()<700 else 0,column=i%2 if art.width()<700 else i,padx=4,pady=3,sticky='ew')
        r.columnconfigure(i%2 if art.width()<700 else i,weight=1)
        if i==0:btn.focus_set()
    status=tk.StringVar(value='HONG KONG   /   1990      ·      VERSION  0.6.4 HF3')
    tk.Label(root,textvariable=status,font=(FONT,-12),fg='#ceb99c',bg=BG,wraplength=art.width()-12).pack(pady=(0,14))
    root.resizable(False,False)
    root.protocol('WM_DELETE_WINDOW',close)
    root.bind('<Escape>',lambda e:close())
    root.update_idletasks()
    root.geometry('+%d+%d'%(max(0,(root.winfo_screenwidth()-root.winfo_width())//2),max(0,(root.winfo_screenheight()-root.winfo_height())//2)))
    root.mainloop()

if __name__=='__main__':
    try: run()
    except Exception:
        if WIN:ctypes.windll.user32.MessageBoxW(0,traceback.format_exc(),NAME,16)
        else:raise
