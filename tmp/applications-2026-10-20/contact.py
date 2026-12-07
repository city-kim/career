from pathlib import Path
from PIL import Image,ImageOps,ImageDraw
base=Path(r'C:/repo/career/tmp/applications-2026-10-20')
for folder in base.iterdir():
 if not folder.is_dir():continue
 pages=sorted(folder.glob('page-*.png'))
 if not pages:continue
 w,h=400,590
 sheet=Image.new('RGB',(w*2,((len(pages)+1)//2)*h),'#dddddd')
 for i,f in enumerate(pages):
  im=Image.open(f);im.thumbnail((w-10,h-25));sheet.paste(im,((i%2)*w+5,(i//2)*h+20))
 sheet.save(base/(folder.name+'.jpg'))
