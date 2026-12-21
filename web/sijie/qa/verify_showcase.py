import re, hashlib
from pathlib import Path
from PIL import Image
here=Path(__file__).resolve().parents[1]
src=here/'src'
keys=re.findall(r'\bid:\s*"([a-z]+)"\s*,\s*name:',(src/'terms-data.js').read_text())
assert len(set(keys))==24
pic=src/'assets'/'showcase'
expected={k+'-'+m+'.webp' for k in keys for m in ('product','wear','bag','wall','skirt')}
summer={'lixia','xiaoman','mangzhong','xiazhi','xiaoshu','dashu'}
expected|={k+'-head.webp' for k in summer}
assert {p.name for p in pic.glob('*.webp')}==expected
for m in ('product','wear','bag','wall','skirt'):
 signatures=set()
 for k in keys:
  p=pic/(k+'-'+m+'.webp')
  with Image.open(p) as im:
   im.load()
   assert im.format=='WEBP' and min(im.size)>=620, (p,im.size)
  signatures.add(hashlib.sha256(p.read_bytes()).digest())
 assert len(signatures)==24
 print(m, len(signatures), 'nonidentical images valid')

assert len({hashlib.sha256((pic/(k+'-head.webp')).read_bytes()).digest() for k in summer})==6
print('Six independent headscarf variants valid')
