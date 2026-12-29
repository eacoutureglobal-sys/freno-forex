const http = require("http");
const fs = require("fs");
const path = require("path");
const PORT = process.env.PORT || 3000;
const MODELES = ["gemini-flash-lite-latest", "gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-2.5-flash"];
const INTERVALLES_OK = ["15min", "1h", "4h"];
const DUREE_CACHE = { "15min": 5 * 60 * 1000, "1h": 10 * 60 * 1000, "4h": 30 * 60 * 1000 };
const cache = {};
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://" + req.headers.host);
  if (url.pathname === "/api/prices") {
    const symbol = "EUR/USD";
    const interval = url.searchParams.get("interval") || "1h";
    if (!INTERVALLES_OK.includes(interval)) { res.writeHead(400, {"Content-Type":"application/json"}); return res.end(JSON.stringify({error:"Intervalle non autorise"})); }
    const cle = symbol + "_" + interval;
    if (cache[cle] && Date.now() - cache[cle].time < DUREE_CACHE[interval]) {
      res.writeHead(200, {"Content-Type":"application/json"}); return res.end(cache[cle].data);
    }
    const key = process.env.TWELVEDATA_API_KEY;
    if (!key) { res.writeHead(500, {"Content-Type":"application/json"}); return res.end(JSON.stringify({error:"TWELVEDATA_API_KEY manquante sur Render"})); }
    try {
      const api = "https://api.twelvedata.com/time_series?symbol=" + encodeURIComponent(symbol) + "&interval=" + interval + "&outputsize=100&timezone=UTC&apikey=" + key;
      const r = await fetch(api); const j = await r.json();
      if (j.values) cache[cle] = { time: Date.now(), data: JSON.stringify(j) };
      res.writeHead(200, {"Content-Type":"application/json"}); return res.end(JSON.stringify(j));
    } catch (e) { res.writeHead(500, {"Content-Type":"application/json"}); return res.end(JSON.stringify({error:e.message})); }
  }
  if (url.pathname === "/api/gemini" && req.method === "POST") {
    const key = process.env.GEMINI_API_KEY;
    if (!key) { res.writeHead(500, {"Content-Type":"application/json"}); return res.end(JSON.stringify({error:"GEMINI_API_KEY manquante sur Render"})); }
    let body = ""; req.on("data", c => body += c);
    req.on("end", async () => {
      const prompt = JSON.parse(body || "{}").prompt || "";
      let derniereErreur = "";
      for (const modele of MODELES) {
        try {
          const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + modele + ":generateContent?key=" + key, {
            method: "POST", headers: {"Content-Type":"application/json"},
            body: JSON.stringify({contents:[{parts:[{text:prompt}]}]})
          });
          const j = await r.json();
          const text = j.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) { res.writeHead(200, {"Content-Type":"application/json"}); return res.end(JSON.stringify({text, modele})); }
          derniereErreur = modele + " : " + (j.error?.message || "pas de reponse");
        } catch (e) { derniereErreur = modele + " : " + e.message; }
      }
      res.writeHead(500, {"Content-Type":"application/json"});
      res.end(JSON.stringify({error:"Tous les modeles Gemini ont echoue. Derniere erreur: " + derniereErreur}));
    });
    return;
  }
  fs.readFile(path.join(__dirname, "index.html"), (err, data) => {
    if (err) { res.writeHead(500); return res.end("index.html introuvable"); }
    res.writeHead(200, {"Content-Type":"text/html;charset=UTF-8"}); res.end(data);
  });
});
server.listen(PORT, () => console.log("FRENO EUR/USD PRO demarre sur le port " + PORT));
