const PAIRS=[["EUR/USD",1.085],["GBP/USD",1.27],["USD/JPY",155],["XAU/USD",2350]];
function ema(d,p){let k=2/(p+1),e=d[0];for(let i=1;i<d.length;i++)e=d[i]*k+e*(1-k);return e}
function rsi(d){let g=0,l=0;for(let i=d.length-14;i<d.length;i++){let x=d[i]-d[i-1];if(x>0)g+=x;else l-=x}return 100-(100/(1+(g/14)/((l/14)||0.0001)))}
function prices(pair,base){let seed=0;for(let c of pair+new Date().toISOString().slice(0,13))seed+=c.charCodeAt(0);let rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280};let p=base,a=[];for(let i=0;i<100;i++){p*=1+(rnd()-0.495)*0.003;a.push(p)}return a}
function analyse(pair,base){let d=prices(pair,base),price=d[99],e20=ema(d,20),e50=ema(d,50),r=rsi(d),macd=ema(d,12)-ema(d,26),score=50,raisons=[];
if(e20>e50){score+=18;raisons.push("Tendance HAUSSIERE")}else{score-=18;raisons.push("Tendance BAISSIERE")}
if(r>50&&r<70){score+=12;raisons.push("RSI "+r.toFixed(0)+" acheteur")}else if(r>30&&r<=50){score-=12;raisons.push("RSI "+r.toFixed(0)+" vendeur")}else if(r>=70){score-=8;raisons.push("RSI "+r.toFixed(0)+" surachete")}else{score+=8;raisons.push("RSI "+r.toFixed(0)+" survendu")}
if(macd>0){score+=10;raisons.push("MACD positif")}else{score-=10;raisons.push("MACD negatif")}
let signal=score>=75?"ACHAT":score<=25?"VENTE":score>=60?"ACHAT FAIBLE":score<=40?"VENTE FAIBLE":"ATTENDRE";
let couleur=signal=="ACHAT"?"#00c853":signal=="VENTE"?"#d50000":signal.includes("ACHAT")?"#69f0ae":signal.includes("VENTE")?"#ff8a80":"#ffd600";
let conf=Math.abs(score-50)*2,atr=price*0.0015,achat=signal.includes("ACHAT");
return{pair,price,signal,couleur,score,conf,r,raisons,sl:achat?price-atr:price+atr,tp:achat?price+atr*2:price-atr*2}}
export default{async fetch(){
let res=PAIRS.map(p=>analyse(p[0],p[1])),alertes=res.filter(r=>r.conf>=50);
let html=`<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>FRENO FOREX IA V2 DEMO</title></head>
<body style="font-family:Arial;background:#0d1117;color:white;padding:15px">
<h2>📈 FRENO FOREX IA V2 - DEMO</h2><p>MODE DEMO | ${new Date().toLocaleTimeString()} | <button onclick="location.reload()">🔄 Actualiser</button></p>
<div id="stats" style="background:#1f6feb;padding:15px;border-radius:12px;font-weight:bold"></div>`;
if(alertes.length==0)html+=`<div style="background:#21262d;padding:15px;border-radius:12px;margin-top:10px">⏳ Aucune alerte forte. On attend.</div>`;
for(let a of alertes)html+=`<div style="background:${a.couleur};color:black;padding:15px;border-radius:12px;margin:10px 0;font-weight:bold">🚨 ALERTE ${a.signal} ${a.pair} - ${a.conf}%<br>Entree: ${a.price.toFixed(4)} | SL: ${a.sl.toFixed(4)} | TP: ${a.tp.toFixed(4)}</div>`;
for(let r of res)html+=`<div style="background:#161b22;padding:15px;border-radius:12px;margin:12px 0;border-left:6px solid ${r.couleur}"><h3>${r.pair} - ${r.price.toFixed(4)}</h3><b style="color:${r.couleur};font-size:22px">${r.signal} ${r.conf}%</b><p>Score: ${r.score}/100 | RSI: ${r.r.toFixed(0)}</p>${r.raisons.map(x=>`<div>• ${x}</div>`).join("")}<p>SL: ${r.sl.toFixed(4)} | TP: ${r.tp.toFixed(4)}</p><button onclick="saveSignal('${r.pair}','${r.signal}',${r.price},${r.sl},${r.tp},${r.conf})" style="background:#00c853;border:0;padding:12px;border-radius:8px;font-weight:bold;width:100%">📝 Enregistrer ce signal en demo</button></div>`;
html+=`<h3>📒 Mon journal demo</h3><div id="journal"></div>
<button onclick="if(confirm('Tout effacer ?')){localStorage.removeItem('freno');render()}" style="background:#d50000;color:white;border:0;padding:10px;border-radius:8px">Effacer le journal</button>
<p style="color:#8b949e">Objectif: 30 signaux en demo avant argent reel.</p>
<script>
function get(){return JSON.parse(localStorage.getItem('freno')||'[]')}
function saveSignal(pair,signal,price,sl,tp,conf){let a=get();a.unshift({pair,signal,price,sl,tp,conf,date:new Date().toLocaleString(),result:'EN COURS'});localStorage.setItem('freno',JSON.stringify(a));render();alert('Signal enregistre !')}
function setResult(i,result){let a=get();a[i].result=result;localStorage.setItem('freno',JSON.stringify(a));render()}
function render(){let a=get(),g=a.filter(x=>x.result=='GAGNE').length,p=a.filter(x=>x.result=='PERDU').length,total=g+p;
let taux=total?Math.round(g/total*100):0,profit=(g*2-p).toFixed(0);
document.getElementById('stats').innerHTML='🏆 Demo: '+a.length+' signaux | ✅ '+g+' gagnes | ❌ '+p+' perdus | Reussite: '+taux+'% | Resultat: '+(profit>=0?'+':'')+profit+'R';
document.getElementById('journal').innerHTML=a.length?a.map((x,i)=>'<div style="background:#161b22;padding:12px;border-radius:10px;margin:8px 0"><b>'+x.pair+' '+x.signal+' '+x.conf+'%</b><br>'+x.date+'<br>Entree '+x.price.toFixed(4)+' | SL '+x.sl.toFixed(4)+' | TP '+x.tp.toFixed(4)+'<br><b>'+x.result+'</b><br><button onclick="setResult('+i+',\\'GAGNE\\')">✅ Gagne</button> <button onclick="setResult('+i+',\\'PERDU\\')">❌ Perdu</button></div>').join(''):'Aucun signal enregistre pour le moment.'}
render();
<\/script></body></html>`;
return new Response(html,{headers:{"content-type":"text/html;charset=UTF-8"}})
}}
