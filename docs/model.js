/* Reimplementation of frozen v5 src/eudi_model.py: positive transaction proportions, straight-line annualization. */
const DATA = {
  "source": "Frozen v5 2024_regional_break_even.csv; INE/SNS regional aggregate transcription",
  "regions": [
    {
      "name": "Norte",
      "pharmacies": 907,
      "electronic": 34979025,
      "manual": 470917,
      "mobilePosts": 23
    },
    {
      "name": "Algarve",
      "pharmacies": 114,
      "electronic": 3712876,
      "manual": 81933,
      "mobilePosts": 6
    },
    {
      "name": "Centro",
      "pharmacies": 560,
      "electronic": 17973166,
      "manual": 229126,
      "mobilePosts": 49
    },
    {
      "name": "Lisboa e Vale do Tejo",
      "pharmacies": 1035,
      "electronic": 30616878,
      "manual": 607213,
      "mobilePosts": 30
    },
    {
      "name": "Alentejo",
      "pharmacies": 187,
      "electronic": 4829223,
      "manual": 71758,
      "mobilePosts": 75
    }
  ],
  "baseline": {
    "F": 22500,
    "n": 5,
    "R": 3000,
    "E": 0.75,
    "U": 0.075
  },
  "spearman": [
    [
      "U",
      -0.831
    ],
    [
      "n",
      -0.36
    ],
    [
      "R",
      0.283
    ],
    [
      "T",
      -0.232
    ],
    [
      "E",
      -0.1
    ],
    [
      "F",
      0.072
    ]
  ],
  "note": "Spearman values rounded to three decimals from v5 working draft; scenario design, not empirical correlations."
};
function evaluate(p,T){
  const {F,n,R,E,U}=p;
  if (![F,n,R,E,U,T].every(Number.isFinite)||F<0||R<0||n<=0||T<=0||E<=0||E>1||U<=0||U>1) throw Error("Invalid model inputs");
  const annual=F/n+R, events=T*E*U;
  return {annual,events,threshold:annual/events};
}
function affordability(p,T,target){
  const {annual,events}=evaluate(p,T);
  const ceiling=p.n*(target*events-p.R);
  return {ceiling,annualGap:Math.max(0,annual-target*events),oneTimeGap:Math.max(0,p.F-Math.max(0,ceiling)),recurringGap:Math.max(0,p.R-target*events)};
}
if(typeof module!=="undefined") module.exports={DATA,evaluate,affordability};
