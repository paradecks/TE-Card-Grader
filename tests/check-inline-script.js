const fs=require('fs');
for(const file of ['app/index.html','app/slab-studio.html']){
 const html=fs.readFileSync(__dirname+'/../'+file,'utf8');
 const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
 if(!scripts.length)throw new Error('No inline application script found in '+file);
 for(const match of scripts)new Function(match[1]);
}
console.log('inline workbench and Slab Studio scripts syntax passed');
