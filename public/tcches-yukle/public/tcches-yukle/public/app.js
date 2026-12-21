import { Chess } from '/vendor/chess.js';
import { PIECE_SVGS, getPieceKey } from './pieces.js';
import { sound } from './sound.js';
import { chooseBotMove, analyzeGame } from './bot.js';
import { PUZZLES } from './puzzles.js';

// --- DOM Elements ---
const authGateEl = document.getElementById('authGate');
const authLogoIconEl = document.getElementById('authLogoIcon');
const tabRegisterEl = document.getElementById('tabRegister');
const tabLoginEl = document.getElementById('tabLogin');
const authFormEl = document.getElementById('authForm');
const authUsernameEl = document.getElementById('authUsername');
const authPasswordEl = document.getElementById('authPassword');
const confirmPassGroupEl = document.getElementById('confirmPassGroup');
const authPasswordConfirmEl = document.getElementById('authPasswordConfirm');
const authErrorEl = document.getElementById('authError');
const authSubmitBtn = document.getElementById('authSubmitBtn');
const authOnlineDotEl = document.getElementById('authOnlineDot');
const authOnlineTextEl = document.getElementById('authOnlineText');

const appShellEl = document.getElementById('appShell');
const brandIconEl = document.getElementById('brandIcon');
const onlineDotEl = document.getElementById('onlineDot');
const onlineCountTextEl = document.getElementById('onlineCountText');
const gamesCountTextEl = document.getElementById('gamesCountText');
const userPillEl = document.getElementById('userPill');
const headerTitleBadgeEl = document.getElementById('headerTitleBadge');
const headerUsernameEl = document.getElementById('headerUsername');
const headerRatingEl = document.getElementById('headerRating');
const headerStreakChipEl = document.getElementById('headerStreakChip');
const homeOverlayEl = document.getElementById('homeOverlay');
const homeRankPillEl = document.getElementById('homeRankPill');
const homeEloPillEl = document.getElementById('homeEloPill');
const homeRatBulletEl = document.getElementById('homeRatBullet');
const homeRatBlitzEl = document.getElementById('homeRatBlitz');
const homeRatRapidEl = document.getElementById('homeRatRapid');
const homeRatClassicalEl = document.getElementById('homeRatClassical');
const lbCatTabsEl = document.getElementById('lbCatTabs');
const quickOnlineBtn = document.getElementById('quickOnlineBtn');
const quickBotBtn = document.getElementById('quickBotBtn');
const quickExtremeBtn = document.getElementById('quickExtremeBtn');
const quickTournBtn = document.getElementById('quickTournBtn');
const watchBtn = document.getElementById('watchBtn');
const tournamentBtn = document.getElementById('tournamentBtn');
const profileSearchBtn = document.getElementById('profileSearchBtn');
const leaderboardBtn = document.getElementById('leaderboardBtn');
const historyBtn = document.getElementById('historyBtn');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const soundToggleBtn = document.getElementById('soundToggleBtn');
const logoutBtn = document.getElementById('logoutBtn');

const navPlayTab = document.getElementById('navPlayTab');
const navPuzzleTab = document.getElementById('navPuzzleTab');
const playPanelEl = document.getElementById('playPanel');
const puzzlePanelEl = document.getElementById('puzzlePanel');

const waitingBadgeEl = document.getElementById('waitingBadge');
const lobbyStatusTextEl = document.getElementById('lobbyStatusText');
const tcSelector = document.getElementById('tcSelector');
const playOnlineBtn = document.getElementById('playOnlineBtn');
const queueBox = document.getElementById('queueBox');
const cancelQueueBtn = document.getElementById('cancelQueueBtn');
const mathWaitScoreEl = document.getElementById('mathWaitScore');
const mathWaitQuestionEl = document.getElementById('mathWaitQuestion');
const mathWaitFormEl = document.getElementById('mathWaitForm');
const mathWaitInputEl = document.getElementById('mathWaitInput');
const mathWaitFeedbackEl = document.getElementById('mathWaitFeedback');

const createRoomBtn = document.getElementById('createRoomBtn');
const roomCodeInput = document.getElementById('roomCodeInput');
const joinRoomBtn = document.getElementById('joinRoomBtn');
const roomCreatedBox = document.getElementById('roomCreatedBox');
const createdRoomCodeEl = document.getElementById('createdRoomCode');
const copyRoomLinkBtn = document.getElementById('copyRoomLinkBtn');
const cancelRoomBtn = document.getElementById('cancelRoomBtn');
const roomErrorTextEl = document.getElementById('roomErrorText');

const botLevelSelector = document.getElementById('botLevelSelector');
const botColorSelector = document.getElementById('botColorSelector');
const playBotBtn = document.getElementById('playBotBtn');

const puzzleProgressTextEl = document.getElementById('puzzleProgressText');
const puzzleProgressFillEl = document.getElementById('puzzleProgressFill');
const puzzleDiffSelector = document.getElementById('puzzleDiffSelector');
const puzzleGridEl = document.getElementById('puzzleGrid');
const puzzleTitleEl = document.getElementById('puzzleTitle');
const puzzleHintEl = document.getElementById('puzzleHint');
const puzzleHintBtn = document.getElementById('puzzleHintBtn');
const puzzleRetryBtn = document.getElementById('puzzleRetryBtn');
const puzzleNextBtn = document.getElementById('puzzleNextBtn');

const statusBannerEl = document.getElementById('statusBanner');
const statusTextEl = document.getElementById('statusText');
const modeTagEl = document.getElementById('modeTag');

const evalBarWrapEl = document.getElementById('evalBarWrap');
const evalFillWhiteEl = document.getElementById('evalFillWhite');
const evalLabelEl = document.getElementById('evalLabel');
const analysisBoxEl = document.getElementById('analysisBox');
const anWhiteAccEl = document.getElementById('anWhiteAcc');
const anBlackAccEl = document.getElementById('anBlackAcc');
const analysisAdviceEl = document.getElementById('analysisAdvice');
const closeAnalysisBtn = document.getElementById('closeAnalysisBtn');

const tournamentModalEl = document.getElementById('tournamentModal');
const closeTournamentBtn = document.getElementById('closeTournamentBtn');
const tournListTab = document.getElementById('tournListTab');
const tournCreateTab = document.getElementById('tournCreateTab');
const tournListView = document.getElementById('tournListView');
const tournDetailView = document.getElementById('tournDetailView');
const tournListBody = document.getElementById('tournListBody');
const tournCreateForm = document.getElementById('tournCreateForm');
const tournNameInput = document.getElementById('tournNameInput');
const tournFormatSelect = document.getElementById('tournFormatSelect');
const tournTcSelect = document.getElementById('tournTcSelect');
const tournRoundsSelect = document.getElementById('tournRoundsSelect');
const tournStartSelect = document.getElementById('tournStartSelect');
const tournErrorEl = document.getElementById('tournError');
const tournSubmitBtn = document.getElementById('tournSubmitBtn');

const profileSearchModalEl = document.getElementById('profileSearchModal');
const closeProfileSearchBtn = document.getElementById('closeProfileSearchBtn');
const profileSearchInput = document.getElementById('profileSearchInput');
const profileSearchResultsEl = document.getElementById('profileSearchResults');
const profileDetailViewEl = document.getElementById('profileDetailView');

const watchModalEl = document.getElementById('watchModal');
const closeWatchBtn = document.getElementById('closeWatchBtn');
const watchBodyEl = document.getElementById('watchBody');

const boardEl = document.getElementById('board');
const arrowLayerEl = document.getElementById('arrowLayer');
const promoOverlayEl = document.getElementById('promoOverlay');
const promoChoicesEl = document.getElementById('promoChoices');

const topPlayerCardEl = document.getElementById('topPlayerCard');
const topSwatchEl = document.getElementById('topSwatch');
const topPlayerNameEl = document.getElementById('topPlayerName');
const topPlayerRatingEl = document.getElementById('topPlayerRating');
const topRatingDeltaEl = document.getElementById('topRatingDelta');
const topCapturedEl = document.getElementById('topCaptured');
const topClockEl = document.getElementById('topClock');

const bottomPlayerCardEl = document.getElementById('bottomPlayerCard');
const bottomSwatchEl = document.getElementById('bottomSwatch');
const bottomPlayerNameEl = document.getElementById('bottomPlayerName');
const bottomPlayerRatingEl = document.getElementById('bottomPlayerRating');
const bottomRatingDeltaEl = document.getElementById('bottomRatingDelta');
const bottomCapturedEl = document.getElementById('bottomCaptured');
const bottomClockEl = document.getElementById('bottomClock');

const tabMovesBtn = document.getElementById('tabMovesBtn');
const tabChatBtn = document.getElementById('tabChatBtn');
const chatUnreadDotEl = document.getElementById('chatUnreadDot');
const movesPaneEl = document.getElementById('movesPane');
const chatPaneEl = document.getElementById('chatPane');
const movesListEl = document.getElementById('movesList');
const replayFirstBtn = document.getElementById('replayFirstBtn');
const replayPrevBtn = document.getElementById('replayPrevBtn');
const replayNextBtn = document.getElementById('replayNextBtn');
const replayLastBtn = document.getElementById('replayLastBtn');
const chatMessagesEl = document.getElementById('chatMessages');
const chatFormEl = document.getElementById('chatForm');
const chatInputEl = document.getElementById('chatInput');

const turnIndicatorEl = document.getElementById('turnIndicator');
const drawOfferBarEl = document.getElementById('drawOfferBar');
const acceptDrawBtn = document.getElementById('acceptDrawBtn');
const declineDrawBtn = document.getElementById('declineDrawBtn');

const flipBoardBtn = document.getElementById('flipBoardBtn');
const drawBtn = document.getElementById('drawBtn');
const resignBtn = document.getElementById('resignBtn');

const leaderboardModalEl = document.getElementById('leaderboardModal');
const leaderboardBodyEl = document.getElementById('leaderboardBody');
const closeLeaderboardBtn = document.getElementById('closeLeaderboardBtn');

const historyModalEl = document.getElementById('historyModal');
const historyBodyEl = document.getElementById('historyBody');
const closeHistoryBtn = document.getElementById('closeHistoryBtn');

brandIconEl.innerHTML = PIECE_SVGS.wN;
authLogoIconEl.innerHTML = PIECE_SVGS.wN;

const API_BASE = location.protocol === 'file:' ? 'http://localhost:3000' : '';
const BOT_RATINGS = { 1: 800, 2: 1250, 3: 1650 };
const THEMES = ['', 'theme-blue', 'theme-green'];
const THEME_NAMES = ['Kahve', 'Mavi', 'Yeşil'];
const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

// --- State ---
const state = {
  authMode: 'login', // default to Giriş Yap (strict!)
  token: localStorage.getItem('tcches_token') || null,
  user: null,
  offlineMode: false,

  ws: null,
  connected: false,
  mode: 'sandbox', // 'sandbox' | 'online' | 'bot' | 'puzzle' | 'review'
  chess: new Chess(),
  startFen: null, // custom start FEN (for puzzles)
  viewPly: null,  // null = live latest position; 0..N = stepping through history
  orientation: 'w',
  myColor: 'w',
  selectedSquare: null,
  legalTargets: [],
  premove: null,         // { from, to } queued while waiting for opponent
  premoveSelect: null,   // selected own piece square for premove
  premoveTargets: [],    // array of destination squares for premoveSelect
  analysisArrow: null,   // { from, to } purple best-move arrow in AI analysis
  lastMove: null,
  hintSquares: [],
  over: false,
  winner: null,
  reason: null,

  whiteName: 'Beyaz',
  blackName: 'Siyah',
  whiteRating: null,
  blackRating: null,
  whiteDelta: 0,
  blackDelta: 0,

  selectedTC: '10+0',
  waitingInQueue: false,
  activeRoomCode: null,
  pendingInviteRoom: new URLSearchParams(location.search).get('oda') || null,
  pendingInviteTournament: new URLSearchParams(location.search).get('turnuva') || null,
  onlineTimed: false,
  whiteMs: 0,
  blackMs: 0,
  clockSyncedAt: null,
  drawOfferBy: null,

  sideTab: 'moves', // 'moves' | 'chat'
  chatMessages: [],

  botLevel: 2,
  botColorChoice: 'w',
  botThinking: false,
  botTimerId: null,

  puzzleDiff: 'easy',
  currentPuzzle: null,
  puzzleStep: 0,
  puzzleSolvedCurrent: false,

  pendingPromo: null,
  themeIdx: 0,
  drag: null,

  // AI Game Analysis state
  analysis: null,
  bestMoveSquares: [],

  // Lichess-style Right-Click Arrows & Circles
  arrows: [], // { from, to, color }
  circles: [], // { sq, color }
  rightDragFrom: null,
};

// --- Helpers ---
function getLocalUsers() {
  try { return JSON.parse(localStorage.getItem('tcches_local_users') || '{}'); }
  catch { return {}; }
}
function saveLocalUsers(map) {
  localStorage.setItem('tcches_local_users', JSON.stringify(map));
}
function computeEloDelta(rA, rB, score, k = 32) {
  const exp = 1 / (1 + Math.pow(10, (rB - rA) / 400));
  return Math.round(k * (score - exp));
}
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

// --- Auth ---
function showAuthError(msg) {
  authErrorEl.textContent = msg;
  authErrorEl.classList.add('visible');
}
function clearAuthError() {
  authErrorEl.classList.remove('visible');
}

function setAuthTab(mode) {
  state.authMode = mode;
  clearAuthError();
  tabRegisterEl.classList.toggle('active', mode === 'register');
  tabLoginEl.classList.toggle('active', mode === 'login');
  confirmPassGroupEl.classList.toggle('hidden', mode !== 'register');
  authPasswordConfirmEl.required = mode === 'register';
  authSubmitBtn.textContent = mode === 'register' ? 'Kayıt Ol ve Oyuna Gir' : 'Giriş Yap';
}

tabRegisterEl.addEventListener('click', () => setAuthTab('register'));
tabLoginEl.addEventListener('click', () => setAuthTab('login'));

function enterApp(user, token, offline = false) {
  state.user = user;
  state.token = token;
  state.offlineMode = offline;
  if (token) localStorage.setItem('tcches_token', token);

  authGateEl.classList.add('hidden');
  appShellEl.classList.remove('hidden');

  updateUserHeader();
  state.whiteName = user.username;
  state.whiteRating = user.rating;
  state.blackName = 'Siyah';
  state.blackRating = null;

  if (state.connected && token && !offline) {
    wsSend({ type: 'auth', token });
    tryJoinPendingInvite();
  }

  if (state.pendingInviteTournament) {
    const tid = state.pendingInviteTournament;
    state.pendingInviteTournament = null;
    tournamentModalEl.classList.remove('hidden');
    switchTournTab('list', tid);
  }

  renderPuzzlePanel();
  renderAll();
}

function tryJoinPendingInvite() {
  if (!state.pendingInviteRoom || !state.connected || !state.user) return;
  const code = state.pendingInviteRoom.trim().toUpperCase();
  state.pendingInviteRoom = null;
  if (code.length >= 4) {
    roomCodeInput.value = code;
    wsSend({ type: 'join_room', code, token: state.token, username: state.user.username });
  }
}

function getTitleForRating(rating) {
  const r = Number(rating) || 1200;
  if (r >= 1900) return { code: 'GM', label: '👑 Büyükusta (GM)' };
  if (r >= 1650) return { code: 'IM', label: '🏅 Uluslararası Usta (IM)' };
  if (r >= 1450) return { code: 'FM', label: '🎖️ FIDE Ustası (FM)' };
  if (r >= 1250) return { code: 'CM', label: '🛡️ Usta Adayı (CM)' };
  if (r >= 1100) return { code: 'KLB', label: '⚔️ Kulüp Oyuncusu' };
  return { code: 'ÇRK', label: '🌱 Satranç Çırağı' };
}

function ensureClientRatings(u) {
  const base = Number(u && u.rating) || 1200;
  const r = (u && u.ratings && typeof u.ratings === 'object') ? u.ratings : {};
  return {
    bullet: typeof r.bullet === 'number' ? r.bullet : base,
    blitz: typeof r.blitz === 'number' ? r.blitz : base,
    rapid: typeof r.rapid === 'number' ? r.rapid : base,
    classical: typeof r.classical === 'number' ? r.classical : base,
  };
}

function getRatingCategoryFromTc(tc) {
  if (tc === '1+0') return 'bullet';
  if (tc === '3+2' || tc === '5+0') return 'blitz';
  if (tc === '10+0') return 'rapid';
  return 'classical';
}

function updateUserHeader() {
  if (!state.user) return;
  const rank = getTitleForRating(state.user.rating);
  const r = ensureClientRatings(state.user);
  state.user.ratings = r;
  if (headerTitleBadgeEl) headerTitleBadgeEl.textContent = rank.code;
  headerUsernameEl.textContent = state.user.username;
  headerRatingEl.textContent = state.user.rating;
  if (headerStreakChipEl) {
    const st = state.user.winStreak || 0;
    headerStreakChipEl.textContent = `🔥 ${st}`;
    headerStreakChipEl.classList.toggle('hidden', st < 2);
  }
  if (homeRankPillEl) homeRankPillEl.textContent = rank.label;
  if (homeEloPillEl) homeEloPillEl.textContent = `Genel ELO ${state.user.rating}`;
  if (homeRatBulletEl) homeRatBulletEl.textContent = r.bullet;
  if (homeRatBlitzEl) homeRatBlitzEl.textContent = r.blitz;
  if (homeRatRapidEl) homeRatRapidEl.textContent = r.rapid;
  if (homeRatClassicalEl) homeRatClassicalEl.textContent = r.classical;
  updatePuzzleProgressUI();
}

