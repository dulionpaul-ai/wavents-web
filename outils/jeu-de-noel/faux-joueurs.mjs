// Faux joueurs pour tester le jeu de Noël (Node 22). Aucune donnée personnelle.
// node faux-joueurs.mjs <salle> [minutes]   : 10 faux joueurs qui répondent seuls
// node faux-joueurs.mjs --etat <salle>      : affiche joueurs et prénoms de la salle
const etat = process.argv[2] == '--etat', salle = (etat ? process.argv[3] : process.argv[2]) || 'maquette';
if (salle == 'famille') { console.log('Jamais dans la salle famille.'); process.exit(1); }
const W = 'wss://jeu-de-noel.dulionpaul.workers.dev/ws?salle=' + encodeURIComponent(salle);
if (etat) {
  const w = new WebSocket(W); w.onopen = () => w.send(JSON.stringify({ t: 'hello', tele: 1 }));
  w.onmessage = (e) => { const m = JSON.parse(e.data); if (m.t == 'state') { console.log('joueurs', m.players.length, 'prénoms', m.guests.length, 'manche', m.r ? m.r.type : 'aucune'); process.exit(); } };
} else {
  for (let i = 0; i < 10; i++) {
    let pid = null, last = '';
    const go = () => { const w = new WebSocket(W);
      w.onopen = () => w.send(JSON.stringify({ t: 'hello', pid, name: pid ? null : 'Testeur ' + (i + 1), col: i * 9 }));
      w.onmessage = (e) => { const m = JSON.parse(e.data); if (m.t != 'state') return; if (m.me) pid = m.me;
        const r = m.r; if (!r || r.step != 'q' || m.oral) return; const k = r.type + r.n + (r.q || ''); if (k == last) return; last = k;
        setTimeout(() => { let msg;
          if (r.type == 'who') msg = r.cands && r.cands.length ? { t: 'vote', target: r.cands[Math.floor(Math.random() * r.cands.length)].id } : { t: 'vote', c: 0 };
          else if (r.kind == 'proche') msg = { t: 'ans', v: Math.round(Math.random() * 200) };
          else if (r.kind == 'txt') msg = { t: 'ans', s: 'un peigne' };
          else if (r.kind == 'multi') msg = { t: 'ans', m: [0, 1] };
          else if (r.kind == 'tete') msg = { t: 'ans', t3: [0, 1, 2] };
          else if (r.type == 'reflexe' || r.type == 'draw') return;
          else msg = { t: 'ans', c: Math.floor(Math.random() * (r.choices || [1, 2, 3, 4]).length) };
          w.send(JSON.stringify(msg)); }, 1500 + Math.random() * 7000); };
      w.onclose = () => setTimeout(go, 2000); };
    go();
  }
  setTimeout(() => process.exit(), Number(process.argv[3] || 30) * 60000);
}
