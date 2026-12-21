import re, sys
from pathlib import Path
src,out=map(Path,sys.argv[1:]);s=src.read_text()
s=re.sub(r'<link rel="stylesheet" href="([^":]+)">',lambda m:'<style>\n'+(src.parent/m[1]).read_text()+'\n</style>',s)
s=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>\n'+(src.parent/m[1]).read_text().replace('</script>','<\\/script>')+'\n</script>',s)
out.write_text(s)