authFormEl.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearAuthError();

  const username = authUsernameEl.value.trim();
  const password = authPasswordEl.value;

  if (username.length < 3 || username.length > 20) {
    showAuthError('Kullanıcı adı 3 ile 20 karakter arasında olmalı.');
    return;
  }
  if (!/^[a-zA-Z0-9_çğıöşüÇĞİÖŞÜ-]+$/.test(username)) {
    showAuthError('Kullanıcı adında sadece harf, rakam, _ ve - kullanılabilir (boşluk olamaz).');
    return;
  }
  if (password.length < 4) {
    showAuthError('Şifre en az 4 karakter olmalı.');
    return;
  }
  if (state.authMode === 'register' && password !== authPasswordConfirmEl.value) {
    showAuthError('Şifreler birbiriyle eşleşmiyor!');
    return;
  }

  authSubmitBtn.disabled = true;
  const endpoint = state.authMode === 'register' ? '/api/register' : '/api/login';

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (!res.ok) {
      // If login failed with 401 ("Kullanıcı bulunamadı") because Render free host restarted,
      // check if this exact username+password was genuinely registered on this browser before!
      if (state.authMode === 'login' && res.status === 401) {
        const localMap = getLocalUsers();
        const saved = localMap[username.toLowerCase()];
        if (saved && saved.password === password) {
          const restoreRes = await fetch(`${API_BASE}/api/restore-account`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              username: saved.username || username,
              password,
              rating: saved.rating || 1200,
              wins: saved.wins || 0,
              losses: saved.losses || 0,
              draws: saved.draws || 0,
              solvedPuzzles: saved.solvedPuzzles || [],
              games: saved.games || [],
            }),
          });
          const restoreData = await restoreRes.json();
          if (restoreRes.ok) {
            authSubmitBtn.disabled = false;
            enterApp(restoreData.user, restoreData.token, false);
            return;
          }
        }
      }
      showAuthError(data.error || 'İşlem başarısız.');
      authSubmitBtn.disabled = false;
      return;
    }

    // Save verified credentials & profile backup locally so free-tier restarts never wipe your account
    const localMap = getLocalUsers();
    const key = username.toLowerCase();
    localMap[key] = {
      ...(localMap[key] || {}),
      username: data.user.username,
      password,
      rating: data.user.rating,
      wins: data.user.wins,
      losses: data.user.losses,
      draws: data.user.draws,
      solvedPuzzles: data.user.solvedPuzzles || [],
    };
    saveLocalUsers(localMap);

    authSubmitBtn.disabled = false;
    enterApp(data.user, data.token, false);
  } catch {
    // Only allow offline localStorage fallback when opened directly via file:// (standalone Desktop HTML)
    if (location.protocol !== 'file:') {
      showAuthError('Sunucuya bağlanılamadı. Lütfen birkaç saniye sonra tekrar dene.');
      authSubmitBtn.disabled = false;
      return;
    }
    const localMap = getLocalUsers();
    const key = username.toLowerCase();
    if (state.authMode === 'register') {
      if (localMap[key]) {
        showAuthError('Bu kullanıcı adı zaten kayıtlı. Giriş Yap sekmesini kullan.');
        authSubmitBtn.disabled = false;
        return;
      }
      localMap[key] = { username, password, rating: 1200, wins: 0, losses: 0, draws: 0, solvedPuzzles: [], games: [] };
      saveLocalUsers(localMap);
      authSubmitBtn.disabled = false;
      enterApp(localMap[key], `local:${key}`, true);
    } else {
      const u = localMap[key];
      if (!u || u.password !== password) {
        showAuthError('Kullanıcı adı kayıtlı değil veya şifre hatalı. Önce Kayıt Ol!');
        authSubmitBtn.disabled = false;
        return;
      }
      authSubmitBtn.disabled = false;
      enterApp(u, `local:${key}`, true);
    }
  }
});

logoutBtn.addEventListener('click', () => {
  if (state.waitingInQueue) wsSend({ type: 'leave_queue' });
  if (state.activeRoomCode) wsSend({ type: 'cancel_room' });
  if (state.mode === 'online' && !state.over) wsSend({ type: 'leave_game' });
  clearBotTimer();
  localStorage.removeItem('tcches_token');
  state.token = null;
  state.user = null;
  state.mode = 'sandbox';
  state.chess = new Chess();
  state.viewPly = null;
  appShellEl.classList.add('hidden');
  authGateEl.classList.remove('hidden');
  authPasswordEl.value = '';
  clearAuthError();
});

async function tryAutoLogin() {
  if (!state.token) return;
  if (state.token.startsWith('local:')) {
    const key = state.token.slice(6);
    const localMap = getLocalUsers();
    if (localMap[key]) enterApp(localMap[key], state.token, true);
    return;
  }
  try {
    const res = await fetch(`${API_BASE}/api/me`, {
      headers: { Authorization: `Bearer ${state.token}` },
    });
    if (!res.ok) {
      localStorage.removeItem('tcches_token');
      state.token = null;
      return;
    }
    const data = await res.json();
    enterApp(data.user, state.token, false);
  } catch { /* stay on auth gate */ }
}

// --- WebSocket ---
function connectWS() {
  const wsUrl =
    location.protocol === 'file:'
      ? 'ws://localhost:3000'
      : `${location.protocol === 'https:' ? 'wss:' : 'ws:'}//${location.host}`;

  let ws;
  try { ws = new WebSocket(wsUrl); } catch { return; }
  state.ws = ws;

  ws.addEventListener('open', () => {
    state.connected = true;
    onlineDotEl.classList.remove('offline');
    authOnlineDotEl.classList.remove('offline');
    if (state.token && !state.offlineMode) {
      wsSend({ type: 'auth', token: state.token });
    }
    if (state.user) tryJoinPendingInvite();
  });

  ws.addEventListener('message', (event) => {
    let msg;
    try { msg = JSON.parse(event.data); } catch { return; }
    handleServerMessage(msg);
  });

  ws.addEventListener('close', () => {
    state.connected = false;
    onlineDotEl.classList.add('offline');
    authOnlineDotEl.classList.add('offline');
    onlineCountTextEl.textContent = 'Çevrimdışı';
    authOnlineTextEl.textContent = 'Sunucu kapalı (Bot & Bulmaca aktif)';
    setTimeout(connectWS, 2500);
  });
}

function wsSend(obj) {
  if (state.ws && state.ws.readyState === WebSocket.OPEN) {
    state.ws.send(JSON.stringify(obj));
  }
}

function handleServerMessage(msg) {
  switch (msg.type) {
    case 'auth_ok':
      if (msg.user) { state.user = msg.user; updateUserHeader(); }
      break;

    case 'profile_update':
      if (msg.user) { state.user = msg.user; updateUserHeader(); }
      break;

    case 'stats':
      onlineCountTextEl.textContent = `${msg.onlineCount} çevrimiçi`;
      authOnlineTextEl.textContent = `${msg.onlineCount} çevrimiçi`;
      gamesCountTextEl.textContent = `• ${msg.activeGamesCount} oyun`;
      waitingBadgeEl.textContent = `${msg.waitingCount} bekliyor`;
      if (msg.waitingByTc && tcSelector) {
        tcSelector.querySelectorAll('.tc-tile').forEach((tile) => {
          const tc = tile.dataset.tc;
          const cnt = msg.waitingByTc[tc] || 0;
          let dot = tile.querySelector('.tc-wait-dot');
          if (cnt > 0) {
            if (!dot) {
              dot = document.createElement('i');
              dot.className = 'tc-wait-dot';
              tile.querySelector('span')?.appendChild(dot);
            }
            dot.textContent = `${cnt}`;
          } else if (dot) {
            dot.remove();
          }
        });
      }
      if (!state.waitingInQueue && !state.activeRoomCode && state.mode !== 'online') {
        lobbyStatusTextEl.textContent =
          msg.waitingCount > 0 ? `${msg.waitingCount} kişi rakip bekliyor!` : 'Hazır';
      }
      break;

    case 'queue_joined':
      state.waitingInQueue = true;
      state.activeRoomCode = null;
      roomCreatedBox.classList.remove('visible');
      queueBox.classList.add('visible');
      playOnlineBtn.disabled = true;
      lobbyStatusTextEl.textContent = `Sırada (${msg.timeControl})`;
      setStatus('Rakip bekleniyor... Beklerken çarpma soruları çözerek ELO kazanabilirsin!', '');
      startMathWaitQuiz();
      break;

    case 'queue_left':
      state.waitingInQueue = false;
      queueBox.classList.remove('visible');
      if (mathWaitInputEl) mathWaitInputEl.blur();
      playOnlineBtn.disabled = false;
      lobbyStatusTextEl.textContent = 'Hazır';
      if (state.mode === 'sandbox') setStatus('Eşleşme iptal edildi.', '');
      break;

    case 'room_created':
      state.activeRoomCode = msg.code;
      state.waitingInQueue = false;
      queueBox.classList.remove('visible');
      if (mathWaitInputEl) mathWaitInputEl.blur();
      playOnlineBtn.disabled = false;
      roomErrorTextEl.textContent = '';
      createdRoomCodeEl.textContent = msg.code;
      roomCreatedBox.classList.add('visible');
      lobbyStatusTextEl.textContent = `Oda: ${msg.code}`;
      setStatus(`🔗 Özel oda oluşturuldu (${msg.code}). Arkadaşının katılması bekleniyor...`, '');
      break;

    case 'room_cancelled':
      state.activeRoomCode = null;
      roomCreatedBox.classList.remove('visible');
      lobbyStatusTextEl.textContent = 'Hazır';
      setStatus('Özel oda iptal edildi.', '');
      break;

    case 'room_error':
      roomErrorTextEl.textContent = msg.error || 'Odaya katılınamadı.';
      break;

    case 'game_start':
      clearBotTimer();
      switchLeftTab('play');
      state.waitingInQueue = false;
      state.activeRoomCode = null;
      queueBox.classList.remove('visible');
      if (mathWaitInputEl) mathWaitInputEl.blur();
      roomCreatedBox.classList.remove('visible');
      roomErrorTextEl.textContent = '';
      playOnlineBtn.disabled = false;

      state.mode = 'online';
      clearAnalysisUI();
      state.startFen = null;
      state.viewPly = null;
      state.myColor = msg.color;
      state.orientation = msg.color;
      state.selectedSquare = null;
      state.legalTargets = [];
      state.premove = null;
      state.premoveSelect = null;
      state.premoveTargets = [];
      state.hintSquares = [];
      state.chatMessages = [];
      renderChat();

      applyOnlineSnapshot(msg);
      sound.gameStart();
      modeTagEl.textContent = `ÇEVRİMİÇİ • ${msg.timeControl === 'unlimited' ? 'SÜRESİZ' : msg.timeControl}`;
      lobbyStatusTextEl.textContent = 'Maçta';
      updateControls();
      renderAll();
      break;

    case 'game_state': {
      if (state.mode !== 'online') return;
      const prevLen = state.chess.history().length;
      applyOnlineSnapshot(msg);
      state.viewPly = null;
      if (state.chess.history().length > prevLen) playMoveSound(msg.lastMove);
      renderAll();
      tryExecutePremove();
      break;
    }

    case 'opponent_disconnected':
      if (state.mode === 'online' && !state.over) {
        setStatus(`⚠️ Rakibin bağlantısı koptu — ${msg.seconds || 35} sn içinde dönmezse kazanacaksın.`, 'status-draw');
      }
      break;

    case 'opponent_reconnected':
      if (state.mode === 'online' && !state.over) {
        setStatus('✅ Rakip yeniden bağlandı! Maç devam ediyor.', '');
      }
      break;

    case 'game_over':
      if (state.mode !== 'online') return;
      state.premove = null;
      state.premoveSelect = null;
      state.premoveTargets = [];
      applyOnlineSnapshot(msg);
      state.viewPly = null;
      sound.gameEnd();
      lobbyStatusTextEl.textContent = 'Maç bitti';
      saveOnlineGameLocally();
      updateControls();
      renderAll();
      break;

    case 'chat':
      state.chatMessages.push(msg);
      renderChat();
      if (state.sideTab !== 'chat') {
        chatUnreadDotEl.classList.add('visible');
      }
      break;

    case 'tournaments_updated':
      if (!tournamentModalEl.classList.contains('hidden') && !tournListView.classList.contains('hidden')) {
        loadTournamentsList();
      }
      break;

    case 'spectate_state':
    case 'spectate_over': {
      clearBotTimer();
      clearAnalysisUI();
      clearArrows();
      watchModalEl.classList.add('hidden');
      const prevLen = state.mode === 'spectate' ? state.chess.history().length : 0;
      state.mode = 'spectate';
      state.startFen = null;
      state.viewPly = null;
      state.orientation = 'w';
      applyOnlineSnapshot(msg);
      if (state.chess.history().length > prevLen) playMoveSound(msg.lastMove);
      modeTagEl.textContent = `📺 CANLI İZLE • ${msg.timeControl === 'unlimited' ? 'SÜRESİZ' : msg.timeControl}`;
      setStatus(
        msg.over
          ? `📺 Canlı maç sona erdi: ${msg.whiteName} vs ${msg.blackName}`
          : `📺 Canlı izleniyor: ${msg.whiteName} (${msg.whiteRating}) vs ${msg.blackName} (${msg.blackRating})`,
        msg.over ? 'status-draw' : ''
      );
      updateControls();
      renderAll();
      break;
    }

    case 'spectate_error':
      setStatus(msg.error || 'Maç izlenemedi.', 'status-loss');
      break;

    case 'invalid_move':
      if (state.mode === 'online' && msg.fen) {
        state.chess.load(msg.fen);
        renderBoard();
      }
      break;
  }
}

function applyOnlineSnapshot(msg) {
  state.chess = new Chess();
  if (Array.isArray(msg.history) && msg.history.length > 0) {
    for (const m of msg.history) state.chess.move(m.san);
  } else if (msg.fen) {
    state.chess.load(msg.fen);
  }
  state.lastMove = msg.lastMove || null;
  state.onlineTimed = !!msg.timed;
  state.whiteMs = msg.whiteMs || 0;
  state.blackMs = msg.blackMs || 0;
  state.whiteName = msg.whiteName || 'Beyaz';
  state.blackName = msg.blackName || 'Siyah';
  state.whiteRating = msg.whiteRating || 1200;
  state.blackRating = msg.blackRating || 1200;
  state.whiteDelta = msg.whiteDelta || 0;
  state.blackDelta = msg.blackDelta || 0;
  state.over = !!msg.over;
  state.winner = msg.winner || null;
  state.reason = msg.reason || null;
  state.drawOfferBy = msg.drawOfferBy || null;
  state.clockSyncedAt = Date.now();
  state.selectedSquare = null;
  state.legalTargets = [];
}

// --- Friend Rooms Listeners ---
createRoomBtn.addEventListener('click', () => {
  if (!state.connected) {
    roomErrorTextEl.textContent = 'Sunucu bağlantısı yok.';
    return;
  }
  clearBotTimer();
  wsSend({
    type: 'create_room',
    timeControl: state.selectedTC,
    token: state.token,
    username: state.user ? state.user.username : undefined,
  });
});

cancelRoomBtn.addEventListener('click', () => wsSend({ type: 'cancel_room' }));

copyRoomLinkBtn.addEventListener('click', () => {
  if (!state.activeRoomCode) return;
  const link = `${location.protocol === 'file:' ? 'http://localhost:3000' : location.origin}/?oda=${state.activeRoomCode}`;
  navigator.clipboard?.writeText(link).catch(() => {});
  copyRoomLinkBtn.textContent = '✓ Kopyalandı';
  setTimeout(() => (copyRoomLinkBtn.textContent = '📋 Linki Kopyala'), 1500);
});

joinRoomBtn.addEventListener('click', () => {
  const code = roomCodeInput.value.trim().toUpperCase();
  if (code.length < 4) {
    roomErrorTextEl.textContent = 'Geçerli bir oda kodu gir.';
    return;
  }
  if (!state.connected) {
    roomErrorTextEl.textContent = 'Sunucu bağlantısı yok.';
    return;
  }
  roomErrorTextEl.textContent = '';
  clearBotTimer();
  wsSend({
    type: 'join_room',
    code,
    token: state.token,
    username: state.user ? state.user.username : undefined,
  });
});

roomCodeInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') joinRoomBtn.click();
});

// --- Side Tabs (Hamleler / Sohbet) & Chat ---
function switchSideTab(tab) {
  state.sideTab = tab;
  tabMovesBtn.classList.toggle('active', tab === 'moves');
  tabChatBtn.classList.toggle('active', tab === 'chat');
  movesPaneEl.classList.toggle('hidden', tab !== 'moves');
  chatPaneEl.classList.toggle('hidden', tab !== 'chat');
  if (tab === 'chat') {
    chatUnreadDotEl.classList.remove('visible');
    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
  }
}

tabMovesBtn.addEventListener('click', () => switchSideTab('moves'));
tabChatBtn.addEventListener('click', () => switchSideTab('chat'));

function renderChat() {
  if (state.chatMessages.length === 0) {
    chatMessagesEl.innerHTML = '<div class="chat-empty">Çevrimiçi maçlarda rakibinle buradan sohbet edebilirsin.</div>';
    return;
  }
  chatMessagesEl.innerHTML = '';
  for (const m of state.chatMessages) {
    const isMine = state.user && m.sender === state.user.username;
    const div = document.createElement('div');
    div.className = 'chat-msg' + (isMine ? ' mine' : '');
    div.innerHTML = `<div class="chat-msg-sender">${escapeHtml(m.sender)}</div><div>${escapeHtml(m.text)}</div>`;
    chatMessagesEl.appendChild(div);
  }
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}

chatFormEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = chatInputEl.value.trim();
  if (!text) return;
  if (state.mode !== 'online') {
    state.chatMessages.push({ sender: 'Sistem', text: 'Sohbet yalnızca çevrimiçi maçlarda aktiftir.' });
    renderChat();
    chatInputEl.value = '';
    return;
  }
  wsSend({ type: 'chat', text });
  chatInputEl.value = '';
});

// --- Leaderboard Modal (Server + Seamless Offline Fallback) ---
function renderLeaderboardTable(list) {
  if (!list || list.length === 0) {
    leaderboardBodyEl.innerHTML = '<div class="modal-empty">Henüz kayıtlı oyuncu yok.</div>';
    return;
  }
  const rows = list.map((u, i) => {
    const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`;
    const isMe = state.user && u.username.toLowerCase() === state.user.username.toLowerCase();
    return `<tr class="${isMe ? 'me-row' : ''}">
      <td>${medal}</td>
      <td><strong class="clickable-player" data-profile="${escapeHtml(u.username)}">${escapeHtml(u.username)}</strong></td>
      <td class="lb-elo">${u.rating || 1200}</td>
      <td>${u.wins || 0}G / ${u.draws || 0}B / ${u.losses || 0}M</td>
      <td>🧩 ${u.solvedCount ?? (Array.isArray(u.solvedPuzzles) ? u.solvedPuzzles.length : 0)}</td>
    </tr>`;
  }).join('');
  leaderboardBodyEl.innerHTML = `
    <table class="lb-table">
      <thead><tr><th>#</th><th>Oyuncu (Profili gör)</th><th>ELO</th><th>G/B/M</th><th>Bulmaca</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
  leaderboardBodyEl.querySelectorAll('[data-profile]').forEach((el) => {
    el.addEventListener('click', () => {
      leaderboardModalEl.classList.add('hidden');
      openProfileModalAndLoad(el.dataset.profile);
    });
  });
}

let currentLbCategory = 'all';

async function openLeaderboard(category = currentLbCategory) {
  currentLbCategory = category;
  if (lbCatTabsEl) {
    lbCatTabsEl.querySelectorAll('.lb-cat-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.cat === currentLbCategory);
    });
  }
  leaderboardModalEl.classList.remove('hidden');
  leaderboardBodyEl.innerHTML = '<div class="modal-empty">Yükleniyor...</div>';
  try {
    const res = await fetch(`${API_BASE}/api/leaderboard?category=${encodeURIComponent(currentLbCategory)}`);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    renderLeaderboardTable(data.leaderboard || []);
  } catch {
    // Seamless local fallback so it NEVER shows an error even when offline
    const localMap = getLocalUsers();
    const list = Object.values(localMap).map((u) => {
      const r = ensureClientRatings(u);
      return {
        username: u.username,
        rating: currentLbCategory === 'all' ? (u.rating || 1200) : r[currentLbCategory],
        wins: u.wins || 0,
        draws: u.draws || 0,
        losses: u.losses || 0,
        solvedCount: Array.isArray(u.solvedPuzzles) ? u.solvedPuzzles.length : 0,
      };
    });
    if (state.user && !list.some((x) => x.username.toLowerCase() === state.user.username.toLowerCase())) {
      const r = ensureClientRatings(state.user);
      list.push({
        username: state.user.username,
        rating: currentLbCategory === 'all' ? (state.user.rating || 1200) : r[currentLbCategory],
        wins: state.user.wins || 0,
        draws: state.user.draws || 0,
        losses: state.user.losses || 0,
        solvedCount: Array.isArray(state.user.solvedPuzzles) ? state.user.solvedPuzzles.length : 0,
      });
    }
    list.sort((a, b) => b.rating - a.rating || b.wins - a.wins);
    renderLeaderboardTable(list);
  }
}

if (lbCatTabsEl) {
  lbCatTabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.lb-cat-tab');
    if (!btn) return;
    openLeaderboard(btn.dataset.cat);
  });
}

if (userPillEl) {
  userPillEl.addEventListener('click', () => {
    if (state.user) openProfileModalAndLoad(state.user.username);
  });
}

leaderboardBtn.addEventListener('click', openLeaderboard);
closeLeaderboardBtn.addEventListener('click', () => leaderboardModalEl.classList.add('hidden'));
leaderboardModalEl.addEventListener('click', (e) => { if (e.target === leaderboardModalEl) leaderboardModalEl.classList.add('hidden'); });

// --- Match History Modal & Game Review (Server + Seamless Offline Fallback) ---
function renderHistoryList(games) {
  if (!games || games.length === 0) {
    historyBodyEl.innerHTML = '<div class="modal-empty">Henüz kaydedilmiş maçın yok. Çevrimiçi veya botla bir maç tamamla!</div>';
    return;
  }
  historyBodyEl.innerHTML = '';
  const listEl = document.createElement('div');
  listEl.className = 'history-list';
  for (const g of games) {
    const outcome = g.winner === 'draw' ? 'draw' : g.winner === g.myColor ? 'win' : 'loss';
    const badgeText = outcome === 'win' ? 'G' : outcome === 'loss' ? 'M' : 'B';
    const deltaStr = g.ratingDelta ? ` • ${g.ratingDelta > 0 ? '+' : ''}${g.ratingDelta} ELO` : '';
    const modeStr = g.mode === 'online' ? 'Çevrimiçi' : 'Bot';
    const dateStr = new Date(g.date).toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });

    const item = document.createElement('div');
    item.className = 'history-item';
    item.innerHTML = `
      <div class="history-left">
        <div class="res-pill ${outcome}">${badgeText}</div>
        <div class="history-meta">
          <div class="history-players">${escapeHtml(g.whiteName)} vs ${escapeHtml(g.blackName)}</div>
          <div class="history-sub">${modeStr} • ${g.moves.length} hamle${deltaStr} • ${dateStr}</div>
        </div>
      </div>
      <div style="display:flex;gap:5px;flex-shrink:0;">
        <button type="button" class="mini-btn" data-act="analyze" style="background:#2d4a1e;border-color:#629924;color:#d6ffaa;">🤖 Analiz Et</button>
        <button type="button" class="mini-btn" data-act="review">🔍 İncele</button>
      </div>`;
    item.querySelector('[data-act="review"]').addEventListener('click', () => loadGameForReview(g, false));
    item.querySelector('[data-act="analyze"]').addEventListener('click', () => loadGameForReview(g, true));
    listEl.appendChild(item);
  }
  historyBodyEl.appendChild(listEl);
}

function getLocalHistoryGames() {
  if (!state.user) return [];
  const localMap = getLocalUsers();
  const u = localMap[state.user.username.toLowerCase()];
  return u && Array.isArray(u.games) ? u.games : [];
}

function saveOnlineGameLocally() {
  if (!state.user) return;
  const moves = state.chess.history();
  if (moves.length === 0) return;
  const map = getLocalUsers();
  const key = state.user.username.toLowerCase();
  if (!map[key]) {
    map[key] = { username: state.user.username, rating: state.user.rating || 1200, wins: 0, losses: 0, draws: 0, solvedPuzzles: [], games: [] };
  }
  if (!Array.isArray(map[key].games)) map[key].games = [];
  const myDelta = state.myColor === 'w' ? state.whiteDelta : state.blackDelta;
  map[key].games.unshift({
    id: `onl_${Date.now().toString(36)}`,
    date: new Date().toISOString(),
    mode: 'online',
    whiteName: state.whiteName,
    blackName: state.blackName,
    whiteRating: state.whiteRating || 1200,
    blackRating: state.blackRating || 1200,
    winner: state.winner || 'draw',
    reason: state.reason || 'checkmate',
    myColor: state.myColor,
    ratingDelta: myDelta || 0,
    moves,
  });
  if (map[key].games.length > 30) map[key].games = map[key].games.slice(0, 30);
  saveLocalUsers(map);
}

async function openHistory() {
  historyModalEl.classList.remove('hidden');
  historyBodyEl.innerHTML = '<div class="modal-empty">Yükleniyor...</div>';
  let serverGames = [];
  if (state.token && !state.offlineMode) {
    try {
      const res = await fetch(`${API_BASE}/api/history`, {
        headers: { Authorization: `Bearer ${state.token}` },
      });
      if (res.ok) {
        const data = await res.json();
        serverGames = data.games || [];
      }
    } catch { /* ignore */ }
  }
  const localGames = getLocalHistoryGames();
  // Merge server & local games without duplicates (by move count + names + approx timestamp)
  const merged = [...serverGames];
  for (const lg of localGames) {
    const dup = merged.some(
      (sg) => sg.whiteName === lg.whiteName && sg.blackName === lg.blackName && sg.moves.length === lg.moves.length && Math.abs(new Date(sg.date) - new Date(lg.date)) < 15000
    );
    if (!dup) merged.push(lg);
  }
  merged.sort((a, b) => new Date(b.date) - new Date(a.date));
  renderHistoryList(merged);
}

function loadGameForReview(g, runAI = false) {
  historyModalEl.classList.add('hidden');
  clearBotTimer();
  if (state.waitingInQueue) wsSend({ type: 'leave_queue' });

  state.mode = 'review';
  state.startFen = null;
  state.chess = new Chess();
  for (const san of g.moves) {
    try { state.chess.move(san); } catch { break; }
  }
  state.viewPly = runAI ? 1 : state.chess.history().length;
  state.myColor = g.myColor || 'w';
  state.orientation = state.myColor;
  state.whiteName = g.whiteName;
  state.blackName = g.blackName;
  state.whiteRating = g.whiteRating;
  state.blackRating = g.blackRating;
  state.whiteDelta = 0;
  state.blackDelta = 0;
  state.over = true;
  state.winner = g.winner;
  state.reason = g.reason;
  state.onlineTimed = false;
  state.selectedSquare = null;
  state.legalTargets = [];
  state.hintSquares = [];
  state.bestMoveSquares = [];
  state.analysis = null;

  switchSideTab('moves');

  if (runAI && g.moves.length > 0) {
    modeTagEl.textContent = '🤖 AI ANALİZ';
    setStatus('🤖 Yapay zeka maçını analiz ediyor...', '');
    analysisBoxEl.classList.remove('hidden');
    evalBarWrapEl.classList.remove('hidden');
    analysisAdviceEl.textContent = 'Hamleler inceleniyor...';
    renderAll();

    setTimeout(() => {
      const report = analyzeGame(Chess, g.moves);
      state.analysis = report;
      anWhiteAccEl.textContent = `${report.whiteAccuracy}%`;
      anBlackAccEl.textContent = `${report.blackAccuracy}%`;
      setStatus(`🤖 Analiz hazır! Beyaz %${report.whiteAccuracy} • Siyah %${report.blackAccuracy} — Hamlelere tıklayarak önerileri gör.`, 'status-win');
      setReplayPly(1);
    }, 60);
  } else {
    clearAnalysisUI();
    modeTagEl.textContent = 'MAÇ İNCELEME';
    setStatus(`📼 İnceleme: ${g.whiteName} vs ${g.blackName} — Hamleleri ⏮ ◀ ▶ ⏭ ile gezebilirsin.`, '');
    updateControls();
    renderAll();
  }
}

function clearAnalysisUI() {
  state.analysis = null;
  state.bestMoveSquares = [];
  state.analysisArrow = null;
  analysisBoxEl.classList.add('hidden');
  evalBarWrapEl.classList.add('hidden');
}

function updateAnalysisForPly(ply) {
  if (!state.analysis) {
    state.bestMoveSquares = [];
    state.analysisArrow = null;
    return;
  }
  const info = ply > 0 ? state.analysis.plies[ply - 1] : null;
  if (!info) {
    state.bestMoveSquares = [];
    state.analysisArrow = null;
    evalFillWhiteEl.style.height = '50%';
    evalLabelEl.textContent = '0.0';
    analysisAdviceEl.className = 'analysis-advice';
    analysisAdviceEl.textContent = 'Başlangıç konumu. Hamleleri görmek için ▶ butonuna bas.';
    return;
  }

  // Update Eval Bar (clamp to +/- 8 pawns)
  const pawns = info.evalCp / 100;
  const clamped = Math.max(-8, Math.min(8, pawns));
  const whitePct = Math.round(50 + (clamped / 8) * 46);
  evalFillWhiteEl.style.height = `${whitePct}%`;
  evalLabelEl.textContent = Math.abs(info.evalCp) > 9000 ? (info.evalCp > 0 ? '+M' : '-M') : `${pawns >= 0 ? '+' : ''}${pawns.toFixed(1)}`;

  // Advice & PURPLE best-move arrow on EVERY move in analysis
  analysisAdviceEl.className = `analysis-advice ${info.cls}`;
  analysisAdviceEl.textContent = info.advice;

  if (info.bestFrom && info.bestTo) {
    state.analysisArrow = { from: info.bestFrom, to: info.bestTo };
    state.bestMoveSquares = ['inaccuracy', 'mistake', 'blunder'].includes(info.grade) ? [info.bestFrom, info.bestTo] : [];
  } else {
    state.analysisArrow = null;
    state.bestMoveSquares = [];
  }
}

closeAnalysisBtn.addEventListener('click', () => {
  clearAnalysisUI();
  renderAll();
});

// --- Tournaments Modal (List + 3-Column Trophy Podium Detail View) ---
let activeDetailTournId = null;
let detailPage = 0;

