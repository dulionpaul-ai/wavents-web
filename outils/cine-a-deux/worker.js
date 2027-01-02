// Ciné à deux : carnet de films partagé (Cloudflare Worker + Durable Object).
// La page est servie par wavents.fr/cine-a-deux/ ; elle se connecte ici en WebSocket.
// Les films, avis et prénoms restent ici, jamais dans le dépôt public.
import { DurableObject } from "cloudflare:workers";

const txt = (v, n) => String(v ?? "").trim().slice(0, n);
const int = (v, max) => Math.min(max, Math.max(0, parseInt(v, 10) || 0));
const note = (v) => Math.min(10, Math.max(0, Math.round((Number(v) || 0) * 2) / 2));
const avis = (v) => ({ n: note(v?.n), w: txt(v?.w, 2000), f: (Array.isArray(v?.f) ? v.f : []).slice(0, 12).map((x) => txt(x, 30)) });
const image = (v) => (/^\/[\w-]+\.(jpg|png)$/.test(v || "") ? v : "");
// Fiche TMDB enregistrée avec le film (absente pour un film tapé à la main).
const fiche = (x) => ({ tid: int(x.tid, 1e9), po: image(x.po), bd: image(x.bd), res: txt(x.res, 2000), act: txt(x.act, 300), gen: txt(x.gen, 120) });
const KEY = (k) => k === "p" || k === "m";

// --- Notifications (Web Push : RFC 8291 pour le chiffrement, RFC 8292 pour la signature) ---
const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
const oct = (s) => Uint8Array.from(atob(s.replaceAll("-", "+").replaceAll("_", "/")), (c) => c.charCodeAt(0));
const utf = (s) => new TextEncoder().encode(s);
const coller = (...l) => { const r = new Uint8Array(l.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of l) { r.set(x, i); i += x.length; } return r; };
const hkdf = async (sel, ikm, info, n) =>
  new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt: sel, info }, await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]), n * 8));
