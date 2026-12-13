// player_anims.js — decide QUÉ animación se reproduce y CUÁNDO,
// e incluye un generador procedural Y2K Techno/Rave para el personaje 'player1'
// con soporte de 8 direcciones y todas las animaciones del estado.
//
// Se carga con <script src="player_anims.js"></script> DESPUÉS de manifest.js
// y ANTES del script principal del juego.

(function () {
  'use strict';

  const DEFAULT_CHARACTER = 'player1';

  // Ventana de movimiento tras cada paso (debe coincidir con playerFx.moveUntil del juego).
  const MOVE_WINDOW_MS = 160;

  // Las 8 direcciones. "down" = hacia abajo en pantalla (fila + 1).
  const DIRS = ['down', 'down_right', 'right', 'up_right', 'up', 'up_left', 'left', 'down_left'];

  // ---------------------------------------------------------------------------
  // ESTADOS
  //   anim    : nombre base en manifest.js (las direccionales se expanden a anim_dir)
  //   dirs    : true si la animación existe en 8 direcciones
  //   clock   : 'beat'   -> un frame por beat de la música
  //             'window' -> un ciclo completo dentro de MOVE_WINDOW_MS (cada paso)
  //             'time'   -> un frame cada frameMs
  //   once    : acción de una sola vez; se queda en el último frame y devuelve done:true
  //   frameMs : ms por frame (solo acciones / clock 'time')
  // ---------------------------------------------------------------------------
  const STATES = {
    idle:      { anim: 'idle',      dirs: true,  clock: 'beat' },
    move:      { anim: 'move',      dirs: true,  clock: 'window' },
    dance:     { anim: 'dance',     dirs: true,  clock: 'beat' },
    smoke:     { anim: 'smoke',     dirs: false, clock: 'time', frameMs: 220, once: true },
    drink:     { anim: 'drink',     dirs: false, clock: 'time', frameMs: 200, once: true },
    fall:      { anim: 'fall',      dirs: false, clock: 'time', frameMs: 200, once: true },
    celebrate: { anim: 'celebrate', dirs: false, clock: 'time', frameMs: 150, once: true }
  };

  // Reglas en orden de prioridad (la primera que cumple gana).
  // ctx.action ('smoke' | 'drink' | 'fall' | 'celebrate') gana sobre todo lo demás.
  const RULES = [
    { state: null,    when: (c) => !!(c.action && STATES[c.action] && STATES[c.action].once), pick: (c) => c.action },
    { state: 'dance', when: (c) => !!c.dancing },
    { state: 'move',  when: (c) => !!c.moving },
    { state: 'idle',  when: () => true }
  ];

  // ---------------------------------------------------------------------------
  // Paleta & Diseño Y2K Tecno Industrial / Rave para 'player1'
  // ---------------------------------------------------------------------------
  const CELL_W = 64;
  const CELL_H = 64;

  const PALETTE = {
    outline: '#090a0f',
    suitDark: '#12141c',
    suitMid: '#1e2230',
    suitLight: '#2e3447',
    chrome: '#cfd8ea',
    chromeBright: '#ffffff',
    skin: '#e8c5b8',
    skinShadow: '#b88c7e',
    hair: '#14151d',
    hairHighlight: '#48526b',
    visorCyan: '#29f0ff',
    ravePink: '#ff2e93',
    raveLime: '#b8ff2c',
    smoke: 'rgba(218, 228, 245, 0.72)',
    drinkGlow: '#29f0ff'
  };

  // Definición de filas y frames de player1 (8 dirs para idle, move, dance + acciones)
  // Filas 0..7   : idle (8 direcciones)
  // Filas 8..15  : move (8 direcciones)
  // Filas 16..23 : dance (8 direcciones)
  // Fila 24      : smoke (4 frames)
  // Fila 25      : drink (4 frames)
  // Fila 26      : fall (4 frames)
  // Fila 27      : celebrate (4 frames)
  function buildPlayer1ManifestEntry() {
    const dirMap = {};
    DIRS.forEach((d, idx) => {
      dirMap[d] = { o: idx, flip: false };
    });

    return {
      frameW: CELL_W,
      frameH: CELL_H,
      dirs: dirMap,
      anims: {
        idle:      { row: 0,  n: 4, dirs: true },
        move:      { row: 8,  n: 6, dirs: true },
        dance:     { row: 16, n: 6, dirs: true },
        smoke:     { row: 24, n: 4, dirs: false },
        drink:     { row: 25, n: 4, dirs: false },
        fall:      { row: 26, n: 4, dirs: false },
        celebrate: { row: 27, n: 4, dirs: false }
      }
    };
  }

  function getDirVector(dir) {
    switch (dir) {
      case 'up':         return { dx: 0,     dy: -1, back: true };
      case 'down':       return { dx: 0,     dy: 1,  back: false };
      case 'left':       return { dx: -1,    dy: 0,  back: false };
      case 'right':      return { dx: 1,     dy: 0,  back: false };
      case 'up_left':    return { dx: -0.75, dy: -0.75, back: true };
      case 'up_right':   return { dx: 0.75,  dy: -0.75, back: true };
      case 'down_left':  return { dx: -0.75, dy: 0.75,  back: false };
      case 'down_right': return { dx: 0.75,  dy: 0.75,  back: false };
      default:           return { dx: 0,     dy: 1,  back: false };
    }
  }

  // Dibuja un frame estilizado Y2K tecno-rave femenino en (ox, oy)
  function drawStylizedFrame(g, ox, oy, opts) {
    const {
      dir = 'down',
      state = 'idle',
      frameIdx = 0
    } = opts;

    const v = getDirVector(dir);
    const cx = ox + CELL_W / 2;
    const baseY = oy + CELL_H - 7;

    // Sombra / aro de piso rave sutil
    g.save();
    g.strokeStyle = state === 'dance' ? 'rgba(41, 240, 255, 0.45)' : 'rgba(0, 0, 0, 0.55)';
    g.lineWidth = state === 'dance' ? 2 : 1.5;
    g.fillStyle = 'rgba(9, 10, 15, 0.65)';
    g.beginPath();
    g.ellipse(cx, baseY + 1, state === 'dance' ? 15 : 12, 4.5, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.restore();

    // Cálculo de poses según estado y frame
    let bobY = 0;
    let tiltX = v.dx * 2.5;
    let lean = 0;
    let leftLegY = 0, rightLegY = 0;
    let leftLegX = -4, rightLegX = 4;
    let armSwing = 0;
    let armRaise = 0;
    let fallAngle = 0;

    if (state === 'idle') {
      const phase = (frameIdx % 4) / 4 * Math.PI * 2;
      bobY = Math.sin(phase) * 1.4;
      armSwing = Math.cos(phase) * 1.5;
    } else if (state === 'move') {
      const phase = (frameIdx % 6) / 6 * Math.PI * 2;
      bobY = -Math.abs(Math.sin(phase)) * 2.5;
      leftLegY = Math.sin(phase) * 3.5;
      rightLegY = -Math.sin(phase) * 3.5;
      leftLegX = -4 + Math.cos(phase) * 2.5;
      rightLegX = 4 - Math.cos(phase) * 2.5;
      armSwing = -Math.sin(phase) * 3.5;
    } else if (state === 'dance') {
      const phase = (frameIdx % 6) / 6 * Math.PI * 2;
      bobY = -Math.abs(Math.sin(phase)) * 3.2;
      tiltX = Math.sin(phase) * 4.5;
      leftLegX = -5 + Math.sin(phase) * 2.5;
      rightLegX = 5 - Math.sin(phase) * 2.5;
      leftLegY = Math.min(0, Math.cos(phase) * 2.5);
      rightLegY = Math.min(0, -Math.cos(phase) * 2.5);
      armRaise = -5 + Math.sin(phase * 2) * 3;
      armSwing = Math.cos(phase) * 4;
    } else if (state === 'smoke') {
      const p = Math.min(3, frameIdx % 4);
      bobY = p === 1 ? 1 : 0;
      armRaise = p >= 1 ? -4 : -1;
    } else if (state === 'drink') {
      const p = Math.min(3, frameIdx % 4);
      armRaise = p >= 1 && p <= 2 ? -6 : -2;
      lean = p >= 1 && p <= 2 ? -0.06 : 0;
    } else if (state === 'fall') {
      const p = Math.min(3, frameIdx % 4);
      fallAngle = [0.12, 0.45, 0.95, 1.38][p];
      bobY = p * 2.2;
    } else if (state === 'celebrate') {
      const p = Math.min(3, frameIdx % 4);
      bobY = p % 2 === 1 ? -4 : -1;
      armRaise = -8;
      armSwing = (p % 2 === 0 ? 1 : -1) * 3;
    }

    g.save();
    g.translate(cx, baseY - 2 + bobY);
    if (fallAngle) {
      g.rotate(fallAngle);
    } else if (lean) {
      g.rotate(lean);
    }

    const headShiftX = v.dx * 2 + tiltX * 0.45;
    const headShiftY = -28 + v.dy * 1.2;

    // --- PIERNAS Y BOTAS PLATAFORMA INDUSTRIALES ---
    g.lineCap = 'round';
    g.lineJoin = 'round';

    // Pierna izquierda
    g.strokeStyle = PALETTE.outline;
    g.lineWidth = 6.2;
    g.beginPath();
    g.moveTo(leftLegX * 0.6, -13);
    g.lineTo(leftLegX, -4 + leftLegY);
    g.stroke();

    g.strokeStyle = PALETTE.suitMid;
    g.lineWidth = 3.6;
    g.beginPath();
    g.moveTo(leftLegX * 0.6, -13);
    g.lineTo(leftLegX, -4 + leftLegY);
    g.stroke();

    // Bota izquierda con suela plataforma metálica
    g.fillStyle = PALETTE.suitDark;
    g.strokeStyle = PALETTE.outline;
    g.lineWidth = 1.6;
    g.fillRect(leftLegX - 3.5, -4 + leftLegY, 7, 4.5);
    g.strokeRect(leftLegX - 3.5, -4 + leftLegY, 7, 4.5);
    g.fillStyle = PALETTE.chrome;
    g.fillRect(leftLegX - 3.5, -1 + leftLegY, 7, 1.6);

    // Pierna derecha
    g.strokeStyle = PALETTE.outline;
    g.lineWidth = 6.2;
    g.beginPath();
    g.moveTo(rightLegX * 0.6, -13);
    g.lineTo(rightLegX, -4 + rightLegY);
    g.stroke();

    g.strokeStyle = PALETTE.suitMid;
    g.lineWidth = 3.6;
    g.beginPath();
    g.moveTo(rightLegX * 0.6, -13);
    g.lineTo(rightLegX, -4 + rightLegY);
    g.stroke();

    // Bota derecha con plataforma
    g.fillStyle = PALETTE.suitDark;
    g.strokeStyle = PALETTE.outline;
    g.lineWidth = 1.6;
    g.fillRect(rightLegX - 3.5, -4 + rightLegY, 7, 4.5);
    g.strokeRect(rightLegX - 3.5, -4 + rightLegY, 7, 4.5);
    g.fillStyle = PALETTE.chrome;
    g.fillRect(rightLegX - 3.5, -1 + rightLegY, 7, 1.6);

    // --- TORSO ESTILIZADO Y2K / ARNESES INDUSTRIALES ---
    g.fillStyle = PALETTE.suitDark;
    g.strokeStyle = PALETTE.outline;
    g.lineWidth = 1.8;
    g.beginPath();
    g.moveTo(-5.5 + tiltX * 0.25, -24);
    g.lineTo(5.5 + tiltX * 0.25, -24);
    g.lineTo(4.2, -13);
    g.lineTo(-4.2, -13);
    g.closePath();
    g.fill();
    g.stroke();

    // Cinturón/arnés con hebilla cromada y acento neón
    g.fillStyle = PALETTE.chrome;
    g.fillRect(-4.5, -15.5, 9, 2.2);
    g.fillStyle = PALETTE.visorCyan;
    g.fillRect(-1.2, -15.5, 2.4, 2.2);

    // --- BRAZOS ---
    const drawArm = (side) => {
      const sx = side * 5.2 + tiltX * 0.25;
      const sy = -22.5;
      const ex = side * (7.2 + Math.abs(armSwing) * 0.35) + armSwing * 0.5;
      const ey = -14.5 + armRaise + (side < 0 ? armSwing * 0.4 : -armSwing * 0.4);

      g.strokeStyle = PALETTE.outline;
      g.lineWidth = 4.6;
      g.beginPath();
      g.moveTo(sx, sy);
      g.lineTo(ex, ey);
      g.stroke();

      g.strokeStyle = PALETTE.suitLight;
      g.lineWidth = 2.4;
      g.beginPath();
      g.moveTo(sx, sy);
      g.lineTo(ex, ey);
      g.stroke();

      // Guante / muñequera metálica
      g.fillStyle = PALETTE.chrome;
      g.beginPath();
      g.arc(ex, ey, 2.1, 0, Math.PI * 2);
      g.fill();
    };

    drawArm(-1);
    drawArm(1);

    // --- CABEZA, CABELLO ESTILIZADO Y2K Y GAFAS/VISOR RAVE ---
    g.save();
    g.translate(headShiftX, headShiftY);

    // Cabello largo/estilizado trasero si no mira completamente de frente
    g.fillStyle = PALETTE.hair;
    g.strokeStyle = PALETTE.outline;
    g.lineWidth = 1.8;
    g.beginPath();
    g.moveTo(-7.5, -5);
    g.quadraticCurveTo(0, -13, 7.5, -5);
    g.lineTo(8.5, 5.5);
    g.lineTo(4.5, 3);
    g.lineTo(0, 6.5);
    g.lineTo(-4.5, 3);
    g.lineTo(-8.5, 5.5);
    g.closePath();
    g.fill();
    g.stroke();

    // Rostro
    g.fillStyle = v.back ? PALETTE.hair : PALETTE.skin;
    g.beginPath();
    g.arc(0, -2, 6.2, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Coletas / mechones Y2K con reflejo metálico
    g.strokeStyle = PALETTE.hairHighlight;
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(-6.2, -3);
    g.lineTo(-8.2, 3.5);
    g.moveTo(6.2, -3);
    g.lineTo(8.2, 3.5);
    g.stroke();

    // Si mira hacia adelante o en diagonal frontal: visor / gafas Y2K
    if (!v.back) {
      const lookX = v.dx * 2.2;
      g.fillStyle = PALETTE.suitDark;
      g.strokeStyle = PALETTE.chrome;
      g.lineWidth = 1.2;
      g.fillRect(-5.2 + lookX, -4.5, 10.4, 3.6);
      g.strokeRect(-5.2 + lookX, -4.5, 10.4, 3.6);

      // Brillo neón cian / rosa en el visor
      g.fillStyle = state === 'celebrate' ? PALETTE.ravePink : PALETTE.visorCyan;
      g.fillRect(-4.2 + lookX, -3.5, 3.5, 1.6);
      g.fillRect(0.8 + lookX, -3.5, 3.5, 1.6);
    } else {
      // Detalle trasero de clip/hebilla Y2K en el cabello
      g.fillStyle = PALETTE.ravePink;
      g.fillRect(-2, -4.5, 4, 2);
    }

    g.restore();

    // --- EFECTOS VISUALES DE ACCIONES ---
    if (state === 'smoke') {
      const p = Math.min(3, frameIdx % 4);
      g.fillStyle = PALETTE.smoke;
      for (let i = 0; i <= p; i++) {
        g.beginPath();
        g.arc(headShiftX + 6 + i * 2.5, headShiftY - 4 - i * 4.5, 2.2 + i * 0.9, 0, Math.PI * 2);
        g.fill();
      }
    } else if (state === 'drink') {
      const p = Math.min(3, frameIdx % 4);
      g.fillStyle = PALETTE.drinkGlow;
      g.strokeStyle = PALETTE.chromeBright;
      g.lineWidth = 1;
      g.fillRect(6, -19 + armRaise * 0.5, 4.2, 5.5);
      g.strokeRect(6, -19 + armRaise * 0.5, 4.2, 5.5);
      if (p >= 2) {
        g.beginPath();
        g.arc(8.1, -21 + armRaise * 0.5, 1.6, 0, Math.PI * 2);
        g.fill();
      }
    } else if (state === 'celebrate') {
      const p = Math.min(3, frameIdx % 4);
      g.strokeStyle = p % 2 === 0 ? PALETTE.visorCyan : PALETTE.ravePink;
      g.lineWidth = 1.6;
      const sparks = [
        [-13, -34, -17, -38],
        [13, -34, 17, -38],
        [0, -42, 0, -47]
      ];
      sparks.forEach(([x1, y1, x2, y2]) => {
        g.beginPath();
        g.moveTo(x1, y1);
        g.lineTo(x2, y2);
        g.stroke();
      });
    }

    g.restore();
  }

  function generatePlayer1Canvas(entry) {
    // Filas 0..23: 8 dirs * 3 estados direccionales; Filas 24..27: 4 acciones de 4 frames
    const cols = 6;
    const rows = 28;
    const canvas = document.createElement('canvas');
    canvas.width = cols * CELL_W;
    canvas.height = rows * CELL_H;
    const g = canvas.getContext('2d');
    g.imageSmoothingEnabled = false;

    const dirAnimNames = ['idle', 'move', 'dance'];
    dirAnimNames.forEach((animName) => {
      const baseSpec = entry.anims[animName];
      DIRS.forEach((dir, dIdx) => {
        const row = baseSpec.row + dIdx;
        for (let f = 0; f < baseSpec.n; f++) {
          drawStylizedFrame(g, f * CELL_W, row * CELL_H, {
            dir: dir,
            state: animName,
            frameIdx: f
          });
        }
      });
    });

    const onceAnimNames = ['smoke', 'drink', 'fall', 'celebrate'];
    onceAnimNames.forEach((animName) => {
      const spec = entry.anims[animName];
      for (let f = 0; f < spec.n; f++) {
        drawStylizedFrame(g, f * CELL_W, spec.row * CELL_H, {
          dir: 'down',
          state: animName,
          frameIdx: f
        });
      }
    });

    return canvas;
  }

  // ---------------------------------------------------------------------------
  // Preparación de la hoja
  // ---------------------------------------------------------------------------
  window.SPRITE_MANIFEST = window.SPRITE_MANIFEST || { sheets: {} };
  window.SPRITE_MANIFEST.sheets = window.SPRITE_MANIFEST.sheets || {};

  let generatedSheetCanvas = null;
  if (!window.SPRITE_MANIFEST.sheets.player1) {
    const p1Entry = buildPlayer1ManifestEntry();
    generatedSheetCanvas = generatePlayer1Canvas(p1Entry);
    p1Entry.image = generatedSheetCanvas;
    p1Entry.canvas = generatedSheetCanvas;
    p1Entry._procedural = true;
    window.SPRITE_MANIFEST.sheets.player1 = p1Entry;
  }

  const M = window.SPRITE_MANIFEST || null;
  const sheets = {};                 // hojas de personaje registradas: { player1: {...}, player2: {...}, ... }
  if (M && M.sheets) {
    Object.keys(M.sheets).forEach((key) => { if (M.sheets[key].dirs) sheets[key] = M.sheets[key]; });
  }
  let current = sheets[DEFAULT_CHARACTER] ? DEFAULT_CHARACTER : (Object.keys(sheets)[0] || DEFAULT_CHARACTER);

  // Expande las animaciones direccionales: idle -> idle_down, idle_down_right, ...
  // para que el juego pueda pedirlas por nombre con SPRITES.sheetFrame.
  Object.keys(sheets).forEach((key) => {
    const sh = sheets[key];
    if (sh._expanded) return;
    Object.keys(sh.anims).forEach((name) => {
      const a = sh.anims[name];
      if (!a.dirs) return;
      DIRS.forEach((d) => {
        const def = sh.dirs[d];
        if (def) sh.anims[name + '_' + d] = { row: a.row + def.o, n: a.n };
      });
    });
    sh._expanded = true;
  });

  // Cambia el personaje activo. Devuelve false si esa hoja no está registrada en manifest.js.
  function setCharacter(key) {
    if (!sheets[key]) return false;
    current = key;
    return true;
  }

  // ---------------------------------------------------------------------------
  // Utilidades
  // ---------------------------------------------------------------------------
  // Convierte un desplazamiento de casillas (dx, dy) en nombre de dirección.
  function dirFromDelta(dx, dy) {
    const sx = Math.sign(dx || 0), sy = Math.sign(dy || 0);
    if (!sx && !sy) return null;
    if (!sx) return sy > 0 ? 'down' : 'up';
    if (!sy) return sx > 0 ? 'right' : 'left';
    return (sy > 0 ? 'down' : 'up') + '_' + (sx > 0 ? 'right' : 'left');
  }

  // ---------------------------------------------------------------------------
  // Resolución
  // ctx: { now, moving, moveStart, beatCount, dir, dancing, action, actionStart }
  // Devuelve: { sheet, anim, frameIdx, flip, state, done }
  // ---------------------------------------------------------------------------
  function resolve(ctx) {
    const dir = DIRS.indexOf(ctx.dir) >= 0 ? ctx.dir : 'down';

    let stateName = 'idle';
    for (let i = 0; i < RULES.length; i++) {
      if (RULES[i].when(ctx)) { stateName = RULES[i].pick ? RULES[i].pick(ctx) : RULES[i].state; break; }
    }
    const sheet = sheets[current] || null;
    let st = STATES[stateName];
    let key = st.dirs ? st.anim + '_' + dir : st.anim;
    let a = sheet && sheet.anims[key];
    if (!a) {                        // animación sin arte en el manifest: usa idle en esa dirección
      stateName = 'idle'; st = STATES.idle; key = 'idle_' + dir; a = sheet && sheet.anims[key];
    }
    const n = a ? a.n : 1;

    let frameIdx = 0, done = false;
    if (st.once) {
      const elapsed = Math.max(0, ctx.now - (ctx.actionStart != null ? ctx.actionStart : ctx.now));
      const idx = Math.floor(elapsed / st.frameMs);
      done = idx >= n;
      frameIdx = Math.min(idx, n - 1);
    } else if (st.clock === 'window') {
      const t = Math.max(0, (ctx.now - ctx.moveStart) / MOVE_WINDOW_MS);
      frameIdx = Math.min(n - 1, Math.floor(t * n));
    } else if (st.clock === 'time') {
      frameIdx = Math.floor(Math.max(0, ctx.now) / st.frameMs);
    } else {
      frameIdx = Math.max(0, ctx.beatCount);
    }

    const def = sheet && sheet.dirs && sheet.dirs[dir];
    const flip = st.dirs ? !!(def && def.flip) : false;
    return { sheet: current, anim: key, frameIdx: frameIdx, flip: flip, state: stateName, done: done };
  }

  // Helper opcional para dibujar directo desde un canvas 2D si la hoja tiene canvas/image
  function draw(g, animCtx, x, y, scale) {
    const res = resolve(animCtx || {});
    const sh = sheets[res.sheet];
    const src = sh && (sh.canvas || sh.image);
    const spec = sh && sh.anims && sh.anims[res.anim];
    if (!src || !spec) return res;

    const fw = sh.frameW || CELL_W;
    const fh = sh.frameH || CELL_H;
    const col = Math.max(0, res.frameIdx) % Math.max(1, spec.n);
    const row = spec.row;
    const s = scale || 1;

    g.save();
    g.imageSmoothingEnabled = false;
    g.translate(Math.round(x), Math.round(y));
    if (res.flip) g.scale(-1, 1);
    g.drawImage(
      src,
      col * fw,
      row * fh,
      fw,
      fh,
      res.flip ? -fw * s : 0,
      0,
      fw * s,
      fh * s
    );
    g.restore();
    return res;
  }

  window.PlayerAnims = {
    get sheet() { return current; },          // hoja del personaje activo
    get characters() { return Object.keys(sheets); },
    get sheetCanvas() { return generatedSheetCanvas; },
    setCharacter: setCharacter,
    moveWindowMs: MOVE_WINDOW_MS,
    dirs: DIRS,
    states: STATES,
    rules: RULES,
    dirFromDelta: dirFromDelta,
    resolve: resolve,
    draw: draw
  };
})();