function makeTrophySvg(fillMain, fillBase, strokeCol) {
  return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 10h28v14c0 9-6 16-14 16s-14-7-14-16V10z" fill="${fillMain}" stroke="${strokeCol}" stroke-width="2.5"/>
    <path d="M18 14H9c0 9 4 14 10 15M46 14h9c0 9-4 14-10 15" fill="none" stroke="${fillMain}" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="28" y="40" width="8" height="9" fill="${fillMain}"/>
    <rect x="20" y="49" width="24" height="6" rx="2" fill="${fillBase}"/>
    <rect x="16" y="55" width="32" height="5" rx="2" fill="#2b2620"/>
  </svg>`;
}

function switchTournTab(tab, focusTournId = null) {
  const isList = tab === 'list';
  activeDetailTournId = null;
  tournDetailView.classList.add('hidden');
  tournListTab.classList.toggle('active', isList);
  tournCreateTab.classList.toggle('active', !isList);
  tournListView.classList.toggle('hidden', !isList);
  tournCreateForm.classList.toggle('hidden', isList);
  tournErrorEl.classList.remove('visible');
  if (isList) loadTournamentsList(focusTournId);
}

function openTournamentDetail(t, highlightRank = null) {
  activeDetailTournId = t.id;
  tournListView.classList.add('hidden');
  tournCreateForm.classList.add('hidden');
  tournDetailView.classList.remove('hidden');

  const players = t.players || [];
  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(players.length / pageSize));
  if (highlightRank) {
    detailPage = Math.max(0, Math.min(totalPages - 1, Math.floor((highlightRank - 1) / pageSize)));
  } else {
    detailPage = Math.max(0, Math.min(totalPages - 1, detailPage));
  }

  const myKey = state.user ? state.user.username.toLowerCase() : null;
  const joinedPlayer = myKey ? players.find((p) => p.key === myKey) : null;
  const joinedActive = !!(joinedPlayer && !joinedPlayer.withdrawn);
  const isCreator = myKey && t.creatorKey === myKey;

  // Stats
  const avgRating = players.length > 0 ? Math.round(players.reduce((s, p) => s + (p.rating || 1200), 0) / players.length) : 1200;
  const totalGames = t.totalGames || 0;
  const wPct = totalGames > 0 ? Math.round(((t.whiteWins || 0) / totalGames) * 100) : 0;
  const bPct = totalGames > 0 ? Math.round(((t.blackWins || 0) / totalGames) * 100) : 0;
  const dPct = totalGames > 0 ? Math.round(((t.drawGames || 0) / totalGames) * 100) : 0;
  const absentees = players.filter((p) => p.withdrawn || (p.missedRounds > 0 && p.played === 0)).length;
  const absPct = players.length > 0 ? Math.round((absentees / players.length) * 100) : 0;

  const p1 = players[0];
  const p2 = players[1];
  const p3 = players[2];

  const renderPodiumSlot = (p, placeClass, svg) => {
    if (!p) return `<div class="podium-slot ${placeClass}"><div class="podium-trophy" style="opacity:0.25;">${svg}</div><div class="podium-name">—</div></div>`;
    return `<div class="podium-slot ${placeClass}">
      <div class="podium-trophy">${svg}</div>
      <div class="podium-name clickable-player" data-dprofile="${escapeHtml(p.username)}">${escapeHtml(p.username)}</div>
      <div class="podium-metrics">
        <div><span>Puanlar</span><strong>${p.points}</strong></div>
        <div><span>Beraberlik Kırıcı</span><strong>${p.buchholz || 0}</strong></div>
        <div><span>Performans</span><strong>${p.rating || 1200}</strong></div>
      </div>
    </div>`;
  };

  const startIdx = detailPage * pageSize;
  const pagePlayers = players.slice(startIdx, startIdx + pageSize);
  const rowsHtml = pagePlayers.length > 0
    ? pagePlayers.map((p, i) => {
        const rank = p.rank || startIdx + i + 1;
        const isMe = myKey && p.key === myKey;
        const scores = Array.isArray(p.results) && p.results.length > 0
          ? p.results.map((r) => `<span class="${r === '1' ? 'rs-1' : r === '½' ? 'rs-h' : 'rs-0'}">${r}</span>`).join('')
          : `<span style="color:var(--text-muted);font-weight:400;">${p.played || 0} maç</span>`;
        const statusTag = p.withdrawn
          ? '<span class="p-status-tag withdrawn">Ayrıldı</span>'
          : p.missedRounds > 0 && p.played === 0
          ? '<span class="p-status-tag noshow">Maça Girmedi</span>'
          : '';
        return `<div class="td-table-row${isMe ? ' me-row' : ''}${highlightRank === rank ? ' jump-highlight' : ''}" data-drank="${rank}">
          <span style="color:var(--text-muted);font-weight:700;">${rank}</span>
          <div>
            <div><strong class="clickable-player" data-dprofile="${escapeHtml(p.username)}">${escapeHtml(p.username)}</strong>${statusTag}</div>
            <div style="font-size:0.71rem;color:var(--text-muted);">${p.rating || 1200} • ${p.played || 0} maç</div>
          </div>
          <div class="td-round-scores">${scores}</div>
          <strong style="text-align:right;font-family:var(--font-mono);color:#fff;">${p.points}</strong>
          <span style="text-align:right;font-family:var(--font-mono);font-size:0.74rem;color:var(--text-muted);">${p.buchholz || 0}</span>
        </div>`;
      }).join('')
    : '<div class="modal-empty">Henüz katılımcı yok.</div>';

  const statusHeadline =
    t.status === 'finished' ? 'Turnuva sona erdi'
    : t.status === 'cancelled' ? 'Turnuva iptal edildi'
    : t.status === 'active' ? `Tur ${t.currentRound} / ${t.rounds} oynanıyor`
    : `Başlamasına: ${formatStartCountdown(t.startAt, t.status)}`;

  const createdDate = new Date(t.createdAt || Date.now()).toLocaleDateString('tr-TR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  tournDetailView.innerHTML = `
    <div style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;">
      <button type="button" class="mini-btn" id="tdBackBtn">← Tüm Turnuvalara Dön</button>
      <div style="display:flex;gap:6px;" id="tdTopActions"></div>
    </div>
    <div class="tourn-detail-grid">
      <!-- Left Info Card -->
      <div class="td-panel">
        <div class="td-info-head">
          <div class="td-flame">🔥</div>
          <div class="td-info-lines">
            <div><strong>${t.timeControl === 'unlimited' ? 'Süresiz' : t.timeControl}</strong> • ${t.rated ? 'Puanlı' : 'Puansız'}</div>
            <div>${t.currentRound || 0}/${t.rounds} tur • <span class="link-blue">${t.format === 'arena' ? 'Arena Sistemi' : 'İsviçre Sistemi'}</span></div>
            <div style="color:var(--text-muted);">Sınırsız katılımcı</div>
          </div>
        </div>
        <div class="td-info-lines" style="border-top:1px solid #2e2b27;padding-top:9px;">
          <div><strong>${escapeHtml(t.creator)}</strong> oluşturdu</div>
          <div style="color:var(--text-muted);font-size:0.74rem;">${createdDate}</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;" id="tdSideBtns"></div>
      </div>

      <!-- Center Podium & Standings -->
      <div class="td-panel" style="padding:12px 14px;">
        <div class="td-center-title">🏆 ${escapeHtml(t.name)}</div>
        <div class="podium-wrap">
          ${renderPodiumSlot(p2, 'second', makeTrophySvg('#d8d2c5', '#8b5e3c', '#a8a196'))}
          ${renderPodiumSlot(p1, 'first', makeTrophySvg('#f3c14b', '#9c6b1e', '#d19a24'))}
          ${renderPodiumSlot(p3, 'third', makeTrophySvg('#e07342', '#7a3b20', '#b5542b'))}
        </div>

        <div class="td-pager-bar">
          <div style="display:flex;gap:5px;align-items:center;flex:1;min-width:170px;">
            <input type="text" id="tdSearchInput" class="tourn-search-input" placeholder="Sıra no (298) veya isim..." />
            <button type="button" class="mini-btn" id="tdSearchGo">🔍</button>
            ${joinedPlayer ? '<button type="button" class="mini-btn" id="tdFindMe" style="background:#2d4a1e;border-color:#629924;color:#d6ffaa;">📍 Beni Bul</button>' : ''}
          </div>
          <div class="td-pager-btns">
            <button type="button" id="tdPgFirst" ${detailPage === 0 ? 'disabled' : ''}>⏮</button>
            <button type="button" id="tdPgPrev" ${detailPage === 0 ? 'disabled' : ''}>◀</button>
            <span class="td-pager-count">${players.length === 0 ? '0 / 0' : `${startIdx + 1}-${Math.min(startIdx + pageSize, players.length)} / ${players.length}`}</span>
            <button type="button" id="tdPgNext" ${detailPage >= totalPages - 1 ? 'disabled' : ''}>▶</button>
            <button type="button" id="tdPgLast" ${detailPage >= totalPages - 1 ? 'disabled' : ''}>⏭</button>
          </div>
          <div class="tourn-search-msg" id="tdSearchMsg"></div>
        </div>

        <div>${rowsHtml}</div>
      </div>

      <!-- Right Statistics Card -->
      <div class="td-panel">
        <div class="td-stats-title">${statusHeadline}</div>
        <div class="td-stat-row"><span>Katılımcılar</span><strong>${players.length}</strong></div>
        <div class="td-stat-row"><span>Ortalama derece</span><strong>${avgRating}</strong></div>
        <div class="td-stat-row"><span>Oynanmış oyunlar</span><strong>${totalGames}</strong></div>
        <div class="td-stat-row"><span>Beyaz zaferleri</span><strong>${wPct}%</strong></div>
        <div class="td-stat-row"><span>Siyah zaferleri</span><strong>${bPct}%</strong></div>
        <div class="td-stat-row"><span>Berabere oranı</span><strong>${dPct}%</strong></div>
        <div class="td-stat-row"><span>Devamsızlıklar</span><strong>${absPct}%</strong></div>
      </div>
    </div>`;

  // Wire buttons inside detail view
  document.getElementById('tdBackBtn').addEventListener('click', () => switchTournTab('list'));
  tournDetailView.querySelectorAll('[data-dprofile]').forEach((el) => {
    el.addEventListener('click', () => {
      tournamentModalEl.classList.add('hidden');
      openProfileModalAndLoad(el.dataset.dprofile);
    });
  });

  const sideBtns = document.getElementById('tdSideBtns');
  if (t.status !== 'finished' && t.status !== 'cancelled') {
    if (!joinedActive) {
      const jb = document.createElement('button');
      jb.type = 'button'; jb.className = 'btn btn-primary'; jb.style.padding = '8px'; jb.style.fontSize = '0.82rem';
      jb.textContent = joinedPlayer ? '🔄 Tekrar Katıl' : '✅ Turnuvaya Katıl';
      jb.addEventListener('click', async () => { await tournamentAction(t.id, 'join'); refreshDetailTournament(t.id); });
      sideBtns.appendChild(jb);
    } else {
      const lb = document.createElement('button');
      lb.type = 'button'; lb.className = 'btn btn-secondary'; lb.style.padding = '8px'; lb.style.fontSize = '0.82rem';
      lb.textContent = t.status === 'active' ? 'Turnuvadan Çekil' : 'Ayrıl';
      lb.addEventListener('click', async () => { await tournamentAction(t.id, 'leave'); refreshDetailTournament(t.id); });
      sideBtns.appendChild(lb);
    }
    if (t.status === 'upcoming' && isCreator) {
      const sb = document.createElement('button');
      sb.type = 'button'; sb.className = 'btn btn-gold'; sb.style.padding = '8px'; sb.style.fontSize = '0.82rem';
      sb.textContent = '▶ Şimdi Başlat';
      sb.disabled = players.length < 2;
      sb.addEventListener('click', () => tournamentAction(t.id, 'start'));
      sideBtns.appendChild(sb);
    }
  }
  const sh = document.createElement('button');
  sh.type = 'button'; sh.className = 'btn btn-blue'; sh.style.padding = '8px'; sh.style.fontSize = '0.82rem';
  sh.textContent = '📤 Turnuvayı Paylaş';
  sh.addEventListener('click', () => {
    const base = location.protocol === 'file:' ? 'https://tcches.onrender.com' : location.origin;
    const url = `${base}/?turnuva=${encodeURIComponent(t.id)}`;
    if (navigator.share) navigator.share({ title: `TC Chess: ${t.name}`, url }).catch(() => {});
    navigator.clipboard?.writeText(url).catch(() => {});
    sh.textContent = '✓ Link Kopyalandı!';
    setTimeout(() => (sh.textContent = '📤 Turnuvayı Paylaş'), 1800);
  });
  sideBtns.appendChild(sh);

  // Pagination & Search & Find Me
  document.getElementById('tdPgFirst').addEventListener('click', () => { detailPage = 0; openTournamentDetail(t); });
  document.getElementById('tdPgPrev').addEventListener('click', () => { detailPage = Math.max(0, detailPage - 1); openTournamentDetail(t); });
  document.getElementById('tdPgNext').addEventListener('click', () => { detailPage = Math.min(totalPages - 1, detailPage + 1); openTournamentDetail(t); });
  document.getElementById('tdPgLast').addEventListener('click', () => { detailPage = totalPages - 1; openTournamentDetail(t); });

  const sInp = document.getElementById('tdSearchInput');
  const sMsg = document.getElementById('tdSearchMsg');
  const doJump = () => {
    const q = sInp.value.trim();
    sMsg.textContent = '';
    if (!q) return;
    if (/^\d+$/.test(q)) {
      const rNum = Number(q);
      if (rNum >= 1 && rNum <= players.length) openTournamentDetail(t, rNum);
      else sMsg.textContent = `Toplam ${players.length} katılımcı var — #${rNum} bulunamadı.`;
    } else {
      const idx = players.findIndex((p) => p.username.toLowerCase().includes(q.toLowerCase()));
      if (idx !== -1) openTournamentDetail(t, idx + 1);
      else sMsg.textContent = `"${q}" adlı oyuncu bulunamadı.`;
    }
  };
  document.getElementById('tdSearchGo').addEventListener('click', doJump);
  sInp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); doJump(); } });

  const fmBtn = document.getElementById('tdFindMe');
  if (fmBtn && myKey) {
    fmBtn.addEventListener('click', () => {
      const idx = players.findIndex((p) => p.key === myKey);
      if (idx !== -1) openTournamentDetail(t, idx + 1);
    });
  }
}

async function refreshDetailTournament(id) {
  try {
    const res = await fetch(`${API_BASE}/api/tournaments`);
    if (!res.ok) return;
    const data = await res.json();
    const found = (data.tournaments || []).find((x) => x.id === id);
    if (found) openTournamentDetail(found);
    else switchTournTab('list');
  } catch { /* ignore */ }
}

tournListTab.addEventListener('click', () => switchTournTab('list'));
tournCreateTab.addEventListener('click', () => switchTournTab('create'));

function formatStartCountdown(startAt, status) {
  if (status === 'active') return 'Şu an oynanıyor';
  if (status === 'finished') return 'Tamamlandı';
  const diffSec = Math.max(0, Math.floor((startAt - Date.now()) / 1000));
  if (diffSec <= 0) return 'Başlamak üzere';
  const m = Math.floor(diffSec / 60);
  const s = diffSec % 60;
  return m >= 60 ? `${Math.floor(m / 60)} sa ${m % 60} dk sonra` : `${m} dk ${String(s).padStart(2, '0')} sn sonra`;
}

async function loadTournamentsList(focusTournId = null) {
  tournListBody.innerHTML = '<div class="modal-empty">Turnuvalar yükleniyor...</div>';
  try {
    const res = await fetch(`${API_BASE}/api/tournaments`);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const list = data.tournaments || [];
    if (list.length === 0) {
      tournListBody.innerHTML = '<div class="modal-empty">Henüz oluşturulmuş turnuva yok. "➕ Turnuva Oluştur" sekmesinden ilk turnuvayı sen başlat!</div>';
      return;
    }

    const myKey = state.user ? state.user.username.toLowerCase() : null;
    tournListBody.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'tourn-list';

    for (const t of list) {
      const joinedPlayer = myKey ? t.players.find((p) => p.key === myKey) : null;
      const joinedActive = !!(joinedPlayer && !joinedPlayer.withdrawn);
      const isCreator = myKey && t.creatorKey === myKey;
      const statusLabel =
        t.status === 'active'
          ? `TUR ${t.currentRound}/${t.rounds}`
          : t.status === 'finished'
          ? 'BİTTİ'
          : t.status === 'cancelled'
          ? 'İPTAL EDİLDİ'
          : 'YAKLAŞAN';
      const fmtLabel = t.format === 'arena' ? 'Arena' : 'İsviçre';

      const card = document.createElement('div');
      card.className = 'tourn-item';

      const standingsRowsHtml = t.players
        .map((p, idx) => {
          const rank = p.rank || idx + 1;
          const isMe = myKey && p.key === myKey;
          const statusTag = p.withdrawn
            ? '<span class="p-status-tag withdrawn">Ayrıldı</span>'
            : p.missedRounds > 0 && p.played === 0
            ? '<span class="p-status-tag noshow">Maça Girmedi</span>'
            : p.missedRounds > 0
            ? `<span class="p-status-tag noshow">${p.missedRounds} tur girmedi</span>`
            : '';
          return `<div class="tourn-standings-row${isMe ? ' me-row' : ''}${p.withdrawn ? ' is-withdrawn' : ''}" data-rank="${rank}" data-uname="${escapeHtml(p.username.toLowerCase())}">
            <span>${rank === 1 && t.status === 'finished' ? '🏆' : `#${rank}`} <strong class="clickable-player" data-tprofile="${escapeHtml(p.username)}">${escapeHtml(p.username)}</strong> (${p.rating})${statusTag}</span>
            <span><strong>${p.points} puan</strong> • ${p.played || 0} maç (${p.wins}G/${p.draws}B/${p.losses}M)${p.streak >= 2 ? ' 🔥' : ''}</span>
          </div>`;
        })
        .join('');

      const standingsBlock =
        t.players.length > 0
          ? `<div class="tourn-toolbar">
               <input type="text" class="tourn-search-input" placeholder="Sıra no (örn: 298) veya isim ara..." />
               <button type="button" class="mini-btn" data-tsearch="go">🔍 Git</button>
               ${joinedPlayer ? '<button type="button" class="mini-btn" data-tsearch="me" style="background:#2d4a1e;border-color:#629924;color:#d6ffaa;">📍 Beni Bul</button>' : ''}
               <div class="tourn-search-msg"></div>
             </div>
             <div class="tourn-standings">${standingsRowsHtml}</div>`
          : '';

      card.innerHTML = `
        <div class="tourn-item-top">
          <span class="tourn-title">🏟️ ${escapeHtml(t.name)}</span>
          <span class="tourn-badge ${t.status}">${statusLabel}</span>
        </div>
        <div class="tourn-meta">
          <span>Format: <strong>${fmtLabel}</strong></span>
          <span>Süre: <strong>${t.timeControl === 'unlimited' ? 'Süresiz' : t.timeControl}</strong></span>
          <span>Tur: <strong>${t.rounds} Tur</strong></span>
          <span>Katılımcı: <strong>${t.players.length} oyuncu</strong></span>
          <span>Zaman: <strong>${t.status === 'cancelled' ? (t.cancelReason || 'İptal edildi') : formatStartCountdown(t.startAt, t.status)}</strong></span>
          <span>Kuran: <strong>${escapeHtml(t.creator)}</strong></span>
        </div>
        <div class="tourn-actions"></div>
        ${standingsBlock}`;

      card.querySelectorAll('[data-tprofile]').forEach((el) => {
        el.addEventListener('click', () => {
          tournamentModalEl.classList.add('hidden');
          openProfileModalAndLoad(el.dataset.tprofile);
        });
      });

      // Rank-number & name search + "Beni Bul" jump inside this tournament's standings
      const searchInput = card.querySelector('.tourn-search-input');
      const searchMsg = card.querySelector('.tourn-search-msg');
      const standingsEl = card.querySelector('.tourn-standings');
      const highlightRow = (rowEl) => {
        if (!rowEl) return;
        standingsEl.querySelectorAll('.jump-highlight').forEach((r) => r.classList.remove('jump-highlight'));
        rowEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        rowEl.classList.add('jump-highlight');
        setTimeout(() => rowEl.classList.remove('jump-highlight'), 2400);
      };

      const runTournJump = () => {
        if (!searchInput || !standingsEl) return;
        const q = searchInput.value.trim();
        searchMsg.textContent = '';
        if (!q) return;
        if (/^\d+$/.test(q)) {
          const rankNum = Number(q);
          const row = standingsEl.querySelector(`.tourn-standings-row[data-rank="${rankNum}"]`);
          if (row) {
            highlightRow(row);
          } else {
            searchMsg.textContent = `Bu turnuvada toplam ${t.players.length} katılımcı var — #${rankNum} bulunamadı.`;
          }
        } else {
          const low = q.toLowerCase();
          const row = Array.from(standingsEl.querySelectorAll('.tourn-standings-row')).find((r) =>
            (r.dataset.uname || '').includes(low)
          );
          if (row) {
            highlightRow(row);
          } else {
            searchMsg.textContent = `"${q}" adlı katılımcı bu turnuvada bulunamadı.`;
          }
        }
      };

      const goBtn = card.querySelector('[data-tsearch="go"]');
      if (goBtn) goBtn.addEventListener('click', runTournJump);
      if (searchInput) searchInput.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); runTournJump(); } });

      const meBtn = card.querySelector('[data-tsearch="me"]');
      if (meBtn && standingsEl && myKey) {
        meBtn.addEventListener('click', () => {
          searchMsg.textContent = '';
          const myRow = standingsEl.querySelector(`.tourn-standings-row[data-uname="${CSS.escape(myKey)}"]`);
          if (myRow) highlightRow(myRow);
        });
      }

      const actBox = card.querySelector('.tourn-actions');
      if (t.status !== 'finished' && t.status !== 'cancelled') {
        if (!joinedActive) {
          const jBtn = document.createElement('button');
          jBtn.type = 'button';
          jBtn.className = 'mini-btn';
          jBtn.style.cssText = 'background:#629924;border-color:#629924;color:#fff;padding:5px 10px;';
          jBtn.textContent = joinedPlayer ? '🔄 Tekrar Katıl' : '✅ Turnuvaya Katıl';
          jBtn.addEventListener('click', () => tournamentAction(t.id, 'join'));
          actBox.appendChild(jBtn);
        } else {
          const lBtn = document.createElement('button');
          lBtn.type = 'button';
          lBtn.className = 'mini-btn danger';
          lBtn.style.padding = '5px 10px';
          lBtn.textContent = t.status === 'active' ? 'Turnuvadan Çekil' : 'Ayrıl';
          lBtn.addEventListener('click', () => tournamentAction(t.id, 'leave'));
          actBox.appendChild(lBtn);
        }
        if (t.status === 'upcoming' && isCreator) {
          const sBtn = document.createElement('button');
          sBtn.type = 'button';
          sBtn.className = 'mini-btn';
          sBtn.style.cssText = 'background:#bf811d;border-color:#bf811d;color:#fff;padding:5px 10px;';
          sBtn.textContent = '▶ Şimdi Başlat';
          sBtn.disabled = t.players.length < 2;
          sBtn.title = t.players.length < 2 ? 'Başlatmak için en az 2 oyuncu katılmalı' : '1. Turu başlat';
          sBtn.addEventListener('click', () => tournamentAction(t.id, 'start'));
          actBox.appendChild(sBtn);
        }
        // Open 3-Column Trophy Podium Detail View
        const openBtn = document.createElement('button');
        openBtn.type = 'button';
        openBtn.className = 'mini-btn';
        openBtn.style.cssText = 'background:#3a352e;border-color:#685f52;color:#fff;padding:5px 10px;';
        openBtn.textContent = '🏆 Podyum & İstatistik';
        openBtn.addEventListener('click', () => { detailPage = 0; openTournamentDetail(t); });
        actBox.appendChild(openBtn);

        // Share Tournament Invite Link Button
        const shareBtn = document.createElement('button');
        shareBtn.type = 'button';
        shareBtn.className = 'mini-btn';
        shareBtn.style.cssText = 'background:#24486e;border-color:#3893e8;color:#cce6ff;padding:5px 10px;';
        shareBtn.textContent = '📤 Paylaş';
        shareBtn.addEventListener('click', () => {
          const base = location.protocol === 'file:' ? 'https://tcches.onrender.com' : location.origin;
          const url = `${base}/?turnuva=${encodeURIComponent(t.id)}`;
          if (navigator.share) {
            navigator.share({ title: `TC Chess Turnuva: ${t.name}`, text: `TC Chess turnuvama katıl: ${t.name}`, url }).catch(() => {});
          }
          navigator.clipboard?.writeText(url).catch(() => {});
          shareBtn.textContent = '✓ Link Kopyalandı!';
          setTimeout(() => (shareBtn.textContent = '📤 Paylaş'), 1800);
        });
        actBox.appendChild(shareBtn);
      } else {
        const openBtn = document.createElement('button');
        openBtn.type = 'button';
        openBtn.className = 'mini-btn';
        openBtn.style.cssText = 'background:#3a352e;border-color:#685f52;color:#fff;padding:5px 10px;';
        openBtn.textContent = '🏆 Podyum & İstatistik';
        openBtn.addEventListener('click', () => { detailPage = 0; openTournamentDetail(t); });
        actBox.appendChild(openBtn);
        if (t.champion) {
          const champ = document.createElement('span');
          champ.style.cssText = 'font-size:0.8rem;color:#f3c169;font-weight:700;';
          champ.textContent = `🏆 Şampiyon: ${t.champion}`;
          actBox.appendChild(champ);
        }
      }

      card.dataset.tournId = t.id;
      wrap.appendChild(card);
    }
    tournListBody.appendChild(wrap);
    if (focusTournId) {
      const targetT = list.find((x) => x.id === focusTournId);
      if (targetT) {
        detailPage = 0;
        openTournamentDetail(targetT);
      }
    }
  } catch {
    tournListBody.innerHTML = '<div class="modal-empty">Turnuva listesi yüklenemedi (sunucu bağlantısı gerekli).</div>';
  }
}

