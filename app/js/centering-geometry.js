/* Transparent image-plane centering geometry. No perspective correction. */
(function(root){
 'use strict';
 const mid=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 function calculate(points){
  if(!Array.isArray(points)||points.length!==8)throw new Error('Exactly eight points are required.');
  if(points.some(p=>!p||!Number.isFinite(p.x)||!Number.isFinite(p.y)))throw new Error('All points must contain finite x/y coordinates.');
  const [otl,otr,obr,obl,itl,itr,ibr,ibl]=points;
  const left=dist(mid(otl,obl),mid(itl,ibl));
  const right=dist(mid(itr,ibr),mid(otr,obr));
  const top=dist(mid(otl,otr),mid(itl,itr));
  const bottom=dist(mid(ibl,ibr),mid(obl,obr));
  const h=left+right,v=top+bottom;
  if(h<=1e-9||v<=1e-9)throw new Error('These points do not produce valid border measurements.');
  return {left:left/h*100,right:right/h*100,top:top/v*100,bottom:bottom/v*100,method:'eight-point-image-plane'};
 }
 root.TECenteringGeometry={calculate};
})(typeof window!=='undefined'?window:globalThis);
