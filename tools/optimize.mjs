import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { gzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
import { transformSync } from 'esbuild';
import { parseHTML } from 'linkedom';
import { pages } from './seo-config.mjs';

const root = resolve(import.meta.dirname,'..');
const out = root;
const read = file => readFileSync(resolve(root,file),'utf8');
function write(file,text) {
  const path = resolve(out,file);
  mkdirSync(dirname(path),{recursive:true});
  writeFileSync(path,text);
}
const script = read('script.js');
const css = read('styles.css');
const files = Object.entries(pages).flatMap(([page,meta]) => meta.langs.map(l => (l==='en'?'':l+'/')+page)).concat('404.html');
const features = [
  ['const coMixWord =', 'data-comix-demo'],
  ['const teachingDesignStudioCopy =', 'data-design-studio'],
  ['const writingGamebookCopy =', 'data-writing-gamebook'],
  ['// Links to the collapsed format comparison']
];
const markers = ['const translations =','if (year)',...features.map(([marker])=>marker)].map(marker=>script.indexOf(marker));
if (markers.some((pos,i)=>pos<0 || (i && pos<=markers[i-1]))) throw Error('Script markers changed. Check boundaries before building.');
const [start,end,...offsets]=markers;
const dict = vm.runInNewContext(script.slice(start,end)+';translations');
const groups=new Map();
for (const file of files) {
  const html=read(file);
  const doc=parseHTML(html).document;
  const mask=features.slice(0,-1).map(([,attr])=>doc.querySelector('['+attr+']')?'1':'0').join('');
  if (!groups.has(mask)) groups.set(mask,{keys:new Set(),pages:[]});
  const group=groups.get(mask);
  group.pages.push({file,html});
  for (const attr of ['data-i18n','data-i18n-aria-label']) {
    for(const node of doc.querySelectorAll('['+attr+']')) group.keys.add(node.getAttribute(attr));
  }
}
function bundle(source,loader,label) {
  const {code,warnings}=transformSync(source,{loader,minify:true,charset:'utf8',target:'es2020',treeShaking:false});
  if(warnings.length) console.warn(warnings.map(w=>w.text));
  const name='site-'+label+'.min.'+loader;
  const version=createHash('sha256').update(code).digest('hex').slice(0,12);
  write(name,code);
  return {name:name+'?v='+version,size:gzipSync(code).length};
}
const style=bundle(css,'css','styles');
console.log('gzip source',gzipSync(script).length+gzipSync(css).length,'min CSS',style.size);
for (const [mask,{keys,pages:items}] of groups) {
  const small=Object.fromEntries(Object.entries(dict).map(([l,copy])=>[l,Object.fromEntries(Object.entries(copy).filter(([key])=>keys.has(key)))]));
  const source=script.slice(0,start)+'const translations='+JSON.stringify(small)+';\n'+script.slice(end,offsets[0])+
    [...mask].map((bit,i)=>bit==='1'?script.slice(offsets[i],offsets[i+1]):'').join('\n')+script.slice(offsets.at(-1));
  const js=bundle(source,'js',mask);
  console.log(mask,items.length,items[0].file,js.size+style.size);
  for(const {file,html} of items){
    const page=html.replace(/href="\/(?:styles|site-styles\.min)\.css[^"]*"/g,'href="/'+style.name+'"').replace(/src="\/(?:script|site-[01]{3}\.min)\.js[^"]*"/g,'src="/'+js.name+'"');
    if(!page.includes(style.name)||!page.includes(js.name)) throw Error(file);
    write(file,page);
  }
}
