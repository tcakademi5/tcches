const express = require('express');
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { WebSocketServer } = require('ws');
const { Chess } = require('chess.js');

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

const PORT = process.env.PORT || 3000;
const USERS_FILE = path.join(__dirname, 'users.json');
const TOURNAMENTS_FILE = path.join(__dirname, 'tournaments.json');

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public', 'tcches-yukle', 'public')));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/vendor', express.static(path.join(process.cwd(), 'node_modules', 'chess.js', 'dist', 'esm')));

// --- Persistent User, Session, Rating & History Storage ---
let users = {}; // key: lowercase username -> { username, salt, hash, rating, wins, losses, draws, solvedPuzzles, tokens, games }
const tokenIndex = new Map(); // token -> lowercase username

function rebuildTokenIndex() {
  tokenIndex.clear();
  for (const [key, u] of Object.entries(users)) {
    if (Array.isArray(u.tokens)) {
      for (const t of u.tokens) tokenIndex.set(t, key);
    }
  }
}

function loadUsers() {
  try {
    if (fs.existsSync(USERS_FILE)) {
      users = JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
    }
  } catch {
    users = {};
  }
  rebuildTokenIndex();
}

function saveUsers() {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to save users.json:', err.message);
  }
}

loadUsers();

function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 32).toString('hex');
}

function getRatingCategory(tcKey) {
  if (tcKey === '1+0') return 'bullet';
  if (tcKey === '3+2' || tcKey === '5+0') return 'blitz';
  if (tcKey === '10+0') return 'rapid';
  return 'classical';
}

function ensureUserRatings(u) {
  const base = Number(u.rating) || 1200;
  if (!u.ratings || typeof u.ratings !== 'object') {
    u.ratings = { bullet: base, blitz: base, rapid: base, classical: base };
  }
  for (const k of ['bullet', 'blitz', 'rapid', 'classical']) {
    if (typeof u.ratings[k] !== 'number' || !Number.isFinite(u.ratings[k])) {
      u.ratings[k] = base;
    }
  }
  return u.ratings;
}

function syncOverallRating(u) {
  const r = ensureUserRatings(u);
  u.rating = Math.round((r.bullet + r.blitz + r.rapid + r.classical) / 4);
  return u.rating;
}

function publicUser(u) {
  const r = ensureUserRatings(u);
  return {
    username: u.username,
    rating: u.rating || 1200,
    ratings: { ...r },
    wins: u.wins || 0,
    losses: u.losses || 0,
    draws: u.draws || 0,
    winStreak: u.winStreak || 0,
    bestStreak: u.bestStreak || 0,
    solvedPuzzles: Array.isArray(u.solvedPuzzles) ? u.solvedPuzzles : [],
  };
}

function issueToken(key) {
  const token = crypto.randomBytes(24).toString('hex');
  const u = users[key];
  if (!Array.isArray(u.tokens)) u.tokens = [];
  u.tokens.push(token);
  if (u.tokens.length > 8) u.tokens = u.tokens.slice(-8);
  tokenIndex.set(token, key);
  saveUsers();
  return token;
}

function getUserByToken(token) {
  if (!token) return null;
  const key = tokenIndex.get(token);
  if (!key || !users[key]) return null;
  return users[key];
}

function getAuthTokenFromReq(req) {
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) return header.slice(7).trim();
  return null;
}

function computeEloDelta(playerRating, opponentRating, score, kFactor = 32) {
  const expected = 1 / (1 + Math.pow(10, (opponentRating - playerRating) / 400));
  return Math.round(kFactor * (score - expected));
}

function recordUserGame(userObj, record) {
  if (!userObj) return;
  if (!Array.isArray(userObj.games)) userObj.games = [];
  userObj.games.unshift(record);
  if (userObj.games.length > 25) userObj.games = userObj.games.slice(0, 25);
}

const BOT_RATINGS = { 1: 800, 2: 1250, 3: 1650 };

