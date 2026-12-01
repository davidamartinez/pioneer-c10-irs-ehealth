const assert = require('node:assert/strict');
const {DATA,evaluate,affordability}=require('../docs/model.js');
const {execFileSync}=require('node:child_process');
const rows=DATA.regions;
const n=rows.reduce((a,r)=>a+r.pharmacies,0), q=rows.reduce((a,r)=>a+r.electronic,0);
assert.equal(n,2803); assert.equal(q,92111168);
const expected=[3.4573100117379876,4.0938614701918405,4.1543413479109175,4.5073178264616,5.163011385751566,4.05741607069116];
const volumes=[...rows.map(r=>r.electronic/r.pharmacies),q/n];
const cases=[];
for (let i=0;i<volumes.length;i++){
  const T=volumes[i],p=DATA.baseline;
  assert.ok(Math.abs(evaluate(p,T).threshold-expected[i])<1e-12);
  for(const F of [0,18000,22500,27000,125000])
  for(const R of [0,1000,3000,8000,31000])
  for(const n of [3,5,7])
  for(const E of [.65,.75,.85])
  for(const U of [.02,.05,.075,.1,.2,.5]){
    const x={F,R,n,E,U};cases.push([F,n,R,T,E,U,evaluate(x,T).threshold]);
  }
}
const result=execFileSync('python3',['-c', "import json,sys; from src.eudi_model import s_star; rows=json.load(sys.stdin); print(json.dumps([s_star(*r[:6]) for r in rows]))"],{input:JSON.stringify(cases),maxBuffer:10*1024*1024});
JSON.parse(result).forEach((x,i)=>assert.ok(Math.abs(x-cases[i][6])<1e-10));
assert.throws(()=>evaluate({...DATA.baseline,U:0},q/n));
assert.equal(evaluate({...DATA.baseline,F:0,R:0},q/n).threshold,0);
assert.ok(affordability(DATA.baseline,q/n,.25).ceiling<0);
console.log('PASS: six frozen baseline values and '+cases.length+' Python/JavaScript parity scenarios.');
