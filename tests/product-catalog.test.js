const fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.join(__dirname,'..');
const catalog=fs.readFileSync(path.join(root,'products/index.html'),'utf8');
const pricing=fs.readFileSync(path.join(root,'pricing.html'),'utf8');
const home=fs.readFileSync(path.join(root,'index.html'),'utf8');
const products=[
 ['Centering Scanner','centering-scanner.html'],
 ['Report Studio','report-studio.html'],
 ['AI Card Inspector','ai-inspector.html'],
 ['Slab & Label Studio','slab-studio.html'],
 ['Collection Manager','collection-manager.html']
];
for(const [name,file] of products){
 assert(catalog.includes(name),'catalog missing '+name);
 assert(catalog.includes(file),'catalog link missing '+file);
 const detail=fs.readFileSync(path.join(root,'products',file),'utf8');
 assert(detail.includes('<title>')&&detail.includes(name),'detail page title missing '+name);
}
assert(home.includes('Five products. Two stay free.'));
const workbench=fs.readFileSync(path.join(root,'app/index.html'),'utf8');
for(const id of ['recordSearch','collectionTags','acquiredOn','acquisitionSource'])assert(workbench.includes('id=\\\"'+id+'\\\"')||workbench.includes('id=\"'+id+'\"'),'workbench missing '+id);
assert(workbench.includes("requestedTool==='collection'")||workbench.includes("includes(requestedTool)"));
assert(workbench.includes("id=\\\"exportCsv\\\"")||workbench.includes('id="exportCsv"'));assert(workbench.includes("te-card-grader-collection.csv"));
const slabApp=fs.readFileSync(path.join(root,'app/slab-studio.html'),'utf8');
assert(slabApp.includes('Export PNG')&&slabApp.includes('Print label'));
assert(fs.readFileSync(path.join(root,'products/slab-studio.html'),'utf8').includes('../app/slab-studio.html'));
assert(pricing.includes('Free forever'));
assert(pricing.includes('$2.49'));
assert(pricing.includes('$9.99'));
assert(pricing.includes('$3.99'));
assert(pricing.includes('not active'));
console.log('five-product catalog and pricing tests passed');
