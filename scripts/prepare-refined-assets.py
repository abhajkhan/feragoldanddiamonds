from pathlib import Path
from PIL import Image, ImageOps
import json, argparse
parser=argparse.ArgumentParser(description='Prepare approved FERA image previews from extracted ZIP.')
parser.add_argument('input',type=Path,help='Path to extracted refined/ folder')
args=parser.parse_args()
root=args.input
out=Path('public/assets/refined')
out.mkdir(exist_ok=True)
# Source association is a visual comparison, not confirmation from the shop.
# (source filename, display label, possible original key)
groups={
'rings': [
('Cushion stone ring in ivory light-1.png','Cushion halo ring','rings-5'),
('ring-2.webp','Leaf motif ring','rings-1'),
('ring-3.webp','Heart motif ring','rings-3'),
('ring-4.webp','Butterfly motif ring',None),
('ring-5.webp','Geometric ring','rings-4')],
'necklaces':[
('Two Delicate Necklaces on Warm Ivory-3.png','Delicate layered necklaces','necklaces-1'),
('image_20261227_180241-act-as-a-professional-luxury-jewellery-product-pho.jpg','Colour-accent layered necklaces','necklaces-2'),
('refine-the-attached-original-jewellery-photograph-1.webp','Floral layered necklaces','necklaces-4'),
('refine-the-attached-original-jewellery-photograph-2.webp','Blue-accent layered necklaces','necklaces-5'),
('refine-the-attached-original-jewellery-photograph-3.webp','Curved pendant necklaces',None),
('refine-the-attached-original-jewellery-photograph.webp','Drop pendant necklaces','necklaces-3')],
'bangles':[
('Asymmetric Infinity Bangle on Warm Ivory-2.png','Infinity motif bangle','bangles-5'),
('bangle-2.webp','Heart motif bangle','bangles-1'),
('bangle-3.webp','Two-tone band bangle','bangles-2'),
('bangle-4.webp','Bow motif cuff','bangles-3'),
('bangle-5.webp','Geometric bangle','bangles-4'),
('bangle-6.webp','Leaf motif bangle',None)],
'earrings':[
('earring-1.webp','Heart drop earrings',None),
('earring-rep-01.webp','Round drop earrings',None),
('earring-rep-02.webp','Geometric drop earrings',None),
('earring-rep-03.webp','Fine chain drop earrings',None),
('earring-rep-04.webp','Ornate drop earrings',None),
('earring-6.webp','Ornate stud earrings',None),
('earring-7.webp','Open teardrop earrings',None),
('earring-8.webp','Double drop earrings',None),
('earring-9.webp','Leaf and flower earrings',None),
('earring-10.webp','Flower cluster earrings',None),
('earring-11.webp','Teardrop earrings',None),
('earring-12.webp','Heart pendant earrings',None)]}
labels={'rings':'Rings','necklaces':'Necklaces','bangles':'Bangles & Bracelets','earrings':'Earrings'}
manifest=[]
for group,files in groups.items():
 for index,(filename,name,original) in enumerate(files,1):
  key=f'{group}-{index:02d}'
  src=root/group/filename
  im=ImageOps.exif_transpose(Image.open(src)).convert('RGB')
  for width,quality,suffix in [(480,76,'-480'),(960,79,'')]:
   resized=im.resize((width,round(im.height*width/im.width)),Image.Resampling.LANCZOS)
   resized.save(out/f'{key}{suffix}.webp','WEBP',quality=quality,method=6)
  manifest.append({'key':f'preview-{key}','category':labels[group],'name':name,'image':f'refined/{key}.webp','thumbnail':f'refined/{key}-480.webp','previewCode':f'FERA-{group.upper()}-{index:02d}','sourceKey':original,'sourceFilename':f'{group}/{filename}'})
Path('src/refinedCatalog.js').write_text('// AI-refined visual previews supplied by FERA project owner. Source associations are provisional visual matches.\nexport const refinedCatalog = '+json.dumps(manifest,indent=2,ensure_ascii=False)+';\n'+'''
export const refinedFeaturedKeys = [
  'preview-necklaces-01', 'preview-rings-01', 'preview-bangles-01', 'preview-earrings-01',
  'preview-necklaces-06', 'preview-rings-02', 'preview-bangles-04', 'preview-earrings-07'
];
export const refinedOccasionKeys = [
  'preview-necklaces-02', 'preview-earrings-05', 'preview-rings-04',
  'preview-bangles-03', 'preview-necklaces-04', 'preview-earrings-10'
];
''')
print('Selected',len(manifest),'from 33 images')
print('Selected input bytes:',sum((root/p['sourceFilename']).stat().st_size for p in manifest))
print('Optimized bytes:',sum(f.stat().st_size for f in out.glob('*.webp')))
print('Thumbnail bytes:',sum(f.stat().st_size for f in out.glob('*-480.webp')))
print('Max detail size:',max(f.stat().st_size for f in out.glob('*.webp')))
