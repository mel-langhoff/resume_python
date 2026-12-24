"""Add the Backroom to your existing Vite portfolio without replacing its pages."""
from pathlib import Path
import re
import shutil
import tempfile

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / 'src'

def inject_once(text, pattern, replacement, label):
    text, count = re.subn(pattern, replacement, text, count=1, flags=re.MULTILINE)
    if count != 1:
        raise ValueError(f'Could not locate {label}. No existing files changed.')
    return text

def patch_machine(text):
    if "import BackroomEntrance from './BackroomEntrance'" in text:
        if not re.search(r'<BackroomEntrance\b', text):
            raise ValueError('Backroom import exists without an entrance. Please inspect VendingMachine.jsx.')
        return text
    text = "import BackroomEntrance from './BackroomEntrance'\n" + text
    external = ' || externalFallback' if re.search(r'\[externalFallback\s*,', text) else ''
    sound = ' soundEnabled={soundEnabled}' if re.search(r'\[soundEnabled\s*,', text) else ''
    desktop = '<BackroomEntrance disabled={Boolean(selected' + external + ')}' + sound + ' />'
    text = inject_once(
        text,
        r'(<img\b(?=[^>]*className\s*=\s*["\']machine-image["\'])[^>]*?\/>)',
        lambda m: m.group(1)+'\n          '+desktop,
        'the desktop machine image',
    )
    if 'function MobileMachine(' in text:
        mobile_sound = ' soundEnabled={soundEnabled}' if re.search(r'function MobileMachine\([^)]*soundEnabled',text) else ''
        text = inject_once(
            text, r'^(\s*)(<div\b[^>]*className=["\']mobile-dispenser["\'])',
            lambda m: m.group(1)+'<BackroomEntrance compact disabled={Boolean(selected)}'+mobile_sound+' />\n'+m.group(1)+m.group(2),
            'the mobile dispenser',
        )
    return text

def patch_app(text):
    if re.search(r'path\s*=\s*["\']/backroom["\']', text):
        if "import Backroom" not in text:
            raise ValueError('Existing /backroom route has no expected import. Please inspect App.jsx.')
        return text
    if not re.search(r'<Routes\b', text):
        raise ValueError('React Router Routes component not found. No existing files changed.')
    text = "import Backroom from './pages/Backroom'\n" + text
    # Insert after /art so we don't alter any existing transition wrappers.
    route = r'(<Route\b\s+path\s*=\s*["\']/art["\']\s+element\s*=\s*\{\s*<Art\s*/>\s*\}\s*/>)'
    if re.search(route,text):
        return inject_once(text,route,lambda m: m.group(1)+'\n          <Route path="/backroom" element={<Backroom />} />','art route')
    return inject_once(text,r'(^\s*)(</Routes>)',lambda m:m.group(1)+'  <Route path="/backroom" element={<Backroom />} />\n'+m.group(1)+m.group(2),'closing Routes')

def patch_seo(text):
    if re.search(r'["\']/backroom["\']\s*:',text): return text
    entry = """  '/backroom': {
    label: 'Backroom',
    title: 'The Backroom | Code Schnibbles by Mel Langhoff',
    description: 'A retro interactive coding workshop with browser-based computer vision, text analysis, regular expressions, JSON, sorting algorithms, palettes and Git Bash experiments.',
  },
"""
    return inject_once(text,r"(^\s*['\"]/contact['\"]\s*:\s*\{)",lambda m:entry+m.group(1),'SEO contact entry')

def main():
    if not (ROOT/'package.json').is_file():
        raise ValueError('Run this from the frontend containing package.json.')
    required = [
        'components/BackroomEntrance.jsx', 'components/BackroomTools.jsx', 'pages/Backroom.jsx',
        'assets/backroom/workshop.webp', 'assets/backroom/coin-access.mp3',
        'styles/BackroomEntrance.css', 'styles/Backroom.css',
        'utils/backroomTools.mjs', 'utils/backroomRegex.worker.mjs',
    ]
    for rel in required:
        if not (SRC/rel).is_file(): raise ValueError(f'Missing {rel}. Extract the entire ZIP into frontend.')
    files = [(SRC/'components/VendingMachine.jsx', patch_machine),(SRC/'App.jsx',patch_app)]
    seo = SRC/'data/seo.mjs'
    if seo.exists(): files.append((seo,patch_seo))
    changes=[]
    for path,patch in files:
        if not path.is_file(): raise ValueError(f'Missing {path}. No existing files changed.')
        original=path.read_text(encoding='utf-8-sig')
        updated=patch(original)
        if updated!=original: changes.append((path,updated))
    if not changes:
        print('Backroom is already installed.')
        return
    backup=Path(tempfile.mkdtemp(prefix='mel-backroom-backup-'))
    for path,_ in changes:
        dest=backup/path.relative_to(ROOT)
        dest.parent.mkdir(parents=True,exist_ok=True)
        shutil.copy2(path,dest)
    try:
        for path,updated in changes:
            path.write_text(updated,encoding='utf-8')
            print('Updated '+str(path.relative_to(ROOT)))
    except OSError:
        for path,_ in changes: shutil.copy2(backup/path.relative_to(ROOT),path)
        raise
    print('Original files backed up to:',backup)
    print('Backroom installed. Run npm run dev and click the coin slot.')
    if not seo.exists(): print('SEO table absent; /backroom is a client route. Ensure your host rewrites deep links to index.html.')

if __name__=='__main__':
    try: main()
    except (OSError,ValueError) as error:
        raise SystemExit(str(error)) from error
