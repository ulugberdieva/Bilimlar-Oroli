from pathlib import Path
s=Path('base.html').read_text().split('<script src=')[0]
s=s.replace('</style>','\n'+Path('world.css').read_text()+'\n</style>')
scripts=['math-bank.js','subjects.js','world.js','app.js']
Path('index.html').write_text(s+''.join('<script src="'+n+'"></script>' for n in scripts)+'</body></html>')
Path('Bilim-Orollari-v3.html').write_text(s+'<script>'+'\n'.join(Path(n).read_text() for n in scripts)+'</script></body></html>')