async function tournamentAction(id, action) {
  if (!state.token || state.offlineMode) return;
  try {
    const res = await fetch(`${API_BASE}/api/tournaments/${id}/${action}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${state.token}` },
    });
    const data = await res.json();
    if (!res.ok) {
      alert(data.error || 'İşlem başarısız.');
      return;
    }
    if (action === 'start') {
      tournamentModalEl.classList.add('hidden');
    } else {
      loadTournamentsList();
    }
  } catch { /* ignore */ }
}

tournCreateForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  tournErrorEl.classList.remove('visible');
  if (!state.token || state.offlineMode) {
    tournErrorEl.textContent = 'Turnuva oluşturmak için sunucuya bağlı olmalısın.';
    tournErrorEl.classList.add('visible');
    return;
  }
  tournSubmitBtn.disabled = true;
  const minsLater = Number(tournStartSelect.value) || 5;
  try {
    const res = await fetch(`${API_BASE}/api/tournaments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${state.token}` },
      body: JSON.stringify({
        name: tournNameInput.value.trim(),
        format: tournFormatSelect.value,
        timeControl: tournTcSelect.value,
        rounds: Number(tournRoundsSelect.value),
        startAt: Date.now() + minsLater * 60 * 1000,
        rated: true,
      }),
    });
    const data = await res.json();
    tournSubmitBtn.disabled = false;
    if (!res.ok) {
      tournErrorEl.textContent = data.error || 'Turnuva oluşturulamadı.';
      tournErrorEl.classList.add('visible');
      return;
    }
    tournNameInput.value = '';
    switchTournTab('list');
  } catch {
    tournSubmitBtn.disabled = false;
    tournErrorEl.textContent = 'Sunucuya bağlanılamadı.';
    tournErrorEl.classList.add('visible');
  }
});

tournamentBtn.addEventListener('click', () => {
  tournamentModalEl.classList.remove('hidden');
  switchTournTab('list');
});
closeTournamentBtn.addEventListener('click', () => tournamentModalEl.classList.add('hidden'));
tournamentModalEl.addEventListener('click', (e) => { if (e.target === tournamentModalEl) tournamentModalEl.classList.add('hidden'); });

// --- Profile Search & Public Profile Viewer ---
let profileSearchTimer = null;

async function searchProfiles(query) {
  profileDetailViewEl.classList.add('hidden');
  profileSearchResultsEl.classList.remove('hidden');
  profileSearchResultsEl.innerHTML = '<div class="modal-empty">Aranıyor...</div>';
  try {
    const res = await fetch(`${API_BASE}/api/users/search?q=${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const list = data.users || [];
    if (list.length === 0) {
      profileSearchResultsEl.innerHTML = `<div class="modal-empty">"${escapeHtml(query)}" ile eşleşen oyuncu bulunamadı.</div>`;
      return;
    }
    profileSearchResultsEl.innerHTML = '';
    for (const u of list) {
      const row = document.createElement('div');
      row.className = 'profile-row';
      row.innerHTML = `
        <div>
          <strong>${escapeHtml(u.username)}</strong>
          <div style="font-size:0.75rem;color:var(--text-muted);">${u.totalGames} maç (${u.wins}G / ${u.draws}B / ${u.losses}M) • 🧩 ${u.solvedCount} bulmaca</div>
        </div>
        <span class="lb-elo">${u.rating} ELO</span>`;
      row.addEventListener('click', () => loadPublicProfile(u.username));
      profileSearchResultsEl.appendChild(row);
    }
  } catch {
    profileSearchResultsEl.innerHTML = '<div class="modal-empty">Oyuncu araması için sunucu bağlantısı gerekli.</div>';
  }
}

async function loadPublicProfile(username) {
  profileSearchResultsEl.classList.add('hidden');
  profileDetailViewEl.classList.remove('hidden');
  profileDetailViewEl.innerHTML = '<div class="modal-empty">Profil yükleniyor...</div>';
  try {
    const res = await fetch(`${API_BASE}/api/users/${encodeURIComponent(username)}`);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const p = data.profile;

    const defeatedHtml =
      p.defeatedOpponents && p.defeatedOpponents.length > 0
        ? `<div class="defeated-chips">${p.defeatedOpponents
            .map((d) => `<span class="defeated-chip">⚔️ ${escapeHtml(d.name)}${d.count > 1 ? ` (x${d.count})` : ''}</span>`)
            .join('')}</div>`
        : '<div style="font-size:0.8rem;color:var(--text-muted);">Henüz kayıtlı galibiyeti yok.</div>';

    const recentHtml =
      p.recentGames && p.recentGames.length > 0
        ? p.recentGames
            .slice(0, 6)
            .map((g) => {
              const resLabel = g.winner === 'draw' ? 'Beraberlik' : g.winner === g.myColor ? 'Kazandı' : 'Kaybetti';
              const opp = g.myColor === 'w' ? g.blackName : g.whiteName;
              return `<div class="tourn-standings-row"><span>vs <strong>${escapeHtml(opp)}</strong> (${g.mode === 'online' ? 'Çevrimiçi' : 'Bot'})</span><span>${resLabel} • ${g.moves.length} hamle</span></div>`;
            })
            .join('')
        : '<div style="font-size:0.8rem;color:var(--text-muted);">Henüz oynanan maç yok.</div>';

    const pr = ensureClientRatings(p);
    const pRank = getTitleForRating(p.rating);
    profileDetailViewEl.innerHTML = `
      <div class="profile-hero">
        <div>
          <div style="font-size:1.25rem;font-weight:800;color:#fff;">👤 ${escapeHtml(p.username)} <span class="user-title-badge" style="vertical-align:middle;">${pRank.code}</span></div>
          <div style="font-size:0.8rem;color:var(--text-muted);">${pRank.label}${p.bestStreak >= 2 ? ` • 🔥 En iyi seri: ${p.bestStreak}` : ''}</div>
        </div>
        <button type="button" class="mini-btn" id="backToSearchBtn">← Aramaya Dön</button>
      </div>
      <div class="profile-stats-grid">
        <div class="stat-box"><strong style="color:#f3c169;">⚡ ${pr.bullet}</strong><span>Bullet</span></div>
        <div class="stat-box"><strong style="color:#ff9d5c;">🔥 ${pr.blitz}</strong><span>Yıldırım</span></div>
        <div class="stat-box"><strong style="color:#9be04e;">⏱️ ${pr.rapid}</strong><span>Hızlı</span></div>
        <div class="stat-box"><strong style="color:#8dc8ff;">🏛️ ${pr.classical}</strong><span>Klasik</span></div>
      </div>
      <div class="profile-stats-grid" style="margin-top:6px;">
        <div class="stat-box"><strong style="color:#f3c169;">${p.rating}</strong><span>Genel ELO</span></div>
        <div class="stat-box"><strong>${p.totalGames}</strong><span>Toplam Maç</span></div>
        <div class="stat-box"><strong style="color:#9be04e;">${p.wins}G / ${p.draws}B / ${p.losses}M</strong><span>Skor</span></div>
        <div class="stat-box"><strong style="color:#8dc8ff;">${p.solvedCount} / ${PUZZLES.length}</strong><span>Bulmaca</span></div>
      </div>
      <div>
        <div class="section-label">🏆 Yendiği Rakipler</div>
        ${defeatedHtml}
      </div>
      <div>
        <div class="section-label">📜 Son Maçları</div>
        <div class="tourn-standings">${recentHtml}</div>
      </div>`;

    document.getElementById('backToSearchBtn').addEventListener('click', () => {
      profileDetailViewEl.classList.add('hidden');
      profileSearchResultsEl.classList.remove('hidden');
    });
  } catch {
    profileDetailViewEl.innerHTML = '<div class="modal-empty">Profil bilgisi yüklenemedi.</div>';
  }
}

function openProfileModalAndLoad(username = null) {
  profileSearchModalEl.classList.remove('hidden');
  if (username) {
    profileSearchInput.value = username;
    loadPublicProfile(username);
  } else {
    profileSearchInput.value = '';
    searchProfiles('');
    setTimeout(() => profileSearchInput.focus(), 50);
  }
}

profileSearchBtn.addEventListener('click', () => openProfileModalAndLoad(null));
closeProfileSearchBtn.addEventListener('click', () => profileSearchModalEl.classList.add('hidden'));
profileSearchModalEl.addEventListener('click', (e) => { if (e.target === profileSearchModalEl) profileSearchModalEl.classList.add('hidden'); });
profileSearchInput.addEventListener('input', () => {
  clearTimeout(profileSearchTimer);
  profileSearchTimer = setTimeout(() => searchProfiles(profileSearchInput.value.trim()), 150);
});

// --- Watch (İzle) Live Games Modal ---
async function openWatchModal() {
  watchModalEl.classList.remove('hidden');
  watchBodyEl.innerHTML = '<div class="modal-empty">Canlı maçlar aranıyor...</div>';
  try {
    const res = await fetch(`${API_BASE}/api/live-games`);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const list = data.games || [];
    if (list.length === 0) {
      watchBodyEl.innerHTML = '<div class="modal-empty">📺 Şu an aktif maç oynanmıyor.<br/><small>Birileri çevrimiçi maç başlattığında burada canlı olarak görünecek!</small></div>';
      return;
    }
    watchBodyEl.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'watch-list';
    for (const g of list) {
      const card = document.createElement('div');
      card.className = 'watch-item';
      card.innerHTML = `
        <div class="watch-meta">
          <div class="watch-players">♔ ${escapeHtml(g.whiteName)} (${g.whiteRating}) vs ♚ ${escapeHtml(g.blackName)} (${g.blackRating})</div>
          <div class="watch-sub">${g.timeControl === 'unlimited' ? 'Süresiz' : g.timeControl} • ${g.moveCount} hamle • 👁️ ${g.spectatorCount} izleyici${g.tournamentName ? ` • 🏟️ ${escapeHtml(g.tournamentName)}` : ''}</div>
        </div>
        <button type="button" class="mini-btn" style="background:#3893e8;border-color:#3893e8;color:#fff;padding:7px 13px;font-size:0.82rem;">👁️ İzle</button>`;
      card.querySelector('button').addEventListener('click', () => {
        wsSend({ type: 'spectate', gameId: g.gameId });
      });
      wrap.appendChild(card);
    }
    watchBodyEl.appendChild(wrap);
  } catch {
    watchBodyEl.innerHTML = '<div class="modal-empty">Canlı maçlar yüklenemedi (sunucu bağlantısı gerekli).</div>';
  }
}

watchBtn.addEventListener('click', openWatchModal);
closeWatchBtn.addEventListener('click', () => watchModalEl.classList.add('hidden'));
watchModalEl.addEventListener('click', (e) => { if (e.target === watchModalEl) watchModalEl.classList.add('hidden'); });

historyBtn.addEventListener('click', openHistory);
closeHistoryBtn.addEventListener('click', () => historyModalEl.classList.add('hidden'));
historyModalEl.addEventListener('click', (e) => { if (e.target === historyModalEl) historyModalEl.classList.add('hidden'); });

// --- Move Replay Stepping ---
function getDisplayChess() {
  const total = state.chess.history().length;
  if (state.viewPly === null || state.viewPly >= total) {
    return { chess: state.chess, lastMove: state.lastMove, isLive: true };
  }
  const c = state.startFen ? new Chess(state.startFen) : new Chess();
  const verbose = state.chess.history({ verbose: true });
  let lm = null;
  for (let i = 0; i < state.viewPly; i++) {
    const m = c.move(verbose[i].san);
    if (m) lm = { from: m.from, to: m.to };
  }
  return { chess: c, lastMove: lm, isLive: false };
}

function setReplayPly(ply) {
  const total = state.chess.history().length;
  if (total === 0) return;
  const clamped = Math.max(0, Math.min(total, ply));
  state.viewPly = clamped === total && state.mode !== 'review' ? null : clamped;
  state.selectedSquare = null;
  state.legalTargets = [];
  updateAnalysisForPly(clamped);
  renderBoard();
  renderMoves();
  updateReplayButtons();
}

function updateReplayButtons() {
  const total = state.chess.history().length;
  const cur = state.viewPly === null ? total : state.viewPly;
  replayFirstBtn.disabled = total === 0 || cur === 0;
  replayPrevBtn.disabled = total === 0 || cur === 0;
  replayNextBtn.disabled = total === 0 || cur >= total;
  replayLastBtn.disabled = total === 0 || cur >= total;
}

replayFirstBtn.addEventListener('click', () => setReplayPly(0));
replayPrevBtn.addEventListener('click', () => {
  const total = state.chess.history().length;
  const cur = state.viewPly === null ? total : state.viewPly;
  setReplayPly(cur - 1);
});
replayNextBtn.addEventListener('click', () => {
  const total = state.chess.history().length;
  const cur = state.viewPly === null ? total : state.viewPly;
  setReplayPly(cur + 1);
});
replayLastBtn.addEventListener('click', () => setReplayPly(state.chess.history().length));

// --- Left Tab Switching (Oyna vs Bulmaca) ---
function switchLeftTab(tab) {
  const isPlay = tab === 'play';
  navPlayTab.className = 'nav-tab' + (isPlay ? ' active' : '');
  navPuzzleTab.className = 'nav-tab' + (!isPlay ? ' active-puzzle' : '');
  playPanelEl.classList.toggle('hidden', !isPlay);
  puzzlePanelEl.classList.toggle('hidden', isPlay);

  if (!isPlay && state.mode !== 'puzzle') {
    const solved = new Set((state.user && state.user.solvedPuzzles) || []);
    const firstUnsolved = PUZZLES.find((p) => !solved.has(p.id)) || PUZZLES[0];
    state.puzzleDiff = firstUnsolved.difficulty;
    syncPuzzleDiffButtons();
    loadPuzzle(firstUnsolved.id);
  }
}

navPlayTab.addEventListener('click', () => switchLeftTab('play'));
navPuzzleTab.addEventListener('click', () => switchLeftTab('puzzle'));

// --- Bot Mode ---
function clearBotTimer() {
  if (state.botTimerId) { clearTimeout(state.botTimerId); state.botTimerId = null; }
  state.botThinking = false;
}

function startBotGame() {
  if (state.waitingInQueue) wsSend({ type: 'leave_queue' });
  if (state.activeRoomCode) wsSend({ type: 'cancel_room' });
  if (state.mode === 'online' && !state.over) wsSend({ type: 'leave_game' });
  clearBotTimer();

  const chosen = state.botColorChoice === 'r' ? (Math.random() < 0.5 ? 'w' : 'b') : state.botColorChoice;
  const levelLabel = state.botLevel === 1 ? 'Kolay' : state.botLevel === 2 ? 'Orta' : 'Zor';
  const botRating = BOT_RATINGS[state.botLevel];

  state.mode = 'bot';
  clearAnalysisUI();
  state.startFen = null;
  state.viewPly = null;
  state.chess = new Chess();
  state.myColor = chosen;
  state.orientation = chosen;
  state.selectedSquare = null;
  state.legalTargets = [];
  state.lastMove = null;
  state.hintSquares = [];
  state.over = false;
  state.winner = null;
  state.reason = null;
  state.onlineTimed = false;
  state.drawOfferBy = null;
  state.whiteDelta = 0;
  state.blackDelta = 0;

  const myName = state.user ? state.user.username : 'Oyuncu';
  const myRating = state.user ? state.user.rating : 1200;
  const botTitle = `tcches Bot (${levelLabel})`;

  state.whiteName = chosen === 'w' ? myName : botTitle;
  state.blackName = chosen === 'b' ? myName : botTitle;
  state.whiteRating = chosen === 'w' ? myRating : botRating;
  state.blackRating = chosen === 'b' ? myRating : botRating;

  modeTagEl.textContent = `BOT • ${levelLabel.toUpperCase()}`;
  lobbyStatusTextEl.textContent = 'Botla maçta';
  sound.gameStart();
  updateControls();
  renderAll();

  if (state.chess.turn() !== state.myColor) scheduleBotMove();
}

function saveBotGameLocally(delta) {
  if (!state.user) return;
  const map = getLocalUsers();
  const key = state.user.username.toLowerCase();
  if (!map[key]) {
    map[key] = { username: state.user.username, rating: state.user.rating, wins: 0, losses: 0, draws: 0, solvedPuzzles: [], games: [] };
  }
  map[key].rating = state.user.rating;
  map[key].wins = state.user.wins || 0;
  map[key].losses = state.user.losses || 0;
  map[key].draws = state.user.draws || 0;
  if (!Array.isArray(map[key].games)) map[key].games = [];
  const moves = state.chess.history();
  if (moves.length > 0) {
    map[key].games.unshift({
      id: `bot_${Date.now().toString(36)}`,
      date: new Date().toISOString(),
      mode: 'bot',
      whiteName: state.whiteName,
      blackName: state.blackName,
      whiteRating: state.whiteRating,
      blackRating: state.blackRating,
      winner: state.winner,
      reason: state.reason,
      myColor: state.myColor,
      ratingDelta: delta || 0,
      moves,
    });
    if (map[key].games.length > 30) map[key].games = map[key].games.slice(0, 30);
  }
  saveLocalUsers(map);
}

async function reportBotGameResult(result) {
  if (!state.user) return;
  const botRating = BOT_RATINGS[state.botLevel] || 1250;

  if (!state.offlineMode && state.token) {
    try {
      const res = await fetch(`${API_BASE}/api/bot-result`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${state.token}`,
        },
        body: JSON.stringify({
          level: state.botLevel,
          result,
          moves: state.chess.history(),
          whiteName: state.whiteName,
          blackName: state.blackName,
          whiteRating: state.whiteRating,
          blackRating: state.blackRating,
          winner: state.winner,
          reason: state.reason,
          myColor: state.myColor,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        state.user = data.user;
        saveBotGameLocally(data.ratingDelta);
        updateUserHeader();
        applyBotRatingDelta(data.ratingDelta);
        return;
      }
    } catch { /* fall through */ }
  }

  const score = result === 'win' ? 1 : result === 'draw' ? 0.5 : 0;
  const delta = computeEloDelta(state.user.rating, botRating, score);
  state.user.rating = Math.max(100, state.user.rating + delta);
  if (result === 'win') state.user.wins = (state.user.wins || 0) + 1;
  else if (result === 'loss') state.user.losses = (state.user.losses || 0) + 1;
  else state.user.draws = (state.user.draws || 0) + 1;

  saveBotGameLocally(delta);
  updateUserHeader();
  applyBotRatingDelta(delta);
}

