"use strict";
const $=id=>document.getElementById(id);
const money=x=>new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR',maximumFractionDigits:2}).format(x);
const integer=x=>new Intl.NumberFormat('en-IE',{maximumFractionDigits:0}).format(x);
const total=DATA.regions.reduce((a,r)=>({name:'Mainland benchmark',pharmacies:a.pharmacies+r.pharmacies,electronic:a.electronic+r.electronic,manual:a.manual+r.manual}),{pharmacies:0,electronic:0,manual:0});
const regions=[total,...DATA.regions], T=r=>r.electronic/r.pharmacies;
const config=[
['F','Upfront integration (€)',0,125000,500,'External public-entity API reference; not a pharmacy quote.'],
['n','Allocation horizon (years)',1,15,1,'Straight-line annualization; researcher assumption.'],
['R','Annual recurring cost (€)',0,31000,125,'Illustrative provider-level expense.'],
['E','Effective eligibility (%)',1,100,1,'Transferred proxy; not observed clinical eligibility.'],
['U','Conditional wallet use (%)',.5,100,.5,'Of eligible events; scenario only, not institutional adoption.']
];
let p={...DATA.baseline};
const display=(k,x)=>k==='F'||k==='R'?money(x):k==='E'||k==='U'?Number((x*100).toFixed(2))+'%':x+' years';
const preset={base:{},low:{U:.05},high:{U:.1},maintenance:{R:3375},legacy:{F:125000,R:31000},zero:{F:0,R:0}};
regions.forEach((r,i)=>$('region').add(new Option(r.name,i)));
for(const [k,label,min,max,step,hint] of config){
  const d=document.createElement('div'); d.innerHTML='<label for="'+k+'">'+label+' <output id="'+k+'Val"></output></label><input type="range" id="'+k+'" min="'+min+'" max="'+max+'" step="'+step+'"><p class="hint">'+hint+'</p>'; $('sliders').append(d);
  $(k).addEventListener('input',()=>{p[k]=Number($(k).value)/(k==='E'||k==='U'?100:1);$('preset').value='custom';render()});
}
function sync(){for(const [k] of config) $(k).value=p[k]*(k==='E'||k==='U'?100:1)}
$('region').addEventListener('change',render);
$('target').addEventListener('input',render);
$('preset').addEventListener('change',()=>{if($('preset').value==='custom')return;p={...DATA.baseline,...preset[$('preset').value]};sync();render()});
$('reset').addEventListener('click',()=>{p={...DATA.baseline};$('region').value='0';$('preset').value='base';$('target').value='1';sync();render()});
function chart(t){
 const xs=Array.from({length:200},(_,i)=>(i+1)/200), yMax=Math.max(.01,evaluate({...p,U:.005},t).threshold);
 const X=u=>55+(u-.005)/.995*565, Y=v=>205-v/yMax*175;
 const labels=[0,.25,.5,.75,1].map(f=>'<line x1="55" x2="620" y1="'+Y(yMax*f)+'" y2="'+Y(yMax*f)+'" stroke="#dce7e8"/><text x="49" y="'+(Y(yMax*f)+4)+'" text-anchor="end">'+money(yMax*f)+'</text>').join('');
 const ticks=[.005,.25,.5,.75,1].map(u=>'<text x="'+X(u)+'" y="225" text-anchor="middle">'+(u*100)+'%</text>').join('');
 const points=xs.map(u=>X(u)+','+Y(evaluate({...p,U:u},t).threshold)).join(' ');
 const now=evaluate(p,t).threshold;
 $('curve').innerHTML='<g font-size="10" fill="#526974">'+labels+ticks+'</g><polyline fill="none" stroke="#007d78" stroke-width="2.8" points="'+points+'"/><line x1="'+X(p.U)+'" x2="'+X(p.U)+'" y1="30" y2="205" stroke="#007d78" stroke-dasharray="4 4"/><circle cx="'+X(p.U)+'" cy="'+Y(now)+'" r="5" fill="#007d78" stroke="white" stroke-width="2"/>';
}
function render(){
 const r=regions[Number($('region').value)], t=T(r), a=evaluate(p,t);
 for(const [k] of config) $(k+'Val').textContent=display(k,p[k]);
 $('place').textContent=r.name;$('sstar').textContent=money(a.threshold);$('cost').textContent=money(a.annual);$('events').textContent=integer(a.events);
 $('context').textContent=integer(t)+' electronic dispensations / pharmacy / year · '+(p.E*p.U*100).toFixed(2)+'% assumed EUDI-mediated · '+money(a.annual/t)+' cost per all electronic events.';
 chart(t);
 const scored=regions.map(r=>({...r,s:evaluate(p,T(r)).threshold}));const max=Math.max(...scored.map(r=>r.s),.001);
 $('bars').innerHTML=scored.map((r,i)=>'<div class="barrow"><span>'+r.name+'</span><div class="track"><div class="bar '+(!i?'bench':'')+'" style="width:'+100*r.s/max+'%"></div></div><span class="num">'+money(r.s)+'</span></div>').join('');
 $('regionTable').innerHTML=scored.map(r=>'<tr><td>'+r.name+'</td><td>'+integer(r.pharmacies)+'</td><td>'+integer(r.electronic)+'</td><td>'+integer(T(r))+'</td><td>'+money(r.s)+'</td></tr>').join('');
 const ratio=T(regions[1])/T(regions[5]);
 $('gap').textContent=a.annual===0?'All regions have zero modeled incremental cost. The throughput ratio remains '+ratio.toFixed(2)+', but the threshold ratio is undefined at zero cost.':'Under common positive costs and use, Alentejo requires '+((ratio-1)*100).toFixed(1)+'% more value per event than Norte. Changing common E or U does not remove this relative difference.';
 const E=[.65,.75,.85],U=[.02,.05,.075,.1,.2,.5], vals=E.flatMap(e=>U.map(u=>evaluate({...p,E:e,U:u},t).threshold)), mx=Math.max(...vals,.001);
 $('heat').innerHTML='<thead><tr><th>E / U</th>'+U.map(u=>'<th>'+u*100+'%</th>').join('')+'</tr></thead><tbody>'+E.map(e=>'<tr><th>'+e*100+'%</th>'+U.map(u=>{const v=evaluate({...p,E:e,U:u},t).threshold;return '<td><button data-e="'+e+'" data-u="'+u+'" aria-pressed="'+(p.E===e&&p.U===u)+'" aria-label="Eligibility '+e*100+' percent, utilization '+u*100+' percent, '+money(v)+'" style="background:hsl(174 42% '+(96-32*v/mx)+'%)">'+money(v)+'</button></td>'}).join('')+'</tr>').join('')+'</tbody>';
 $('heat').querySelectorAll('button').forEach(b=>b.onclick=()=>{p.E=Number(b.dataset.e);p.U=Number(b.dataset.u);$('preset').value='custom';sync();render();const match=$('heat').querySelector('button[data-e="'+b.dataset.e+'"][data-u="'+b.dataset.u+'"]');if(match)match.focus()});
 const ranges={F:[18000,27000],R:[1000,8000],n:[3,7],E:[.65,.85],U:[.02,.2],T:[Math.min(...DATA.regions.map(T)),Math.max(...DATA.regions.map(T))]};
 const impacts=Object.entries(ranges).map(([k,[lo,hi]])=>{const f=v=>k==='T'?evaluate(p,v).threshold:evaluate({...p,[k]:v},t).threshold;const x=f(lo),y=f(hi);return {k,lo:Math.min(x,y),hi:Math.max(x,y),span:Math.abs(x-y)}}).sort((a,b)=>b.span-a.span);
 const scale=Math.max(a.threshold,...impacts.map(x=>x.hi),.001);
 $('tornado').innerHTML=impacts.map(x=>'<div class="torrow"><strong>'+({U:'Use',R:'Recurring',n:'Horizon',T:'Throughput',E:'Eligibility',F:'Upfront'}[x.k])+'</strong><div class="tortrack" title="Endpoint span '+money(x.span)+'"><div class="torbar" style="left:'+100*x.lo/scale+'%;width:'+100*x.span/scale+'%"></div><div class="torbase" style="left:'+100*a.threshold/scale+'%"></div></div><span class="num">'+money(x.lo)+'–'+money(x.hi)+'</span></div>').join('');
 $('rank').innerHTML=DATA.spearman.map(([k,v])=>'<div class="barrow"><span>'+k+'</span><div class="track"><div class="bar" style="width:'+Math.abs(v)*100+'%"></div></div><span class="num">'+(v>0?'+':'')+v.toFixed(3)+'</span></div>').join('');
 const target=Number($('target').value),f=affordability(p,t,target);
 $('targetVal').textContent=money(target);$('ceiling').textContent=money(f.ceiling);$('shortfall').textContent=money(f.annualGap);
 $('policyText').textContent=f.ceiling<0?'Recurring cost alone exceeds assumed value by '+money(f.recurringGap)+'/year. Eliminating upfront costs is insufficient; recurring expense or other assumptions must change.':f.oneTimeGap>0?'At this hypothetical value, an upfront cost reduction of '+money(f.oneTimeGap)+' would meet break-even, holding recurring cost and other assumptions fixed.':'The scenario meets the hypothetical value target without an upfront cost reduction.';
}
$('download').onclick=()=>{const r=regions[Number($('region').value)],a=evaluate(p,T(r)),f=affordability(p,T(r),Number($('target').value));const data='region,pharmacies,electronic,F,n,R,E,U,annual_cost,modeled_events,threshold,target,affordable_upfront,annual_gap\n'+[r.name,r.pharmacies,r.electronic,p.F,p.n,p.R,p.E,p.U,a.annual,a.events,a.threshold,$('target').value,f.ceiling,f.annualGap].join(',')+'\n';const url=URL.createObjectURL(new Blob([data],{type:'text/csv'}));const link=document.createElement('a');link.href=url;link.download='eudi-scenario.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
sync();render();