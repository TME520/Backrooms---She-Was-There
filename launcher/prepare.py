"""Extract the standalone game for development with the Python launcher."""
from pathlib import Path
import hashlib
import tempfile

import zipfile

here = Path(__file__).resolve().parent
releases = here.parent / 'releases'
name = 'Backrooms-0.6.3-Windows-x64.zip'
digest = hashlib.sha256()
expected = next(line.split()[0] for line in (releases/'SHA256SUMS-0.6.3').read_text().splitlines()
                if line.endswith(name))
with tempfile.TemporaryFile() as bundle:
    for part in sorted(releases.glob(name + '.[0-9][0-9][0-9]')):
        with part.open('rb') as source:
            for block in iter(lambda: source.read(1024**2), b''):
                digest.update(block)
                bundle.write(block)
    if digest.hexdigest() != expected:
        raise SystemExit('Archive Windows 0.6.3 incomplète ou corrompue')
    with zipfile.ZipFile(bundle) as z, z.open('Backrooms/app/Backrooms.html') as game:
        with (here/'Backrooms.html').open('xb') as dest:
            from update064 import upgrade
            from interactions064 import patch
            from update065 import revise
            from features065 import apply
            from books065 import add_books
            from bookaudio065 import adjust
            from upgrade066 import upgrade066
            from upgrade067 import upgrade067
            from revise067 import revise067
            from north067 import north067
            from upgrade068 import upgrade068
            dest.write(upgrade068(north067(revise067(upgrade067(upgrade066(adjust(add_books(apply(revise(patch(upgrade(game.read().decode()))))))))))).encode())
