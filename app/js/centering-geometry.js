/* Transparent image-plane centering geometry. No perspective correction. */
(function(root){
 'use strict';
 const mid=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
 const lineDistance=(p,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);if(len<=1e-9)throw new Error('A marked edge has zero length.');return Math.abs(dx*(a.y-p.y)-(a.x-p.x)*dy)/len;};
 function calculate(points){
  if(!Array.isArray(points)||points.length!==8)throw new Error('Exactly eight points are required.');
  if(points.some(p=>!p||!Number.isFinite(p.x)||!Number.isFinite(p.y)))throw new Error('All points must contain finite x/y coordinates.');
  const [otl,otr,obr,obl,itl,itr,ibr,ibl]=points;
  const left=lineDistance(mid(itl,ibl),otl,obl);
  const right=lineDistance(mid(itr,ibr),otr,obr);
  const top=lineDistance(mid(itl,itr),otl,otr);
  const bottom=lineDistance(mid(ibl,ibr),obl,obr);
  const h=left+right,v=top+bottom;
  if(h<=1e-9||v<=1e-9)throw new Error('These points do not produce valid border measurements.');
  return {left:left/h*100,right:right/h*100,top:top/v*100,bottom:bottom/v*100,method:'eight-point-image-plane'};
 }
 root.TECenteringGeometry={calculate};
})(typeof window!=='undefined'?window:globalThis);
