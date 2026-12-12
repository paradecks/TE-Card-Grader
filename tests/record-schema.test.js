// Run: node tests/record-schema.test.js
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const context={window:{},Date,Math};vm.createContext(context);
vm.runInContext(fs.readFileSync(__dirname+'/../app/js/record-schema.js','utf8'),context);
vm.runInContext(fs.readFileSync(__dirname+'/../app/js/report-engine.js','utf8'),context);
const api=context.window.TECardRecord,report=context.window.TECardReport;
const legacy={id:7,player:'Ken Griffey Jr.',year:'1990',brand:'Upper Deck',cardno:'#156',grade:'Mint (personal estimate)',centering:{left:2,right:2,top:1,bottom:3,horizontal:'50 : 50',vertical:'25 : 75'},image:'data:image/png;base64,abc',created:'2025-01-01T00:00:00.000Z'};
const migrated=api.normalizeRecord(legacy);
assert.equal(migrated.schemaVersion,2);assert.equal(migrated.identity.subject,'Ken Griffey Jr.');assert.equal(migrated.condition.overall,legacy.grade);assert.equal(migrated.centering.left,2);assert.equal(migrated.evidence.frontImage,legacy.image);assert.equal(migrated.edition,'sports');
const bundle=api.normalizeCollection({format:'te-card-grader',version:1,records:[legacy]});
assert.equal(bundle.version,2);assert.equal(bundle.records.length,1);
assert.throws(()=>api.normalizeCollection({format:'other',version:1,records:[]}));
assert.throws(()=>api.normalizeCollection({format:'te-card-grader',version:999,records:[]}));
const html=report.render(migrated);
assert(html.includes('Ken Griffey Jr.'));assert(html.includes('not authentication'));assert(!html.includes('<img src='));
const hostile=report.render(api.normalizeRecord({player:'<script>alert(1)</script>'}));
assert(!hostile.includes('<script>alert(1)</script>'));assert(hostile.includes('&lt;script&gt;'));
console.log('record schema and report renderer tests passed');
