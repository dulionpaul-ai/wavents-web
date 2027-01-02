// Projets : listes partagées entre deux téléphones (Cloudflare Worker + Durable Object).
// La page est servie par wavents.fr/projets/ ; elle se connecte ici en WebSocket.
// Les projets et les prénoms restent ici, jamais dans le dépôt public.
import { DurableObject } from "cloudflare:workers";
// Images de l'ouverture (têtes de photo) : fichier déployé à part, jamais dans le dépôt public.
import perso from "./personnages.txt";

// Notifications (Web Push) : chiffrement RFC 8291 et signature VAPID, sans dépendance.
const enc = new TextEncoder(), B = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const U = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const colle = (...l) => { const o = new Uint8Array(l.reduce((n, a) => n + a.length, 0)); let i = 0; for (const a of l) { o.set(a, i); i += a.length; } return o; };
const P256 = { name: "ECDH", namedCurve: "P-256" };
async function hkdf(salt, ikm, info, n) {
  const k = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, k, n * 8));
}
export async function chiffrer(sub, texte) {
  const ua = B(sub.p256dh), eph = await crypto.subtle.generateKey(P256, true, ["deriveBits"]);
  const as = new Uint8Array(await crypto.subtle.exportKey("raw", eph.publicKey)), salt = crypto.getRandomValues(new Uint8Array(16));
  const cle = await crypto.subtle.importKey("raw", ua, P256, false, []);
  const commun = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: cle }, eph.privateKey, 256));
  const ikm = await hkdf(B(sub.auth), commun, colle(enc.encode("WebPush: info\0"), ua, as), 32);
  const cek = await crypto.subtle.importKey("raw", await hkdf(salt, ikm, enc.encode("Content-Encoding: aes128gcm\0"), 16), "AES-GCM", false, ["encrypt"]);
  const iv = await hkdf(salt, ikm, enc.encode("Content-Encoding: nonce\0"), 12);
  const corps = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, cek, colle(enc.encode(texte), new Uint8Array([2]))));
  return colle(salt, new Uint8Array([0, 0, 16, 0, as.length]), as, corps);
}
export async function vapid(endpoint, jwk) {
  const j = JSON.parse(jwk), k = await crypto.subtle.importKey("jwk", j, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const t = U(enc.encode('{"typ":"JWT","alg":"ES256"}')) + "." + U(enc.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 43200, sub: "https://wavents.fr/" })));
  const s = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, k, enc.encode(t));
  return `vapid t=${t}.${U(s)}, k=${U(colle(new Uint8Array([4]), B(j.x), B(j.y)))}`;
}
// Seuls les vrais services de notification des navigateurs sont appelés.
const SERVICES = /^https:\/\/(fcm\.googleapis\.com|[a-z0-9.-]+\.push\.apple\.com|[a-z0-9.-]+\.push\.services\.mozilla\.com|[a-z0-9.-]+\.notify\.windows\.com)\//;

// Période d'un projet : { a, b } (mois « 2027-02 »), { an } (« cette année-là ou après »), { d1, d2 } (dates précises) ou rien.
const MOIS = /^20\d\d-(0[1-9]|1[0-2])$/, DATE = /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
export function periode(q) {
  if (!q) return null;
  if (DATE.test(q.d1)) return { d1: q.d1, d2: DATE.test(q.d2) && q.d2 > q.d1 ? q.d2 : "" };
  if (Number.isInteger(q.an) && q.an > 2000 && q.an < 2100) return { an: q.an };
  if (MOIS.test(q.a) && MOIS.test(q.b) && q.a <= q.b) return { a: q.a, b: q.b };
  throw Error("période refusée");
}
const txt = (v, n) => String(v ?? "").trim().slice(0, n);