function applyBotRatingDelta(delta) {
  if (state.myColor === 'w') { state.whiteRating = state.user.rating; state.whiteDelta = delta; }
  else { state.blackRating = state.user.rating; state.blackDelta = delta; }
  renderPlayers();
  renderStatus();
}

function scheduleBotMove() {
  if (state.mode !== 'bot' || state.over || state.chess.turn() === state.myColor) return;
  state.botThinking = true;
  renderStatus();

  state.botTimerId = setTimeout(() => {
    state.botTimerId = null;
    if (state.mode !== 'bot' || state.over) { state.botThinking = false; return; }
    const move = chooseBotMove(state.chess, state.botLevel);
    state.botThinking = false;
    if (move) {
      const result = state.chess.move(move);
      state.lastMove = { from: result.from, to: result.to, san: result.san, captured: result.captured, flags: result.flags };
      state.viewPly = null;
      checkLocalGameOver();
      if (state.over) {
        sound.gameEnd();
        const resType = state.winner === 'draw' ? 'draw' : state.winner === state.myColor ? 'win' : 'loss';
        reportBotGameResult(resType);
      } else {
        playMoveSound(state.lastMove);
      }
      updateControls();
      renderAll();
      if (!state.over && state.premove) {
        setTimeout(() => tryExecutePremove(), 40);
      }
    }
  }, 320);
}

function checkLocalGameOver() {
  if (!state.chess.isGameOver()) return;
  state.over = true;
  if (state.chess.isCheckmate()) { state.winner = state.chess.turn() === 'w' ? 'b' : 'w'; state.reason = 'checkmate'; }
  else if (state.chess.isStalemate()) { state.winner = 'draw'; state.reason = 'stalemate'; }
  else if (state.chess.isThreefoldRepetition()) { state.winner = 'draw'; state.reason = 'repetition'; }
  else if (state.chess.isInsufficientMaterial()) { state.winner = 'draw'; state.reason = 'insufficient'; }
  else { state.winner = 'draw'; state.reason = 'draw'; }
}

// --- 200-Puzzle Mode ---
function syncPuzzleDiffButtons() {
  puzzleDiffSelector.querySelectorAll('.pill-btn').forEach((b) => {
    b.classList.toggle('active-blue', b.dataset.diff === state.puzzleDiff);
  });
}

function updatePuzzleProgressUI() {
  const solvedCount = state.user && Array.isArray(state.user.solvedPuzzles) ? state.user.solvedPuzzles.length : 0;
  puzzleProgressTextEl.textContent = `${solvedCount} / ${PUZZLES.length}`;
  puzzleProgressFillEl.style.width = `${Math.min(100, (solvedCount / PUZZLES.length) * 100)}%`;
}

function renderPuzzlePanel() {
  updatePuzzleProgressUI();
  const solvedSet = new Set((state.user && state.user.solvedPuzzles) || []);
  const filtered = PUZZLES.filter((p) => p.difficulty === state.puzzleDiff);

  puzzleGridEl.innerHTML = '';
  for (const p of filtered) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'puzzle-num-btn';
    if (solvedSet.has(p.id)) btn.classList.add('solved');
    if (state.currentPuzzle && state.currentPuzzle.id === p.id && state.mode === 'puzzle') btn.classList.add('current');
    btn.textContent = solvedSet.has(p.id) ? `${p.id}✓` : `${p.id}`;
    btn.title = `Bölüm #${p.id}: ${p.title}`;
    btn.addEventListener('click', () => loadPuzzle(p.id));
    puzzleGridEl.appendChild(btn);
  }
}

function loadPuzzle(puzzleId) {
  const p = PUZZLES.find((item) => item.id === puzzleId);
  if (!p) return;

  if (state.waitingInQueue) wsSend({ type: 'leave_queue' });
  if (state.activeRoomCode) wsSend({ type: 'cancel_room' });
  if (state.mode === 'online' && !state.over) wsSend({ type: 'leave_game' });
  clearBotTimer();

  state.mode = 'puzzle';
  clearAnalysisUI();
  state.currentPuzzle = p;
  state.puzzleStep = 0;
  state.puzzleSolvedCurrent = false;
  state.startFen = p.fen;
  state.viewPly = null;
  state.chess = new Chess(p.fen);
  state.myColor = state.chess.turn();
  state.orientation = state.myColor;
  state.selectedSquare = null;
  state.legalTargets = [];
  state.lastMove = null;
  state.hintSquares = [];
  state.over = false;
  state.winner = null;
  state.reason = null;
  state.onlineTimed = false;
  state.drawOfferBy = null;
  state.whiteDelta = 0;
  state.blackDelta = 0;

  const myName = state.user ? state.user.username : 'Oyuncu';
  const myRating = state.user ? state.user.rating : 1200;
  const diffLabel = p.difficulty === 'easy' ? 'KOLAY' : p.difficulty === 'medium' ? 'ORTA' : p.difficulty === 'hard' ? 'ZOR' : 'ÇOK ZOR';
  const sideLabel = state.myColor === 'w' ? 'Beyaz' : 'Siyah';
  const goalText = p.goal || `${Math.ceil(p.moves.length / 2)} hamlede mat`;

  state.whiteName = state.myColor === 'w' ? myName : `Bulmaca #${p.id}`;
  state.blackName = state.myColor === 'b' ? myName : `Bulmaca #${p.id}`;
  state.whiteRating = state.myColor === 'w' ? myRating : null;
  state.blackRating = state.myColor === 'b' ? myRating : null;

  modeTagEl.textContent = `BULMACA #${p.id} • ${diffLabel}`;
  puzzleTitleEl.textContent = `Bölüm #${p.id} • ${p.title}`;
  puzzleHintEl.textContent = `${sideLabel} oynar • Hedef: ${goalText}`;

  setStatus(`🧩 Bölüm #${p.id} (${diffLabel}): ${sideLabel} oynar — ${goalText}!`, '');
  renderPuzzlePanel();
  updateControls();
  renderAll();
}

async function markPuzzleSolved(puzzleId) {
  if (!state.user) return;
  if (!Array.isArray(state.user.solvedPuzzles)) state.user.solvedPuzzles = [];
  if (!state.user.solvedPuzzles.includes(puzzleId)) {
    state.user.solvedPuzzles.push(puzzleId);
    // Always persist locally so Render restarts never lose puzzle progress
    const map = getLocalUsers();
    const key = state.user.username.toLowerCase();
    if (map[key]) { map[key].solvedPuzzles = [...state.user.solvedPuzzles]; saveLocalUsers(map); }
    if (!state.offlineMode && state.token) {
      try {
        const res = await fetch(`${API_BASE}/api/puzzle-solved`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${state.token}` },
          body: JSON.stringify({ puzzleId }),
        });
        if (res.ok) { const data = await res.json(); state.user = data.user; }
      } catch { /* ignore */ }
    }
  }
  renderPuzzlePanel();
}

function handlePuzzleMove(from, to, promotion) {
  const p = state.currentPuzzle;
  if (!p || state.puzzleSolvedCurrent) return;

  const expectedUci = p.moves[state.puzzleStep];
  const playedUci = `${from}${to}${promotion || ''}`;

  let res = null;
  try { res = state.chess.move({ from, to, promotion: promotion || 'q' }); } catch { return; }
  if (!res) return;

  const isFinalStep = state.puzzleStep === p.moves.length - 1;
  const matchesExpected =
    playedUci === expectedUci ||
    (expectedUci.length === 5 && playedUci === expectedUci) ||
    (expectedUci.length === 4 && playedUci.startsWith(expectedUci));
  const isAlternateCheckmate = isFinalStep && state.chess.isCheckmate();

  if (matchesExpected || isAlternateCheckmate) {
    state.lastMove = { from: res.from, to: res.to, san: res.san, captured: res.captured, flags: res.flags };
    state.hintSquares = [];
    state.puzzleStep++;
    state.viewPly = null;

    if (state.puzzleStep >= p.moves.length || state.chess.isCheckmate()) {
      state.puzzleSolvedCurrent = true;
      state.over = true;
      sound.gameStart();
      setStatus(`✅ Harika! Bölüm #${p.id} çözüldü!`, 'status-win');
      puzzleHintEl.textContent = 'Doğru çözüm! Sonraki bölüme geçebilirsin.';
      markPuzzleSolved(p.id);
      renderAll();
    } else {
      playMoveSound(state.lastMove);
      setStatus('✓ Doğru hamle! Rakip yanıtlıyor...', '');
      renderAll();

      const oppUci = p.moves[state.puzzleStep];
      setTimeout(() => {
        if (state.mode !== 'puzzle' || state.currentPuzzle !== p) return;
        const oppRes = state.chess.move({ from: oppUci.slice(0, 2), to: oppUci.slice(2, 4), promotion: oppUci[4] || undefined });
        if (oppRes) {
          state.lastMove = { from: oppRes.from, to: oppRes.to, san: oppRes.san, captured: oppRes.captured, flags: oppRes.flags };
          state.puzzleStep++;
          playMoveSound(state.lastMove);
          const remaining = Math.ceil((p.moves.length - state.puzzleStep) / 2);
          setStatus(remaining <= 1 ? '🧩 Süper! Şimdi son bitirici hamleyi yap!' : `🧩 Doğru gidiyorsun! Kalan: ${remaining} hamle.`, '');
          renderAll();
        }
      }, 360);
    }
  } else {
    state.chess.undo();
    setStatus('❌ Yanlış hamle! Tekrar dene veya 💡 İpucu kullan.', 'status-loss');
    renderBoard();
  }
}

puzzleDiffSelector.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill-btn');
  if (!btn) return;
  state.puzzleDiff = btn.dataset.diff;
  syncPuzzleDiffButtons();
  renderPuzzlePanel();
});

puzzleHintBtn.addEventListener('click', () => {
  if (state.mode !== 'puzzle' || !state.currentPuzzle || state.puzzleSolvedCurrent) return;
  const uci = state.currentPuzzle.moves[state.puzzleStep];
  if (!uci) return;
  state.hintSquares = [uci.slice(0, 2), uci.slice(2, 4)];
  puzzleHintEl.textContent = `💡 İpucu: ${state.currentPuzzle.hint} (${uci.slice(0, 2)} → ${uci.slice(2, 4)})`;
  renderBoard();
});

puzzleRetryBtn.addEventListener('click', () => { if (state.currentPuzzle) loadPuzzle(state.currentPuzzle.id); });

puzzleNextBtn.addEventListener('click', () => {
  if (!state.currentPuzzle) { loadPuzzle(1); return; }
  const nextId = state.currentPuzzle.id < PUZZLES.length ? state.currentPuzzle.id + 1 : 1;
  const nextP = PUZZLES.find((x) => x.id === nextId);
  if (nextP) { state.puzzleDiff = nextP.difficulty; syncPuzzleDiffButtons(); loadPuzzle(nextId); }
});

// --- Move Handling ---
function canPlayerMovePiece(piece) {
  if (!piece || state.over || state.mode === 'review' || state.mode === 'spectate' || state.mode === 'sandbox') return false;
  if (state.viewPly !== null && state.viewPly < state.chess.history().length) return false;
  if (state.mode === 'online' || state.mode === 'bot' || state.mode === 'puzzle') {
    if (state.botThinking) return false;
    return piece.color === state.myColor && state.chess.turn() === state.myColor;
  }
  return false;
}

function selectSquare(sq) {
  const piece = state.chess.get(sq);
  if (piece && canPlayerMovePiece(piece)) {
    state.selectedSquare = sq;
    state.legalTargets = state.chess.moves({ square: sq, verbose: true });
  } else {
    state.selectedSquare = null;
    state.legalTargets = [];
  }
  renderBoard();
}

function tryMove(from, to) {
  const matching = state.chess.moves({ square: from, verbose: true }).filter((m) => m.to === to);
  if (matching.length === 0) return false;
  if (matching.some((m) => m.promotion)) {
    openPromotionModal(from, to, state.chess.turn());
    return true;
  }
  executeMove(from, to, undefined);
  return true;
}

