const assert=require('assert');
const fs=require('fs'),vm=require('vm');
const context={window:{},Math,Number,Array,Error};vm.createContext(context);
vm.runInContext(fs.readFileSync(__dirname+'/../app/js/centering-geometry.js','utf8'),context);
const calculate=context.window.TECenteringGeometry.calculate;
const rectangle=(left,top,right,bottom)=>[
 {x:0,y:0},{x:100,y:0},{x:100,y:200},{x:0,y:200},
 {x:left,y:top},{x:right,y:top},{x:right,y:bottom},{x:left,y:bottom}
];
const centered=calculate(rectangle(20,20,80,180));
for(const k of ['left','right','top','bottom'])assert(Math.abs(centered[k]-50)<1e-9,k+' should be 50/50');
const off=calculate(rectangle(30,30,80,180));
assert(Math.abs(off.left-60)<1e-9);assert(Math.abs(off.right-40)<1e-9);
assert(Math.abs(off.top-60)<1e-9);assert(Math.abs(off.bottom-40)<1e-9);
assert.throws(()=>calculate([]),/eight points/);
assert.throws(()=>calculate([{x:0,y:0}]),/eight points/);
assert.throws(()=>calculate(Array.from({length:8},()=>({x:0,y:0}))),/valid border/);
assert.throws(()=>calculate(Array.from({length:8},()=>({x:NaN,y:0}))),/finite/);
console.log('centering geometry fixture tests passed');
