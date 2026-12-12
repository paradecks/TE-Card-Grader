const fs=require('fs');
const html=fs.readFileSync(__dirname+'/../app/index.html','utf8');
const scripts=[...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/g)];
if(!scripts.length)throw new Error('No inline application script found.');
for(const match of scripts)new Function(match[1]);
console.log('inline workbench script syntax passed');