function executeMove(from, to, promotion) {
  state.selectedSquare = null;
  state.legalTargets = [];

  if (state.mode === 'puzzle') { handlePuzzleMove(from, to, promotion); return; }
  if (state.mode === 'online') { wsSend({ type: 'move', from, to, promotion }); renderBoard(); return; }

  let result = null;
  try { result = state.chess.move({ from, to, promotion: promotion || 'q' }); } catch { return; }
  if (!result) return;

  state.lastMove = { from: result.from, to: result.to, san: result.san, captured: result.captured, flags: result.flags };
  state.viewPly = null;
  checkLocalGameOver();

  if (state.over) {
    sound.gameEnd();
    if (state.mode === 'bot') {
      const resType = state.winner === 'draw' ? 'draw' : state.winner === state.myColor ? 'win' : 'loss';
      reportBotGameResult(resType);
    }
  } else {
    playMoveSound(state.lastMove);
  }

  updateControls();
  renderAll();

  if (state.mode === 'bot' && !state.over && state.chess.turn() !== state.myColor) scheduleBotMove();
}

function playMoveSound(moveInfo) {
  if (state.chess.inCheck()) sound.check();
  else if (moveInfo && moveInfo.flags && (moveInfo.flags.includes('k') || moveInfo.flags.includes('q'))) sound.castle();
  else if (moveInfo && moveInfo.captured) sound.capture();
  else sound.move();
}

function openPromotionModal(from, to, color) {
  state.pendingPromo = { from, to };
  promoChoicesEl.innerHTML = '';
  for (const type of ['q', 'r', 'b', 'n']) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'promo-choice';
    btn.innerHTML = PIECE_SVGS[color + type.toUpperCase()];
    btn.addEventListener('click', () => {
      promoOverlayEl.classList.remove('visible');
      const { from: f, to: t } = state.pendingPromo;
      state.pendingPromo = null;
      executeMove(f, t, type);
    });
    promoChoicesEl.appendChild(btn);
  }
  promoOverlayEl.classList.add('visible');
}

promoOverlayEl.addEventListener('click', (e) => {
  if (e.target === promoOverlayEl) {
    promoOverlayEl.classList.remove('visible');
    state.pendingPromo = null;
    state.selectedSquare = null;
    state.legalTargets = [];
    renderBoard();
  }
});

// --- Rendering ---
function getSquareName(rowIdx, colIdx) {
  const rank = state.orientation === 'w' ? RANKS[rowIdx] : RANKS[7 - rowIdx];
  const file = state.orientation === 'w' ? FILES[colIdx] : FILES[7 - colIdx];
  return file + rank;
}

function findKingInCheckSquare(chessObj) {
  if (!chessObj.inCheck()) return null;
  const turn = chessObj.turn();
  const board = chessObj.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p && p.type === 'k' && p.color === turn) return FILES[c] + RANKS[r];
    }
  }
  return null;
}

function renderBoard() {
  boardEl.innerHTML = '';
  const { chess: displayChess, lastMove: displayLastMove, isLive } = getDisplayChess();
  const kingCheckSq = findKingInCheckSquare(displayChess);
  const targetMap = new Map();
  if (isLive) {
    for (const m of state.legalTargets) targetMap.set(m.to, m);
  }

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const sq = getSquareName(r, c);
      const isLight = (r + c) % 2 === 0;
      const piece = displayChess.get(sq);

      const sqEl = document.createElement('div');
      sqEl.className = `square ${isLight ? 'light' : 'dark'}`;
      sqEl.dataset.square = sq;

      if (displayLastMove && (displayLastMove.from === sq || displayLastMove.to === sq)) sqEl.classList.add('last-move');
      if (state.bestMoveSquares.includes(sq)) sqEl.classList.add('best-sq');
      if (isLive && state.premove && (state.premove.from === sq || state.premove.to === sq)) sqEl.classList.add('premove-sq');
      if (isLive && state.premoveSelect === sq) sqEl.classList.add('premove-selected');
      if (isLive && state.hintSquares.includes(sq)) sqEl.classList.add('hint-sq');
      if (isLive && state.selectedSquare === sq) sqEl.classList.add('selected');
      if (kingCheckSq === sq) sqEl.classList.add('in-check');

      if (c === 0) {
        const rankSpan = document.createElement('span');
        rankSpan.className = 'coord-rank';
        rankSpan.textContent = sq[1];
        sqEl.appendChild(rankSpan);
      }
      if (r === 7) {
        const fileSpan = document.createElement('span');
        fileSpan.className = 'coord-file';
        fileSpan.textContent = sq[0];
        sqEl.appendChild(fileSpan);
      }

      if (piece) {
        const pieceEl = document.createElement('div');
        pieceEl.className = 'piece';
        if (isLive && state.drag && state.drag.from === sq && state.drag.moved) pieceEl.classList.add('dragging-source');
        pieceEl.innerHTML = PIECE_SVGS[getPieceKey(piece)];
        sqEl.appendChild(pieceEl);
      }

      if (targetMap.has(sq)) {
        const indicator = document.createElement('div');
        indicator.className = piece ? 'capture-ring' : 'move-dot';
        sqEl.appendChild(indicator);
      } else if (isLive && state.premoveTargets.includes(sq)) {
        const indicator = document.createElement('div');
        indicator.className = 'premove-dot';
        sqEl.appendChild(indicator);
      }

      boardEl.appendChild(sqEl);
    }
  }
  renderArrows();
}

// --- Lichess-style Right-Click SVG Arrows & Circles ---
function clearArrows() {
  state.arrows = [];
  state.circles = [];
  renderArrows();
}

function squareToSvgCenter(sq) {
  const fIdx = FILES.indexOf(sq[0]);
  const rIdx = RANKS.indexOf(sq[1]);
  const col = state.orientation === 'w' ? fIdx : 7 - fIdx;
  const row = state.orientation === 'w' ? rIdx : 7 - rIdx;
  return { x: col * 100 + 50, y: row * 100 + 50 };
}

function renderArrows() {
  if (!arrowLayerEl) return;
  let svg = '';
  const drawOneArrow = (from, to, color, width = 17) => {
    const p1 = squareToSvgCenter(from);
    const p2 = squareToSvgCenter(to);
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy);
    if (len < 10) return '';
    const ux = dx / len;
    const uy = dy / len;
    const headLen = 34;
    const headWidth = 22;
    const endX = p2.x - ux * 10;
    const endY = p2.y - uy * 10;
    const lineEndX = endX - ux * headLen;
    const lineEndY = endY - uy * headLen;
    const leftX = lineEndX - uy * headWidth;
    const leftY = lineEndY + ux * headWidth;
    const rightX = lineEndX + uy * headWidth;
    const rightY = lineEndY - ux * headWidth;
    return `<line x1="${p1.x}" y1="${p1.y}" x2="${lineEndX}" y2="${lineEndY}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" />`
      + `<polygon points="${endX},${endY} ${leftX},${leftY} ${rightX},${rightY}" fill="${color}" />`;
  };
  // AI Analysis best-move PURPLE arrow (shown for every move in analysis)
  if (state.analysis && state.analysisArrow) {
    svg += drawOneArrow(state.analysisArrow.from, state.analysisArrow.to, 'rgba(168, 85, 247, 0.88)', 18);
  }
  // Queued Premove PURPLE arrow so the player sees their planned premove clearly
  if (state.premove && (state.mode === 'online' || state.mode === 'bot') && !state.over) {
    svg += drawOneArrow(state.premove.from, state.premove.to, 'rgba(168, 85, 247, 0.78)', 15);
  }
  for (const c of state.circles) {
    const pt = squareToSvgCenter(c.sq);
    svg += `<circle cx="${pt.x}" cy="${pt.y}" r="43" fill="none" stroke="${c.color}" stroke-width="8" />`;
  }
  for (const a of state.arrows) {
    svg += drawOneArrow(a.from, a.to, a.color, 17);
  }
  arrowLayerEl.innerHTML = svg;
}

function renderMoves() {
  const history = state.chess.history();
  const activePly = state.viewPly === null ? history.length : state.viewPly;
  updateReplayButtons();

  if (history.length === 0) {
    movesListEl.innerHTML =
      '<div class="moves-empty">Henüz hamle yapılmadı.<br />Taşları sürükleyerek veya tıklayarak oynayabilirsin.</div>';
    return;
  }

  movesListEl.innerHTML = '';
  for (let i = 0; i < history.length; i += 2) {
    const row = document.createElement('div');
    row.className = 'move-row';

    const num = document.createElement('span');
    num.className = 'move-num';
    num.textContent = `${i / 2 + 1}.`;
    row.appendChild(num);

    const wInfo = state.analysis ? state.analysis.plies[i] : null;
    const wBadge = wInfo ? `<span class="move-badge ${wInfo.cls}">${wInfo.symbol}</span>` : '';
    const wCell = document.createElement('span');
    wCell.className = 'move-cell' + (i + 1 === activePly ? ' current' : '');
    wCell.innerHTML = `${escapeHtml(history[i])}${wBadge}`;
    wCell.addEventListener('click', () => setReplayPly(i + 1));
    row.appendChild(wCell);

    const bCell = document.createElement('span');
    if (history[i + 1]) {
      const bInfo = state.analysis ? state.analysis.plies[i + 1] : null;
      const bBadge = bInfo ? `<span class="move-badge ${bInfo.cls}">${bInfo.symbol}</span>` : '';
      bCell.className = 'move-cell' + (i + 2 === activePly ? ' current' : '');
      bCell.innerHTML = `${escapeHtml(history[i + 1])}${bBadge}`;
      bCell.addEventListener('click', () => setReplayPly(i + 2));
    }
    row.appendChild(bCell);

    movesListEl.appendChild(row);
  }
  if (state.viewPly === null) movesListEl.scrollTop = movesListEl.scrollHeight;
}

function computeCaptured() {
  const initial = { w: { p: 8, n: 2, b: 2, r: 2, q: 1 }, b: { p: 8, n: 2, b: 2, r: 2, q: 1 } };
  const current = { w: { p: 0, n: 0, b: 0, r: 0, q: 0 }, b: { p: 0, n: 0, b: 0, r: 0, q: 0 } };
  const values = { p: 1, n: 3, b: 3, r: 5, q: 9 };
  let matW = 0, matB = 0;

  for (const row of state.chess.board()) {
    for (const p of row) {
      if (!p || p.type === 'k') continue;
      current[p.color][p.type]++;
      if (p.color === 'w') matW += values[p.type];
      else matB += values[p.type];
    }
  }

  const capturedByW = [], capturedByB = [];
  for (const t of ['q', 'r', 'b', 'n', 'p']) {
    for (let i = 0; i < Math.max(0, initial.b[t] - current.b[t]); i++) capturedByW.push('b' + t.toUpperCase());
    for (let i = 0; i < Math.max(0, initial.w[t] - current.w[t]); i++) capturedByB.push('w' + t.toUpperCase());
  }
  return { capturedByW, capturedByB, diffW: matW - matB, diffB: matB - matW };
}

function renderCapturedRow(container, keys, diff) {
  container.innerHTML = '';
  if (state.mode === 'puzzle') return;
  for (const key of keys) {
    const span = document.createElement('span');
    span.className = 'captured-piece';
    span.innerHTML = PIECE_SVGS[key];
    container.appendChild(span);
  }
  if (diff > 0) {
    const badge = document.createElement('span');
    badge.className = 'mat-diff';
    badge.textContent = `+${diff}`;
    container.appendChild(badge);
  }
}

function renderDeltaBadge(el, delta) {
  if (!state.over || !delta) { el.style.display = 'none'; return; }
  el.style.display = 'inline-block';
  el.textContent = delta > 0 ? `+${delta}` : `${delta}`;
  el.className = `rating-delta ${delta >= 0 ? 'pos' : 'neg'}`;
}

function renderPlayers() {
  const topColor = state.orientation === 'w' ? 'b' : 'w';
  const bottomColor = state.orientation;

  topSwatchEl.className = `color-swatch ${topColor === 'w' ? 'white' : 'black'}`;
  bottomSwatchEl.className = `color-swatch ${bottomColor === 'w' ? 'white' : 'black'}`;

  topPlayerNameEl.textContent = topColor === 'w' ? state.whiteName : state.blackName;
  bottomPlayerNameEl.textContent = bottomColor === 'w' ? state.whiteName : state.blackName;

  const topR = topColor === 'w' ? state.whiteRating : state.blackRating;
  const botR = bottomColor === 'w' ? state.whiteRating : state.blackRating;
  topPlayerRatingEl.textContent = topR ? `(${topR})` : '';
  bottomPlayerRatingEl.textContent = botR ? `(${botR})` : '';

  renderDeltaBadge(topRatingDeltaEl, topColor === 'w' ? state.whiteDelta : state.blackDelta);
  renderDeltaBadge(bottomRatingDeltaEl, bottomColor === 'w' ? state.whiteDelta : state.blackDelta);

  const turn = state.chess.turn();
  topPlayerCardEl.classList.toggle('active-turn', !state.over && turn === topColor);
  bottomPlayerCardEl.classList.toggle('active-turn', !state.over && turn === bottomColor);

  const cap = computeCaptured();
  renderCapturedRow(topCapturedEl, topColor === 'w' ? cap.capturedByW : cap.capturedByB, topColor === 'w' ? cap.diffW : cap.diffB);
  renderCapturedRow(bottomCapturedEl, bottomColor === 'w' ? cap.capturedByW : cap.capturedByB, bottomColor === 'w' ? cap.diffW : cap.diffB);

  renderClocks();
}

function formatClock(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

function renderClocks() {
  if (state.mode !== 'online' || !state.onlineTimed) {
    topClockEl.textContent = '∞';
    bottomClockEl.textContent = '∞';
    topClockEl.className = 'clock';
    bottomClockEl.className = 'clock';
    return;
  }

  let wMs = state.whiteMs, bMs = state.blackMs;
  const started = state.chess.history().length > 0;
  if (!state.over && started && state.clockSyncedAt) {
    const elapsed = Date.now() - state.clockSyncedAt;
    if (state.chess.turn() === 'w') wMs = Math.max(0, wMs - elapsed);
    else bMs = Math.max(0, bMs - elapsed);
  }

  const topColor = state.orientation === 'w' ? 'b' : 'w';
  const topMs = topColor === 'w' ? wMs : bMs;
  const bottomMs = topColor === 'w' ? bMs : wMs;

  topClockEl.textContent = formatClock(topMs);
  bottomClockEl.textContent = formatClock(bottomMs);

  const turn = state.chess.turn();
  topClockEl.className = 'clock' + (!state.over && started && turn === topColor ? (topMs < 20000 ? ' low' : ' running') : '');
  bottomClockEl.className = 'clock' + (!state.over && started && turn !== topColor ? (bottomMs < 20000 ? ' low' : ' running') : '');
}

function setStatus(text, variant = '') {
  statusTextEl.textContent = text;
  statusBannerEl.className = 'status-banner' + (variant ? ` ${variant}` : '');
}

function renderStatus() {
  const turn = state.chess.turn();
  turnIndicatorEl.textContent = state.over ? 'Bitti' : `Sıra: ${turn === 'w' ? 'Beyaz' : 'Siyah'}`;

  if (state.mode === 'puzzle' || state.mode === 'review' || state.mode === 'spectate') return;

  if (state.over) {
    const reasonLabels = {
      checkmate: 'Şah Mat', timeout: 'Süre Bitti', resign: 'Terk',
      disconnect: 'Rakip Ayrıldı', stalemate: 'Pat', repetition: 'Üçlü Tekrar',
      insufficient: 'Yetersiz Materyal', agreement: 'Anlaşmalı Beraberlik', draw: 'Beraberlik',
    };
    const rText = reasonLabels[state.reason] || 'Oyun Bitti';
    const myDelta = state.myColor === 'w' ? state.whiteDelta : state.blackDelta;
    const deltaStr = myDelta ? ` (${myDelta > 0 ? '+' : ''}${myDelta} ELO)` : '';

    if (state.winner === 'draw') {
      setStatus(`½ - ½ Beraberlik (${rText})${deltaStr}`, 'status-draw');
    } else {
      const winnerLabel = state.winner === 'w' ? 'Beyaz' : 'Siyah';
      if (state.mode === 'sandbox') setStatus(`${winnerLabel} kazandı! (${rText})`, 'status-win');
      else if (state.winner === state.myColor) setStatus(`🎉 Kazandın! ${winnerLabel} galip (${rText})${deltaStr}`, 'status-win');
      else setStatus(`Kaybettin. ${winnerLabel} kazandı (${rText})${deltaStr}`, 'status-loss');
    }
    return;
  }

  if (state.waitingInQueue) { setStatus('Rakip bekleniyor... Başka bir oyuncu tıkladığında maç başlayacak.', ''); return; }
  if (state.activeRoomCode) { setStatus(`🔗 Özel oda (${state.activeRoomCode}) — Arkadaşın bekleniyor...`, ''); return; }
  if (state.mode === 'sandbox') {
    modeTagEl.textContent = 'ANA SAYFA';
    setStatus('Hoş geldin! Çevrimiçi oyna, botla kapış, turnuvaya katıl veya 400 bulmacadan birini çöz.', '');
    return;
  }
  if (state.mode === 'bot') {
    if (state.botThinking) setStatus('🤖 tcches Bot düşünüyor...', '');
    else if (turn === state.myColor) setStatus(`Sıra sende (${state.myColor === 'w' ? 'Beyaz' : 'Siyah'})${state.chess.inCheck() ? ' — ŞAH!' : ''}`, '');
    else setStatus('Bot hamlesi bekleniyor...', '');
    return;
  }
  if (state.mode === 'online') {
    const checkMsg = state.chess.inCheck() ? ' — ŞAH!' : '';
    if (turn === state.myColor) setStatus(`Sıra sende (${state.myColor === 'w' ? 'Beyaz' : 'Siyah'})${checkMsg}`, '');
    else setStatus(`Rakibin hamlesi bekleniyor...${checkMsg}`, '');
  }
}

function updateControls() {
  const inActiveOnline = state.mode === 'online' && !state.over;
  const inActiveBot = state.mode === 'bot' && !state.over;
  resignBtn.disabled = !(inActiveOnline || inActiveBot);
  drawBtn.disabled = !inActiveOnline;
  const showDrawOffer = inActiveOnline && state.drawOfferBy && state.drawOfferBy !== state.myColor;
  drawOfferBarEl.classList.toggle('visible', !!showDrawOffer);
  if (homeOverlayEl) {
    homeOverlayEl.classList.toggle('hidden', state.mode !== 'sandbox');
  }
}

function renderAll() {
  renderBoard();
  renderMoves();
  renderPlayers();
  renderStatus();
  updateControls();
}

// --- Pointer Drag & Click ---
function getSquareFromPoint(clientX, clientY) {
  const rect = boardEl.getBoundingClientRect();
  if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) return null;
  const col = Math.floor(((clientX - rect.left) / rect.width) * 8);
  const row = Math.floor(((clientY - rect.top) / rect.height) * 8);
  if (col < 0 || col > 7 || row < 0 || row > 7) return null;
  return getSquareName(row, col);
}

