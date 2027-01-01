// Ciné à deux : carnet de films partagé (Cloudflare Worker + Durable Object).
// La page est servie par wavents.fr/cine-a-deux/ ; elle se connecte ici en WebSocket.
// Les films, avis et prénoms restent ici, jamais dans le dépôt public.
import { DurableObject } from "cloudflare:workers";

const txt = (v, n) => String(v ?? "").trim().slice(0, n);
const int = (v, max) => Math.min(max, Math.max(0, parseInt(v, 10) || 0));
const note = (v) => Math.min(10, Math.max(0, Math.round((Number(v) || 0) * 2) / 2));
const avis = (v) => ({ n: note(v?.n), w: txt(v?.w, 2000), f: (Array.isArray(v?.f) ? v.f : []).slice(0, 12).map((x) => txt(x, 30)) });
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
        id, kind, t, y: int(x.y, 2100) || "", d: txt(x.d, 120), min: int(x.min, 999), a: txt(x.a, 20), lieu: txt(x.lieu, 40),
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

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname !== "/ws") return Response.redirect("https://wavents.fr/cine-a-deux/", 302);
    if (req.headers.get("Upgrade") !== "websocket") return new Response("WebSocket attendu", { status: 426 });
    if (req.headers.get("Origin") !== "https://wavents.fr") return new Response("Refusé", { status: 403 });
    const c = u.searchParams.get("carnet") === "essai" ? "essai" : "nous";
    return env.CARNET.get(env.CARNET.idFromName(c)).fetch(req);
  },
};
