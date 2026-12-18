from pathlib import Path
import shutil,sys
d=Path('www')/sys.argv[1];d.mkdir(exist_ok=True)
for f in Path('www').iterdir():
 if f.is_file():shutil.copy(f,d/f.name)
shutil.copy('tests/browser.js',d/'browser.js')
p=d/'app.js'
p.write_text(p.read_text().replace('liftday.th.',d.name+'.test.').replace('  setupPhone();','  setupPhone();'))
p=d/'index.html'
p.write_text(p.read_text().replace('</body>','<script defer src="browser.js"></script></body>').replace('<script defer src="pwa.js?v=340"></script>',''))
(d/'frame.html').write_text('<iframe width="320" height="760" src="./"></iframe>')