// --- Premove (Ön Hamle) Engine (Purple Highlight + Auto-Play when Turn Arrives) ---
function canPremoveNow() {
  if (state.over || (state.mode !== 'online' && state.mode !== 'bot')) return false;
  if (state.viewPly !== null && state.viewPly < state.chess.history().length) return false;
  return state.chess.turn() !== state.myColor;
}

function getPremoveTargets(sq) {
  const piece = state.chess.get(sq);
  if (!piece || piece.color !== state.myColor) return [];
  const f = FILES.indexOf(sq[0]);
  const r = Number(sq[1]);
  const out = [];
  const add = (nf, nr) => {
    if (nf >= 0 && nf <= 7 && nr >= 1 && nr <= 8) {
      const t = FILES[nf] + nr;
      if (t !== sq) out.push(t);
    }
  };
  if (piece.type === 'p') {
    const dir = piece.color === 'w' ? 1 : -1;
    add(f, r + dir);
    if ((piece.color === 'w' && r === 2) || (piece.color === 'b' && r === 7)) add(f, r + 2 * dir);
    add(f - 1, r + dir);
    add(f + 1, r + dir);
  } else if (piece.type === 'n') {
    for (const [df, dr] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) add(f + df, r + dr);
  } else if (piece.type === 'k') {
    for (let df = -1; df <= 1; df++) for (let dr = -1; dr <= 1; dr++) if (df || dr) add(f + df, r + dr);
    if (piece.color === 'w' && sq === 'e1') { add(6, 1); add(2, 1); }
    if (piece.color === 'b' && sq === 'e8') { add(6, 8); add(2, 8); }
  } else {
    const dirs = [];
    if (piece.type === 'b' || piece.type === 'q') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
    if (piece.type === 'r' || piece.type === 'q') dirs.push([-1,0],[1,0],[0,-1],[0,1]);
    for (const [df, dr] of dirs) {
      for (let step = 1; step <= 7; step++) add(f + df * step, r + dr * step);
    }
  }
  return out;
}

function clearPremove() {
  state.premove = null;
  state.premoveSelect = null;
  state.premoveTargets = [];
}

function tryExecutePremove() {
  if (!state.premove || state.over) return;
  if (state.mode !== 'online' && state.mode !== 'bot') { clearPremove(); return; }
  if (state.chess.turn() !== state.myColor) return;
  const pm = state.premove;
  clearPremove();
  const legal = state.chess.moves({ square: pm.from, verbose: true }).find((m) => m.to === pm.to);
  if (legal) {
    executeMove(pm.from, pm.to, legal.promotion ? 'q' : undefined);
  } else {
    renderBoard();
  }
}

boardEl.addEventListener('contextmenu', (e) => e.preventDefault());

boardEl.addEventListener('pointerdown', (e) => {
  const sq = getSquareFromPoint(e.clientX, e.clientY);
  if (!sq) return;

  // Right-click cancels queued premove OR starts drawing an arrow/circle
  if (e.button === 2) {
    if (state.premove || state.premoveSelect) {
      clearPremove();
      renderBoard();
    }
    state.rightDragFrom = sq;
    return;
  }

  if (e.button !== 0 && e.pointerType === 'mouse') return;

  // Left-click clears any drawn right-click arrows/circles
  if (state.arrows.length > 0 || state.circles.length > 0) {
    clearArrows();
  }

  // Handle PREMOVE click/drag when it's opponent's turn
  if (canPremoveNow()) {
    if (state.premoveSelect && state.premoveTargets.includes(sq)) {
      state.premove = { from: state.premoveSelect, to: sq };
      state.premoveSelect = null;
      state.premoveTargets = [];
      renderBoard();
      return;
    }
    const piece = state.chess.get(sq);
    if (!piece || piece.color !== state.myColor) {
      clearPremove();
      renderBoard();
      return;
    }
    state.premoveSelect = sq;
    state.premoveTargets = getPremoveTargets(sq);
    renderBoard();

    const ghost = document.createElement('div');
    ghost.className = 'drag-ghost';
    ghost.innerHTML = PIECE_SVGS[getPieceKey(piece)];
    ghost.style.display = 'none';
    ghost.style.left = `${e.clientX}px`;
    ghost.style.top = `${e.clientY}px`;
    document.body.appendChild(ghost);
    state.drag = { from: sq, ghostEl: ghost, startX: e.clientX, startY: e.clientY, moved: false, isPremove: true };
    return;
  }

  if (state.selectedSquare && state.legalTargets.some((m) => m.to === sq)) {
    tryMove(state.selectedSquare, sq);
    return;
  }

  const piece = state.chess.get(sq);
  if (!piece || !canPlayerMovePiece(piece)) {
    state.selectedSquare = null;
    state.legalTargets = [];
    renderBoard();
    return;
  }

  selectSquare(sq);

  const ghost = document.createElement('div');
  ghost.className = 'drag-ghost';
  ghost.innerHTML = PIECE_SVGS[getPieceKey(piece)];
  ghost.style.display = 'none';
  ghost.style.left = `${e.clientX}px`;
  ghost.style.top = `${e.clientY}px`;
  document.body.appendChild(ghost);

  state.drag = { from: sq, ghostEl: ghost, startX: e.clientX, startY: e.clientY, moved: false, isPremove: false };
});

window.addEventListener('pointermove', (e) => {
  if (!state.drag) return;
  if (!state.drag.moved && Math.hypot(e.clientX - state.drag.startX, e.clientY - state.drag.startY) > 5) {
    state.drag.moved = true;
    state.drag.ghostEl.style.display = 'block';
    renderBoard();
  }
  if (state.drag.moved) {
    state.drag.ghostEl.style.left = `${e.clientX}px`;
    state.drag.ghostEl.style.top = `${e.clientY}px`;
  }
});

window.addEventListener('pointerup', (e) => {
  // Finish right-click Lichess arrow or circle
  if (e.button === 2 && state.rightDragFrom) {
    const from = state.rightDragFrom;
    state.rightDragFrom = null;
    const to = getSquareFromPoint(e.clientX, e.clientY);
    if (to) {
      const color = e.shiftKey
        ? 'rgba(204, 40, 40, 0.85)'
        : e.altKey
        ? 'rgba(35, 130, 230, 0.85)'
        : e.ctrlKey
        ? 'rgba(225, 175, 20, 0.85)'
        : 'rgba(21, 120, 27, 0.84)';
      if (to === from) {
        const idx = state.circles.findIndex((c) => c.sq === to);
        if (idx !== -1) state.circles.splice(idx, 1);
        else state.circles.push({ sq: to, color });
      } else {
        const idx = state.arrows.findIndex((a) => a.from === from && a.to === to);
        if (idx !== -1) state.arrows.splice(idx, 1);
        else state.arrows.push({ from, to, color });
      }
      renderArrows();
    }
    return;
  }

  if (!state.drag) return;
  const drag = state.drag;
  state.drag = null;
  drag.ghostEl.remove();

  if (drag.moved) {
    const dropSq = getSquareFromPoint(e.clientX, e.clientY);
    if (drag.isPremove) {
      if (dropSq && dropSq !== drag.from && state.premoveTargets.includes(dropSq)) {
        state.premove = { from: drag.from, to: dropSq };
      }
      state.premoveSelect = null;
      state.premoveTargets = [];
      renderBoard();
    } else if (dropSq && dropSq !== drag.from && state.legalTargets.some((m) => m.to === dropSq)) {
      tryMove(drag.from, dropSq);
    } else {
      renderBoard();
    }
  }
});

// --- UI Button Listeners ---
tcSelector.addEventListener('click', (e) => {
  const btn = e.target.closest('.tc-tile, .pill-btn');
  if (!btn) return;
  tcSelector.querySelectorAll('.tc-tile, .pill-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  state.selectedTC = btn.dataset.tc;
});

botLevelSelector.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill-btn');
  if (!btn) return;
  botLevelSelector.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('active-gold'));
  btn.classList.add('active-gold');
  state.botLevel = Number(btn.dataset.level);
});

botColorSelector.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill-btn');
  if (!btn) return;
  botColorSelector.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('active-gold'));
  btn.classList.add('active-gold');
  state.botColorChoice = btn.dataset.color;
});

playOnlineBtn.addEventListener('click', () => {
  if (!state.connected) {
    setStatus('Sunucuya bağlanılamadı. Sunucunun açık olduğundan emin ol.', 'status-loss');
    return;
  }
  clearBotTimer();
  wsSend({
    type: 'join_queue',
    timeControl: state.selectedTC,
    token: state.token,
    username: state.user ? state.user.username : undefined,
  });
});

cancelQueueBtn.addEventListener('click', () => wsSend({ type: 'leave_queue' }));
playBotBtn.addEventListener('click', () => startBotGame());

flipBoardBtn.addEventListener('click', () => {
  state.orientation = state.orientation === 'w' ? 'b' : 'w';
  renderBoard();
  renderPlayers();
});

resignBtn.addEventListener('click', () => {
  if (state.over) return;
  if (state.mode === 'online') {
    wsSend({ type: 'resign' });
  } else if (state.mode === 'bot') {
    clearBotTimer();
    state.over = true;
    state.winner = state.myColor === 'w' ? 'b' : 'w';
    state.reason = 'resign';
    sound.gameEnd();
    reportBotGameResult('loss');
    updateControls();
    renderAll();
  }
});

drawBtn.addEventListener('click', () => {
  if (state.mode === 'online' && !state.over) {
    wsSend({ type: 'offer_draw' });
    setStatus('Beraberlik teklifi gönderildi.', '');
  }
});

acceptDrawBtn.addEventListener('click', () => wsSend({ type: 'offer_draw' }));
declineDrawBtn.addEventListener('click', () => wsSend({ type: 'decline_draw' }));

themeToggleBtn.addEventListener('click', () => {
  document.body.classList.remove(...THEMES.filter(Boolean));
  state.themeIdx = (state.themeIdx + 1) % THEMES.length;
  if (THEMES[state.themeIdx]) document.body.classList.add(THEMES[state.themeIdx]);
  themeToggleBtn.innerHTML = `<span class="btn-ico">🎨</span><span>${THEME_NAMES[state.themeIdx]}</span>`;
});

soundToggleBtn.addEventListener('click', () => {
  sound.enabled = !sound.enabled;
  soundToggleBtn.innerHTML = sound.enabled
    ? '<span class="btn-ico">🔊</span><span>Ses</span>'
    : '<span class="btn-ico">🔇</span><span>Sessiz</span>';
});

setInterval(() => {
  if (state.mode === 'online' && state.onlineTimed && !state.over) renderClocks();
}, 250);

// --- Waiting Queue Multiplication Quiz (+1 / -1 ELO) ---
const mathWait = {
  a: 0,
  b: 0,
  answer: 0,
  correct: 0,
  wrong: 0,
  net: 0,
};

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function nextMathWaitQuestion() {
  const r = Math.random();
  let a;
  let b;
  if (r < 0.45) {
    // 2-digit x 1-digit (12..99 x 2..9)
    a = randInt(12, 99);
    b = randInt(2, 9);
  } else if (r < 0.8) {
    // 3-digit x 1-digit (101..499 x 2..9)
    a = randInt(101, 499);
    b = randInt(2, 9);
  } else {
    // Small 2-digit x 2-digit (11..25 x 11..19)
    a = randInt(11, 25);
    b = randInt(11, 19);
  }
  mathWait.a = a;
  mathWait.b = b;
  mathWait.answer = a * b;
  if (mathWaitQuestionEl) mathWaitQuestionEl.textContent = `${a} × ${b} = ?`;
  if (mathWaitInputEl) mathWaitInputEl.value = '';
}

function startMathWaitQuiz() {
  mathWait.correct = 0;
  mathWait.wrong = 0;
  mathWait.net = 0;
  if (mathWaitScoreEl) mathWaitScoreEl.textContent = '+1 / -1 ELO';
  if (mathWaitFeedbackEl) {
    mathWaitFeedbackEl.textContent = '';
    mathWaitFeedbackEl.className = 'math-wait-feedback';
  }
  nextMathWaitQuestion();
  setTimeout(() => {
    if (mathWaitInputEl && state.waitingInQueue) mathWaitInputEl.focus();
  }, 50);
}

async function applyWaitMathRatingDelta(delta) {
  if (!state.user) return;
  const cat = getRatingCategoryFromTc(state.selectedTc);
  const r = ensureClientRatings(state.user);
  r[cat] = Math.max(100, r[cat] + delta);
  state.user.ratings = r;
  state.user.rating = Math.round((r.bullet + r.blitz + r.rapid + r.classical) / 4);
  updateUserHeader();
  // Persist to localStorage backup
  const localMap = getLocalUsers();
  const key = state.user.username.toLowerCase();
  if (localMap[key]) {
    localMap[key].rating = state.user.rating;
    localMap[key].ratings = { ...r };
    saveLocalUsers(localMap);
  }
  // Persist to server
  if (!state.offlineMode && state.token) {
    try {
      const res = await fetch(`${API_BASE}/api/rating-delta`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${state.token}`,
        },
        body: JSON.stringify({ delta, timeControl: state.selectedTc }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.user && state.user) {
          state.user = data.user;
          updateUserHeader();
          if (localMap[key]) {
            localMap[key].rating = data.user.rating;
            localMap[key].ratings = data.user.ratings;
            saveLocalUsers(localMap);
          }
        }
      }
    } catch { /* ignore network hiccup */ }
  }
}

if (mathWaitFormEl) {
  mathWaitFormEl.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!state.waitingInQueue || !mathWaitInputEl) return;
    const raw = mathWaitInputEl.value.trim();
    if (!raw) {
      mathWaitInputEl.focus();
      return;
    }
    const guess = Number(raw);
    if (!Number.isFinite(guess)) return;

    if (guess === mathWait.answer) {
      mathWait.correct++;
      mathWait.net++;
      sound.move();
      if (mathWaitFeedbackEl) {
        mathWaitFeedbackEl.textContent = '✅ Doğru! (+1 ELO)';
        mathWaitFeedbackEl.className = 'math-wait-feedback ok';
      }
      applyWaitMathRatingDelta(1);
    } else {
      mathWait.wrong++;
      mathWait.net--;
      sound.capture();
      if (mathWaitFeedbackEl) {
        mathWaitFeedbackEl.textContent = `❌ Yanlış! Doğru: ${mathWait.answer} (-1 ELO)`;
        mathWaitFeedbackEl.className = 'math-wait-feedback err';
      }
      applyWaitMathRatingDelta(-1);
    }

    if (mathWaitScoreEl) {
      const netStr = mathWait.net >= 0 ? `+${mathWait.net}` : `${mathWait.net}`;
      mathWaitScoreEl.textContent = `✅${mathWait.correct} ❌${mathWait.wrong} (${netStr})`;
    }
    nextMathWaitQuestion();
    mathWaitInputEl.focus();
  });
}

// --- Home Quick-Launch Buttons & Keyboard Shortcuts ---
if (quickOnlineBtn) quickOnlineBtn.addEventListener('click', () => playOnlineBtn.click());
if (quickBotBtn) quickBotBtn.addEventListener('click', () => playBotBtn.click());
if (quickExtremeBtn) {
  quickExtremeBtn.addEventListener('click', () => {
    switchLeftTab('puzzle');
    state.puzzleDiff = 'extreme';
    syncPuzzleDiffButtons();
    const solved = new Set((state.user && state.user.solvedPuzzles) || []);
    const target = PUZZLES.find((p) => p.difficulty === 'extreme' && !solved.has(p.id))
      || PUZZLES.find((p) => p.difficulty === 'extreme')
      || PUZZLES[0];
    if (target) loadPuzzle(target.id);
  });
}
if (quickTournBtn) quickTournBtn.addEventListener('click', () => tournamentBtn.click());

document.addEventListener('keydown', (e) => {
  const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
  if (!authGateEl.classList.contains('hidden')) return;
  if (e.key === 'f' || e.key === 'F') {
    flipBtn.click();
  } else if (e.key === 'ArrowLeft') {
    navPrevBtn.click();
  } else if (e.key === 'ArrowRight') {
    navNextBtn.click();
  }
});

// Boot
connectWS();
tryAutoLogin();
