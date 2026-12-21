"""Pack the static wardrobe and studio into a single offline HTML file."""
import base64, io, json, re, sys
from PIL import Image
from pathlib import Path
src,out=map(Path,sys.argv[1:])
body=src.read_text()
body=re.sub(r'<link rel="stylesheet" href="([^":]+)">',lambda m:'<style>\n'+(src.parent/m[1]).read_text()+'\n</style>',body)
body=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>\n'+(src.parent/m[1]).read_text().replace('</script>','<\\/script>')+'\n</script>',body)
imgs={}
for p in sorted((src.parent/'assets'/'showcase').glob('*.webp')):
    im=Image.open(p).convert('RGB')
    im.thumbnail((480,620),Image.Resampling.LANCZOS)
    small=io.BytesIO()
    im.save(small,format='WEBP',quality=77,method=4)
    imgs[p.stem]='data:image/webp;base64,'+base64.b64encode(small.getvalue()).decode()
if len(imgs)!=126: raise ValueError(f'Expected 126 mockups, found {len(imgs)}')
body=body.replace('</head>','<script>window.SCARF_SHOWCASE_EMBEDDED='+json.dumps(imgs,separators=(',',':'))+';</script>\n</head>')
out.write_text(body)
