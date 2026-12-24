/**
 * TypeBench Zero-Dependency Node.js Backend
 * Run: node server.js
 * Serves static files + JSON REST API persisted in data/db.json
 */
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3001;
const ROOT = __dirname;
const DB_DIR = path.join(ROOT, "data");
const DB_FILE = path.join(DB_DIR, "db.json");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png"
};

function ensureDb() {
  if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ users: [], results: [] }, null, 2));
  }
}

function readDb() {
  ensureDb();
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  } catch (_) {
    return { users: [], results: [] };
  }
}

function writeDb(data) {
  ensureDb();
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,PATCH,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });
  res.end(JSON.stringify(payload));
}

function parseBody(req) {
  return new Promise((resolve) => {
    let body = "";
    req.on("data", (chunk) => { body += chunk; });
    req.on("end", () => {
      try { resolve(body ? JSON.parse(body) : {}); }
      catch (_) { resolve({}); }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,PATCH,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
    return res.end();
  }

  // API: Health
  if (pathname === "/api/health" && req.method === "GET") {
    return sendJson(res, 200, { ok: true, service: "typebench-backend" });
  }

  // API: Users
  if (pathname === "/api/users" && req.method === "GET") {
    const db = readDb();
    return sendJson(res, 200, db.users);
  }

  if (pathname === "/api/users" && req.method === "POST") {
    const body = await parseBody(req);
    const db = readDb();
    if (!body.name) return sendJson(res, 400, { error: "name required" });

    let user = body.email
      ? db.users.find((u) => u.email && u.email.toLowerCase() === body.email.toLowerCase())
      : db.users.find((u) => u.id === body.id);

    if (user) {
      user.name = body.name;
      if (body.tier) user.tier = body.tier;
      if (typeof body.bestWpm === "number" && body.bestWpm > user.bestWpm) user.bestWpm = body.bestWpm;
      if (typeof body.acc === "number") user.acc = body.acc;
      if (body.avatar !== undefined) user.avatar = body.avatar;
    } else {
      user = {
        id: body.id || "u" + Date.now(),
        name: body.name,
        email: body.email || "",
        tier: body.tier || "free",
        bestWpm: body.bestWpm || 0,
        acc: body.acc || 0,
        avatar: body.avatar || ""
      };
      db.users.push(user);
    }
    writeDb(db);
    return sendJson(res, 200, user);
  }

  if (pathname.startsWith("/api/users/") && req.method === "PATCH") {
    const id = pathname.split("/")[3];
    const body = await parseBody(req);
    const db = readDb();
    const user = db.users.find((u) => u.id === id);
    if (!user) return sendJson(res, 404, { error: "not found" });
    if (body.name) user.name = body.name;
    if (body.tier) user.tier = body.tier;
    if (typeof body.bestWpm === "number" && body.bestWpm > user.bestWpm) user.bestWpm = body.bestWpm;
    if (typeof body.acc === "number") user.acc = body.acc;
    if (body.avatar !== undefined) user.avatar = body.avatar;
    writeDb(db);
    return sendJson(res, 200, user);
  }

  // API: Results / Leaderboard
  if (pathname === "/api/results" && req.method === "GET") {
    const db = readDb();
    return sendJson(res, 200, db.results);
  }

  if (pathname === "/api/results" && req.method === "POST") {
    const body = await parseBody(req);
    const db = readDb();
    const record = {
      userId: body.userId || "guest",
      name: body.name || "Mehmon",
      tier: body.tier || "free",
      wpm: Number(body.wpm) || 0,
      acc: Number(body.acc) || 0,
      ts: body.ts || Date.now()
    };
    db.results.push(record);
    writeDb(db);
    return sendJson(res, 201, record);
  }

  // Static files
  let filePath = path.join(ROOT, pathname === "/" ? "index.html" : pathname);
  if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(ROOT, "index.html");
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  console.log(`TypeBench backend running at http://localhost:${PORT}`);
});