export class Listes extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    // k : « theme » ou « projet ». Rien n'est effacé : gone = 1 masque.
    this.sql.exec(`CREATE TABLE IF NOT EXISTS objets (id TEXT PRIMARY KEY, k TEXT NOT NULL, j TEXT NOT NULL, gone INTEGER NOT NULL DEFAULT 0);
      CREATE TABLE IF NOT EXISTS histo (n INTEGER PRIMARY KEY AUTOINCREMENT, id TEXT, j TEXT, le TEXT);
      CREATE TABLE IF NOT EXISTS abonnes (endpoint TEXT PRIMARY KEY, qui TEXT NOT NULL, p256dh TEXT NOT NULL, auth TEXT NOT NULL);`);
    if (!this.compte("theme")) ["Voyages", "Envies"].forEach((nom, c) => this.ecrire("theme", { id: "depart-" + c, nom, c }));
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  }
  compte(k) { return this.sql.exec("SELECT COUNT(*) c FROM objets WHERE k = ?", k).one().c; }
  async fetch() {
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    server.send(await this.etat());
    return new Response(null, { status: 101, webSocket: client });
  }
  async etat() {
    const tous = (k) => this.sql.exec("SELECT j FROM objets WHERE k = ? AND gone = 0 ORDER BY rowid", k).toArray().map((r) => JSON.parse(r.j));
    return JSON.stringify({ t: "state", names: (await this.ctx.storage.get("names")) || null, themes: tous("theme"), projets: tous("projet") });
  }
  lire(k, id) {
    const r = this.sql.exec("SELECT j FROM objets WHERE k = ? AND id = ?", k, id).toArray()[0];
    return r && JSON.parse(r.j);
  }
  // L'ancienne version est gardée dans « histo » à chaque changement.
  ecrire(k, o, old) {
    if (old) this.sql.exec("INSERT INTO histo (id, j, le) VALUES (?, ?, ?)", o.id, JSON.stringify(old), new Date().toISOString());
    this.sql.exec("INSERT INTO objets (id, k, j) VALUES (?, ?, ?) ON CONFLICT (id) DO UPDATE SET j = excluded.j", o.id, k, JSON.stringify(o));
  }
  async agir(m) {
    if (m.t === "names") {
      if (await this.ctx.storage.get("names")) throw Error("déjà réglé");
      await this.ctx.storage.put("names", { p: txt(m.p, 30), m: txt(m.m, 30) });
      return;
    }
    if (m.t === "sub") {
      const e = String(m.endpoint ?? ""), c = [m.p256dh, m.auth].map((v) => txt(v, 200));
      if (e.length > 1000 || !SERVICES.test(e) || B(c[0]).length !== 65 || B(c[1]).length !== 16) throw Error("abonnement refusé");
      if (this.sql.exec("SELECT COUNT(*) c FROM abonnes WHERE endpoint <> ?", e).one().c >= 20) throw Error("trop d'appareils");
      this.sql.exec("INSERT OR REPLACE INTO abonnes VALUES (?, ?, ?, ?)", e, m.qui === "m" ? "m" : "p", ...c);
      return true;
    }
    if (m.t === "unsub") { this.sql.exec("DELETE FROM abonnes WHERE endpoint = ?", String(m.endpoint ?? "")); return true; }
    const k = m.k === "theme" ? "theme" : "projet", id = txt(m.id, 60);
    if (!id) throw Error("élément inconnu");
    const old = this.lire(k, id);
    if (m.t === "put") {
      if (!old && this.compte(k) >= (k === "theme" ? 200 : 5000)) throw Error("liste pleine");
      if (k === "theme") {
        const nom = txt(m.nom, 40);
        if (!nom) throw Error("nom manquant");
        return this.ecrire(k, { id, nom, c: old ? old.c : this.compte(k) }, old);
      }
      // Seuls les champs envoyés changent : cocher n'écrase pas un titre modifié ailleurs.
      const o = old || { id, titre: "", note: "", theme: "", fait: "", par: m.par === "m" ? "m" : "p", le: new Date().toISOString() };
      const n = { ...o };
      if ("titre" in m) n.titre = txt(m.titre, 200);
      if ("note" in m) n.note = txt(m.note, 2000);
      if ("img" in m) n.img = txt(m.img, 24);
      if ("theme" in m) n.theme = txt(m.theme, 60);
      if ("non" in m) n.non = m.non ? new Date().toISOString() : ""; // abandonné
      if ("go" in m) n.go = m.go ? new Date().toISOString() : ""; // lancé (« On le fait ! »)
      if ("q" in m) n.q = periode(m.q);
      if ("du" in m) n.du = ["j", "w", "s", "g"].includes(m.du) ? m.du : "";
      if ("dc" in m) n.dc = Math.max(-104, Math.min(104, Math.trunc(Number(m.dc)) || 0)); // rappel décalé, en semaines
      if ("fait" in m) n.fait = m.fait ? new Date().toISOString() : "";
      if (!n.titre) throw Error("titre manquant");
      if (!this.lire("theme", n.theme)) throw Error("thème inconnu");
      this.ecrire(k, n, old);
      if (!old) await this.prevoir({ id, par: n.par, emo: txt(m.emo, 24) });
      return;
    }
    if (!old) throw Error("élément inconnu");
    // « À prévoir » et « Nos mots » : une ligne à la fois, pour que deux téléphones ne s'écrasent pas.
    if ((m.t === "pr" || m.t === "mo") && k === "projet") {
      const pr = m.t === "pr", l = [...(old[m.t] || [])], i = txt(m.i, 60), n = l.findIndex((x) => x.i === i);
      if (!i) throw Error("élément inconnu");
      if (m.del) { if (n < 0) return; l.splice(n, 1); }
      else {
        if (n < 0 && l.length >= (pr ? 60 : 200)) throw Error("liste pleine");
        const o = n < 0 ? (pr ? { i, t: "", q: "", ok: "" } : { i, t: "", par: m.par === "m" ? "m" : "p", le: new Date().toISOString() }) : { ...l[n] };
        if ("t2" in m) o.t = txt(m.t2, pr ? 120 : 1000);
        if (pr && "q" in m) o.q = ["p", "m", "2"].includes(m.q) ? m.q : "";
        if (pr && "ok" in m) o.ok = m.ok ? new Date().toISOString() : "";
        if (!o.t) throw Error("texte manquant");
        if (n < 0) l.push(o); else l[n] = o;
      }
      return this.ecrire(k, { ...old, [m.t]: l }, old);
    }
    if (m.t === "del" || m.t === "back") this.sql.exec("UPDATE objets SET gone = ? WHERE id = ?", m.t === "del" ? 1 : 0, id);
    else throw Error("demande inconnue");
  }
  // Une notification part 30 s après le dernier ajout (2 min au plus) : les idées à la suite sont regroupées.
  async prevoir(i) {
    const f = (await this.ctx.storage.get("file")) || { debut: Date.now(), l: [] };
    f.l.push(i);
    await this.ctx.storage.put("file", f);
    await this.ctx.storage.setAlarm(Math.min(Date.now() + 30000, f.debut + 120000));
  }
  async alarm() {
    const f = await this.ctx.storage.get("file");
    await this.ctx.storage.delete("file");
    const names = (await this.ctx.storage.get("names")) || {};
    for (const par of ["p", "m"]) {
      // Titre relu au dernier moment ; une idée supprimée ou abandonnée entre-temps n'est pas annoncée.
      const idees = (f?.l || []).filter((i) => i.par === par).flatMap((i) => {
        const r = this.sql.exec("SELECT j FROM objets WHERE id = ? AND gone = 0", i.id).toArray()[0], o = r && JSON.parse(r.j);
        return o && !o.non && !o.fait ? [{ id: i.id, titre: o.titre.slice(0, 120), emo: o.img || i.emo }] : [];
      });
      if (!idees.length) continue;
      const texte = JSON.stringify({ par, nom: names[par] || "", n: idees.length, idees: idees.slice(0, 5) });
      for (const a of this.sql.exec("SELECT * FROM abonnes WHERE qui <> ?", par).toArray()) await this.pousser(a, texte);
    }
  }
  async pousser(a, texte) {
    try {
      const r = await fetch(a.endpoint, { method: "POST", body: await chiffrer(a, texte), headers: { Authorization: await vapid(a.endpoint, this.env.VAPID), "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", TTL: "86400", Urgency: "high" } });
      if (r.status === 404 || r.status === 410) this.sql.exec("DELETE FROM abonnes WHERE endpoint = ?", a.endpoint);
      else if (!r.ok) console.log("notification refusée", r.status, (await r.text()).slice(0, 200));
    } catch (e) { console.log("notification en échec", e.message); }
  }
  async webSocketMessage(ws, raw) {
    let m, prive;
    try {
      if (typeof raw !== "string" || raw.length > 20000) throw Error("message refusé");
      m = JSON.parse(raw);
      prive = await this.agir(m);
    } catch (e) {
      ws.send(JSON.stringify({ t: "err", r: m?.r, e: e.message }));
      return;
    }
    const s = prive ? "" : await this.etat();
    if (s) for (const c of this.ctx.getWebSockets()) try { c.send(s); } catch {}
    ws.send(JSON.stringify({ t: "ok", r: m.r }));
  }
  webSocketClose(ws) { try { ws.close(); } catch {} }
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === "/personnages") {
      if (req.headers.get("Origin") !== "https://wavents.fr") return new Response("Refusé", { status: 403 });
      return new Response(perso, { headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "https://wavents.fr", Vary: "Origin", "Cache-Control": "no-cache", "X-Robots-Tag": "noindex" } });
    }
    if (u.pathname !== "/ws") return Response.redirect("https://wavents.fr/projets/", 302);
    if (req.headers.get("Upgrade") !== "websocket") return new Response("WebSocket attendu", { status: 426 });
    if (req.headers.get("Origin") !== "https://wavents.fr") return new Response("Refusé", { status: 403 });
    const c = u.searchParams.get("liste") === "essai" ? "essai" : "nous";
    return env.LISTES.get(env.LISTES.idFromName(c)).fetch(req);
  },
};
