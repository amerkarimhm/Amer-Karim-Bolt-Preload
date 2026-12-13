(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.BoltLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function positive(raw,label){const v=num(raw,label);if(v<=0)throw Error(label+' يجب أن يكون أكبر من صفر.');return v;}
function factor(raw){const K=num(raw,'معامل الربط');if(K<=0)throw Error('معامل الربط يجب أن يكون أكبر من صفر.');if(K>0.5)throw Error('معامل الربط لا يزيد على 0.5 في المسمار العادي.');return K;}
function torque(factorRaw,preloadRaw,diameterRaw){
  const K=factor(factorRaw),F=positive(preloadRaw,'قوة الشد المطلوبة (kN)'),d=positive(diameterRaw,'القطر الاسمي (mm)');
  const T=K*F*1000*(d/1000);
  return {torque:T,force:F*1000,diameter:d,nut:0.5*T};
}
function preload(factorRaw,torqueRaw,diameterRaw){
  const K=factor(factorRaw),T=positive(torqueRaw,'عزم الربط (N·m)'),d=positive(diameterRaw,'القطر الاسمي (mm)');
  return {force:T/(K*(d/1000)),kilonewtons:T/(K*(d/1000))/1000};
}
function stress(preloadRaw,diameterRaw,pitchRaw){
  const F=positive(preloadRaw,'قوة الشد (kN)'),d=positive(diameterRaw,'القطر الاسمي (mm)'),p=positive(pitchRaw,'خطوة السن (mm)');
  const dt=d-0.9382*p;
  if(dt<=0)throw Error('خطوة السن كبيرة جدًا على هذا القطر.');
  const area=Math.PI*dt*dt/4;
  const sigma=F*1000/area;
  return {minor:dt,area,sigma,sigmaMPa:sigma};
}
return {torque,preload,stress,fmt};
}));