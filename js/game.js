(() => {
  const BEST_KEY = "kan-tobashi-best";
  const TYPES = {
    alu: { w: 46, h: 68, density: 0.0015, friction: 0.28, rest: 0.22, body: "#d94b4b", band: "#f6e7c1", rim: "#f0d7b0", name: "アルミ" },
    steel: { w: 48, h: 70, density: 0.003, friction: 0.38, rest: 0.1, body: "#3d6ea8", band: "#d9e7f5", rim: "#c5d4e4", name: "スチール" },
    gold: { w: 44, h: 64, density: 0.0016, friction: 0.24, rest: 0.28, body: "#e0b03a", band: "#fff1b8", rim: "#ffe08a", name: "きん" },
    ice: { w: 46, h: 68, density: 0.0014, friction: 0.04, rest: 0.12, body: "#6ec7d9", band: "#e8fbff", rim: "#d4f4fb", name: "こおり" },
    giant: { w: 68, h: 96, density: 0.0026, friction: 0.42, rest: 0.08, body: "#3f8f4a", band: "#e4f3c8", rim: "#cfe6b0", name: "でか" },
    tiny: { w: 32, h: 46, density: 0.0011, friction: 0.22, rest: 0.3, body: "#d46aa8", band: "#ffe0f0", rim: "#f3c6de", name: "ちび" },
  };

  const STAGES = [
    {
      name: "はじめの棚",
      throws: 3,
      portrait: {
        shelves: [{ x: 0.5, y: 0.58, w: 0.62 }],
        cans: [
          { t: "alu", s: 0, o: -0.28 },
          { t: "alu", s: 0, o: 0 },
          { t: "alu", s: 0, o: 0.28 },
        ],
      },
      landscape: {
        shelves: [{ x: 0.68, y: 0.62, w: 0.38 }],
        cans: [
          { t: "alu", s: 0, o: -0.28 },
          { t: "alu", s: 0, o: 0 },
          { t: "alu", s: 0, o: 0.28 },
        ],
      },
    },
    {
      name: "さんかく",
      throws: 4,
      portrait: {
        shelves: [{ x: 0.5, y: 0.6, w: 0.7 }],
        cans: pyramid(0, 3, "alu"),
      },
      landscape: {
        shelves: [{ x: 0.7, y: 0.66, w: 0.4 }],
        cans: pyramid(0, 3, "alu"),
      },
    },
    {
      name: "ふたつの棚",
      throws: 4,
      portrait: {
        shelves: [
          { x: 0.32, y: 0.62, w: 0.4 },
          { x: 0.7, y: 0.48, w: 0.38 },
        ],
        cans: [
          { t: "steel", s: 0, o: -0.22 },
          { t: "alu", s: 0, o: 0.22 },
          { t: "tiny", s: 0, o: 0, stack: 1 },
          { t: "alu", s: 1, o: -0.2 },
          { t: "gold", s: 1, o: 0.2 },
        ],
      },
      landscape: {
        shelves: [
          { x: 0.52, y: 0.68, w: 0.28 },
          { x: 0.8, y: 0.5, w: 0.26 },
        ],
        cans: [
          { t: "steel", s: 0, o: -0.22 },
          { t: "alu", s: 0, o: 0.22 },
          { t: "tiny", s: 0, o: 0, stack: 1 },
          { t: "alu", s: 1, o: -0.2 },
          { t: "gold", s: 1, o: 0.2 },
        ],
      },
    },
    {
      name: "こおりの棚",
      throws: 4,
      portrait: {
        shelves: [{ x: 0.5, y: 0.58, w: 0.74 }],
        cans: [
          { t: "ice", s: 0, o: -0.34 },
          { t: "ice", s: 0, o: -0.12 },
          { t: "ice", s: 0, o: 0.12 },
          { t: "ice", s: 0, o: 0.34 },
          { t: "alu", s: 0, o: -0.22, stack: 1 },
          { t: "alu", s: 0, o: 0.22, stack: 1 },
          { t: "gold", s: 0, o: 0, stack: 2 },
        ],
      },
      landscape: {
        shelves: [{ x: 0.7, y: 0.64, w: 0.44 }],
        cans: [
          { t: "ice", s: 0, o: -0.34 },
          { t: "ice", s: 0, o: -0.12 },
          { t: "ice", s: 0, o: 0.12 },
          { t: "ice", s: 0, o: 0.34 },
          { t: "alu", s: 0, o: -0.22, stack: 1 },
          { t: "alu", s: 0, o: 0.22, stack: 1 },
          { t: "gold", s: 0, o: 0, stack: 2 },
        ],
      },
    },
    {
      name: "おもいのと軽いの",
      throws: 5,
      portrait: {
        shelves: [
          { x: 0.5, y: 0.64, w: 0.78 },
          { x: 0.5, y: 0.46, w: 0.42 },
        ],
        cans: [
          { t: "steel", s: 0, o: -0.36 },
          { t: "tiny", s: 0, o: -0.16 },
          { t: "giant", s: 0, o: 0.08 },
          { t: "alu", s: 0, o: 0.34 },
          { t: "gold", s: 1, o: 0 },
        ],
      },
      landscape: {
        shelves: [
          { x: 0.62, y: 0.7, w: 0.46 },
          { x: 0.84, y: 0.46, w: 0.22 },
        ],
        cans: [
          { t: "steel", s: 0, o: -0.34 },
          { t: "tiny", s: 0, o: -0.12 },
          { t: "giant", s: 0, o: 0.12 },
          { t: "alu", s: 0, o: 0.36 },
          { t: "gold", s: 1, o: 0 },
        ],
      },
    },
    {
      name: "さいごのやま",
      throws: 5,
      portrait: {
        shelves: [{ x: 0.5, y: 0.62, w: 0.82 }],
        cans: [
          ...pyramid(0, 4, "alu"),
          { t: "steel", s: 0, o: 0.42 },
          { t: "gold", s: 0, o: -0.42 },
        ],
      },
      landscape: {
        shelves: [{ x: 0.7, y: 0.68, w: 0.48 }],
        cans: [
          ...pyramid(0, 4, "alu"),
          { t: "steel", s: 0, o: 0.42 },
          { t: "gold", s: 0, o: -0.42 },
        ],
      },
    },
  ];

  function pyramid(shelf, rows, type) {
    const cans = [];
    for (let r = 0; r < rows; r++) {
      const count = rows - r;
      const span = 0.18 * (count - 1);
      for (let i = 0; i < count; i++) {
        cans.push({
          t: type,
          s: shelf,
          o: count === 1 ? 0 : -span / 2 + (span * i) / (count - 1),
          stack: r,
        });
      }
    }
    return cans;
  }

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const ui = {
    hud: document.getElementById("hud"),
    score: document.getElementById("score"),
    best: document.getElementById("best"),
    stage: document.getElementById("stage-name"),
    remain: document.getElementById("remain"),
    throws: document.getElementById("throws"),
    combo: document.getElementById("combo"),
    comboNum: document.getElementById("combo-num"),
    banner: document.getElementById("banner"),
    hint: document.getElementById("hint"),
    title: document.getElementById("title"),
    clear: document.getElementById("clear"),
    fail: document.getElementById("fail"),
    result: document.getElementById("result"),
    titleBest: document.getElementById("title-best"),
    clearDetail: document.getElementById("clear-detail"),
    resultDetail: document.getElementById("result-detail"),
    rank: document.getElementById("rank"),
    mute: document.getElementById("mute"),
  };

  const { Engine, Bodies, Body, Events, Composite, Sleeping } = Matter;
  const engine = Engine.create({ enableSleeping: true });
  engine.gravity.y = 1;
  engine.positionIterations = 12;
  engine.velocityIterations = 10;

  const state = {
    mode: "title",
    portrait: true,
    W: 720,
    H: 1280,
    stageIndex: 0,
    score: 0,
    best: Number(localStorage.getItem(BEST_KEY) || 0),
    throwsLeft: 3,
    combo: 0,
    comboTimer: 0,
    shelves: [],
    cans: [],
    shot: null,
    flying: false,
    settle: 0,
    flightTime: 0,
    particles: [],
    pops: [],
    trail: [],
    shake: 0,
    hitstop: 0,
    slowmo: 0,
    bannerTimer: 0,
    hintTimer: 0,
    aim: null,
    launch: { x: 360, y: 1120 },
    cam: { x: 360, y: 640 },
    time: 0,
    lights: Array.from({ length: 10 }, (_, i) => ({ x: 0.08 + i * 0.1, phase: i * 0.7 })),
  };

  function layoutSize() {
    const portrait = window.innerHeight >= window.innerWidth;
    return portrait ? { portrait: true, W: 720, H: 1280 } : { portrait: false, W: 1280, H: 720 };
  }

  function stageLayout() {
    const stage = STAGES[state.stageIndex] || STAGES[0];
    return state.portrait ? stage.portrait : stage.landscape;
  }

  function shelfRect(def) {
    return {
      x: def.x * state.W,
      y: def.y * state.H,
      w: def.w * state.W,
      h: 22,
    };
  }

  function makeCan(def, x, y, role) {
    const spec = TYPES[def.t || "alu"];
    const body = Bodies.rectangle(x, y, spec.w, spec.h, {
      chamfer: { radius: 5 },
      density: spec.density,
      friction: spec.friction,
      frictionStatic: spec.friction + 0.16,
      frictionAir: role === "shot" ? 0.004 : 0.01,
      restitution: role === "shot" ? 0.42 : spec.rest,
      label: role,
    });
    body.plugin = {
      type: def.t || "alu",
      spec,
      role,
      fallen: false,
      squash: 1,
      flash: 0,
      shelf: def.s,
    };
    Composite.add(engine.world, body);
    if (role !== "shot") Sleeping.set(body, true);
    return body;
  }

  function spawnShot() {
    if (state.shot) Composite.remove(engine.world, state.shot);
    const spec = TYPES.alu;
    const y = state.launch.y - spec.h / 2 - 8;
    state.shot = makeCan({ t: "alu" }, state.launch.x, y, "shot");
    Body.setStatic(state.shot, true);
    state.flying = false;
    state.trail = [];
    state.aim = null;
  }

  function addBounds() {
    const ground = Bodies.rectangle(state.W / 2, state.H + 20, state.W + 240, 48, {
      isStatic: true,
      friction: 0.7,
      label: "ground",
    });
    const left = Bodies.rectangle(-30, state.H / 2, 40, state.H * 2, { isStatic: true, label: "wall" });
    const right = Bodies.rectangle(state.W + 30, state.H / 2, 40, state.H * 2, { isStatic: true, label: "wall" });
    const ceil = Bodies.rectangle(state.W / 2, -30, state.W + 240, 40, { isStatic: true, label: "wall" });
    Composite.add(engine.world, [ground, left, right, ceil]);
  }

  function placeTargets(layout) {
    state.shelves = layout.shelves.map(shelfRect);
    state.shelves.forEach((shelf) => {
      const body = Bodies.rectangle(shelf.x, shelf.y, shelf.w, shelf.h, {
        isStatic: true,
        friction: 0.35,
        label: "shelf",
      });
      Composite.add(engine.world, body);
    });

    const placed = [];
    const ordered = layout.cans.slice().sort((a, b) => (a.stack || 0) - (b.stack || 0));
    ordered.forEach((def) => {
      const shelf = state.shelves[def.s];
      const spec = TYPES[def.t];
      const x = shelf.x + def.o * shelf.w;
      let top = shelf.y - shelf.h / 2;
      placed.forEach((other) => {
        if (Math.abs(other.position.x - x) < (other.plugin.spec.w + spec.w) * 0.42) {
          const otherTop = other.position.y - other.plugin.spec.h / 2;
          if (otherTop < top) top = otherTop;
        }
      });
      const can = makeCan(def, x, top - spec.h / 2 - 1, "target");
      placed.push(can);
      state.cans.push(can);
    });
  }

  function clearWorld() {
    Composite.clear(engine.world, false);
    state.cans = [];
    state.shelves = [];
    state.shot = null;
    state.particles = [];
    state.pops = [];
    state.trail = [];
  }

  function loadStage(index, attract) {
    const size = layoutSize();
    state.portrait = size.portrait;
    state.W = size.W;
    state.H = size.H;
    state.launch = state.portrait
      ? { x: state.W * 0.5, y: state.H * 0.88 }
      : { x: state.W * 0.14, y: state.H * 0.78 };
    state.cam = { x: state.W / 2, y: state.H / 2 };

    clearWorld();
    addBounds();
    if (attract) {
      placeTargets({
        shelves: state.portrait
          ? [{ x: 0.5, y: 0.54, w: 0.7 }]
          : [{ x: 0.7, y: 0.6, w: 0.42 }],
        cans: pyramid(0, 4, "alu"),
      });
    } else {
      const stage = STAGES[index];
      placeTargets(state.portrait ? stage.portrait : stage.landscape);
      state.throwsLeft = stage.throws;
      ui.stage.textContent = stage.name;
    }
    spawnShot();
    state.settle = 0;
    state.flightTime = 0;
    state.combo = 0;
    state.comboTimer = 0;
    refreshHud();
  }

  function remaining() {
    return state.cans.filter((c) => !c.plugin.fallen).length;
  }

  function refreshHud() {
    ui.score.textContent = String(state.score);
    ui.best.textContent = String(state.best);
    ui.throws.textContent = String(state.throwsLeft);
    ui.remain.textContent = "のこり " + remaining();
    ui.titleBest.textContent = "ハイスコア " + state.best;
  }

  function show(el) {
    [ui.title, ui.clear, ui.fail, ui.result].forEach((n) => n.classList.add("hidden"));
    if (el) el.classList.remove("hidden");
  }

  function banner(text) {
    ui.banner.textContent = text;
    ui.banner.classList.remove("hidden");
    state.bannerTimer = 0.9;
  }

  function addScore(n, x, y) {
    state.score += n;
    if (state.score > state.best) {
      state.best = state.score;
      localStorage.setItem(BEST_KEY, String(state.best));
    }
    state.pops.push({ x, y, text: "+" + n, life: 0.8 });
    refreshHud();
  }

  function burst(x, y, color, n, speed) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = speed * (0.4 + Math.random());
      state.particles.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 1.5,
        life: 0.35 + Math.random() * 0.3,
        max: 0.65,
        size: 2 + Math.random() * 4,
        color,
      });
    }
  }

  function markFallen() {
    let fellNow = 0;
    for (const can of state.cans) {
      if (can.plugin.fallen) continue;
      const shelf = state.shelves[can.plugin.shelf];
      const tipped = Math.abs(Math.atan2(Math.sin(can.angle), Math.cos(can.angle))) > 0.82;
      const offShelf =
        !shelf ||
        can.position.y > shelf.y + 18 ||
        can.position.x < shelf.x - shelf.w / 2 - 8 ||
        can.position.x > shelf.x + shelf.w / 2 + 8;
      if (!offShelf && !tipped) continue;
      can.plugin.fallen = true;
      fellNow += 1;
      state.combo += 1;
      state.comboTimer = 1.2;
      const bonus = can.plugin.type === "gold" ? 500 : 100;
      addScore(bonus * Math.max(1, state.combo), can.position.x, can.position.y);
      AudioSys.fall();
      burst(can.position.x, can.position.y, can.plugin.spec.body, 16, 3.8);
      if (state.combo >= 2) {
        ui.comboNum.textContent = String(state.combo);
        ui.combo.classList.remove("hidden");
        AudioSys.combo(state.combo);
      }
    }
    if (fellNow >= 3) banner("まとめて");
    else if (fellNow >= 2) banner("れんさ");
    if (remaining() === 1) state.slowmo = 1.2;
    refreshHud();
  }

  function bodiesSettled() {
    const movingShot = state.shot && !state.shot.isStatic && (state.shot.speed > 0.22 || Math.abs(state.shot.angularSpeed) > 0.05);
    const movingTargets = state.cans.some((c) => c.speed > 0.2 || Math.abs(c.angularSpeed) > 0.045);
    return !movingShot && !movingTargets;
  }

  function finishThrow() {
    state.flying = false;
    if (remaining() === 0) {
      const bonus = 250 + state.throwsLeft * 80;
      state.score += bonus;
      if (state.score > state.best) {
        state.best = state.score;
        localStorage.setItem(BEST_KEY, String(state.best));
      }
      ui.clearDetail.textContent = "スコア " + state.score + "　おまけ " + bonus;
      show(ui.clear);
      ui.hud.classList.add("hidden");
      ui.hint.classList.add("hidden");
      state.mode = "clear";
      AudioSys.clear();
      refreshHud();
      return;
    }
    if (state.throwsLeft <= 0) {
      show(ui.fail);
      ui.hud.classList.add("hidden");
      ui.hint.classList.add("hidden");
      state.mode = "fail";
      AudioSys.fail();
      return;
    }
    spawnShot();
  }

  function updatePlay(dt) {
    if (state.mode !== "play" || !state.flying) return;
    markFallen();
    state.flightTime += dt;
    if (state.shot) {
      state.trail.push({ x: state.shot.position.x, y: state.shot.position.y, life: 0.35 });
      if (state.trail.length > 18) state.trail.shift();
    }
    if ((bodiesSettled() && state.flightTime > 0.45) || state.flightTime > 3.6) {
      state.settle += dt;
      if (state.settle > 0.35) finishThrow();
    } else {
      state.settle = 0;
    }
  }

  function rankFor(score) {
    if (score >= 9000) return "缶神";
    if (score >= 6500) return "缶仙人";
    if (score >= 4000) return "缶職人";
    if (score >= 2000) return "缶好き";
    return "缶見習い";
  }

  function startGame() {
    AudioSys.unlock();
    state.score = 0;
    state.stageIndex = 0;
    state.mode = "play";
    show(null);
    ui.hud.classList.remove("hidden");
    ui.hint.classList.remove("hidden");
    state.hintTimer = 3.2;
    loadStage(0, false);
  }

  function nextStage() {
    if (state.stageIndex >= STAGES.length - 1) {
      state.mode = "result";
      ui.rank.textContent = rankFor(state.score);
      ui.resultDetail.textContent = "スコア " + state.score;
      show(ui.result);
      return;
    }
    state.stageIndex += 1;
    state.mode = "play";
    show(null);
    ui.hud.classList.remove("hidden");
    loadStage(state.stageIndex, false);
  }

  function retryStage() {
    state.mode = "play";
    show(null);
    ui.hud.classList.remove("hidden");
    loadStage(state.stageIndex, false);
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const size = layoutSize();
    if (size.portrait !== state.portrait && (state.mode === "title" || state.mode === "play")) {
      loadStage(state.stageIndex, state.mode === "title");
    }
  }

  function view() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = Math.min(vw / state.W, vh / state.H);
    return {
      scale,
      ox: (vw - state.W * scale) / 2,
      oy: (vh - state.H * scale) / 2,
      vw,
      vh,
    };
  }

  function toWorld(clientX, clientY) {
    const v = view();
    return {
      x: (clientX - v.ox) / v.scale,
      y: (clientY - v.oy) / v.scale,
    };
  }

  function predict(dir, power) {
    const pts = [];
    let x = state.shot.position.x;
    let y = state.shot.position.y;
    const launchSpeed = (state.portrait ? 28 : 16) + power * (state.portrait ? 38 : 26);
    let vx = dir.x * launchSpeed;
    let vy = dir.y * launchSpeed;
    for (let i = 0; i < 28; i++) {
      vy += engine.gravity.y;
      vx *= 0.992;
      vy *= 0.992;
      x += vx;
      y += vy;
      if (i % 2 === 0) pts.push({ x, y });
      if (y > state.H || x < 0 || x > state.W) break;
    }
    return pts;
  }

  function launchShot(dir, power) {
    if (!state.shot || state.flying || state.mode !== "play") return;
    Body.setStatic(state.shot, false);
    Sleeping.set(state.shot, false);
    const speed = (state.portrait ? 28 : 16) + power * (state.portrait ? 38 : 26);
    Body.setVelocity(state.shot, { x: dir.x * speed, y: dir.y * speed });
    Body.setAngularVelocity(state.shot, dir.x * 0.18 + (Math.random() - 0.5) * 0.08);
    state.shot.plugin.squash = 0.78;
    state.shot.plugin.flash = 1;
    state.flying = true;
    state.flightTime = 0;
    state.settle = 0;
    state.throwsLeft -= 1;
    state.shake = Math.min(14, 5 + power * 8);
    state.hitstop = 0.04;
    AudioSys.flick(power);
    burst(state.shot.position.x, state.shot.position.y, "#f6e7c8", 12, 4);
    ui.hint.classList.add("hidden");
    refreshHud();
  }

  function drawBackground(t) {
    const g = ctx.createLinearGradient(0, 0, 0, state.H);
    g.addColorStop(0, "#1a2740");
    g.addColorStop(0.55, "#2c2238");
    g.addColorStop(1, "#24140f");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, state.W, state.H);

    ctx.fillStyle = "#2a1c28";
    ctx.fillRect(0, state.H * 0.62, state.W, state.H * 0.12);
    ctx.fillStyle = "#3b2418";
    for (let i = 0; i < 8; i++) {
      ctx.fillRect(state.W * (0.06 + i * 0.12), state.H * 0.28, 16, state.H * 0.36);
    }

    state.lights.forEach((lamp, i) => {
      const x = lamp.x * state.W;
      const y = 70 + Math.sin(t * 1.4 + lamp.phase) * 4;
      ctx.strokeStyle = "rgba(246,231,200,0.25)";
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.fillStyle = i % 2 ? "#f0c14a" : "#e24b3b";
      ctx.beginPath();
      ctx.ellipse(x, y + 10, 10, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "#5a3420";
    ctx.fillRect(0, state.H - 36, state.W, 36);

    const padW = state.portrait ? 150 : 130;
    ctx.fillStyle = "#6b3d24";
    ctx.fillRect(state.launch.x - padW / 2, state.launch.y - 8, padW, 18);
    ctx.fillStyle = "#a86a3c";
    ctx.fillRect(state.launch.x - padW / 2, state.launch.y - 8, padW, 6);

    state.shelves.forEach((shelf) => {
      ctx.fillStyle = "#6b3d24";
      ctx.fillRect(shelf.x - 10, shelf.y + 8, 14, 46);
      ctx.fillRect(shelf.x + shelf.w / 2 - 18, shelf.y + 8, 14, 46);
      ctx.fillStyle = "#8a5230";
      ctx.fillRect(shelf.x - shelf.w / 2, shelf.y - shelf.h / 2, shelf.w, shelf.h);
      ctx.fillStyle = "#a86a3c";
      ctx.fillRect(shelf.x - shelf.w / 2, shelf.y - shelf.h / 2, shelf.w, 6);
    });
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.max(0, Math.min(255, (n >> 16) + amt));
    const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
    const b = Math.max(0, Math.min(255, (n & 255) + amt));
    return "rgb(" + r + "," + g + "," + b + ")";
  }

  function drawCan(can) {
    const spec = can.plugin.spec;
    ctx.save();
    ctx.translate(can.position.x, can.position.y);
    ctx.rotate(can.angle);
    ctx.scale(1 / can.plugin.squash, can.plugin.squash);

    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.beginPath();
    ctx.ellipse(4, spec.h / 2 + 3, spec.w * 0.48, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    const body = ctx.createLinearGradient(-spec.w / 2, 0, spec.w / 2, 0);
    body.addColorStop(0, shade(spec.body, -28));
    body.addColorStop(0.35, spec.body);
    body.addColorStop(0.55, shade(spec.body, 28));
    body.addColorStop(1, shade(spec.body, -18));
    ctx.fillStyle = body;
    roundRect(-spec.w / 2, -spec.h / 2 + 4, spec.w, spec.h - 8, 6);
    ctx.fill();

    ctx.fillStyle = spec.band;
    ctx.fillRect(-spec.w / 2 + 3, -6, spec.w - 6, 14);
    ctx.fillStyle = "rgba(42,22,48,0.55)";
    ctx.font = "bold 11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(spec.name, 0, 5);

    ctx.fillStyle = spec.rim;
    ctx.beginPath();
    ctx.ellipse(0, -spec.h / 2 + 5, spec.w / 2, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = shade(spec.rim, -30);
    ctx.beginPath();
    ctx.ellipse(0, spec.h / 2 - 5, spec.w / 2, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    if (can.plugin.role === "shot") {
      ctx.strokeStyle = "rgba(240,193,74,0.9)";
      ctx.lineWidth = 3;
      roundRect(-spec.w / 2 - 3, -spec.h / 2 - 3, spec.w + 6, spec.h + 6, 8);
      ctx.stroke();
    }

    if (can.plugin.flash > 0) {
      ctx.fillStyle = "rgba(255,255,255," + can.plugin.flash * 0.35 + ")";
      roundRect(-spec.w / 2, -spec.h / 2, spec.w, spec.h, 6);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawAim() {
    if (!state.aim || !state.shot || state.flying) return;
    const { dir, power, pts } = state.aim;
    ctx.strokeStyle = "rgba(240,193,74,0.85)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(state.shot.position.x, state.shot.position.y);
    ctx.lineTo(state.shot.position.x + dir.x * (40 + power * 70), state.shot.position.y + dir.y * (40 + power * 70));
    ctx.stroke();

    ctx.fillStyle = "rgba(255, 230, 150, 0.9)";
    pts.forEach((p, i) => {
      ctx.globalAlpha = 1 - i / pts.length;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function drawTrail() {
    state.trail.forEach((p) => {
      ctx.globalAlpha = Math.max(0, p.life / 0.35) * 0.7;
      ctx.fillStyle = "#f0c14a";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function drawParticles() {
    for (const p of state.particles) {
      ctx.globalAlpha = Math.max(0, p.life / p.max);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    }
    ctx.globalAlpha = 1;
    ctx.font = "bold 20px sans-serif";
    ctx.textAlign = "center";
    for (const p of state.pops) {
      ctx.globalAlpha = Math.max(0, p.life / 0.8);
      ctx.fillStyle = "#ffe08a";
      ctx.fillText(p.text, p.x, p.y);
    }
    ctx.globalAlpha = 1;
  }

  function render() {
    const v = view();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#0d1218";
    ctx.fillRect(0, 0, v.vw, v.vh);

    ctx.save();
    ctx.translate(v.ox, v.oy);
    ctx.scale(v.scale, v.scale);
    ctx.translate((Math.random() - 0.5) * state.shake, (Math.random() - 0.5) * state.shake);

    drawBackground(state.time);
    drawTrail();
    const ordered = state.cans.concat(state.shot ? [state.shot] : []).sort((a, b) => a.position.y - b.position.y);
    ordered.forEach(drawCan);
    drawAim();
    drawParticles();
    ctx.restore();
  }

  function updateFx(dt) {
    state.time += dt;
    state.shake *= 0.86;
    if (state.comboTimer > 0) {
      state.comboTimer -= dt;
      if (state.comboTimer <= 0) {
        state.combo = 0;
        ui.combo.classList.add("hidden");
      }
    }
    if (state.bannerTimer > 0) {
      state.bannerTimer -= dt;
      if (state.bannerTimer <= 0) ui.banner.classList.add("hidden");
    }
    if (state.hintTimer > 0) {
      state.hintTimer -= dt;
      if (state.hintTimer <= 0) ui.hint.classList.add("hidden");
    }
    if (state.slowmo > 0) state.slowmo -= dt;

    const all = state.cans.concat(state.shot ? [state.shot] : []);
    all.forEach((can) => {
      can.plugin.squash += (1 - can.plugin.squash) * 0.18;
      can.plugin.flash = Math.max(0, can.plugin.flash - dt * 4);
    });

    state.particles = state.particles.filter((p) => {
      p.life -= dt;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.12;
      return p.life > 0;
    });
    state.pops = state.pops.filter((p) => {
      p.life -= dt;
      p.y -= 28 * dt;
      return p.life > 0;
    });
    state.trail.forEach((p) => {
      p.life -= dt;
    });
  }

  let last = performance.now();
  function loop(now) {
    const raw = Math.min(0.033, (now - last) / 1000);
    last = now;
    let dt = raw;
    if (state.hitstop > 0) {
      state.hitstop -= raw;
      dt = 0;
    } else if (state.slowmo > 0 && remaining() === 1) {
      dt *= 0.5;
    }

    if (dt > 0 && (state.mode === "play" || state.mode === "title" || state.mode === "clear" || state.mode === "fail")) {
      Engine.update(engine, dt * 1000);
    }
    updatePlay(raw);
    updateFx(raw);
    render();
    requestAnimationFrame(loop);
  }

  function aimFrom(p) {
    if (!state.shot) return null;
    const dx = p.x - state.shot.position.x;
    const dy = p.y - state.shot.position.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 18) return null;
    const dir = { x: dx / dist, y: dy / dist };
    if (state.portrait && dir.y > -0.12) dir.y = -0.12;
    if (!state.portrait && dir.x < 0.12) dir.x = 0.12;
    const n = Math.hypot(dir.x, dir.y);
    dir.x /= n;
    dir.y /= n;
    const power = Math.min(1, dist / 170);
    return { dir, power, pts: predict(dir, power) };
  }

  function onPointer(e, kind) {
    const p = toWorld(e.clientX, e.clientY);
    if (kind === "down") {
      AudioSys.unlock();
      if (state.mode !== "play" || state.flying || !state.shot) return;
      const near = Math.hypot(p.x - state.shot.position.x, p.y - state.shot.position.y) < 120;
      const inPad = state.portrait ? p.y > state.H * 0.7 : p.x < state.W * 0.32;
      if (near || inPad) state.aim = { dir: { x: 0, y: -1 }, power: 0, pts: [], start: p };
    } else if (kind === "move" && state.aim) {
      const next = aimFrom(p);
      if (next) state.aim = Object.assign(state.aim, next);
    } else if (kind === "up" && state.aim) {
      const next = aimFrom(p) || state.aim;
      if (next.power >= 0.18) launchShot(next.dir, next.power);
      else AudioSys.miss();
      state.aim = null;
    }
  }

  canvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (err) {}
    onPointer(e, "down");
  });
  window.addEventListener("pointermove", (e) => onPointer(e, "move"));
  window.addEventListener("pointerup", (e) => onPointer(e, "up"));
  window.addEventListener("pointercancel", (e) => onPointer(e, "up"));

  document.getElementById("start").addEventListener("click", startGame);
  document.getElementById("next").addEventListener("click", nextStage);
  document.getElementById("retry").addEventListener("click", retryStage);
  document.getElementById("again").addEventListener("click", startGame);
  ui.mute.addEventListener("click", () => {
    AudioSys.unlock();
    AudioSys.setMuted(!AudioSys.muted);
    ui.mute.textContent = AudioSys.muted ? "消音" : "音";
  });

  Events.on(engine, "collisionStart", (ev) => {
    for (const pair of ev.pairs) {
      const a = pair.bodyA;
      const b = pair.bodyB;
      const speed = Math.hypot(a.velocity.x - b.velocity.x, a.velocity.y - b.velocity.y);
      if (speed < 1.6) continue;
      if (a.label === "target" || b.label === "target" || a.label === "shot" || b.label === "shot") {
        if (a.label === "ground" || b.label === "ground") AudioSys.thud();
        else AudioSys.clink(speed);
        const hit = a.label === "target" || a.label === "shot" ? a : b;
        if (hit.plugin) {
          hit.plugin.flash = 1;
          hit.plugin.squash = 0.82;
          Sleeping.set(hit, false);
        }
        if ((a.label === "shot" && b.label === "target") || (b.label === "shot" && a.label === "target")) {
          const shot = a.label === "shot" ? a : b;
          const target = a.label === "target" ? a : b;
          const nx = target.position.x - shot.position.x;
          const ny = target.position.y - shot.position.y;
          const n = Math.hypot(nx, ny) || 1;
          Body.setVelocity(target, {
            x: target.velocity.x + (nx / n) * Math.min(10, speed * 0.45),
            y: target.velocity.y + (ny / n) * Math.min(8, speed * 0.28) - 2.4,
          });
        }
        state.shake = Math.min(12, state.shake + speed * 0.25);
      }
    }
  });

  window.addEventListener("resize", resize);
  window.addEventListener("orientationchange", () => setTimeout(resize, 80));
  resize();
  refreshHud();
  loadStage(0, true);
  requestAnimationFrame(loop);
})();