export async function chiffrer(texte, p256dh, auth, paire, sel = crypto.getRandomValues(new Uint8Array(16))) {
  const EC = { name: "ECDH", namedCurve: "P-256" }, lui = oct(p256dh);
  paire ||= await crypto.subtle.generateKey(EC, true, ["deriveBits"]);
  const moi = new Uint8Array(await crypto.subtle.exportKey("raw", paire.publicKey));
  const commun = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: await crypto.subtle.importKey("raw", lui, EC, false, []) }, paire.privateKey, 256));
  const ikm = await hkdf(oct(auth), commun, coller(utf("WebPush: info\0"), lui, moi), 32);
  const cle = await crypto.subtle.importKey("raw", await hkdf(sel, ikm, utf("Content-Encoding: aes128gcm\0"), 16), "AES-GCM", false, ["encrypt"]);
  const iv = await hkdf(sel, ikm, utf("Content-Encoding: nonce\0"), 12);
  const corps = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, cle, coller(utf(texte), [2])));
  return coller(sel, [0, 0, 16, 0, 65], moi, corps);
}
const ES = { name: "ECDSA", namedCurve: "P-256" };
export async function signer(endpoint, cles) {
  const j = (o) => b64(utf(JSON.stringify(o)));
  const t = j({ typ: "JWT", alg: "ES256" }) + "." + j({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 43200, sub: "https://wavents.fr" });
  const k = await crypto.subtle.importKey("jwk", cles.prive, ES, false, ["sign"]);
  return `vapid t=${t}.${b64(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, k, utf(t)))}, k=${cles.pub}`;
}
// Seuls les services de notification des navigateurs sont acceptés comme destination.
// Chrome donne parfois une adresse en *.google.com (ex. jmt17.google.com) au lieu de fcm.googleapis.com.
export const service = (e) => { try { const u = new URL(e); return u.protocol === "https:" && !u.port && /(^|\.)(fcm\.googleapis\.com|google\.com|samsungosp\.com|push\.apple\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/.test(u.hostname); } catch { return false; } };

export class Carnet extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS films (id TEXT PRIMARY KEY, j TEXT NOT NULL, gone INTEGER NOT NULL DEFAULT 0);
      CREATE TABLE IF NOT EXISTS histo (n INTEGER PRIMARY KEY AUTOINCREMENT, id TEXT, j TEXT, le TEXT);`);
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  }
  async fetch() {
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    server.send(await this.etat());
    return new Response(null, { status: 101, webSocket: client });
  }
  async etat() {
    const films = this.sql.exec("SELECT j FROM films WHERE gone = 0").toArray().map((r) => JSON.parse(r.j));
    return JSON.stringify({ t: "state", names: (await this.ctx.storage.get("names")) || null, films, cle: (await this.cles()).pub });
  }
  // Clés de signature des notifications : créées une fois, gardées ici, jamais dans le dépôt.
  cles() {
    return (this.lesCles ||= this.ctx.blockConcurrencyWhile(async () => {
      let c = await this.ctx.storage.get("vapid");
      if (!c) {
        const k = await crypto.subtle.generateKey(ES, true, ["sign", "verify"]);
        c = { prive: await crypto.subtle.exportKey("jwk", k.privateKey), pub: b64(await crypto.subtle.exportKey("raw", k.publicKey)) };
        await this.ctx.storage.put("vapid", c);
      }
      return c;
    }));
  }
  // Journal des 20 derniers envois (heure, destinataire, service, réponse), sans titre ni adresse : voir « diag ».
  async pousser(abo, message) {
    const statut = await this.poster(abo, message);
    await this.noter(abo.k, new URL(abo.e).hostname, statut);
    return statut;
  }
  async noter(...x) { await this.ctx.storage.put("envois", [...((await this.ctx.storage.get("envois")) || []), [new Date().toISOString(), ...x]].slice(-20)); }
  // Google répond parfois 404 ou 410 à une adresse toute neuve : on réessaie avant de la croire périmée.
  async insister(abo, message) {
    for (const s of [0, 2, 4]) {
      if (s) await new Promise((ok) => setTimeout(ok, s * 1000));
      this.dernier = await this.pousser(abo, message);
      if (this.dernier !== 404 && this.dernier !== 410) return true;
    }
    return false;
  }
  async poster(abo, message) {
    try {
      const r = await fetch(abo.e, {
        method: "POST", body: await chiffrer(JSON.stringify(message), abo.p, abo.a),
        headers: { authorization: await signer(abo.e, await this.cles()), "content-encoding": "aes128gcm", "content-type": "application/octet-stream", ttl: "172800", urgency: "high" },
      });
      if (!r.ok) console.log("notification refusée", r.status, (await r.text()).slice(0, 200));
      return r.status;
    } catch (e) { console.log("notification", e.message); return 0; }
  }
  async oublier(e) { await this.ctx.storage.put("abos", ((await this.ctx.storage.get("abos")) || []).filter((a) => a.e !== e)); }
  // Prévient l'autre quand un film arrive dans « À voir ».
  async prevenir(qui, f) {
    const n = await this.ctx.storage.get("names"), l = (await this.ctx.storage.get("abos")) || [];
    const message = { titre: `${n?.[qui] || "Ciné à deux"} a ajouté un film à voir`, texte: f.t + (f.y ? ` (${f.y})` : ""), image: f.bd, tag: f.id };
    await Promise.all(l.filter((a) => a.k !== qui).map(async (a) => {
      // Une adresse périmée est retirée et retenue : à sa prochaine ouverture, le téléphone en crée une neuve.
      if (await this.insister(a, message)) return;
      await this.oublier(a.e);
      await this.ctx.storage.put("morts", [...((await this.ctx.storage.get("morts")) || []), a.e].slice(-20));
    }));
  }
  lire(id) {
    const r = this.sql.exec("SELECT j FROM films WHERE id = ?", id).toArray()[0];
    return r && JSON.parse(r.j);
  }
  // L'ancienne version est gardée dans « histo » à chaque changement.
  ecrire(f, old) {
    if (old) this.sql.exec("INSERT INTO histo (id, j, le) VALUES (?, ?, ?)", f.id, JSON.stringify(old), new Date().toISOString());
    this.sql.exec("INSERT INTO films (id, j) VALUES (?, ?) ON CONFLICT (id) DO UPDATE SET j = excluded.j", f.id, JSON.stringify(f));
  }
  async agir(m) {
    if (m.t === "names") {
      if (await this.ctx.storage.get("names")) throw Error("déjà réglé");
      await this.ctx.storage.put("names", { p: txt(m.p, 30), m: txt(m.m, 30) });
      return;
    }
    if (m.t === "abo") {
      const a = { k: m.k, e: txt(m.sub?.endpoint, 1000), p: txt(m.sub?.keys?.p256dh, 100), a: txt(m.sub?.keys?.auth, 40) };
      if (!KEY(a.k) || !service(a.e) || oct(a.p).length !== 65 || oct(a.a).length !== 16) {
        let h = "?"; try { h = new URL(a.e).hostname; } catch {}
        await this.noter(a.k, h, "refusé");
        throw Error("abonnement refusé (" + h + ")");
      }
      if (!m.essai && ((await this.ctx.storage.get("morts")) || []).includes(a.e)) throw Error("adresse périmée");
      await this.oublier(a.e);
      await this.ctx.storage.put("abos", [...(await this.ctx.storage.get("abos")), a].slice(-8));
      if (m.essai) {
        const vivant = await this.insister(a, { titre: "C'est activé", texte: "Une notification arrivera ici quand un film sera ajouté à votre liste.", tag: "essai" });
        if (!vivant) { await this.oublier(a.e); throw Error("adresse périmée"); }
        if (this.dernier < 200 || this.dernier > 299) throw Error("le service de notification a répondu " + this.dernier);
      }
      return true;
    }
    if (m.t === "diag") return { abos: ((await this.ctx.storage.get("abos")) || []).map((a) => [a.k, new URL(a.e).hostname]), envois: (await this.ctx.storage.get("envois")) || [] };
    if (m.t === "desabo") { await this.oublier(txt(m.e, 1000)); return true; }
    const id = txt(m.id ?? m.film?.id, 60);
    if (!id) throw Error("film inconnu");
    const old = this.lire(id);
    if (m.t === "put") {
      const x = m.film, t = txt(x.t, 200);
      if (!t) throw Error("titre manquant");
      if (!old && this.sql.exec("SELECT COUNT(*) c FROM films").one().c >= 5000) throw Error("carnet plein");
      const kind = x.kind === "voir" ? "voir" : "vus";
      if (kind === "vus" && !/^\d{4}-\d\d-\d\d$/.test(x.date)) throw Error("date manquante");
      const f = {
        id, kind, t, y: int(x.y, 2100) || "", d: txt(x.d, 120), min: int(x.min, 999), a: txt(x.a, 20), ...fiche("tid" in x ? x : old || {}), lieu: txt(x.lieu, 40),
        date: kind === "vus" ? x.date : "",
        vp: old ? old.vp : !!x.vp, vm: old ? old.vm : !!x.vm,
        p: old ? old.p : avis(), m: old ? old.m : avis(),
      };
      for (const k of ["p", "m"]) if (m.avis?.[k]) f[k] = avis(m.avis[k]);
      this.ecrire(f, old);
      const qui = KEY(m.qui) ? m.qui : f.vp === f.vm ? "" : f.vp ? "p" : "m";
      if (!old && kind === "voir" && qui) this.ctx.waitUntil(this.prevenir(qui, f));
      return;
    }
    if (!old) throw Error("film inconnu");
    if (m.t === "vote" && KEY(m.k)) this.ecrire({ ...old, ["v" + m.k]: !!m.v }, old);
    else if (m.t === "del" || m.t === "back") this.sql.exec("UPDATE films SET gone = ? WHERE id = ?", m.t === "del" ? 1 : 0, id);
    else throw Error("demande inconnue");
  }
  async webSocketMessage(ws, raw) {
    let m, seul;
    try {
      if (typeof raw !== "string" || raw.length > 20000) throw Error("message refusé");
      m = JSON.parse(raw);
      seul = await this.agir(m); // vrai : rien à rediffuser
    } catch (e) {
      ws.send(JSON.stringify({ t: "err", r: m?.r, e: e.message }));
      return;
    }
    if (seul) return ws.send(JSON.stringify({ t: "ok", r: m.r, ...(seul !== true && seul) }));
    const s = await this.etat();
    for (const c of this.ctx.getWebSockets()) try { c.send(s); } catch {}
    ws.send(JSON.stringify({ t: "ok", r: m.r }));
  }
  webSocketClose(ws) { try { ws.close(); } catch {} }
}

// Recherche et fiches TMDB. Le secret TMDB_TOKEN accepte le jeton de lecture ou la clé courte.
async function tmdb(env, chemin, params, garde = 0) {
  const u = new URL("https://api.themoviedb.org/3/" + chemin), t = env.TMDB_TOKEN.trim();
  for (const [k, v] of Object.entries({ language: "fr-FR", ...params })) u.searchParams.set(k, v);
  const court = /^[0-9a-f]{32}$/i.test(t);
  if (court) u.searchParams.set("api_key", t);
  const r = await fetch(u, { headers: { accept: "application/json", ...(court ? {} : { authorization: "Bearer " + t }) }, ...(garde && { cf: { cacheEverything: true, cacheTtl: garde } }) });
  if (!r.ok) throw Error(r.status === 401 ? "clé TMDB refusée" : "TMDB ne répond pas");
  return r.json();
}
// Humeurs du catalogue : [genres TMDB voulus, genres exclus]. Mêmes clés que HUM dans la page.
const HUMEURS = {
  feel: ["35|10751|10402", "27|53|80|10752|18"], triste: ["18", "35|28|53|27|80|878|12"], rire: ["35", "27"], love: ["10749", "27|53"],
  peur: ["27|53|9648", "16"], action: ["28|12", "27"], evasion: ["14|878", "27"],
};
const jour = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
const liste = (f) => ({ tid: f.id, t: f.title, y: int(f.release_date, 2100) || "", po: f.poster_path || "" });
// Vraies durées : le filtre de durée de TMDB compte aussi les versions alternatives (Dune 2 y passe pour un court).
const durees = async (ids, env) => Object.fromEntries(await Promise.all(ids.map(async (id) => [id, (await tmdb(env, "movie/" + id, {}, 2592e3).catch(() => ({}))).runtime || 0])));
const GENRES = { 28: "Action", 12: "Aventure", 16: "Animation", 35: "Comédie", 80: "Crime", 99: "Documentaire", 18: "Drame", 10751: "Familial", 14: "Fantastique", 36: "Histoire", 27: "Horreur", 10402: "Musique", 9648: "Mystère", 10749: "Romance", 878: "Science-Fiction", 10770: "Téléfilm", 53: "Thriller", 10752: "Guerre", 37: "Western" };
const numeros = (u, max) => [...new Set(txt(u.searchParams.get("ids"), 600).split(",").map((x) => int(x, 1e9)).filter(Boolean))].slice(0, max);
async function idees(u, env) {
  const g = (k) => u.searchParams.get(k), page = Math.max(1, int(g("page"), 50)), h = Object.hasOwn(HUMEURS, g("humeur")) && HUMEURS[g("humeur")];
  const o = { region: "FR", include_adult: "false", page, sort_by: "popularity.desc", "vote_count.gte": 300 };
  if (g("tri") === "top") Object.assign(o, { sort_by: "vote_average.desc", "vote_count.gte": 2500 });
  if (g("tri") === "cine") Object.assign(o, { "vote_count.gte": 0, with_release_type: "3|2", "release_date.gte": jour(-45), "release_date.lte": jour(0) });
  if (h) Object.assign(o, { with_genres: h[0], without_genres: h[1].replaceAll("|", ",") });
  if (g("court") === "1") Object.assign(o, { "with_runtime.gte": 60, "with_runtime.lte": 119 });
  const d = await tmdb(env, "discover/movie", o);
  let l = d.results.filter((f) => f.poster_path);
  if (g("court") === "1") { const m = await durees(l.map((f) => f.id), env); l = l.filter((f) => m[f.id] && m[f.id] < 120); }
  return { films: l.map(liste), fin: page >= Math.min(50, d.total_pages) };
}
export async function films(u, env) {
  if (!env.TMDB_TOKEN) return { off: true };
  if (u.pathname === "/idees") return idees(u, env);
  if (u.pathname === "/durees") return { min: await durees(numeros(u, 40), env) };
  // « Pour vous » : films proches de chaque film demandé ; c'est la page qui les classe selon vos notes.
  if (u.pathname === "/pourvous") {
    const l = await Promise.all(numeros(u, 15).map(async (id) => {
      const [a, b] = await Promise.all([1, 2].map((page) => tmdb(env, `movie/${id}/recommendations`, { page }, 86400).catch(() => null)));
      return a && [id, [...a.results, ...(b?.results || [])].filter((f) => f.poster_path && f.vote_count >= 300).map((f) => ({ ...liste(f), v: f.vote_average, c: f.vote_count, gen: f.genre_ids.map((g) => GENRES[g]).filter(Boolean).join(", ") }))];
    }));
    return { proches: Object.fromEntries(l.filter(Boolean)) };
  }
  if (u.pathname === "/proches") {
    const id = "movie/" + int(u.searchParams.get("id"), 1e9);
    let r = (await tmdb(env, id + "/recommendations", {})).results;
    if (r.length < 5) r = r.concat((await tmdb(env, id + "/similar", {})).results);
    return { films: r.filter((f) => f.poster_path).map(liste) };
  }
  if (u.pathname === "/cherche") {
    const q = txt(u.searchParams.get("q"), 100);
    if (q.length < 2) return { films: [] };
    const d = await tmdb(env, "search/movie", { query: q, region: "FR", include_adult: "false" });
    return { films: d.results.slice(0, u.searchParams.get("large") ? 20 : 7).map(liste) };
  }
  const f = await tmdb(env, "movie/" + int(u.searchParams.get("id"), 1e9), { append_to_response: "credits" });
  return {
    film: {
      tid: f.id, t: f.title, y: int(f.release_date, 2100) || "", min: f.runtime || 0, po: f.poster_path || "", bd: f.backdrop_path || "", res: f.overview || "",
      d: f.credits.crew.filter((c) => c.job === "Director").map((c) => c.name).join(", "),
      act: f.credits.cast.slice(0, 5).map((c) => c.name).join(", "), gen: f.genres.map((g) => g.name).join(", "),
    },
  };
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (["/cherche", "/fiche", "/idees", "/proches", "/pourvous", "/durees"].includes(u.pathname)) {
      const site = "https://wavents.fr", rep = (o, status = 200) => Response.json(o, { status, headers: { "access-control-allow-origin": site, vary: "origin" } });
      if (req.headers.get("Origin") !== site) return rep({ e: "refusé" }, 403);
      try { return rep(await films(u, env)); } catch (e) { return rep({ e: e.message }, 502); }
    }
    if (u.pathname !== "/ws") return Response.redirect("https://wavents.fr/cine-a-deux/", 302);
    if (req.headers.get("Upgrade") !== "websocket") return new Response("WebSocket attendu", { status: 426 });
    if (req.headers.get("Origin") !== "https://wavents.fr") return new Response("Refusé", { status: 403 });
    const c = u.searchParams.get("carnet") === "essai" ? "essai" : "nous";
    return env.CARNET.get(env.CARNET.idFromName(c)).fetch(req);
  },
};
