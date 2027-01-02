// Projets : listes partagées entre deux téléphones (Cloudflare Worker + Durable Object).
// La page est servie par wavents.fr/projets/ ; elle se connecte ici en WebSocket.
// Les projets et les prénoms restent ici, jamais dans le dépôt public.
import { DurableObject } from "cloudflare:workers";
// Images de l'ouverture (têtes de photo) : fichier déployé à part, jamais dans le dépôt public.
import perso from "./personnages.txt";

const txt = (v, n) => String(v ?? "").trim().slice(0, n);

export class Listes extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    // k : « theme » ou « projet ». Rien n'est effacé : gone = 1 masque.
    this.sql.exec(`CREATE TABLE IF NOT EXISTS objets (id TEXT PRIMARY KEY, k TEXT NOT NULL, j TEXT NOT NULL, gone INTEGER NOT NULL DEFAULT 0);
      CREATE TABLE IF NOT EXISTS histo (n INTEGER PRIMARY KEY AUTOINCREMENT, id TEXT, j TEXT, le TEXT);`);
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
      if ("fait" in m) n.fait = m.fait ? new Date().toISOString() : "";
      if (!n.titre) throw Error("titre manquant");
      if (!this.lire("theme", n.theme)) throw Error("thème inconnu");
      return this.ecrire(k, n, old);
    }
    if (!old) throw Error("élément inconnu");
    if (m.t === "del" || m.t === "back") this.sql.exec("UPDATE objets SET gone = ? WHERE id = ?", m.t === "del" ? 1 : 0, id);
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
