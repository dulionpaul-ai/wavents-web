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
    return JSON.stringify({ t: "state", names: (await this.ctx.storage.get("names")) || null, films });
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
      return;
    }
    if (!old) throw Error("film inconnu");
    if (m.t === "vote" && KEY(m.k)) this.ecrire({ ...old, ["v" + m.k]: !!m.v }, old);
    else if (m.t === "del" || m.t === "back") this.sql.exec("UPDATE films SET gone = ? WHERE id = ?", m.t === "del" ? 1 : 0, id);
    else throw Error("demande inconnue");
  }
  async webSocketMessage(ws, raw) {
    let m;
    try {
      if (typeof raw !== "string" || raw.length > 20000) throw Error("message refusé");
      m = JSON.parse(raw);
      await this.agir(m);
    } catch (e) {
      ws.send(JSON.stringify({ t: "err", r: m?.r, e: e.message }));
      return;
    }
    const s = await this.etat();
    for (const c of this.ctx.getWebSockets()) try { c.send(s); } catch {}
    ws.send(JSON.stringify({ t: "ok", r: m.r }));
  }
  webSocketClose(ws) { try { ws.close(); } catch {} }
}

// Recherche et fiches TMDB. Le secret TMDB_TOKEN accepte le jeton de lecture ou la clé courte.
async function tmdb(env, chemin, params) {
  const u = new URL("https://api.themoviedb.org/3/" + chemin), t = env.TMDB_TOKEN.trim();
  for (const [k, v] of Object.entries({ language: "fr-FR", ...params })) u.searchParams.set(k, v);
  const court = /^[0-9a-f]{32}$/i.test(t);
  if (court) u.searchParams.set("api_key", t);
  const r = await fetch(u, { headers: { accept: "application/json", ...(court ? {} : { authorization: "Bearer " + t }) } });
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
async function idees(u, env) {
  const g = (k) => u.searchParams.get(k), page = Math.max(1, int(g("page"), 50)), h = Object.hasOwn(HUMEURS, g("humeur")) && HUMEURS[g("humeur")];
  const o = { region: "FR", include_adult: "false", page, sort_by: "popularity.desc", "vote_count.gte": 300 };
  if (g("tri") === "top") Object.assign(o, { sort_by: "vote_average.desc", "vote_count.gte": 2500 });
  if (g("tri") === "cine") Object.assign(o, { "vote_count.gte": 0, with_release_type: "3|2", "release_date.gte": jour(-45), "release_date.lte": jour(0) });
  if (h) Object.assign(o, { with_genres: h[0], without_genres: h[1].replaceAll("|", ",") });
  if (g("court") === "1") Object.assign(o, { "with_runtime.gte": 60, "with_runtime.lte": 119 });
  const d = await tmdb(env, "discover/movie", o);
  return { films: d.results.filter((f) => f.poster_path).map(liste), fin: page >= Math.min(50, d.total_pages) };
}
export async function films(u, env) {
  if (!env.TMDB_TOKEN) return { off: true };
  if (u.pathname === "/idees") return idees(u, env);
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
    if (["/cherche", "/fiche", "/idees", "/proches"].includes(u.pathname)) {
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
