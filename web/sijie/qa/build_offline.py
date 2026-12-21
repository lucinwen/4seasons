"""Pack the static wardrobe and studio into a single offline HTML file."""
import base64, json, re, sys
from pathlib import Path
src,out=map(Path,sys.argv[1:])
body=src.read_text()
body=re.sub(r'<link rel="stylesheet" href="([^":]+)">',lambda m:'<style>\n'+(src.parent/m[1]).read_text()+'\n</style>',body)
body=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>\n'+(src.parent/m[1]).read_text().replace('</script>','<\\/script>')+'\n</script>',body)
imgs={p.stem:'data:image/webp;base64,'+base64.b64encode(p.read_bytes()).decode() for p in sorted((src.parent/'assets'/'showcase').glob('*.webp'))}
if len(imgs)!=48: raise ValueError(f'Expected 48 mockups, found {len(imgs)}')
body=body.replace('</head>','<script>window.SCARF_SHOWCASE_EMBEDDED='+json.dumps(imgs,separators=(',',':'))+';</script>\n</head>')
out.write_text(body)
