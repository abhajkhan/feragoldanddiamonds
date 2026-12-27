import fs from 'node:fs';
import path from 'node:path';
const root='dist/client', assets=path.join(root,'assets');
const mime={'.webp':'image/webp','.png':'image/png','.ttf':'font/ttf','.woff2':'font/woff2','.woff':'font/woff'};
const data={};
function collect(directory, prefix=''){
  for(const entry of fs.readdirSync(directory,{withFileTypes:true})){
    const name=prefix+entry.name, file=path.join(directory,entry.name);
    if(entry.isDirectory()) collect(file,name+'/');
    else {const type=mime[path.extname(name)];if(type)data[name]='data:'+type+';base64,'+fs.readFileSync(file).toString('base64')}
  }
}
collect(assets);
const jsfile=fs.readdirSync(assets).find(x=>/^index-.*\.js$/.test(x)),cssfile=fs.readdirSync(assets).find(x=>/^index-.*\.css$/.test(x));
let js=fs.readFileSync(path.join(assets,jsfile),'utf8').replace(/<\/script/gi,'<\\/script');
let css=fs.readFileSync(path.join(assets,cssfile),'utf8').replace(/\/assets\/([A-Za-z0-9_.-]+)(?=[)"'])/g,(m,n)=>data[n]||m);
const html='<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#210712"><title>FERA Gold & Diamonds — Elegance, made personal.</title><style>'+css+'</style></head><body><div id="root"></div><script>window.__FERA_ASSETS__='+JSON.stringify(Object.fromEntries(Object.entries(data).filter(([n])=>/\.(png|webp)$/.test(n))))+'</script><script type="module">'+js+'</script></body></html>';
fs.writeFileSync(process.argv[2] || '../deliverables/FERA_Experience_Preview.html',html);