// --- REST API ---
app.post('/api/register', (req, res) => {
  const rawName = String(req.body.username || '').trim();
  const password = String(req.body.password || '');

  if (rawName.length < 3 || rawName.length > 20) {
    return res.status(400).json({ error: 'Kullanıcı adı 3 ile 20 karakter arasında olmalı.' });
  }
  if (!/^[a-zA-Z0-9_çğıöşüÇĞİÖŞÜ-]+$/.test(rawName)) {
    return res.status(400).json({ error: 'Kullanıcı adında sadece harf, rakam, _ ve - kullanılabilir (boşluk olamaz).' });
  }
  if (password.length < 4) {
    return res.status(400).json({ error: 'Şifre en az 4 karakter olmalı.' });
  }

  const key = rawName.toLowerCase();
  if (users[key]) {
    return res.status(409).json({ error: 'Bu kullanıcı adı zaten kayıtlı. Giriş yapmayı dene.' });
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const hash = hashPassword(password, salt);

  users[key] = {
    username: rawName,
    salt,
    hash,
    rating: 1200,
    wins: 0,
    losses: 0,
    draws: 0,
    solvedPuzzles: [],
    tokens: [],
    games: [],
  };

  const token = issueToken(key);
  res.json({ token, user: publicUser(users[key]) });
});

// Seamless restore when free-tier host restarts and wipes users.json (only restores if user doesn't exist yet)
app.post('/api/restore-account', (req, res) => {
  const rawName = String(req.body.username || '').trim();
  const password = String(req.body.password || '');
  if (rawName.length < 3 || rawName.length > 20 || password.length < 4) {
    return res.status(400).json({ error: 'Geçersiz hesap bilgisi.' });
  }
  const key = rawName.toLowerCase();
  if (users[key]) {
    if (hashPassword(password, users[key].salt) !== users[key].hash) {
      return res.status(401).json({ error: 'Şifre hatalı.' });
    }
    const token = issueToken(key);
    return res.json({ token, user: publicUser(users[key]) });
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const hash = hashPassword(password, salt);
  const baseR = Math.max(100, Math.min(3500, Number(req.body.rating) || 1200));
  const reqR = req.body.ratings && typeof req.body.ratings === 'object' ? req.body.ratings : null;
  users[key] = {
    username: rawName,
    salt,
    hash,
    rating: baseR,
    ratings: {
      bullet: Math.max(100, Math.min(3500, Number(reqR && reqR.bullet) || baseR)),
      blitz: Math.max(100, Math.min(3500, Number(reqR && reqR.blitz) || baseR)),
      rapid: Math.max(100, Math.min(3500, Number(reqR && reqR.rapid) || baseR)),
      classical: Math.max(100, Math.min(3500, Number(reqR && reqR.classical) || baseR)),
    },
    wins: Number(req.body.wins) || 0,
    losses: Number(req.body.losses) || 0,
    draws: Number(req.body.draws) || 0,
    winStreak: Number(req.body.winStreak) || 0,
    bestStreak: Number(req.body.bestStreak) || 0,
    solvedPuzzles: Array.isArray(req.body.solvedPuzzles) ? req.body.solvedPuzzles : [],
    tokens: [],
    games: Array.isArray(req.body.games) ? req.body.games.slice(0, 25) : [],
  };
  const token = issueToken(key);
  res.json({ token, user: publicUser(users[key]) });
});

app.post('/api/login', (req, res) => {
  const rawName = String(req.body.username || '').trim();
  const password = String(req.body.password || '');
  const key = rawName.toLowerCase();

  const u = users[key];
  if (!u) {
    return res.status(401).json({ error: 'Kullanıcı bulunamadı. Önce kayıt olabilirsin.' });
  }
  if (hashPassword(password, u.salt) !== u.hash) {
    return res.status(401).json({ error: 'Şifre hatalı.' });
  }

  const token = issueToken(key);
  res.json({ token, user: publicUser(u) });
});

app.get('/api/me', (req, res) => {
  const u = getUserByToken(getAuthTokenFromReq(req));
  if (!u) return res.status(401).json({ error: 'Oturum geçersiz.' });
  res.json({ user: publicUser(u) });
});

// +1 / -1 ELO rating delta for waiting-queue math quiz
app.post('/api/rating-delta', (req, res) => {
  const u = getUserByToken(getAuthTokenFromReq(req));
  if (!u) return res.status(401).json({ error: 'Oturum geçersiz.' });
  const rawDelta = Number(req.body.delta);
  const delta = rawDelta > 0 ? 1 : rawDelta < 0 ? -1 : 0;
  if (delta === 0) return res.status(400).json({ error: 'Geçersiz puan değişimi.' });
  const cat = getRatingCategory(req.body.timeControl || '10+0');
  const r = ensureUserRatings(u);
  r[cat] = Math.max(100, r[cat] + delta);
  syncOverallRating(u);
  saveUsers();
  const uKey = u.username.toLowerCase();
  for (const [, info] of clients.entries()) {
    if (info.userKey === uKey) info.rating = u.rating;
  }
  res.json({ rating: u.rating, category: cat, categoryRating: r[cat], ratings: { ...r }, user: publicUser(u) });
});


app.get('/api/leaderboard', (req, res) => {
  const cat = String(req.query.category || 'all').toLowerCase();
  const validCat = ['bullet', 'blitz', 'rapid', 'classical'].includes(cat) ? cat : 'all';
  const list = Object.values(users)
    .map((u) => {
      const r = ensureUserRatings(u);
      const displayRating = validCat === 'all' ? (u.rating || 1200) : r[validCat];
      return {
        username: u.username,
        rating: displayRating,
        ratings: { ...r },
        wins: u.wins || 0,
        losses: u.losses || 0,
        draws: u.draws || 0,
        winStreak: u.winStreak || 0,
        solvedCount: Array.isArray(u.solvedPuzzles) ? u.solvedPuzzles.length : 0,
      };
    })
    .sort((a, b) => b.rating - a.rating || b.wins - a.wins)
    .slice(0, 30);
  res.json({ category: validCat, leaderboard: list });
});

app.get('/api/history', (req, res) => {
  const u = getUserByToken(getAuthTokenFromReq(req));
  if (!u) return res.status(401).json({ error: 'Oturum geçersiz.' });
  res.json({ games: Array.isArray(u.games) ? u.games : [] });
});

// Global Player Search (works across all devices/players)
app.get('/api/users/search', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  const allUsers = Object.values(users);
  const filtered = q
    ? allUsers.filter((u) => u.username.toLowerCase().includes(q))
    : allUsers;
  const list = filtered
    .map((u) => ({
      username: u.username,
      rating: u.rating || 1200,
      wins: u.wins || 0,
      draws: u.draws || 0,
      losses: u.losses || 0,
      totalGames: (u.wins || 0) + (u.draws || 0) + (u.losses || 0),
      solvedCount: Array.isArray(u.solvedPuzzles) ? u.solvedPuzzles.length : 0,
    }))
    .sort((a, b) => {
      if (q) {
        const aStarts = a.username.toLowerCase().startsWith(q) ? 0 : 1;
        const bStarts = b.username.toLowerCase().startsWith(q) ? 0 : 1;
        if (aStarts !== bStarts) return aStarts - bStarts;
      }
      return b.rating - a.rating;
    })
    .slice(0, 25);
  res.json({ users: list });
});

// Public Player Profile (matches, defeated opponents, rating, solved puzzles)
app.get('/api/users/:username', (req, res) => {
  const key = decodeURIComponent(String(req.params.username || '')).trim().toLowerCase();
  const u = users[key];
  if (!u) return res.status(404).json({ error: 'Oyuncu bulunamadı.' });

  const uGames = Array.isArray(u.games) ? u.games : [];
  const defeatedMap = new Map();
  for (const g of uGames) {
    const won = g.winner && g.winner !== 'draw' && g.winner === g.myColor;
    if (won) {
      const opp = g.myColor === 'w' ? g.blackName : g.whiteName;
      if (opp) defeatedMap.set(opp, (defeatedMap.get(opp) || 0) + 1);
    }
  }
  const defeatedOpponents = Array.from(defeatedMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  const r = ensureUserRatings(u);
  res.json({
    profile: {
      username: u.username,
      rating: u.rating || 1200,
      ratings: { ...r },
      wins: u.wins || 0,
      draws: u.draws || 0,
      losses: u.losses || 0,
      winStreak: u.winStreak || 0,
      bestStreak: u.bestStreak || 0,
      totalGames: (u.wins || 0) + (u.draws || 0) + (u.losses || 0),
      solvedCount: Array.isArray(u.solvedPuzzles) ? u.solvedPuzzles.length : 0,
      defeatedOpponents,
      recentGames: uGames.slice(0, 10),
    },
  });
});

// Live Ongoing Games List (for "İzle" / Spectate)
app.get('/api/live-games', (req, res) => {
  const live = [];
  for (const g of games.values()) {
    if (g.over) continue;
    live.push({
      gameId: g.id,
      whiteName: g.whiteName,
      whiteRating: g.whiteRating,
      blackName: g.blackName,
      blackRating: g.blackRating,
      timeControl: g.timeControl,
      moveCount: g.chess.history().length,
      spectatorCount: g.spectators ? g.spectators.size : 0,
      tournamentName: g.tournamentName || null,
    });
  }
  res.json({ games: live });
});

app.post('/api/bot-result', (req, res) => {
  const u = getUserByToken(getAuthTokenFromReq(req));
  if (!u) return res.status(401).json({ error: 'Oturum geçersiz.' });

  const level = Number(req.body.level) || 2;
  const result = req.body.result; // 'win' | 'loss' | 'draw'
  const botRating = BOT_RATINGS[level] || 1250;
  const score = result === 'win' ? 1 : result === 'draw' ? 0.5 : 0;

  const r = ensureUserRatings(u);
  const delta = computeEloDelta(r.rapid, botRating, score);
  r.rapid = Math.max(100, r.rapid + delta);
  syncOverallRating(u);
  if (result === 'win') {
    u.wins = (u.wins || 0) + 1;
    u.winStreak = (u.winStreak || 0) + 1;
    u.bestStreak = Math.max(u.bestStreak || 0, u.winStreak);
  } else if (result === 'loss') {
    u.losses = (u.losses || 0) + 1;
    u.winStreak = 0;
  } else {
    u.draws = (u.draws || 0) + 1;
  }

  if (Array.isArray(req.body.moves) && req.body.moves.length > 0) {
    recordUserGame(u, {
      id: `bot_${Date.now().toString(36)}`,
      date: new Date().toISOString(),
      mode: 'bot',
      whiteName: req.body.whiteName || 'Beyaz',
      blackName: req.body.blackName || 'Siyah',
      whiteRating: req.body.whiteRating || 1200,
      blackRating: req.body.blackRating || 1200,
      winner: req.body.winner || 'draw',
      reason: req.body.reason || 'checkmate',
      myColor: req.body.myColor || 'w',
      ratingDelta: delta,
      moves: req.body.moves,
    });
  }

  saveUsers();
  res.json({ user: publicUser(u), ratingDelta: delta, opponentRating: botRating });
});

app.post('/api/puzzle-solved', (req, res) => {
  const u = getUserByToken(getAuthTokenFromReq(req));
  if (!u) return res.status(401).json({ error: 'Oturum geçersiz.' });

  const puzzleId = Number(req.body.puzzleId);
  if (puzzleId >= 1 && puzzleId <= 400) {
    if (!Array.isArray(u.solvedPuzzles)) u.solvedPuzzles = [];
    if (!u.solvedPuzzles.includes(puzzleId)) {
      u.solvedPuzzles.push(puzzleId);
      saveUsers();
    }
  }
  res.json({ user: publicUser(u) });
});

// --- Tournament System (Swiss & Arena with Buchholz Tie-Breaks) ---
let tournaments = []; // array of tournament objects

function loadTournaments() {
  try {
    if (fs.existsSync(TOURNAMENTS_FILE)) {
      tournaments = JSON.parse(fs.readFileSync(TOURNAMENTS_FILE, 'utf8'));
    }
  } catch {
    tournaments = [];
  }
}

function saveTournaments() {
  try {
    fs.writeFileSync(TOURNAMENTS_FILE, JSON.stringify(tournaments, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to save tournaments.json:', err.message);
  }
}

loadTournaments();

function broadcastTournamentsUpdate() {
  const raw = JSON.stringify({ type: 'tournaments_updated' });
  for (const ws of clients.keys()) {
    if (ws.readyState === 1) ws.send(raw);
  }
}

function getSortedStandings(t) {
  const players = t.players || [];
  const pointsByKey = new Map();
  for (const p of players) pointsByKey.set(p.key, p.points || 0);

  const enriched = players.map((p) => {
    const oppKeys = Array.isArray(p.opponents) ? p.opponents : [];
    const buchholz = oppKeys.reduce((acc, k) => acc + (pointsByKey.get(k) || 0), 0);
    return {
      ...p,
      played: p.played || 0,
      points: p.points || 0,
      wins: p.wins || 0,
      draws: p.draws || 0,
      losses: p.losses || 0,
      missedRounds: p.missedRounds || 0,
      withdrawn: !!p.withdrawn,
      buchholz,
    };
  });

  enriched.sort(
    (a, b) =>
      b.points - a.points ||
      b.buchholz - a.buchholz ||
      b.wins - a.wins ||
      (a.withdrawn ? 1 : 0) - (b.withdrawn ? 1 : 0) ||
      a.missedRounds - b.missedRounds ||
      (b.rating || 1200) - (a.rating || 1200)
  );

  return enriched.map((p, idx) => ({ ...p, rank: idx + 1 }));
}

function pairTournamentRound(t) {
  if (t.status !== 'active') return;
  const standings = getSortedStandings(t);
  const onlineByKey = new Map();
  for (const [ws, info] of clients.entries()) {
    if (ws.readyState === 1 && info.userKey) {
      onlineByKey.set(info.userKey, ws);
    }
  }

  // Mark offline non-withdrawn players as missedRounds (Maça Girmedi)
  const playerMap = new Map(t.players.map((p) => [p.key, p]));
  const available = [];
  for (const s of standings) {
    const raw = playerMap.get(s.key);
    if (!raw || raw.withdrawn) continue;
    if (onlineByKey.has(s.key)) {
      available.push(raw);
    } else {
      raw.missedRounds = (raw.missedRounds || 0) + 1;
    }
  }

  const used = new Set();
  let pairedAny = false;

  for (let i = 0; i < available.length; i++) {
    const pA = available[i];
    if (used.has(pA.key)) continue;
    const prevOpps = new Set(Array.isArray(pA.opponents) ? pA.opponents : []);
    // Prefer an opponent not played yet, else next closest in standings
    let pB = null;
    for (let j = i + 1; j < available.length; j++) {
      if (!used.has(available[j].key) && !prevOpps.has(available[j].key)) {
        pB = available[j];
        break;
      }
    }
    if (!pB) {
      for (let j = i + 1; j < available.length; j++) {
        if (!used.has(available[j].key)) {
          pB = available[j];
          break;
        }
      }
    }
    if (!pB) {
      // Bye point for odd active online player
      pA.points = (pA.points || 0) + 1;
      continue;
    }
    used.add(pA.key);
    used.add(pB.key);
    pairedAny = true;
    const wsA = onlineByKey.get(pA.key);
    const wsB = onlineByKey.get(pB.key);
    removeFromQueue(wsA);
    removeFromQueue(wsB);
    startOnlineGame(
      { ws: wsA, timeControl: t.timeControl },
      { ws: wsB, timeControl: t.timeControl },
      { tournamentId: t.id, tournamentName: t.name, round: t.currentRound }
    );
  }

  if (!pairedAny) {
    t.status = 'finished';
    const top = getSortedStandings(t)[0];
    t.champion = top ? top.username : null;
  }
  saveTournaments();
  broadcastTournamentsUpdate();
}

function handleTournamentGameFinished(game) {
  if (!game.tournamentId) return;
  const t = tournaments.find((x) => x.id === game.tournamentId);
  if (!t || t.status !== 'active') return;

  const wP = t.players.find((p) => p.key === game.whiteUserKey);
  const bP = t.players.find((p) => p.key === game.blackUserKey);

  // Track tournament-wide game statistics
  t.totalGames = (t.totalGames || 0) + 1;
  if (game.winner === 'w') t.whiteWins = (t.whiteWins || 0) + 1;
  else if (game.winner === 'b') t.blackWins = (t.blackWins || 0) + 1;
  else t.drawGames = (t.drawGames || 0) + 1;

  if (wP) {
    wP.played = (wP.played || 0) + 1;
    if (!Array.isArray(wP.opponents)) wP.opponents = [];
    if (!Array.isArray(wP.results)) wP.results = [];
    if (bP) wP.opponents.push(bP.key);
    if (game.winner === 'w') { wP.points = (wP.points || 0) + 2; wP.wins = (wP.wins || 0) + 1; wP.streak = (wP.streak || 0) + 1; wP.results.push('1'); }
    else if (game.winner === 'draw') { wP.points = (wP.points || 0) + 1; wP.draws = (wP.draws || 0) + 1; wP.streak = 0; wP.results.push('½'); }
    else { wP.losses = (wP.losses || 0) + 1; wP.streak = 0; wP.results.push('0'); }
    wP.rating = game.whiteRating;
  }
  if (bP) {
    bP.played = (bP.played || 0) + 1;
    if (!Array.isArray(bP.opponents)) bP.opponents = [];
    if (!Array.isArray(bP.results)) bP.results = [];
    if (wP) bP.opponents.push(wP.key);
    if (game.winner === 'b') { bP.points = (bP.points || 0) + 2; bP.wins = (bP.wins || 0) + 1; bP.streak = (bP.streak || 0) + 1; bP.results.push('1'); }
    else if (game.winner === 'draw') { bP.points = (bP.points || 0) + 1; bP.draws = (bP.draws || 0) + 1; bP.streak = 0; bP.results.push('½'); }
    else { bP.losses = (bP.losses || 0) + 1; bP.streak = 0; bP.results.push('0'); }
    bP.rating = game.blackRating;
  }

  // Check if all active games in this tournament round are finished
  const stillRunning = Array.from(games.values()).some((g) => g.tournamentId === t.id && !g.over);
  if (!stillRunning) {
    if (t.currentRound < t.rounds) {
      t.currentRound++;
      saveTournaments();
      setTimeout(() => pairTournamentRound(t), 2500);
    } else {
      t.status = 'finished';
      const top = getSortedStandings(t)[0];
      t.champion = top ? top.username : null;
      saveTournaments();
    }
  } else {
    saveTournaments();
  }
  broadcastTournamentsUpdate();
}

// Auto-start or auto-cancel scheduled tournaments when startTime arrives
setInterval(() => {
  const now = Date.now();
  let changed = false;
  for (const t of tournaments) {
    if (t.status === 'upcoming' && t.startAt && now >= t.startAt) {
      if (t.players.length >= 2) {
        t.status = 'active';
        t.currentRound = 1;
        pairTournamentRound(t);
      } else {
        t.status = 'cancelled';
        t.cancelReason = 'Yeterli oyuncu katılmadığı için iptal edildi.';
        changed = true;
      }
    }
  }
  if (changed) {
    saveTournaments();
    broadcastTournamentsUpdate();
  }
}, 5000);

app.get('/api/tournaments', (req, res) => {
  const order = { active: 0, upcoming: 1, finished: 2, cancelled: 3 };
  const list = [...tournaments]
    .filter((t) => t.status !== 'cancelled' || Date.now() - (t.startAt || t.createdAt) < 10 * 60 * 1000)
    .sort((a, b) => (order[a.status] ?? 9) - (order[b.status] ?? 9) || (b.createdAt || 0) - (a.createdAt || 0))
    .slice(0, 30)
    .map((t) => ({ ...t, players: getSortedStandings(t) }));
  res.json({ tournaments: list });
});

app.post('/api/tournaments', (req, res) => {
  const u = getUserByToken(getAuthTokenFromReq(req));
  if (!u) return res.status(401).json({ error: 'Turnuva oluşturmak için giriş yapmalısın.' });

  const name = String(req.body.name || '').trim().slice(0, 40);
  if (name.length < 3) return res.status(400).json({ error: 'Turnuva adı en az 3 karakter olmalı.' });

  const format = req.body.format === 'arena' ? 'arena' : 'swiss';
  const timeControl = TIME_CONTROLS[req.body.timeControl] ? req.body.timeControl : '5+0';
  const rounds = Math.max(1, Math.min(9, Number(req.body.rounds) || 3));
  const rated = req.body.rated !== false;
  const startAt = req.body.startAt ? Number(req.body.startAt) : Date.now() + 5 * 60 * 1000;

  const t = {
    id: `t_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    name,
    creator: u.username,
    creatorKey: u.username.toLowerCase(),
    format,
    timeControl,
    rounds,
    currentRound: 0,
    rated,
    startAt,
    createdAt: Date.now(),
    status: 'upcoming', // 'upcoming' | 'active' | 'finished' | 'cancelled'
    champion: null,
    players: [
      { key: u.username.toLowerCase(), username: u.username, rating: u.rating || 1200, points: 0, wins: 0, draws: 0, losses: 0, played: 0, streak: 0 },
    ],
  };

  tournaments.unshift(t);
  if (tournaments.length > 50) tournaments = tournaments.slice(0, 50);
  saveTournaments();
  broadcastTournamentsUpdate();
  res.json({ tournament: t });
});

app.post('/api/tournaments/:id/join', (req, res) => {
  const u = getUserByToken(getAuthTokenFromReq(req));
  if (!u) return res.status(401).json({ error: 'Katılmak için giriş yapmalısın.' });

  const t = tournaments.find((x) => x.id === req.params.id);
  if (!t) return res.status(404).json({ error: 'Turnuva bulunamadı.' });
  if (t.status === 'finished' || t.status === 'cancelled') return res.status(400).json({ error: 'Bu turnuva artık aktif değil.' });

  const key = u.username.toLowerCase();
  const existing = t.players.find((p) => p.key === key);
  if (existing) {
    existing.withdrawn = false;
    saveTournaments();
    broadcastTournamentsUpdate();
  } else {
    t.players.push({ key, username: u.username, rating: u.rating || 1200, points: 0, wins: 0, draws: 0, losses: 0, played: 0, streak: 0, missedRounds: 0, withdrawn: false, opponents: [] });
    saveTournaments();
    broadcastTournamentsUpdate();
  }
  res.json({ tournament: { ...t, players: getSortedStandings(t) } });
});

app.post('/api/tournaments/:id/leave', (req, res) => {
  const u = getUserByToken(getAuthTokenFromReq(req));
  if (!u) return res.status(401).json({ error: 'Oturum geçersiz.' });

  const t = tournaments.find((x) => x.id === req.params.id);
  if (!t) return res.status(404).json({ error: 'Turnuva bulunamadı.' });
  if (t.status === 'finished' || t.status === 'cancelled') {
    return res.status(400).json({ error: 'Bu turnuva zaten sona erdi.' });
  }

  const key = u.username.toLowerCase();
  if (t.status === 'upcoming') {
    t.players = t.players.filter((p) => p.key !== key);
    if (t.players.length === 0) {
      t.status = 'cancelled';
      t.cancelReason = 'Hiç katılımcı kalmadığı için iptal edildi.';
    }
  } else if (t.status === 'active') {
    const p = t.players.find((x) => x.key === key);
    if (p) p.withdrawn = true;
  }
  saveTournaments();
  broadcastTournamentsUpdate();
  res.json({ tournament: { ...t, players: getSortedStandings(t) } });
});

app.post('/api/tournaments/:id/start', (req, res) => {
  const u = getUserByToken(getAuthTokenFromReq(req));
  if (!u) return res.status(401).json({ error: 'Oturum geçersiz.' });

  const t = tournaments.find((x) => x.id === req.params.id);
  if (!t) return res.status(404).json({ error: 'Turnuva bulunamadı.' });
  if (t.status !== 'upcoming') return res.status(400).json({ error: 'Turnuva zaten başladı veya bitti.' });
  if (t.players.length < 2) return res.status(400).json({ error: 'Başlatmak için en az 2 oyuncu katılmalı!' });

  t.status = 'active';
  t.currentRound = 1;
  pairTournamentRound(t);
  res.json({ tournament: { ...t, players: getSortedStandings(t) } });
});

// --- WebSocket Matchmaking, Friend Rooms, Chat & Live Games ---
const clients = new Map(); // ws -> { id, userKey, name, rating, gameId, waiting, roomCode }
const waitingQueue = [];   // { ws, timeControl, joinedAt }
const rooms = new Map();   // code -> { code, hostWs, timeControl, createdAt }
const games = new Map();   // gameId -> GameState

let nextClientNum = 1;
let nextGameNum = 1;

const TIME_CONTROLS = {
  '1+0': { initialMs: 1 * 60 * 1000, incrementMs: 0, label: '1+0 Bullet' },
  '3+2': { initialMs: 3 * 60 * 1000, incrementMs: 2000, label: '3+2 Yıldırım' },
  '5+0': { initialMs: 5 * 60 * 1000, incrementMs: 0, label: '5+0 Yıldırım' },
  '10+0': { initialMs: 10 * 60 * 1000, incrementMs: 0, label: '10+0 Hızlı' },
  '15+10': { initialMs: 15 * 60 * 1000, incrementMs: 10000, label: '15+10 Klasik' },
  'unlimited': { initialMs: 0, incrementMs: 0, label: 'Süresiz' },
};

function send(ws, data) {
  if (ws && ws.readyState === 1) {
    ws.send(JSON.stringify(data));
  }
}

function broadcastStats() {
  const waitingByTc = {};
  for (const item of waitingQueue) {
    waitingByTc[item.timeControl] = (waitingByTc[item.timeControl] || 0) + 1;
  }
  const payload = {
    type: 'stats',
    onlineCount: clients.size,
    waitingCount: waitingQueue.length,
    waitingByTc,
    activeGamesCount: Array.from(games.values()).filter((g) => !g.over).length,
  };
  const raw = JSON.stringify(payload);
  for (const ws of clients.keys()) {
    if (ws.readyState === 1) ws.send(raw);
  }
}

function removeFromQueue(ws) {
  const idx = waitingQueue.findIndex((item) => item.ws === ws);
  if (idx !== -1) {
    waitingQueue.splice(idx, 1);
    const info = clients.get(ws);
    if (info) info.waiting = false;
    return true;
  }
  return false;
}

function removeHostRoom(ws) {
  const info = clients.get(ws);
  if (info && info.roomCode) {
    const r = rooms.get(info.roomCode);
    if (r && r.hostWs === ws) rooms.delete(info.roomCode);
    info.roomCode = null;
    return true;
  }
  return false;
}

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return rooms.has(code) ? generateRoomCode() : code;
}

function ensureClientIdentity(ws, msg) {
  const info = clients.get(ws);
  if (!info) return false;
  if (msg && msg.token) {
    const u = getUserByToken(msg.token);
    if (u) {
      info.userKey = u.username.toLowerCase();
      info.name = u.username;
      info.rating = u.rating || 1200;
      return true;
    }
  }
  if (info.userKey) return true;
  if (msg && msg.username && String(msg.username).trim().length >= 2) {
    const clean = String(msg.username).trim().slice(0, 20);
    const key = clean.toLowerCase();
    if (users[key]) {
      info.userKey = key;
      info.name = users[key].username;
      info.rating = users[key].rating || 1200;
    } else {
      info.name = clean;
      info.rating = 1200;
    }
    return true;
  }
  return true; // Always allow matchmaking even as guest fallback
}

function getGameSnapshot(game) {
  const now = Date.now();
  let whiteMs = game.whiteMs;
  let blackMs = game.blackMs;

  if (!game.over && game.timed && game.started && game.lastTickAt) {
    const elapsed = now - game.lastTickAt;
    if (game.chess.turn() === 'w') whiteMs = Math.max(0, whiteMs - elapsed);
    else blackMs = Math.max(0, blackMs - elapsed);
  }

  return {
    gameId: game.id,
    fen: game.chess.fen(),
    turn: game.chess.turn(),
    history: game.chess.history({ verbose: true }),
    lastMove: game.lastMove,
    timed: game.timed,
    timeControl: game.timeControl,
    whiteMs,
    blackMs,
    whiteName: game.whiteName,
    blackName: game.blackName,
    whiteRating: game.whiteRating,
    blackRating: game.blackRating,
    whiteDelta: game.whiteDelta || 0,
    blackDelta: game.blackDelta || 0,
    over: game.over,
    winner: game.winner,
    reason: game.reason,
    drawOfferBy: game.drawOfferBy,
  };
}

function broadcastGameState(game, eventType = 'game_state') {
  const snapshot = getGameSnapshot(game);
  send(game.whiteWs, { type: eventType, color: 'w', ...snapshot });
  send(game.blackWs, { type: eventType, color: 'b', ...snapshot });
  if (game.spectators && game.spectators.size > 0) {
    const specEvent = eventType === 'game_over' ? 'spectate_over' : 'spectate_state';
    for (const sWs of game.spectators) {
      if (sWs.readyState === 1) send(sWs, { type: specEvent, ...snapshot });
    }
  }
}

function finishGame(game, winner, reason) {
  if (game.over) return;
  game.over = true;
  game.winner = winner;
  game.reason = reason;
  game.drawOfferBy = null;
  if (game.timer) {
    clearInterval(game.timer);
    game.timer = null;
  }
  if (game.disconnectTimers) {
    if (game.disconnectTimers.w) { clearTimeout(game.disconnectTimers.w); game.disconnectTimers.w = null; }
    if (game.disconnectTimers.b) { clearTimeout(game.disconnectTimers.b); game.disconnectTimers.b = null; }
  }

  const wUser = game.whiteUserKey ? users[game.whiteUserKey] : null;
  const bUser = game.blackUserKey ? users[game.blackUserKey] : null;

  const wScore = winner === 'w' ? 1 : winner === 'draw' ? 0.5 : 0;
  const bScore = winner === 'b' ? 1 : winner === 'draw' ? 0.5 : 0;

  const wDelta = computeEloDelta(game.whiteRating, game.blackRating, wScore);
  const bDelta = computeEloDelta(game.blackRating, game.whiteRating, bScore);

  game.whiteDelta = wDelta;
  game.blackDelta = bDelta;

  const sanMoves = game.chess.history();
  const baseRecord = {
    id: game.id,
    date: new Date().toISOString(),
    mode: 'online',
    whiteName: game.whiteName,
    blackName: game.blackName,
    whiteRating: game.whiteRating,
    blackRating: game.blackRating,
    winner,
    reason,
    moves: sanMoves,
  };

  const cat = game.ratingCategory || getRatingCategory(game.timeControl);

  if (wUser && (!bUser || wUser !== bUser)) {
    const wr = ensureUserRatings(wUser);
    wr[cat] = Math.max(100, wr[cat] + wDelta);
    syncOverallRating(wUser);
    if (winner === 'w') {
      wUser.wins = (wUser.wins || 0) + 1;
      wUser.winStreak = (wUser.winStreak || 0) + 1;
      wUser.bestStreak = Math.max(wUser.bestStreak || 0, wUser.winStreak);
    } else if (winner === 'b') {
      wUser.losses = (wUser.losses || 0) + 1;
      wUser.winStreak = 0;
    } else {
      wUser.draws = (wUser.draws || 0) + 1;
    }
    game.whiteRating = wr[cat];
    const wInfo = clients.get(game.whiteWs);
    if (wInfo) wInfo.rating = wUser.rating;
    if (sanMoves.length > 0) recordUserGame(wUser, { ...baseRecord, ratingCategory: cat, myColor: 'w', ratingDelta: wDelta });
  }

  if (bUser && (!wUser || wUser !== bUser)) {
    const br = ensureUserRatings(bUser);
    br[cat] = Math.max(100, br[cat] + bDelta);
    syncOverallRating(bUser);
    if (winner === 'b') {
      bUser.wins = (bUser.wins || 0) + 1;
      bUser.winStreak = (bUser.winStreak || 0) + 1;
      bUser.bestStreak = Math.max(bUser.bestStreak || 0, bUser.winStreak);
    } else if (winner === 'w') {
      bUser.losses = (bUser.losses || 0) + 1;
      bUser.winStreak = 0;
    } else {
      bUser.draws = (bUser.draws || 0) + 1;
    }
    game.blackRating = br[cat];
    const bInfo = clients.get(game.blackWs);
    if (bInfo) bInfo.rating = bUser.rating;
    if (sanMoves.length > 0) recordUserGame(bUser, { ...baseRecord, ratingCategory: cat, myColor: 'b', ratingDelta: bDelta });
  }

  if (wUser || bUser) saveUsers();

  broadcastGameState(game, 'game_over');
  if (wUser) send(game.whiteWs, { type: 'profile_update', user: publicUser(wUser) });
  if (bUser) send(game.blackWs, { type: 'profile_update', user: publicUser(bUser) });
  handleTournamentGameFinished(game);
  broadcastStats();
}

function startOnlineGame(entryA, entryB, tournamentMeta = null) {
  const gameId = `g_${nextGameNum++}_${Date.now().toString(36)}`;
  const tcKey = entryA.timeControl && TIME_CONTROLS[entryA.timeControl] ? entryA.timeControl : '10+0';
  const tc = TIME_CONTROLS[tcKey];

  const flip = Math.random() < 0.5;
  const whiteWs = flip ? entryA.ws : entryB.ws;
  const blackWs = flip ? entryB.ws : entryA.ws;

  const whiteInfo = clients.get(whiteWs);
  const blackInfo = clients.get(blackWs);
  if (!whiteInfo || !blackInfo) return;

  whiteInfo.gameId = gameId;
  whiteInfo.waiting = false;
  whiteInfo.roomCode = null;
  blackInfo.gameId = gameId;
  blackInfo.waiting = false;
  blackInfo.roomCode = null;

  const wUser = whiteInfo.userKey ? users[whiteInfo.userKey] : null;
  const bUser = blackInfo.userKey ? users[blackInfo.userKey] : null;

  const cat = getRatingCategory(tcKey);
  const game = {
    id: gameId,
    chess: new Chess(),
    whiteWs,
    blackWs,
    whiteUserKey: whiteInfo.userKey,
    blackUserKey: blackInfo.userKey,
    whiteName: wUser ? wUser.username : whiteInfo.name,
    blackName: bUser ? bUser.username : blackInfo.name,
    whiteRating: wUser ? ensureUserRatings(wUser)[cat] : whiteInfo.rating,
    blackRating: bUser ? ensureUserRatings(bUser)[cat] : blackInfo.rating,
    ratingCategory: cat,
    whiteDelta: 0,
    blackDelta: 0,
    timeControl: tcKey,
    timed: tc.initialMs > 0,
    whiteMs: tc.initialMs,
    blackMs: tc.initialMs,
    incrementMs: tc.incrementMs,
    started: false,
    lastTickAt: null,
    lastMove: null,
    over: false,
    winner: null,
    reason: null,
    drawOfferBy: null,
    timer: null,
    disconnectTimers: { w: null, b: null },
    spectators: new Set(),
    tournamentId: tournamentMeta ? tournamentMeta.tournamentId : null,
    tournamentName: tournamentMeta ? tournamentMeta.tournamentName : null,
    tournamentRound: tournamentMeta ? tournamentMeta.round : null,
  };

  if (game.timed) {
    game.timer = setInterval(() => {
      if (game.over || !game.started || !game.lastTickAt) return;
      const now = Date.now();
      const elapsed = now - game.lastTickAt;
      if (game.chess.turn() === 'w') {
        if (game.whiteMs - elapsed <= 0) { game.whiteMs = 0; finishGame(game, 'b', 'timeout'); }
      } else {
        if (game.blackMs - elapsed <= 0) { game.blackMs = 0; finishGame(game, 'w', 'timeout'); }
      }
    }, 250);
  }

  games.set(gameId, game);
  broadcastGameState(game, 'game_start');
  broadcastStats();
}

function detachFromActiveGame(ws, reason = 'disconnect') {
  const info = clients.get(ws);
  if (!info || !info.gameId) return;
  const game = games.get(info.gameId);
  info.gameId = null;

  if (!game || game.over) return;
  finishGame(game, game.whiteWs === ws ? 'b' : 'w', reason);
}

function handleDisconnectFromGame(ws) {
  const info = clients.get(ws);
  if (!info || !info.gameId) return;
  const game = games.get(info.gameId);
  info.gameId = null;
  if (!game || game.over) return;

  const color = game.whiteWs === ws ? 'w' : game.blackWs === ws ? 'b' : null;
  if (!color) return;
  const userKey = color === 'w' ? game.whiteUserKey : game.blackUserKey;
  const oppWs = color === 'w' ? game.blackWs : game.whiteWs;
  const oppColor = color === 'w' ? 'b' : 'w';

  // Give logged-in players a 35-second reconnect grace period (prevents instant mobile/Wi-Fi forfeit!)
  if (userKey) {
    if (!game.disconnectTimers) game.disconnectTimers = { w: null, b: null };
    if (game.disconnectTimers[color]) clearTimeout(game.disconnectTimers[color]);
    send(oppWs, { type: 'opponent_disconnected', seconds: 35 });
    game.disconnectTimers[color] = setTimeout(() => {
      if (!game.over) finishGame(game, oppColor, 'disconnect');
    }, 35000);
  } else {
    finishGame(game, oppColor, 'disconnect');
  }
}

function tryReattachActiveGame(ws, info) {
  if (!info || !info.userKey) return false;
  for (const g of games.values()) {
    if (g.over) continue;
    let color = null;
    if (g.whiteUserKey === info.userKey) color = 'w';
    else if (g.blackUserKey === info.userKey) color = 'b';
    if (!color) continue;

    if (color === 'w') g.whiteWs = ws;
    else g.blackWs = ws;
    info.gameId = g.id;
    if (g.disconnectTimers && g.disconnectTimers[color]) {
      clearTimeout(g.disconnectTimers[color]);
      g.disconnectTimers[color] = null;
    }
    const snap = getGameSnapshot(g);
    send(ws, { type: 'game_start', ...snap, color });
    const oppWs = color === 'w' ? g.blackWs : g.whiteWs;
    send(oppWs, { type: 'opponent_reconnected' });
    return true;
  }
  return false;
}

wss.on('connection', (ws) => {
  const clientId = `u_${nextClientNum++}`;
  clients.set(ws, {
    id: clientId,
    userKey: null,
    name: `Oyuncu #${1000 + nextClientNum}`,
    rating: 1200,
    gameId: null,
    waiting: false,
    roomCode: null,
  });

  broadcastStats();

  ws.on('message', (raw) => {
    let msg;
    try { msg = JSON.parse(raw.toString()); } catch { return; }

    const info = clients.get(ws);
    if (!info) return;

    switch (msg.type) {
      case 'auth': {
        const u = getUserByToken(msg.token);
        if (u) {
          info.userKey = u.username.toLowerCase();
          info.name = u.username;
          info.rating = u.rating || 1200;
          send(ws, { type: 'auth_ok', user: publicUser(u) });
          tryReattachActiveGame(ws, info);
        } else {
          send(ws, { type: 'auth_fail' });
        }
        break;
      }

      case 'join_queue': {
        ensureClientIdentity(ws, msg);
        removeHostRoom(ws);

        if (info.gameId) {
          const prevGame = games.get(info.gameId);
          if (prevGame && !prevGame.over) detachFromActiveGame(ws, 'resign');
          else info.gameId = null;
        }
        if (info.waiting) return;

        const tcKey = TIME_CONTROLS[msg.timeControl] ? msg.timeControl : '10+0';

        // Match STRICTLY with a waiting player in the EXACT SAME time control (random pairing when many wait!)
        const matchingIndices = [];
        for (let i = 0; i < waitingQueue.length; i++) {
          const entry = waitingQueue[i];
          if (entry.ws !== ws && entry.ws.readyState === 1 && entry.timeControl === tcKey) {
            matchingIndices.push(i);
          }
        }
        const matchIdx = matchingIndices.length > 0
          ? matchingIndices[Math.floor(Math.random() * matchingIndices.length)]
          : -1;

        if (matchIdx !== -1) {
          const opponent = waitingQueue.splice(matchIdx, 1)[0];
          startOnlineGame(opponent, { ws, timeControl: tcKey });
        } else {
          info.waiting = true;
          waitingQueue.push({ ws, timeControl: tcKey, joinedAt: Date.now() });
          send(ws, { type: 'queue_joined', timeControl: tcKey });
          broadcastStats();
        }
        break;
      }

      case 'leave_queue': {
        if (removeFromQueue(ws)) {
          send(ws, { type: 'queue_left' });
          broadcastStats();
        }
        break;
      }

      case 'create_room': {
        ensureClientIdentity(ws, msg);
        removeFromQueue(ws);
        removeHostRoom(ws);
        if (info.gameId) {
          const prevGame = games.get(info.gameId);
          if (prevGame && !prevGame.over) detachFromActiveGame(ws, 'resign');
          else info.gameId = null;
        }

        const tcKey = TIME_CONTROLS[msg.timeControl] ? msg.timeControl : '10+0';
        const code = generateRoomCode();
        rooms.set(code, { code, hostWs: ws, timeControl: tcKey, createdAt: Date.now() });
        info.roomCode = code;
        send(ws, { type: 'room_created', code, timeControl: tcKey });
        break;
      }

      case 'cancel_room': {
        if (removeHostRoom(ws)) {
          send(ws, { type: 'room_cancelled' });
        }
        break;
      }

      case 'join_room': {
        ensureClientIdentity(ws, msg);
        const code = String(msg.code || '').trim().toUpperCase();
        const room = rooms.get(code);
        if (!room || room.hostWs.readyState !== 1) {
          rooms.delete(code);
          send(ws, { type: 'room_error', error: 'Oda bulunamadı veya süresi doldu.' });
          return;
        }
        if (room.hostWs === ws) {
          send(ws, { type: 'room_error', error: 'Kendi odana kendin katılamazsın. Kodu arkadaşına gönder!' });
          return;
        }
        removeFromQueue(ws);
        removeHostRoom(ws);
        rooms.delete(code);
        startOnlineGame({ ws: room.hostWs, timeControl: room.timeControl }, { ws, timeControl: room.timeControl });
        break;
      }

      case 'chat': {
        if (!info.gameId) return;
        const game = games.get(info.gameId);
        if (!game) return;
        const text = String(msg.text || '').trim().slice(0, 180);
        if (!text) return;
        const color = game.whiteWs === ws ? 'w' : 'b';
        const sender = color === 'w' ? game.whiteName : game.blackName;
        const payload = { type: 'chat', sender, color, text, time: Date.now() };
        send(game.whiteWs, payload);
        send(game.blackWs, payload);
        break;
      }

      case 'move': {
        if (!info.gameId) return;
        const game = games.get(info.gameId);
        if (!game || game.over) return;

        const playerColor = game.whiteWs === ws ? 'w' : game.blackWs === ws ? 'b' : null;
        if (!playerColor || game.chess.turn() !== playerColor) return;

        const now = Date.now();
        if (game.timed && game.started && game.lastTickAt) {
          const elapsed = now - game.lastTickAt;
          if (playerColor === 'w') {
            game.whiteMs = Math.max(0, game.whiteMs - elapsed);
            if (game.whiteMs <= 0) { finishGame(game, 'b', 'timeout'); return; }
          } else {
            game.blackMs = Math.max(0, game.blackMs - elapsed);
            if (game.blackMs <= 0) { finishGame(game, 'w', 'timeout'); return; }
          }
        }

        let moveResult = null;
        try {
          moveResult = game.chess.move({ from: msg.from, to: msg.to, promotion: msg.promotion || 'q' });
        } catch {
          moveResult = null;
        }
        if (!moveResult) {
          send(ws, { type: 'invalid_move', fen: game.chess.fen() });
          return;
        }

        if (game.timed) {
          if (game.started) {
            if (playerColor === 'w') game.whiteMs += game.incrementMs;
            else game.blackMs += game.incrementMs;
          } else {
            game.started = true;
          }
          game.lastTickAt = now;
        }

        game.lastMove = { from: moveResult.from, to: moveResult.to, san: moveResult.san, captured: moveResult.captured, flags: moveResult.flags };
        game.drawOfferBy = null;

        if (game.chess.isGameOver()) {
          if (game.chess.isCheckmate()) finishGame(game, playerColor, 'checkmate');
          else if (game.chess.isStalemate()) finishGame(game, 'draw', 'stalemate');
          else if (game.chess.isThreefoldRepetition()) finishGame(game, 'draw', 'repetition');
          else if (game.chess.isInsufficientMaterial()) finishGame(game, 'draw', 'insufficient');
          else finishGame(game, 'draw', 'draw');
        } else {
          broadcastGameState(game, 'game_state');
        }
        break;
      }

      case 'resign': {
        if (!info.gameId) return;
        const game = games.get(info.gameId);
        if (!game || game.over) return;
        finishGame(game, game.whiteWs === ws ? 'b' : 'w', 'resign');
        break;
      }

      case 'offer_draw': {
        if (!info.gameId) return;
        const game = games.get(info.gameId);
        if (!game || game.over) return;
        const color = game.whiteWs === ws ? 'w' : 'b';
        if (game.drawOfferBy && game.drawOfferBy !== color) finishGame(game, 'draw', 'agreement');
        else { game.drawOfferBy = color; broadcastGameState(game, 'game_state'); }
        break;
      }

      case 'decline_draw': {
        if (!info.gameId) return;
        const game = games.get(info.gameId);
        if (!game || game.over) return;
        game.drawOfferBy = null;
        broadcastGameState(game, 'game_state');
        break;
      }

      case 'leave_game': {
        detachFromActiveGame(ws, 'resign');
        break;
      }

      case 'spectate': {
        // Detach from any previous spectated game
        for (const g of games.values()) {
          if (g.spectators) g.spectators.delete(ws);
        }
        const g = games.get(msg.gameId);
        if (!g) {
          send(ws, { type: 'spectate_error', error: 'Bu maç artık aktif değil.' });
          return;
        }
        if (!g.spectators) g.spectators = new Set();
        g.spectators.add(ws);
        send(ws, { type: g.over ? 'spectate_over' : 'spectate_state', ...getGameSnapshot(g) });
        break;
      }

      case 'unspectate': {
        for (const g of games.values()) {
          if (g.spectators) g.spectators.delete(ws);
        }
        break;
      }
    }
  });

  ws.on('close', () => {
    for (const g of games.values()) {
      if (g.spectators) g.spectators.delete(ws);
    }
    removeFromQueue(ws);
    removeHostRoom(ws);
    handleDisconnectFromGame(ws);
    clients.delete(ws);
    broadcastStats();
  });
});

// Keepalive ping every 25s so mobile networks & Render proxy never drop active matches
setInterval(() => {
  for (const ws of clients.keys()) {
    if (ws.readyState === 1) {
      try { ws.ping(); } catch { /* ignore */ }
    }
  }
}, 25000);

server.listen(PORT, '0.0.0.0', () => {
  console.log(`tcches sunucusu çalışıyor: http://localhost:${PORT}`);
});
