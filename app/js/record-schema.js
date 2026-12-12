/* T&E Card Grader — versioned local record contract.
 * No network access. Backward-compatible with the original v1 browser records.
 */
(function(root){
  'use strict';
  const CURRENT_SCHEMA_VERSION=2;
  const EDITIONS=['sports','marvel','pokemon','generic'];
  function clean(value){return typeof value==='string'?value.trim():value==null?'':String(value)}
  function number(value){const n=Number(value);return Number.isFinite(n)&&n>=0?n:null}
  function normalizeRecord(input){
    const r=input&&typeof input==='object'?input:{};
    const old=r.centering&&typeof r.centering==='object'?r.centering:{};
    const centering={
      left:number(old.left),right:number(old.right),top:number(old.top),bottom:number(old.bottom),
      horizontal:clean(old.horizontal)||'—',vertical:clean(old.vertical)||'—',
      method:clean(old.method)||'manual-border-entry',
      measuredAt:clean(old.measuredAt)||null
    };
    return {
      ...r,
      schemaVersion:CURRENT_SCHEMA_VERSION,
      id:r.id??('te-'+Date.now()+'-'+Math.random().toString(36).slice(2,8)),
      edition:EDITIONS.includes(r.edition)?r.edition:'sports',
      identity:{
        subject:clean(r.identity?.subject??r.player),
        year:clean(r.identity?.year??r.year),
        manufacturer:clean(r.identity?.manufacturer??r.brand),
        cardNumber:clean(r.identity?.cardNumber??r.cardno),
        setName:clean(r.identity?.setName??r.brand),
        recordId:clean(r.identity?.recordId??r.cert),
        ...((r.identity&&typeof r.identity==='object')?r.identity:{})
      },
      condition:{
        overall:clean(r.condition?.overall??r.grade),
        corners:clean(r.condition?.corners??r.corners)||'Not assessed',
        edges:clean(r.condition?.edges??r.edges)||'Not assessed',
        surface:clean(r.condition?.surface??r.surface)||'Not assessed',
        notes:clean(r.condition?.notes??r.notes)
      },
      centering,
      evidence:{
        frontImage:clean(r.evidence?.frontImage??r.image),
        backImage:clean(r.evidence?.backImage),
        photoNotes:clean(r.evidence?.photoNotes)
      },
      collection:{tags:Array.isArray(r.collection?.tags)?r.collection.tags.map(clean).filter(Boolean):[],acquiredOn:clean(r.collection?.acquiredOn),source:clean(r.collection?.source)},
      aiAnalysis:r.aiAnalysis&&typeof r.aiAnalysis==='object'?r.aiAnalysis:null,
      provenance:{
        source:clean(r.provenance?.source)||'user-entered',
        createdAt:clean(r.provenance?.createdAt??r.created)||new Date().toISOString(),
        updatedAt:new Date().toISOString(),
        software:'T&E Card Grader',
        ...((r.provenance&&typeof r.provenance==='object')?r.provenance:{})
      },
      // Keep legacy keys while old UI controls still use them.
      player:clean(r.player??r.identity?.subject),year:clean(r.year??r.identity?.year),
      brand:clean(r.brand??r.identity?.manufacturer),cardno:clean(r.cardno??r.identity?.cardNumber),
      cert:clean(r.cert??r.identity?.recordId),grade:clean(r.grade??r.condition?.overall),
      corners:clean(r.corners??r.condition?.corners)||'Not assessed',
      edges:clean(r.edges??r.condition?.edges)||'Not assessed',
      surface:clean(r.surface??r.condition?.surface)||'Not assessed',
      notes:clean(r.notes??r.condition?.notes),
      image:undefined,
      created:clean(r.created??r.provenance?.createdAt)||new Date().toISOString()
    };
  }
  function normalizeCollection(data){
    if(!data||!Array.isArray(data.records))throw new Error('Collection file must contain a records array.');
    if(data.format&&data.format!=='te-card-grader')throw new Error('This file is not a T&E Card Grader collection.');
    const version=Number(data.version||1);
    if(!Number.isFinite(version)||version<1||version>CURRENT_SCHEMA_VERSION)throw new Error('Unsupported collection version.');
    return {format:'te-card-grader',version:CURRENT_SCHEMA_VERSION,exported:new Date().toISOString(),records:data.records.map(normalizeRecord)};
  }
  root.TECardRecord={CURRENT_SCHEMA_VERSION,normalizeRecord,normalizeCollection};
})(window);
