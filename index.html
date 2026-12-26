<!DOCTYPE html>
<html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>FRENO FOREX IA - DEMO</title></head>
<body style="font-family:Arial;background:#0d1117;color:white;padding:15px;margin:0">
<h2>📈 FRENO FOREX IA - DEMO</h2>
<p><span id="source">Chargement...</span> | <span id="heure"></span></p>
<button onclick="afficher()" style="background:#ffd600;border:0;padding:12px;border-radius:8px;font-weight:bold;width:100%">🔄 Actualiser les prix</button>
<div id="stats" style="background:#1f6feb;padding:15px;border-radius:12px;font-weight:bold;margin-top:12px"></div>
<div id="alertes"></div><div id="paires"></div>
<h3>📒 Mon journal demo</h3><div id="journal"></div>
<button onclick="if(confirm('Tout effacer ?')){localStorage.removeItem('freno');renderJournal()}" style="background:#d50000;color:white;border:0;padding:10px;border-radius:8px">Effacer le journal</button>
<p style="color:#8b949e">Objectif: 30 signaux en demo avant argent reel. Outil d'aide, pas un conseil financier.</p>
<script>
const PAIRS=[["EUR/USD",1.085],["GBP/USD",1.27],["USD/JPY",155],["XAU/USD",2350]];
function ema(d,p){let k=2/(p+1),e=d[0];for(let i=1;i<d.length;i++)e=d[i]*k+e*(1-k);return e}
function rsi(d){let g=0,l=0;for(let i=d.length-14;i<d.length;i++){let x=d[i]-d[i-1];if(x>0)g+=x;else l-=x}return 100-(100/(1+(g/14)/((l/14)||0.0001)))}
function simCandles(pair,base){let seed=0;for(let c of pair+new Date().toISOString().slice(0,13))seed+=c.charCodeAt(0);let rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280};let p=base,a=[];for(let i=0;i<100;i++){let o=p;p*=1+(rnd()-0.495)*0.003;a.push({open:o,high:Math.max(o,p)*1.001,low:Math.min(o,p)*0.999,close:p})}return a}
async function realCandles(pair){
let r=await fetch("/api/prices?symbol="+encodeURIComponent(pair)),j=await r.json();
if(!j.values)throw new Error(j.error||j.message||"Erreur API");
return j.values.map(v=>({open:parseFloat(v.open),high:parseFloat(v.high),low:parseFloat(v.low),close:parseFloat(v.close)})).reverse()}
function atr(c){let trs=[];for(let i=c.length-14;i<c.length;i++){let h=c[i].high,l=c[i].low,pc=c[i-1].close;trs.push(Math.max(h-l,Math.abs(h-pc),Math.abs(l-pc)))}return trs.reduce((a,b)=>a+b,0)/trs.length}
function analyse(pair,c){let d=c.map(x=>x.close),price=d[d.length-1],e20=ema(d,20),e50=ema(d,50),r=rsi(d),macd=ema(d,12)-ema(d,26),score=50,raisons=[];
if(e20>e50){score+=18;raisons.push("Tendance HAUSSIERE (EMA20 au-dessus EMA50)")}else{score-=18;raisons.push("Tendance BAISSIERE (EMA20 sous EMA50)")}
if(r>50&&r<70){score+=12;raisons.push("RSI "+r.toFixed(0)+" acheteur")}else if(r>30&&r<=50){score-=12;raisons.push("RSI "+r.toFixed(0)+" vendeur")}else if(r>=70){score-=8;raisons.push("RSI "+r.toFixed(0)+" surachete, attention")}else{score+=8;raisons.push("RSI "+r.toFixed(0)+" survendu")}
if(macd>0){score+=10;raisons.push("MACD positif")}else{score-=10;raisons.push("MACD negatif")}
let signal=score>=75?"ACHAT":score<=25?"VENTE":score>=60?"ACHAT FAIBLE":score<=40?"VENTE FAIBLE":"ATTENDRE";
let couleur=signal=="ACHAT"?"#00c853":signal=="VENTE"?"#d50000":signal.includes("ACHAT")?"#69f0ae":signal.includes("VENTE")?"#ff8a80":"#ffd600";
let conf=Math.abs(score-50)*2,a=atr(c),achat=signal.includes("ACHAT");
return{pair,price,signal,couleur,score,conf,r,raisons,atr:a,sl:achat?price-a*1.5:price+a*1.5,tp:achat?price+a*3:price-a*3}}
function get(){return JSON.parse(localStorage.getItem('freno')||'[]')}
function saveSignal(pair,signal,price,sl,tp,conf){let a=get();a.unshift({pair,signal,price,sl,tp,conf,date:new Date().toLocaleString(),result:'EN COURS'});localStorage.setItem('freno',JSON.stringify(a));renderJournal();alert('Signal enregistre !')}
function setResult(i,result){let a=get();a[i].result=result;localStorage.setItem('freno',JSON.stringify(a));renderJournal()}
async function askGemini(btn,pair,signal,conf,price,sl,tp,r,raisons){
let box=btn.nextElementSibling;box.innerHTML="🤖 Gemini analyse...";
let prompt="Tu es l'analyste Forex personnel de FRENO, en mode DEMO uniquement, pas argent reel. Tu dois TRANCHER, pas toujours dire attendre. Regles: si confiance >=70% et tendance, RSI et MACD alignes dans le meme sens, decision = ACHETER EN DEMO ou VENDRE EN DEMO selon le signal. Si confiance <50% ou indicateurs contradictoires, decision = ATTENDRE. Si RSI >75 pour un achat ou RSI <25 pour une vente, decision = NE PAS ENTRER. Reponds en francais simple, format exact: 1) DECISION: ... 2) POURQUOI: 2 phrases avec les chiffres. 3) PLAN DEMO: entree, SL, TP donnes. 4) ANNULATION: quel prix ou signal annule l'idee. Ne promets jamais un gain, mais ne refuse pas un bon signal demo par peur. Donnees bougies 1h: Paire "+pair+", prix "+price+", signal calcule "+signal+", confiance "+conf+"%, RSI "+r+", SL "+sl+", TP "+tp+". Raisons: "+raisons+".";
try{
let res=await fetch("/api/gemini",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt})});
let j=await res.json();box.innerHTML="🤖 <b>Gemini:</b><br>"+(j.text||j.error).replace(/\n/g,"<br>");
}catch(e){box.innerHTML="🤖 Erreur Gemini: "+e.message}}
function renderJournal(){let a=get(),g=a.filter(x=>x.result=='GAGNE').length,p=a.filter(x=>x.result=='PERDU').length,total=g+p;
let taux=total?Math.round(g/total*100):0,profit=g*2-p;
document.getElementById('stats').innerHTML='🏆 Demo: '+a.length+' signaux | ✅ '+g+' gagnes | ❌ '+p+' perdus | Reussite: '+taux+'% | Resultat: '+(profit>=0?'+':'')+profit+'R';
document.getElementById('journal').innerHTML=a.length?a.map((x,i)=>'<div style="background:#161b22;padding:12px;border-radius:10px;margin:8px 0"><b>'+x.pair+' '+x.signal+' '+x.conf+'%</b><br>'+x.date+'<br>Entree '+x.price.toFixed(4)+' | SL '+x.sl.toFixed(4)+' | TP '+x.tp.toFixed(4)+'<br><b>'+x.result+'</b><br><button onclick="setResult('+i+',\'GAGNE\')">✅ Gagne</button> <button onclick="setResult('+i+',\'PERDU\')">❌ Perdu</button></div>').join(''):'Aucun signal enregistre pour le moment.'}
async function afficher(){document.getElementById('heure').textContent=new Date().toLocaleTimeString();
document.getElementById('paires').innerHTML="<p>⏳ Chargement des prix...</p>";
let res=[],reel=false,erreur="";
for(let [pair,base] of PAIRS){
try{let c=await realCandles(pair);res.push(analyse(pair,c));reel=true;}
catch(e){erreur=e.message;res.push(analyse(pair,simCandles(pair,base)))}}
document.getElementById('source').innerHTML=reel?"🟢 VRAIS PRIX Twelve Data via Render (1h)":"🟡 PRIX SIMULES - "+erreur;
let alertes=res.filter(r=>r.conf>=50);
document.getElementById('alertes').innerHTML=alertes.length?alertes.map(a=>'<div style="background:'+a.couleur+';color:black;padding:15px;border-radius:12px;margin:10px 0;font-weight:bold">🚨 ALERTE '+a.signal+' '+a.pair+' - '+a.conf+'%<br>Entree: '+a.price.toFixed(4)+' | SL: '+a.sl.toFixed(4)+' | TP: '+a.tp.toFixed(4)+'</div>').join(''):'<div style="background:#21262d;padding:15px;border-radius:12px;margin-top:10px">⏳ Aucune alerte forte. On attend.</div>';
document.getElementById('paires').innerHTML=res.map(r=>'<div style="background:#161b22;padding:15px;border-radius:12px;margin:12px 0;border-left:6px solid '+r.couleur+'"><h3>'+r.pair+' - '+r.price.toFixed(4)+'</h3><b style="color:'+r.couleur+';font-size:22px">'+r.signal+' '+r.conf+'%</b><p>Score: '+r.score+'/100 | RSI: '+r.r.toFixed(0)+' | ATR: '+r.atr.toFixed(4)+'</p>'+r.raisons.map(x=>'<div>• '+x+'</div>').join('')+'<p>SL: '+r.sl.toFixed(4)+' | TP: '+r.tp.toFixed(4)+'</p><button onclick="saveSignal(\''+r.pair+'\',\''+r.signal+'\','+r.price+','+r.sl+','+r.tp+','+r.conf+')" style="background:#00c853;border:0;padding:12px;border-radius:8px;font-weight:bold;width:100%">📝 Enregistrer ce signal en demo</button><button onclick="askGemini(this,\''+r.pair+'\',\''+r.signal+'\','+r.conf+','+r.price.toFixed(4)+','+r.sl.toFixed(4)+','+r.tp.toFixed(4)+','+r.r.toFixed(0)+',\''+r.raisons.join(", ")+'\')" style="background:#7c4dff;color:white;border:0;padding:12px;border-radius:8px;font-weight:bold;width:100%;margin-top:8px">🤖 Demander a Gemini</button><div style="margin-top:10px;color:#cfd8dc"></div></div>').join('');
renderJournal()}
afficher();
</script></body></html>
