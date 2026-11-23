/* ============================================================
   GAME — Castle Buster (2-player artillery siege)
   Turn-based cannon duels over destructible block castles.
   Drag-to-aim with trajectory preview, wind, particles,
   screen shake, crumbling debris. Modes: local 2P pass-and-play,
   solo vs bot, PeerJS 1v1 rooms (deterministic lockstep:
   host seeds each round, shots travel as inputs only).
   ============================================================ */
(() => {
  const $ = (id) => document.getElementById(id);

  const ROOM_PREFIX = "thcb-";
  const ROOM_TTL = 30 * 60 * 1000;
  const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const WIN_SCORE = 2;
  const LW = 316, LH = 212;         // logical scene size
  const GROUND = 192;
  const GRAV = 170;                  // px/s^2
  const DT = 1 / 240;                // fixed physics step
  const STEPS = 4;                   // steps per rAF (~1/60s playback)
  const BOOM_R = 15;
  const BW = 10, BH = 8;             // castle block size
  const SIDE_COLOR = ["#818cf8", "#fbbf24"];
  const SIDE_DARK = ["#4c51a8", "#a97a12"];
  const STONE = [122, 132, 152];
  const SOLDIER_R = 5;               // defender body radius
  const MAX_PULL = 36;               // slingshot max draw length (px)

  /* ---------- elements ---------- */
  const gamePanel = $("panel-game");
  const stage = $("cbStage");
  const canvas = $("cbCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const windBox = $("cbWind");
  const windArrow = $("cbWindArrow");
  const windTxt = $("cbWindVal");
  const bannerEl = $("cbBanner");
  const aimEl = $("cbAim");
  const winBox = $("cbWinner");
  const winTitle = $("cbWinnerTitle");
  const winSub = $("cbWinnerSub");
  const nextBtn = $("cbNextBtn");
  const controls = $("cbControls");
  const angleIn = $("cbAngle");
  const powerIn = $("cbPower");
  const fireBtn = $("cbFireBtn");
  const logEl = $("cbLog");
  const settingsBox = $("cbSettings");
  const onlineBox = $("gameOnline");
  const netStatus = $("netStatus");
  const lobby = $("gameLobby");
  const modeBtns = { local: $("gmLocal"), bot: $("gmBot"), online: $("gmOnline") };
  if (!canvas || !ctx) return;

  /* ---------- settings (persisted) ---------- */
  const DEF_S = { wind: true, botLevel: "normal", sound: true, volume: 0.5 };
  let S = { ...DEF_S };

  function loadSettings(cb) {
    try {
      chrome.storage.local.get(["cbSettings"], (r) => {
        if (r && r.cbSettings) S = { ...DEF_S, ...r.cbSettings };
        applySettingsToUI();
        if (cb) cb();
      });
    } catch (_) {
      try {
        S = { ...DEF_S, ...JSON.parse(localStorage.getItem("cbSettings") || "{}") };
      } catch (__) {}
      applySettingsToUI();
      if (cb) cb();
    }
  }

  function saveSettings() {
    try { chrome.storage.local.set({ cbSettings: S }); }
    catch (_) { try { localStorage.setItem("cbSettings", JSON.stringify(S)); } catch (__) {} }
  }

  function applySettingsToUI() {
    const w = $("cbSetWind"), b = $("cbSetBot"), s = $("cbSetSound");
    if (w) w.checked = S.wind;
    if (b) b.value = S.botLevel;
    if (s) s.checked = S.sound;
  }

  /* ---------- sounds (WebAudio, no assets) ---------- */
  let actx = null;
  function tone(freq, dur, type = "sine", gain = 0.08, delay = 0) {
    if (!S.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const t = actx.currentTime + delay;
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(gain * S.volume, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(actx.destination);
      o.start(t);
      o.stop(t + dur);
    } catch (_) {}
  }
  const sfx = {
    launch: () => { tone(92, 0.2, "sawtooth", 0.12); tone(58, 0.28, "triangle", 0.1, 0.02); },
    boom: () => { tone(55, 0.42, "sawtooth", 0.13); tone(36, 0.5, "triangle", 0.11, 0.03); tone(210, 0.07, "square", 0.05); },
    crumble: () => { tone(170, 0.12, "triangle", 0.06); tone(120, 0.16, "triangle", 0.05, 0.08); },
    turn: () => tone(880, 0.07, "sine", 0.06),
    squeak: () => { tone(950, 0.07, "square", 0.05); tone(1350, 0.09, "square", 0.04, 0.06); },
    win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.18, "triangle", 0.1, i * 0.14)),
    err: () => tone(140, 0.15, "square", 0.07),
  };
  const unlockAudio = () => { try { actx = actx || new AudioContext(); } catch (_) {} };
  document.addEventListener("click", unlockAudio, { once: true });

  /* ---------- helpers ---------- */
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function mkCode() {
    let s = "";
    for (let i = 0; i < 6; i++) s += CODE_CHARS[(Math.random() * CODE_CHARS.length) | 0];
    return s;
  }
  function log(msg) {
    if (!logEl) return;
    const d = document.createElement("div");
    d.className = "cb-log-line";
    d.textContent = msg;
    logEl.appendChild(d);
    while (logEl.children.length > 40) logEl.firstChild.remove();
    logEl.scrollTop = logEl.scrollHeight;
  }
  let bannerT = null;
  function banner(txt, ms = 1300) {
    bannerEl.textContent = txt;
    bannerEl.hidden = false;
    bannerEl.classList.remove("show");
    void bannerEl.offsetWidth;
    bannerEl.classList.add("show");
    clearTimeout(bannerT);
    bannerT = setTimeout(() => { bannerEl.hidden = true; }, ms);
  }
  function netSay(msg, cls) {
    if (!netStatus) return;
    netStatus.textContent = msg;
    netStatus.className = "game-net-status" + (cls ? " " + cls : "");
  }

  /* ---------- match state ---------- */
  let mode = "idle";                  // idle | local | bot | host | guest
  let M = null;                       // match state
  let mySide = 0;
  let proj = null;                    // live cannonball
  let debris = [];                    // detached falling blocks
  let parts = [];                     // particles
  let shake = 0;
  let aim = { deg: 45, pow: 62, active: false };
  let enemyAim = { deg: 45, pow: 60 };// remote player's reported aim
  let clouds = [];
  let settleT = 0;
  let trailT = 0;
  let flagWave = 0;

  /* deterministic wind for a given turn of a round */
  function windFor(seed, round, turnCount) {
    if (!M.windOn) return 0;
    const r = mulberry32(((seed + round * 101) ^ Math.imul(turnCount + 1, 2654435761)) >>> 0);
    return (r() * 2 - 1) * 26;
  }

  function cannonPos(side) {
    return { x: side === 0 ? 78 : LW - 78, y: GROUND };
  }

  /* slingshot pouch rest point (the fork the ball hangs on) */
  function slingAnchor(side) {
    const cp = cannonPos(side);
    return { x: cp.x, y: cp.y - 10 };
  }

  /* where the pulled-back pouch sits for a given aim */
  function pouchPos(side, deg, pow) {
    const a = slingAnchor(side);
    const dir = side === 0 ? 1 : -1;
    const rad = (deg * Math.PI) / 180;
    const pull = (pow / 100) * MAX_PULL;
    return { x: a.x - dir * Math.cos(rad) * pull, y: a.y + Math.sin(rad) * pull };
  }

  /* ---------- scene building (seeded) ---------- */
  function buildCastle(side, rng) {
    const ir = (n) => Math.floor(rng() * n);
    const cols = 5;
    const x0 = side === 0 ? 8 : LW - 8 - cols * BW;
    const tL = 1 + ir(3), tR = 1 + ir(3), kk = 3 + ir(3);
    const heights = [2 + tL, 2 + tL, 2 + kk, 2 + tR, 2 + tR];
    const blocks = [];
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < heights[c]; r++) {
        const isTop = r === heights[c] - 1;
        const isKeep = c === 2 && isTop;
        const hp = isKeep ? 2 : isTop ? 1 : 2;
        blocks.push({
          x: x0 + c * BW, y: GROUND - (r + 1) * BH, w: BW, h: BH,
          hp, max: hp, keep: isKeep, dead: false,
          shade: 0.82 + rng() * 0.34, lit: rng() < 0.18,
        });
      }
    }
    return blocks;
  }

  function keepBlock(side) {
    return M.castles[side].find((b) => b.keep);
  }

  /* defenders perch on the top block of columns 0 / 2 (keep) / 4 */
  function makeSoldiers(side) {
    const cols = 5;
    const x0 = side === 0 ? 8 : LW - 8 - cols * BW;
    return [0, 1, 2, 3, 4]
      .map((c) => {
        let top = null;
        for (const b of M.castles[side])
          if (Math.round((b.x - x0) / BW) === c && (!top || b.y < top.y)) top = b;
        if (!top) return null;
        const edge = c === 2 ? top.w - 2.5 : top.w / 2; // keep defender clear of the flag pole
        return { x: top.x + edge, y: top.y, perch: top, side, alive: true, falling: false, vy: 0 };
      })
      .filter(Boolean);
  }

  const allSoldiers = () => (M.soldiers ? M.soldiers[0].concat(M.soldiers[1]) : []);

  function buildScene(seed) {
    const rng = mulberry32(seed);
    M.castles = [buildCastle(0, rng), buildCastle(1, rng)];
    M.flags = [0, 1].map((s) => {
      const k = keepBlock(s);
      return { x: k.x + 2, y: k.y, fall: false, fy: 0, rot: 0 };
    });
    M.soldiers = [makeSoldiers(0), makeSoldiers(1)];
    clouds = [];
    for (let i = 0; i < 5; i++) {
      clouds.push({
        x: Math.random() * LW, y: 12 + Math.random() * 44,
        s: 0.6 + Math.random() * 0.9, v: 2 + Math.random() * 4,
      });
    }
  }

  /* ---------- match / round flow ---------- */
  function newMatch(seed, names, windOn) {
    M = { seed, round: 0, scores: [0, 0], names, windOn,
          castles: null, flags: null, turn: 0, turnCount: 0,
          wind: 0, phase: "idle", pendingWin: null };
    proj = null; debris = []; parts = [];
    renderScore();
  }

  function startRound(seed) {
    if (seed != null) M.seed = seed;
    buildScene(M.seed + M.round * 7919);
    M.turn = M.round % 2;
    M.turnCount = 0;
    M.pendingWin = null;
    M.phase = "aim";
    proj = null; debris = [];
    winBox.hidden = true;
    nextBtn.hidden = true;
    startTurn();
  }

  function startTurn() {
    M.wind = windFor(M.seed, M.round, M.turnCount);
    M.phase = "aim";
    aim.deg = 45; aim.pow = 62; aim.active = false;
    angleIn.value = "45"; powerIn.value = "62";
    updateWindUI();
    banner(M.names[M.turn] + " — fire!");
    sfx.turn();
    updateControls();
    maybeBot();
  }

  function nextTurn() {
    M.turnCount++;
    M.turn = (M.round + M.turnCount) % 2;
    startTurn();
  }

  function endTurn() {
    if (M.shotKills)
      log(M.names[M.turn] + " smashed " + M.shotKills + " block" + (M.shotKills > 1 ? "s" : "") + "!");
    if (M.pendingWin != null) return endRound(M.pendingWin);
    nextTurn();
  }

  function endRound(winner) {
    M.phase = "over";
    M.scores[winner]++;
    renderScore();
    const matchWon = M.scores[winner] >= WIN_SCORE;
    winTitle.textContent = matchWon ? M.names[winner] + " wins the match!" : M.names[winner] + " wipes out the defense!";
    winSub.textContent = matchWon
      ? M.scores[0] + " – " + M.scores[1]
      : "Round " + (M.round + 2) + " up next";
    nextBtn.textContent = matchWon ? "New match" : "Next round";
    nextBtn.hidden = !(mode === "local" || mode === "bot" || mode === "host");
    winBox.hidden = false;
    sfx.win();
    confetti(winner);
    log(M.names[winner] + (matchWon ? " wins the match " : " wins round " + (M.round + 1)) + " (" + M.scores[0] + "–" + M.scores[1] + ")");
    updateControls();
  }

  function renderScore() {
    $("gp1Label").textContent = M ? M.names[0] : "P1";
    $("gp2Label").textContent = M ? M.names[1] : "P2";
    $("gameScoreVal").textContent = M ? M.scores[0] + " – " + M.scores[1] : "—";
  }

  function updateWindUI() {
    if (!windBox) return;
    const w = M.wind;
    windBox.hidden = false;
    windArrow.textContent = Math.abs(w) < 1 ? "·" : w > 0 ? "→" : "←";
    windTxt.textContent = Math.abs(w) < 1 ? "calm" : String(Math.round(Math.abs(w) / 26 * 9));
  }

  /* ---------- aiming ---------- */
  function canAim() {
    if (!M || M.phase !== "aim") return false;
    if (mode === "local") return true;
    if (mode === "bot") return M.turn === 0;
    if (mode === "host" || mode === "guest") return M.turn === mySide;
    return false;
  }

  function updateControls() {
    const on = canAim();
    angleIn.disabled = powerIn.disabled = fireBtn.disabled = !on;
    canvas.classList.toggle("can-aim", on);
    if (!on) aimEl.hidden = true;
  }

  function setAim(deg, pow, silent) {
    aim.deg = clamp(deg, 5, 85);
    aim.pow = clamp(pow, 10, 100);
    angleIn.value = String(Math.round(aim.deg));
    powerIn.value = String(Math.round(aim.pow));
    aimEl.textContent = Math.round(aim.deg) + "° · " + Math.round(aim.pow) + "%";
    if (!silent) aimEl.hidden = !canAim();
    sendAimThrottled();
  }

  let aimSendT = 0;
  function sendAimThrottled() {
    if (mode !== "host" && mode !== "guest") return;
    const now = Date.now();
    if (now - aimSendT < 70) return;
    aimSendT = now;
    send({ t: "aim", a: Math.round(aim.deg), p: Math.round(aim.pow) });
  }

  function canvasPoint(e) {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * LW, y: (e.clientY - r.top) / r.height * LH };
  }

  /* pull-back slingshot aim: drag anywhere, the pouch stretches from
     the anchor toward the pointer; launch fires opposite the pull */
  function updateAimFromEvent(e) {
    const p = canvasPoint(e);
    const a = slingAnchor(M.turn);
    const dir = M.turn === 0 ? 1 : -1;
    const vx = a.x - p.x, vy = a.y - p.y;
    const len = Math.hypot(vx, vy) || 1;
    const pull = Math.min(len, MAX_PULL);
    const ux = vx / len, uy = vy / len; // unit launch direction
    const deg = (Math.atan2(-uy, Math.max(ux * dir, 0.06)) * 180) / Math.PI;
    setAim(deg, (pull / MAX_PULL) * 100);
  }

  function fire() {
    if (!canAim()) return;
    const a = Math.round(aim.deg), p = Math.round(aim.pow);
    send({ t: "shot", a, p });
    fireShot(M.turn, a, p);
  }

  function fireShot(side, deg, pow) {
    const dir = side === 0 ? 1 : -1;
    const rad = deg * Math.PI / 180;
    const p0 = slingAnchor(side); // ball exits at the fork — pouch is only the draw handle
    const v = 95 + pow * 1.3;
    proj = { x: p0.x, y: p0.y, vx: dir * Math.cos(rad) * v, vy: -Math.sin(rad) * v };
    M.shotKills = 0;
    M.phase = "flying";
    trailT = 0;
    muzzleFlash(p0.x, p0.y, rad, dir);
    addShake(2.4);
    sfx.launch();
    aimEl.hidden = true;
    updateControls();
  }

  /* ---------- physics ---------- */
  function blockAt(x, y) {
    for (const bl of M.castles)
      for (const b of bl)
        if (!b.dead && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b;
    return null;
  }

  /* first hit along a segment: block or ground */
  function segHit(x0, y0, x1, y1) {
    const d = Math.hypot(x1 - x0, y1 - y0);
    const n = Math.max(1, Math.ceil(d / 2));
    for (let i = 1; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      const y = y0 + (y1 - y0) * i / n;
      if (y >= GROUND) return { x, y: GROUND, kind: "ground" };
      if (blockAt(x, y)) return { x, y, kind: "block" };
    }
    return null;
  }

  function stepProj() {
    const p = proj;
    p.vy += GRAV * DT;
    p.vx += M.wind * DT;
    const ox = p.x, oy = p.y;
    p.x += p.vx * DT;
    p.y += p.vy * DT;
    trailT += DT;
    if (trailT > 0.018) {
      trailT = 0;
      parts.push({ type: "smoke", x: p.x, y: p.y, vx: (Math.random() - 0.5) * 6, vy: -6 - Math.random() * 6,
        life: 0.5, max: 0.5, size: 2 + Math.random() * 2 });
    }
    for (const arr of M.soldiers)
      for (const s of arr)
        if (s.alive && Math.hypot(p.x - s.x, p.y - (s.y - SOLDIER_R)) < SOLDIER_R + 3)
          killSoldier(s, "hit");
    const hit = segHit(ox, oy, p.x, p.y);
    if (hit) {
      proj = null;
      explode(hit.x, hit.y);
      M.phase = "settle";
      settleT = 0;
    } else if (p.x < -30 || p.x > LW + 30 || p.y > LH + 30) {
      proj = null;
      M.phase = "settle";
      settleT = 0;
      log(M.names[M.turn] + " missed.");
    }
  }

  function explode(x, y) {
    addShake(6);
    sfx.boom();
    parts.push({ type: "flash", x, y, life: 0.22, max: 0.22, size: BOOM_R * 2.4 });
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, sp = 30 + Math.random() * 130;
      parts.push({ type: "spark", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30,
        life: 0.4 + Math.random() * 0.35, max: 0.75, size: 1 + Math.random() * 1.6 });
    }
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * Math.PI * 2, sp = 8 + Math.random() * 30;
      parts.push({ type: "smoke", x: x + (Math.random() - 0.5) * 10, y: y + (Math.random() - 0.5) * 8,
        vx: Math.cos(a) * sp, vy: -12 - Math.random() * 18, life: 0.9 + Math.random() * 0.6, max: 1.4, size: 3 + Math.random() * 4 });
    }
    for (const side of [0, 1]) {
      for (const b of M.castles[side]) {
        if (b.dead) continue;
        const d = Math.hypot(b.x + b.w / 2 - x, b.y + b.h / 2 - y);
        if (d < BOOM_R + b.w / 2) {
          b.hp -= d < BOOM_R * 0.62 ? 2 : 1;
          if (b.hp <= 0) killBlock(b, side, x, y);
        }
      }
      crumble(side);
    }
    for (const s of allSoldiers()) {
      if (!s.alive) continue;
      const d = Math.hypot(s.x - x, s.y - SOLDIER_R - y);
      if (d < BOOM_R + SOLDIER_R) killSoldier(s, "blast");
      else if (d < BOOM_R + SOLDIER_R + 14) {
        /* shockwave knocks the defender off its perch — tumbles and dies */
        s.falling = true;
        s.vy = -24;
        s.vx = (s.x - x >= 0 ? 1 : -1) * 24;
      }
    }
  }

  /* a defender goes down — poof + squeak; last one loses the round */
  function killSoldier(s, cause) {
    if (!s.alive) return;
    s.alive = false;
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * Math.PI * 2, sp = 10 + Math.random() * 42;
      parts.push({ type: "smoke", x: s.x, y: s.y - SOLDIER_R,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 8,
        life: 0.5 + Math.random() * 0.4, max: 0.9, size: 2 + Math.random() * 3 });
    }
    sfx.squeak();
    log(M.names[s.side] + " lost a defender!");
    if (M.soldiers[s.side].every((x) => !x.alive)) M.pendingWin = 1 - s.side;
  }

  function killBlock(b, side, bx, by) {
    b.dead = true;
    M.shotKills++;
    if (b.keep) M.flags[side].fall = true;
    for (let i = 0; i < 5; i++) {
      parts.push({ type: "chunk", x: b.x + Math.random() * b.w, y: b.y + Math.random() * b.h,
        vx: (Math.random() - 0.5) * 70 + (bx != null ? (b.x + b.w / 2 - bx) * 3 : 0),
        vy: -30 - Math.random() * 60, rot: 0, vr: (Math.random() - 0.5) * 12,
        life: 0.9 + Math.random() * 0.5, max: 1.4, size: 1.5 + Math.random() * 2 });
    }
  }

  /* detached (unsupported) blocks topple as debris */
  function crumble(side) {
    const bl = M.castles[side];
    const alive = bl.filter((b) => !b.dead);
    const supported = new Set();
    const stack = alive.filter((b) => b.y + b.h >= GROUND - 0.5);
    for (const b of stack) supported.add(b);
    const touch = (a, b) =>
      Math.abs((a.x + a.w / 2) - (b.x + b.w / 2)) <= BW + 0.5 &&
      Math.abs((a.y + a.h / 2) - (b.y + b.h / 2)) <= BH + 0.5;
    while (stack.length) {
      const b = stack.pop();
      for (const o of alive)
        if (!supported.has(o) && touch(b, o)) { supported.add(o); stack.push(o); }
    }
    let fell = false;
    for (const b of alive) {
      if (supported.has(b)) continue;
      b.dead = true;
      M.shotKills++;
      fell = true;
      if (b.keep) M.flags[side].fall = true;
      /* deterministic debris velocity — online lockstep stays in sync */
      const h = mulberry32(((Math.round(b.x) * 73856093) ^ (Math.round(b.y) * 19349663) ^ (side * 7919)) >>> 0);
      debris.push({
        x: b.x, y: b.y, w: b.w, h: b.h, shade: b.shade, keep: b.keep,
        vx: (h() - 0.5) * 14, vy: -8 - h() * 14,
        rot: 0, vr: (h() - 0.5) * 5, life: 1.7,
      });
    }
    if (fell) sfx.crumble();
  }

  /* falling blocks — deterministic physics (runs in fixed sim steps);
     they crush defenders they land on */
  function stepDebris(dt) {
    for (let i = debris.length - 1; i >= 0; i--) {
      const d = debris[i];
      d.vy += GRAV * 0.9 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.rot += d.vr * dt;
      if (d.y + d.h >= GROUND) {
        d.y = GROUND - d.h;
        if (Math.abs(d.vy) > 18) { d.vy *= -0.28; d.vx *= 0.6; d.vr *= 0.5; }
        else { d.vy = 0; d.vx *= 0.8; d.vr *= 0.7; d.life -= dt * 1.6; }
      }
      d.life -= dt * 0.25;
      if (d.life <= 0 || d.y > LH + 20) { debris.splice(i, 1); continue; }
      for (const s of allSoldiers()) {
        if (!s.alive) continue;
        if (Math.abs(d.x + d.w / 2 - s.x) < d.w / 2 + SOLDIER_R &&
            Math.abs(d.y + d.h / 2 - (s.y - SOLDIER_R)) < d.h / 2 + SOLDIER_R)
          killSoldier(s, "crush");
      }
    }
  }

  /* defenders whose perch was destroyed tumble down and die on landing */
  function stepSoldiers(dt) {
    for (const s of allSoldiers()) {
      if (!s.alive) continue;
      if (!s.falling && s.perch.dead) { s.falling = true; s.vy = 0; s.vx = 0; }
      if (!s.falling) continue;
      const prevY = s.y;
      s.vy += GRAV * 0.9 * dt;
      if (s.vx) s.x += s.vx * dt;
      s.y += s.vy * dt;
      let landed = s.y >= GROUND;
      if (!landed) {
        for (const bl of M.castles) {
          for (const b of bl)
            if (!b.dead && s.x >= b.x - 1 && s.x <= b.x + b.w + 1 && prevY <= b.y && s.y >= b.y)
              landed = true;
          if (landed) break;
        }
      }
      if (landed) killSoldier(s, "fell");
    }
  }

  function simStep() {
    if (M.phase === "flying") stepProj();
    if (debris.length) stepDebris(DT);
    stepSoldiers(DT);
  }

  /* ---------- particles / debris ---------- */
  function muzzleFlash(x, y, rad, dir) {
    parts.push({ type: "flash", x, y, life: 0.14, max: 0.14, size: 12 });
    for (let i = 0; i < 8; i++) {
      const a = rad + (Math.random() - 0.5) * 0.9;
      parts.push({ type: "smoke", x, y, vx: dir * Math.cos(a) * (20 + Math.random() * 30),
        vy: -Math.sin(a) * (20 + Math.random() * 30), life: 0.5 + Math.random() * 0.3, max: 0.8, size: 2 + Math.random() * 3 });
    }
  }

  function confetti(winnerSide) {
    const k = keepBlock(winnerSide);
    const cx = k ? k.x + k.w / 2 : (winnerSide === 0 ? 40 : LW - 40);
    for (let i = 0; i < 60; i++) {
      parts.push({ type: "confetti", x: cx + (Math.random() - 0.5) * 30, y: 30 + Math.random() * 30,
        vx: (Math.random() - 0.5) * 60, vy: -20 - Math.random() * 50,
        rot: Math.random() * 6, vr: (Math.random() - 0.5) * 10,
        life: 1.6 + Math.random() * 0.8, max: 2.4, size: 2 + Math.random() * 2,
        color: [SIDE_COLOR[winnerSide], "#ffffff", "#34d399", "#f472b6"][i % 4] });
    }
  }

  function addShake(v) { shake = Math.min(9, shake + v); }

  function stepFrame(dt) {
    for (const c of clouds) {
      c.x += c.v * c.s * dt;
      if (c.x > LW + 40) c.x = -40;
    }
    flagWave += dt * 5;
    shake = Math.max(0, shake - dt * 14);
    if (M && M.flags)
      for (const f of M.flags)
        if (f.fall && f.fy < 30) { f.fy += 55 * dt; f.rot += 2.6 * dt; }
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life -= dt;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      if (p.type === "spark" || p.type === "chunk" || p.type === "confetti") p.vy += GRAV * (p.type === "confetti" ? 0.35 : 0.8) * dt;
      if (p.type === "smoke") { p.vy -= 14 * dt; p.vx *= 0.98; }
      if (p.vx) p.x += p.vx * dt;
      if (p.vy) p.y += p.vy * dt;
      if (p.vr) p.rot += p.vr * dt;
      if ((p.type === "chunk" || p.type === "confetti") && p.y > GROUND - 1) { p.y = GROUND - 1; p.vy *= -0.3; p.vx *= 0.7; }
    }
    if (M && M.phase === "settle") {
      settleT += dt;
      if (settleT > 0.85 && debris.length === 0) endTurn();
    }
  }

  /* ---------- rendering ---------- */
  function fitCanvas() {
    const dpr = window.devicePixelRatio || 1;
    const w = stage.clientWidth || 316;
    canvas.style.height = Math.round(w * LH / LW) + "px";
    const px = Math.round(w * dpr);
    if (canvas.width !== px) {
      canvas.width = px;
      canvas.height = Math.round(px * LH / LW);
    }
  }

  function drawFlag(f, side, t) {
    const dir = side === 0 ? 1 : -1;
    const wave = Math.sin(t + side * 2) * 2;
    ctx.save();
    if (f.fall) {
      if (f.fy >= 30) { ctx.restore(); return; }
      ctx.translate(f.x, f.y + f.fy);
      ctx.rotate(dir * f.rot);
      ctx.globalAlpha = Math.max(0, 1 - f.fy / 30);
    } else {
      ctx.translate(f.x, f.y);
    }
    ctx.strokeStyle = "#c8ccd8";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -12);
    ctx.stroke();
    ctx.fillStyle = SIDE_COLOR[side];
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(dir * 9, -10 + wave * 0.5);
    ctx.lineTo(0, -7 + wave * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawCastle(side, t) {
    const f = M.flags[side];
    for (const b of M.castles[side]) {
      if (b.dead) continue;
      const [r, g, bl] = STONE.map((v) => Math.round(v * b.shade));
      ctx.fillStyle = `rgb(${r},${g},${bl})`;
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.strokeStyle = "rgba(15,18,26,0.55)";
      ctx.lineWidth = 1;
      ctx.strokeRect(b.x + 0.5, b.y + 0.5, b.w - 1, b.h - 1);
      if (b.hp < b.max) {
        ctx.strokeStyle = "rgba(15,18,26,0.7)";
        ctx.beginPath();
        ctx.moveTo(b.x + 1.5, b.y + 1);
        ctx.lineTo(b.x + b.w * 0.55, b.y + b.h * 0.6);
        ctx.lineTo(b.x + b.w * 0.3, b.y + b.h - 1);
        ctx.stroke();
      }
      if (b.lit && b.hp === b.max) {
        ctx.fillStyle = "rgba(255,214,120,0.55)";
        ctx.fillRect(b.x + 3, b.y + 2.5, 3, 3.5);
      }
      if (b.keep) {
        ctx.strokeStyle = SIDE_COLOR[side];
        ctx.lineWidth = 1;
        ctx.strokeRect(b.x + 1.5, b.y + 1.5, b.w - 3, b.h - 3);
      }
    }
    drawFlag(f, side, t);
  }

  /* wooden slingshot — bands stretch to the pouch while armed */
  function drawLauncher(side) {
    const cp = cannonPos(side);
    const dir = side === 0 ? 1 : -1;
    const tipA = { x: cp.x - 4.5 * dir, y: cp.y - 15 };
    const tipB = { x: cp.x + 3.5 * dir, y: cp.y - 15 };
    ctx.strokeStyle = "#7a5233";
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cp.x, cp.y);
    ctx.lineTo(cp.x - 1 * dir, cp.y - 7);
    ctx.lineTo(tipA.x, tipA.y);
    ctx.moveTo(cp.x - 1 * dir, cp.y - 7);
    ctx.lineTo(tipB.x, tipB.y);
    ctx.stroke();
    ctx.fillStyle = "#5d3f24";
    ctx.fillRect(cp.x - 3, cp.y - 2, 6, 2);
    /* pouch + loaded ball while this side is armed */
    let pouch = null;
    if (M && M.turn === side && M.phase === "aim") {
      const remote = (mode === "host" || mode === "guest") && side !== mySide;
      pouch = pouchPos(side, remote ? enemyAim.deg : aim.deg, remote ? enemyAim.pow : aim.pow);
    }
    if (pouch) {
      ctx.strokeStyle = "#241d14";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(tipA.x, tipA.y);
      ctx.lineTo(pouch.x, pouch.y);
      ctx.moveTo(tipB.x, tipB.y);
      ctx.lineTo(pouch.x, pouch.y);
      ctx.stroke();
      ctx.fillStyle = "#16181f";
      ctx.beginPath();
      ctx.arc(pouch.x, pouch.y, 3.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.22)";
      ctx.beginPath();
      ctx.arc(pouch.x - 1, pouch.y - 1, 1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* helmeted defenders perched on the castle */
  function drawSoldiers(t) {
    for (const s of allSoldiers()) {
      if (!s.alive) continue;
      const bob = s.falling ? 0 : Math.sin(t * 3 + s.x) * 0.5;
      const cy = s.y - SOLDIER_R + bob;
      ctx.save();
      if (s.falling) {
        ctx.translate(s.x, cy);
        ctx.rotate(Math.min(0.6, s.vy * 0.01) * (s.side === 0 ? 1 : -1));
        ctx.translate(-s.x, -cy);
      }
      ctx.fillStyle = "#8fbf6f";
      ctx.beginPath();
      ctx.arc(s.x, cy, SOLDIER_R, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(15,18,26,0.5)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = SIDE_COLOR[s.side];
      ctx.beginPath();
      ctx.arc(s.x, cy - 1, SOLDIER_R * 0.78, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = "#14171e";
      ctx.fillRect(s.x - 2.4, cy - 0.6, 1.3, 1.4);
      ctx.fillRect(s.x + 1.1, cy - 0.6, 1.3, 1.4);
      ctx.fillStyle = "#6da04f";
      ctx.beginPath();
      ctx.arc(s.x, cy + 1.8, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawGhost() {
    if (!canAim() || !aim.active) return;
    const dir = M.turn === 0 ? 1 : -1;
    const rad = aim.deg * Math.PI / 180;
    const p0 = slingAnchor(M.turn);
    let x = p0.x, y = p0.y;
    const v = 95 + aim.pow * 1.3;
    let vx = dir * Math.cos(rad) * v, vy = -Math.sin(rad) * v;
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    for (let i = 0; i < 130; i++) {
      vy += GRAV * DT * 3;
      vx += M.wind * DT * 3;
      const ox = x, oy = y;
      x += vx * DT * 3;
      y += vy * DT * 3;
      if (segHit(ox, oy, x, y)) break;
      if (i % 4 === 0) {
        ctx.beginPath();
        ctx.arc(x, y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      if (x < -20 || x > LW + 20 || y > LH + 10) break;
    }
  }

  function render(t) {
    ctx.setTransform(canvas.width / LW, 0, 0, canvas.height / LH, 0, 0);
    const g = ctx.createLinearGradient(0, 0, 0, LH);
    g.addColorStop(0, "#101a30");
    g.addColorStop(0.62, "#1b2b4a");
    g.addColorStop(1, "#2a3550");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, LW, LH);

    ctx.save();
    if (shake > 0.2)
      ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);

    /* sun */
    ctx.fillStyle = "rgba(255,205,110,0.16)";
    ctx.beginPath(); ctx.arc(268, 30, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffd66e";
    ctx.beginPath(); ctx.arc(268, 30, 10, 0, Math.PI * 2); ctx.fill();

    /* clouds */
    for (const c of clouds) {
      ctx.fillStyle = "rgba(214,224,244,0.10)";
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, 18 * c.s, 5.5 * c.s, 0, 0, Math.PI * 2);
      ctx.ellipse(c.x + 10 * c.s, c.y + 2, 12 * c.s, 4.5 * c.s, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    /* far hills */
    ctx.fillStyle = "#1d2b33";
    ctx.beginPath();
    ctx.moveTo(0, GROUND);
    ctx.quadraticCurveTo(70, 150, 150, GROUND);
    ctx.quadraticCurveTo(230, 158, LW, GROUND);
    ctx.closePath();
    ctx.fill();

    /* ground */
    const gg = ctx.createLinearGradient(0, GROUND, 0, LH);
    gg.addColorStop(0, "#2f4630");
    gg.addColorStop(1, "#1c2b1e");
    ctx.fillStyle = gg;
    ctx.fillRect(0, GROUND, LW, LH - GROUND);
    ctx.fillStyle = "#3d5a3e";
    ctx.fillRect(0, GROUND, LW, 2);

    if (M && M.castles) {
      drawCastle(0, t);
      drawCastle(1, t);
      drawSoldiers(t);
      drawLauncher(0);
      drawLauncher(1);
    }

    /* detached falling blocks */
    for (const d of debris) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, d.life);
      ctx.translate(d.x + d.w / 2, d.y + d.h / 2);
      ctx.rotate(d.rot);
      const [r, g2, b2] = STONE.map((v) => Math.round(v * d.shade));
      ctx.fillStyle = `rgb(${r},${g2},${b2})`;
      ctx.fillRect(-d.w / 2, -d.h / 2, d.w, d.h);
      ctx.strokeStyle = "rgba(15,18,26,0.55)";
      ctx.strokeRect(-d.w / 2 + 0.5, -d.h / 2 + 0.5, d.w - 1, d.h - 1);
      ctx.restore();
    }

    drawGhost();

    /* cannonball */
    if (proj) {
      ctx.fillStyle = "#16181f";
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.25)";
      ctx.beginPath();
      ctx.arc(proj.x - 1, proj.y - 1, 1, 0, Math.PI * 2);
      ctx.fill();
    }

    /* particles */
    for (const p of parts) {
      const k = Math.max(0, p.life / p.max);
      if (p.type === "flash") {
        ctx.fillStyle = `rgba(255,214,140,${(k * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1.2 - k * 0.4), 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === "spark") {
        ctx.fillStyle = `rgba(255,${Math.round(140 + 90 * k)},60,${k.toFixed(3)})`;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      } else if (p.type === "smoke") {
        ctx.fillStyle = `rgba(160,168,184,${(k * 0.32).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1.6 - k * 0.6), 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === "chunk") {
        ctx.save();
        ctx.globalAlpha = k;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = "#6d7688";
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      } else if (p.type === "confetti") {
        ctx.save();
        ctx.globalAlpha = Math.min(1, k * 1.6);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  /* ---------- main loop ---------- */
  let lastT = 0;
  function loop(ts) {
    requestAnimationFrame(loop);
    const t = ts / 1000;
    const dt = Math.min(0.05, t - lastT || 0.016);
    lastT = t;
    const panelOpen = !gamePanel || gamePanel.classList.contains("active");
    if (!panelOpen || stage.hidden) return;
    if (!M) { render(t); return; }
    for (let i = 0; i < STEPS; i++) simStep();
    stepFrame(dt);
    render(t);
  }

  /* ---------- input ---------- */
  canvas.addEventListener("pointerdown", (e) => {
    if (!canAim()) return;
    aim.active = true;
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    updateAimFromEvent(e);
    e.preventDefault();
  });
  canvas.addEventListener("pointermove", (e) => {
    if (aim.active && canAim()) updateAimFromEvent(e);
  });
  const releaseAim = (e) => {
    if (!aim.active) return;
    aim.active = false;
    if (canAim()) fire();
  };
  canvas.addEventListener("pointerup", releaseAim);
  canvas.addEventListener("pointercancel", releaseAim);

  canvas.addEventListener("keydown", (e) => {
    if (!canAim()) return;
    if (e.key === "ArrowUp") setAim(aim.deg + 1, aim.pow);
    else if (e.key === "ArrowDown") setAim(aim.deg - 1, aim.pow);
    else if (e.key === "ArrowRight") setAim(aim.deg, aim.pow + 2);
    else if (e.key === "ArrowLeft") setAim(aim.deg, aim.pow - 2);
    else if (e.key === " " || e.key === "Enter") fire();
    else return;
    e.preventDefault();
  });

  angleIn.addEventListener("input", () => setAim(+angleIn.value, aim.pow, true));
  powerIn.addEventListener("input", () => setAim(aim.deg, +powerIn.value, true));
  fireBtn.addEventListener("click", fire);

  nextBtn.addEventListener("click", () => {
    if (M.scores[0] >= WIN_SCORE || M.scores[1] >= WIN_SCORE) {
      M.scores = [0, 0];
      M.round = 0;
    } else {
      M.round++;
    }
    const seed = (Math.random() * 0x7fffffff) | 0;
    if (mode === "host") sendAll({ t: "go", seed, round: M.round, scores: M.scores, windOn: M.windOn });
    if (mode === "host" || mode === "local" || mode === "bot") {
      M.seed = seed;
      startRound();
      renderScore();
    }
  });

  /* ---------- bot ---------- */
  let botTimer = null;
  function maybeBot() {
    if (mode !== "bot" || !M || M.phase !== "aim" || M.turn !== 1) return;
    clearTimeout(botTimer);
    const token = M.turnCount + ":" + M.round;
    botTimer = setTimeout(() => {
      if (!M || mode !== "bot" || M.phase !== "aim" || M.turn !== 1) return;
      if (token !== M.turnCount + ":" + M.round) return;
      const s = botShot();
      setAim(s.deg, s.pow, true);
      fireShot(1, s.deg, s.pow);
    }, 700 + Math.random() * 700);
  }

  function botShot() {
    /* aim at the nearest living defender — easiest target first */
    let foe = null;
    for (const s of M.soldiers[0]) if (s.alive && (!foe || s.x > foe.x)) foe = s;
    const k = keepBlock(0);
    const tx = foe ? foe.x : k && !k.dead ? k.x + k.w / 2 : 33;
    const ty = foe ? foe.y - SOLDIER_R : k && !k.dead ? k.y : GROUND - 30;
    let best = { deg: 45, pow: 60, score: 1e9 };
    for (let deg = 20; deg <= 80; deg += 4) {
      for (let pow = 25; pow <= 100; pow += 5) {
        const score = shotScore(1, deg, pow, tx, ty);
        if (score < best.score) best = { deg, pow, score };
      }
    }
    const noise = { easy: [7, 16], normal: [3, 7], hard: [0.8, 2] }[S.botLevel] || [3, 7];
    return {
      deg: clamp(best.deg + (Math.random() - 0.5) * 2 * noise[0], 5, 85),
      pow: clamp(best.pow + (Math.random() - 0.5) * 2 * noise[1], 10, 100),
    };
  }

  /* simulate a shot, return how close the explosion lands to target */
  function shotScore(side, deg, pow, tx, ty) {
    const dir = side === 0 ? 1 : -1;
    const rad = deg * Math.PI / 180;
    const p0 = slingAnchor(side);
    let x = p0.x, y = p0.y;
    const v = 95 + pow * 1.3;
    let vx = dir * Math.cos(rad) * v, vy = -Math.sin(rad) * v;
    for (let i = 0; i < 1400; i++) {
      vy += GRAV * DT;
      vx += M.wind * DT;
      const ox = x, oy = y;
      x += vx * DT;
      y += vy * DT;
      const hit = segHit(ox, oy, x, y);
      if (hit) return Math.hypot(hit.x - tx, hit.y - ty) - (hit.kind === "block" ? BOOM_R * 0.5 : 0);
      if (x < -30 || x > LW + 30 || y > LH + 30) return 500 + Math.abs(x - tx) * 0.2;
    }
    return 999;
  }

  /* ---------- mode / lobby wiring ---------- */
  function setMode(m) {
    const prev = mode;
    mode = m;
    for (const k of ["local", "bot", "online"])
      if (modeBtns[k]) modeBtns[k].classList.toggle("selected", m === k);
    onlineBox.hidden = m !== "online";
    if (m === "local" || m === "bot") {
      stage.hidden = false;
      controls.hidden = false;
      fitCanvas();
      const names = m === "local" ? ["Player 1", "Player 2"] : ["You", "Bot"];
      newMatch((Math.random() * 0x7fffffff) | 0, names, S.wind);
      mySide = 0;
      startRound();
      log(m === "local" ? "Local match — pass and play." : "Solo match vs " + S.botLevel + " bot.");
    } else {
      if (prev !== "host" && prev !== "guest") {
        stage.hidden = true;
        controls.hidden = true;
        M = null;
      }
      if (m === "online") netSay(room ? "In room " + room.code : "Create or join a room to play");
    }
  }

  /* ---------- rooms (PeerJS, 1v1) ---------- */
  let peer = null, conn = null, conns = new Map(), room = null, roster = [];
  let ttlClock = null;
  const peerReady = () => typeof Peer !== "undefined";

  const send = (m) => { try { if (conn) conn.send(m); } catch (_) {} };
  const sendAll = (m) => { for (const c of conns.keys()) { try { c.send(m); } catch (_) {} } };

  function enterLobby() {
    lobby.hidden = false;
    $("roomCode").textContent = room.code;
    renderRoster();
    startTimerClock();
  }

  function leaveRoom(keepMsg) {
    clearInterval(ttlClock);
    if (peer) { try { peer.destroy(); } catch (_) {} }
    peer = null; conn = null; conns = new Map();
    room = null; roster = [];
    lobby.hidden = true;
    if (!keepMsg) netSay("");
  }

  function closeRoom(reason) {
    sendAll({ t: "bye", r: reason });
    setTimeout(() => { leaveRoom(true); setMode("online"); netSay(reason === "expired" ? "Room expired (30 min limit)" : "Room closed"); }, 150);
  }

  function startTimerClock() {
    clearInterval(ttlClock);
    ttlClock = setInterval(() => {
      if (!room) return clearInterval(ttlClock);
      const left = room.endsAt - Date.now();
      if (left <= 0) {
        if (room.isHost) closeRoom("expired");
        else { leaveRoom(true); setMode("online"); netSay("Room expired"); }
        return;
      }
      const el = $("roomTimer");
      if (el) el.textContent = Math.floor(left / 60000) + ":" + String(Math.floor(left / 1000) % 60).padStart(2, "0");
    }, 1000);
  }

  function rosterPub() {
    return roster.map((r) => ({ id: r.id, name: r.name, s: r.score || 0, host: !!r.host, off: !!r.off }));
  }

  function renderRoster() {
    const el = $("gameRoster");
    if (!el) return;
    el.textContent = "";
    for (const r of roster) {
      const row = document.createElement("div");
      row.className = "game-roster-row";
      const dot = document.createElement("span");
      dot.className = "game-roster-dot";
      dot.style.background = SIDE_COLOR[r.id % 2];
      const nm = document.createElement("span");
      nm.className = "game-roster-name";
      nm.textContent = r.name + (r.you ? " (you)" : "");
      const tag = document.createElement("span");
      tag.className = "game-roster-tag";
      tag.textContent = r.host ? "HOST" : r.off ? "OFFLINE" : "";
      row.append(dot, nm, tag);
      el.appendChild(row);
    }
  }

  function beginOnlineMatch() {
    const seed = (Math.random() * 0x7fffffff) | 0;
    M = null;
    mySide = mode === "host" ? 0 : 1;
    newMatch(seed, [roster[0].name, roster[1].name], S.wind);
    stage.hidden = false;
    controls.hidden = false;
    fitCanvas();
    startRound();
    log("Match started vs " + roster[1].name);
  }

  /* ----- host ----- */
  $("netCreateBtn").addEventListener("click", () => {
    if (!peerReady()) return netSay("PeerJS failed to load", "err");
    if (peer) { try { peer.destroy(); } catch (_) {} peer = null; conn = null; }
    const name = ($("netName").value.trim() || "Player").slice(0, 12);
    const code = mkCode();
    try { peer = new Peer(ROOM_PREFIX + code); }
    catch (err) { return netSay("Could not create room: " + err.message, "err"); }
    netSay("Creating room…");
    peer.on("open", () => {
      room = { code, locked: false, endsAt: Date.now() + ROOM_TTL, isHost: true };
      mode = "host";
      roster = [{ id: 0, name, host: true, you: true }];
      conns = new Map();
      enterLobby();
      netSay("Room " + code + " is OPEN — share the code", "ok");
      peer.on("connection", onGuestConn);
    });
    peer.on("error", (err) => netSay("Room error: " + (err.type || err.message), "err"));
  });

  function snapState() {
    return {
      t: "snap", seed: M.seed, round: M.round, scores: M.scores,
      names: M.names, windOn: M.windOn, turn: M.turn, turnCount: M.turnCount,
      hp: M.castles.map((c) => c.map((b) => (b.dead ? 0 : b.hp))),
      soldiers: M.soldiers.map((arr) => arr.map((s) => (s.alive ? 1 : 0))),
    };
  }

  function onGuestConn(c) {
    c.on("data", (m) => {
      if (!m || typeof m !== "object") return;
      if (m.t === "hello") {
        if (!room || room.locked) { c.send({ t: "reject", r: "locked" }); c.close(); return; }
        const ghost = roster.find((r) => r.off && r.name === String(m.name || "").slice(0, 12));
        let entry;
        if (ghost) {
          entry = ghost;
          entry.off = false;
          entry.conn = c;
          netSay(entry.name + " reconnected", "ok");
        } else {
          if (roster.length >= 2) { c.send({ t: "reject", r: "full" }); c.close(); return; }
          entry = { id: 1, name: String(m.name || "Player").slice(0, 12), conn: c };
          roster.push(entry);
          netSay(entry.name + " joined — ready to start", "ok");
        }
        conns.set(c, entry);
        c.send({ t: "hi", you: 1, roster: rosterPub(), locked: room.locked, endsAt: room.endsAt });
        if (M && M.castles) c.send(snapState());
        sendAll({ t: "roster", roster: rosterPub() });
        renderRoster();
      } else {
        const e = conns.get(c);
        if (!e) return;
        if (m.t === "shot" && M && M.phase === "aim" && M.turn === e.id) fireShot(e.id, m.a, m.p);
        else if (m.t === "aim") { enemyAim.deg = m.a; enemyAim.pow = m.p; }
      }
    });
    c.on("close", () => {
      const entry = conns.get(c);
      conns.delete(c);
      if (entry) {
        entry.off = true;
        sendAll({ t: "roster", roster: rosterPub() });
        renderRoster();
        netSay(entry.name + " left — they can rejoin with the same code + name");
      }
    });
  }

  $("roomStartBtn").addEventListener("click", () => {
    if (!room || !room.isHost || !conns.size) return netSay("Need an opponent in the room");
    const seed = (Math.random() * 0x7fffffff) | 0;
    sendAll({ t: "go", seed, round: 0, scores: [0, 0], names: [roster[0].name, roster[1].name], windOn: S.wind });
    beginOnlineMatch();
  });
  $("roomLockBtn").addEventListener("click", () => {
    if (!room || !room.isHost) return;
    room.locked = !room.locked;
    $("roomLockBtn").textContent = room.locked ? "Unlock room" : "Lock room";
    sendAll({ t: "lock", v: room.locked });
    netSay(room.locked ? "Room CLOSED" : "Room OPEN", room.locked ? "" : "ok");
  });
  $("roomLeaveBtn").addEventListener("click", () => {
    if (room && room.isHost) closeRoom("closed");
    else { if (conn) conn.close(); leaveRoom(); }
  });
  $("roomCopyBtn").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(room ? room.code : ""); netSay("Code copied", "ok"); }
    catch (_) { netSay("Copy failed", "err"); }
  });

  /* ----- guest ----- */
  $("netJoinBtn").addEventListener("click", () => {
    if (!peerReady()) return netSay("PeerJS failed to load", "err");
    const code = $("netCodeIn").value.trim().toUpperCase();
    if (code.length !== 6) return netSay("Enter the 6-character room code", "err");
    const name = ($("netName").value.trim() || "Player").slice(0, 12);
    if (peer) { try { peer.destroy(); } catch (_) {} peer = null; conn = null; }
    try { peer = new Peer(); } catch (err) {
      return netSay("Could not connect: " + err.message, "err");
    }
    netSay("Joining…");
    conn = peer.connect(ROOM_PREFIX + code, { reliable: true });
    conn.on("open", () => conn.send({ t: "hello", name }));
    conn.on("data", (m) => {
      if (!m || typeof m !== "object") return;
      if (m.t === "hi") {
        mySide = m.you;
        room = { code, locked: m.locked, endsAt: m.endsAt, isHost: false };
        mode = "guest";
        roster = m.roster.map((r) => ({ ...r, you: r.id === mySide }));
        enterLobby();
        netSay("Joined — waiting for host", "ok");
      } else if (m.t === "reject") {
        netSay(m.r === "locked" ? "Room is locked" : "Room is full (1v1)", "err");
      } else if (m.t === "roster") {
        roster = m.roster.map((r) => ({ ...r, you: r.id === mySide }));
        renderRoster();
      } else if (m.t === "lock") {
        room.locked = m.v;
      } else if (m.t === "go") {
        stage.hidden = false;
        controls.hidden = false;
        fitCanvas();
        if (!M || M.round !== m.round) {
          newMatch(m.seed, m.names || [roster[0].name, roster[1].name], m.windOn !== false);
          M.round = m.round;
          M.scores = m.scores || [0, 0];
        } else {
          M.round = m.round;
          M.scores = m.scores || M.scores;
        }
        M.seed = m.seed;
        winBox.hidden = true;
        startRound(m.seed);
        renderScore();
      } else if (m.t === "shot") {
        if (M && M.phase === "aim" && M.turn !== mySide) fireShot(M.turn, m.a, m.p);
      } else if (m.t === "aim") {
        enemyAim.deg = m.a;
        enemyAim.pow = m.p;
      } else if (m.t === "snap") {
        stage.hidden = false;
        controls.hidden = false;
        fitCanvas();
        newMatch(m.seed, m.names, m.windOn !== false);
        M.round = m.round;
        M.scores = m.scores;
        buildScene(m.seed + m.round * 7919);
        m.hp.forEach((sideArr, si) =>
          sideArr.forEach((hp, bi) => {
            const b = M.castles[si][bi];
            if (b) { b.hp = hp; if (hp <= 0) { b.dead = true; if (b.keep) M.flags[si].fall = true; } }
          }));
        if (m.soldiers)
          m.soldiers.forEach((arr, si) =>
            arr.forEach((a, bi) => {
              const s = M.soldiers[si][bi];
              if (s && !a) s.alive = false;
            }));
        M.turnCount = m.turnCount;
        M.turn = m.turn;
        M.phase = "aim";
        startTurn();
        netSay("Reconnected — match resumed", "ok");
      } else if (m.t === "bye") {
        leaveRoom(true);
        setMode("online");
        netSay(m.r === "expired" ? "Room expired" : "Host closed the room");
      }
    });
    conn.on("close", () => {
      if (mode === "guest") {
        roster.forEach((r) => { if (r.id !== mySide) r.off = true; });
        renderRoster();
        netSay("Disconnected — rejoin the same code + name to resume", "err");
      }
    });
    peer.on("error", (err) => {
      if (err.type === "peer-unavailable") netSay("Room not found — check the code", "err");
      else netSay("Connection error: " + (err.type || err.message), "err");
    });
  });

  /* ---------- settings + mode buttons ---------- */
  $("cbSettingsBtn").addEventListener("click", () => {
    settingsBox.hidden = !settingsBox.hidden;
  });
  $("cbSetWind").addEventListener("change", (e) => { S.wind = e.target.checked; saveSettings(); });
  $("cbSetBot").addEventListener("change", (e) => { S.botLevel = e.target.value; saveSettings(); });
  $("cbSetSound").addEventListener("change", (e) => { S.sound = e.target.checked; saveSettings(); });
  if (modeBtns.local) modeBtns.local.addEventListener("click", () => setMode("local"));
  if (modeBtns.bot) modeBtns.bot.addEventListener("click", () => setMode("bot"));
  if (modeBtns.online) modeBtns.online.addEventListener("click", () => setMode("online"));

  window.addEventListener("resize", fitCanvas);

  /* ---------- init ---------- */
  loadSettings(() => {
    applySettingsToUI();
    renderScore();
  });
  requestAnimationFrame(loop);
})();
