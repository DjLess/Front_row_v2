// player_anims.js — decide QUÉ animación se reproduce y CUÁNDO,
// y genera la hoja procedural Y2K Tecno Industrial / Rave para 'player1'
// compatible con manifest.js (celdas 72x68, 8 direcciones + acciones).
//
// Se carga con <script src="player_anims.js"></script> DESPUÉS de manifest.js
// y de character_generator.js, y ANTES del script principal del juego.
//
// v2 — PERSONAJES POR PRESET (character_generator.js):
//   Los 4 personajes jugables (player1..player4) son PRESETS FIJOS definidos abajo
//   en CHARACTER_PRESETS. No se generan al azar: cada partida produce siempre los mismos
//   personajes. Para editarlos más adelante basta con cambiar su receta (ropa, pelo, colores…)
//   o llamar a PlayerAnims.rebuild('player2', { wardrobe: { shades: 'goggles_forehead' } }).
//   Si character_generator.js no está cargado, se usa el generador anterior (solo player1).

(function () {
  'use strict';

  const DEFAULT_CHARACTER = 'player1';

  // Ventana de movimiento tras cada paso (debe coincidir con playerFx.moveUntil del juego).
  const MOVE_WINDOW_MS = 160;

  // Las 8 direcciones en el mismo orden de filas (+0..+7) que manifest.js
  const DIRS = ['up', 'up_right', 'right', 'down_right', 'down', 'down_left', 'left', 'up_left'];

  // ---------------------------------------------------------------------------
  // ESTADOS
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
  const RULES = [
    { state: null,    when: (c) => !!(c.action && STATES[c.action] && STATES[c.action].once), pick: (c) => c.action },
    { state: 'dance', when: (c) => !!c.dancing },
    { state: 'move',  when: (c) => !!c.moving },
    { state: 'idle',  when: () => true }
  ];

  // ---------------------------------------------------------------------------
  // Paleta & Generador Y2K Tecno Industrial / Rave (celdas 72x68)
  // ---------------------------------------------------------------------------
  const CELL_W = 72;
  const CELL_H = 68;

  const PALETTE = {
    outline: '#090a0f',
    suitDark: '#101218',
    suitMid: '#1c202c',
    suitLight: '#2c3244',
    chrome: '#d4deef',
    chromeBright: '#ffffff',
    skin: '#e8c5b8',
    hair: '#13141b',
    hairHighlight: '#4e5975',
    visorCyan: '#00f5d4',
    ravePink: '#ff007f',
    smoke: 'rgba(220, 230, 248, 0.75)',
    drinkGlow: '#00f5d4'
  };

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

  function drawStylizedFrame(g, ox, oy, opts) {
    const dir = opts.dir || 'down';
    const state = opts.state || 'idle';
    const frameIdx = opts.frameIdx || 0;

    const v = getDirVector(dir);
    const cx = ox + CELL_W / 2;
    const baseY = oy + CELL_H - 7;

    // Aro / sombra de pista rave
    g.save();
    g.strokeStyle = state === 'dance' ? 'rgba(0, 245, 212, 0.5)' : 'rgba(0, 0, 0, 0.55)';
    g.lineWidth = state === 'dance' ? 2 : 1.5;
    g.fillStyle = 'rgba(9, 10, 15, 0.65)';
    g.beginPath();
    g.ellipse(cx, baseY + 1, state === 'dance' ? 16 : 13, 4.8, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.restore();

    let bobY = 0;
    let tiltX = v.dx * 2.6;
    let lean = 0;
    let leftLegY = 0, rightLegY = 0;
    let leftLegX = -4.5, rightLegX = 4.5;
    let armSwing = 0;
    let armRaise = 0;
    let fallAngle = 0;

    const phase = (frameIdx % 4) / 4 * Math.PI * 2;

    if (state === 'idle') {
      bobY = Math.sin(phase) * 1.5;
      armSwing = Math.cos(phase) * 1.4;
    } else if (state === 'move') {
      bobY = -Math.abs(Math.sin(phase)) * 2.8;
      leftLegY = Math.sin(phase) * 3.8;
      rightLegY = -Math.sin(phase) * 3.8;
      leftLegX = -4.5 + Math.cos(phase) * 2.8;
      rightLegX = 4.5 - Math.cos(phase) * 2.8;
      armSwing = -Math.sin(phase) * 3.8;
    } else if (state === 'dance') {
      bobY = -Math.abs(Math.sin(phase)) * 3.4;
      tiltX = Math.sin(phase) * 4.8;
      leftLegX = -5.5 + Math.sin(phase) * 2.6;
      rightLegX = 5.5 - Math.sin(phase) * 2.6;
      leftLegY = Math.min(0, Math.cos(phase) * 2.6);
      rightLegY = Math.min(0, -Math.cos(phase) * 2.6);
      armRaise = -5.5 + Math.sin(phase * 2) * 3.2;
      armSwing = Math.cos(phase) * 4.2;
    } else if (state === 'smoke') {
      const p = frameIdx % 4;
      bobY = p === 1 ? 1 : 0;
      armRaise = p >= 1 ? -4.5 : -1;
    } else if (state === 'drink') {
      const p = frameIdx % 4;
      armRaise = p >= 1 && p <= 2 ? -6.5 : -2;
      lean = p >= 1 && p <= 2 ? -0.06 : 0;
    } else if (state === 'fall') {
      const p = frameIdx % 4;
      fallAngle = [0.14, 0.5, 1.0, 1.42][p];
      bobY = p * 2.4;
    } else if (state === 'celebrate') {
      const p = frameIdx % 4;
      bobY = p % 2 === 1 ? -4.2 : -1;
      armRaise = -8.5;
      armSwing = (p % 2 === 0 ? 1 : -1) * 3.2;
    }

    g.save();
    g.translate(cx, baseY - 2 + bobY);
    if (fallAngle) g.rotate(fallAngle);
    else if (lean) g.rotate(lean);

    const headShiftX = v.dx * 2.2 + tiltX * 0.45;
    const headShiftY = -30 + v.dy * 1.2;

    // --- PIERNAS Y BOTAS DE PLATAFORMA INDUSTRIALES ---
    g.lineCap = 'round';
    g.lineJoin = 'round';

    const drawLeg = (lx, ly) => {
      g.strokeStyle = PALETTE.outline;
      g.lineWidth = 6.5;
      g.beginPath();
      g.moveTo(lx * 0.6, -14);
      g.lineTo(lx, -4.5 + ly);
      g.stroke();

      g.strokeStyle = PALETTE.suitMid;
      g.lineWidth = 3.8;
      g.beginPath();
      g.moveTo(lx * 0.6, -14);
      g.lineTo(lx, -4.5 + ly);
      g.stroke();

      // Bota plataforma negra con suela cromada
      g.fillStyle = PALETTE.suitDark;
      g.strokeStyle = PALETTE.outline;
      g.lineWidth = 1.6;
      g.fillRect(lx - 3.8, -4.5 + ly, 7.6, 4.8);
      g.strokeRect(lx - 3.8, -4.5 + ly, 7.6, 4.8);
      g.fillStyle = PALETTE.chrome;
      g.fillRect(lx - 3.8, -1.2 + ly, 7.6, 1.7);
    };

    drawLeg(leftLegX, leftLegY);
    drawLeg(rightLegX, rightLegY);

    // --- TORSO Y2K CON ARNÉS INDUSTRIAL ---
    g.fillStyle = PALETTE.suitDark;
    g.strokeStyle = PALETTE.outline;
    g.lineWidth = 1.8;
    g.beginPath();
    g.moveTo(-5.8 + tiltX * 0.25, -25.5);
    g.lineTo(5.8 + tiltX * 0.25, -25.5);
    g.lineTo(4.4, -14);
    g.lineTo(-4.4, -14);
    g.closePath();
    g.fill();
    g.stroke();

    // Correas cruzadas + hebilla cromada + núcleo neón
    g.strokeStyle = PALETTE.suitLight;
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(-4.8 + tiltX * 0.2, -25);
    g.lineTo(3.8, -16.5);
    g.moveTo(4.8 + tiltX * 0.2, -25);
    g.lineTo(-3.8, -16.5);
    g.stroke();

    g.fillStyle = PALETTE.chrome;
    g.fillRect(-4.8, -16.5, 9.6, 2.3);
    g.fillStyle = PALETTE.visorCyan;
    g.fillRect(-1.3, -16.5, 2.6, 2.3);

    // --- BRAZOS ---
    const drawArm = (side) => {
      const sx = side * 5.6 + tiltX * 0.25;
      const sy = -24;
      const ex = side * (7.6 + Math.abs(armSwing) * 0.35) + armSwing * 0.5;
      const ey = -15.5 + armRaise + (side < 0 ? armSwing * 0.4 : -armSwing * 0.4);

      g.strokeStyle = PALETTE.outline;
      g.lineWidth = 4.8;
      g.beginPath();
      g.moveTo(sx, sy);
      g.lineTo(ex, ey);
      g.stroke();

      g.strokeStyle = PALETTE.suitLight;
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(sx, sy);
      g.lineTo(ex, ey);
      g.stroke();

      g.fillStyle = PALETTE.chrome;
      g.beginPath();
      g.arc(ex, ey, 2.2, 0, Math.PI * 2);
      g.fill();
    };

    drawArm(-1);
    drawArm(1);

    // --- CABEZA, CABELLO Y2K Y VISOR RAVE ---
    g.save();
    g.translate(headShiftX, headShiftY);

    g.fillStyle = PALETTE.hair;
    g.strokeStyle = PALETTE.outline;
    g.lineWidth = 1.8;
    g.beginPath();
    g.moveTo(-8, -5.2);
    g.quadraticCurveTo(0, -13.5, 8, -5.2);
    g.lineTo(9, 6);
    g.lineTo(4.8, 3.2);
    g.lineTo(0, 6.8);
    g.lineTo(-4.8, 3.2);
    g.lineTo(-9, 6);
    g.closePath();
    g.fill();
    g.stroke();

    g.fillStyle = v.back ? PALETTE.hair : PALETTE.skin;
    g.beginPath();
    g.arc(0, -2, 6.5, 0, Math.PI * 2);
    g.fill();
    g.stroke();

    // Mechones laterales Y2K con brillo metálico
    g.strokeStyle = PALETTE.hairHighlight;
    g.lineWidth = 1.7;
    g.beginPath();
    g.moveTo(-6.5, -3);
    g.lineTo(-8.8, 4);
    g.moveTo(6.5, -3);
    g.lineTo(8.8, 4);
    g.stroke();

    if (!v.back) {
      const lookX = v.dx * 2.3;
      g.fillStyle = PALETTE.suitDark;
      g.strokeStyle = PALETTE.chrome;
      g.lineWidth = 1.2;
      g.fillRect(-5.5 + lookX, -4.6, 11, 3.8);
      g.strokeRect(-5.5 + lookX, -4.6, 11, 3.8);

      g.fillStyle = state === 'celebrate' ? PALETTE.ravePink : PALETTE.visorCyan;
      g.fillRect(-4.4 + lookX, -3.6, 3.7, 1.7);
      g.fillRect(0.8 + lookX, -3.6, 3.7, 1.7);
    } else {
      g.fillStyle = PALETTE.ravePink;
      g.fillRect(-2.2, -4.6, 4.4, 2.2);
    }

    g.restore();

    // --- EFECTOS DE ACCIONES ---
    if (state === 'smoke') {
      const p = frameIdx % 4;
      g.fillStyle = PALETTE.smoke;
      for (let i = 0; i <= p; i++) {
        g.beginPath();
        g.arc(headShiftX + 6.5 + i * 2.6, headShiftY - 4 - i * 4.6, 2.3 + i * 0.9, 0, Math.PI * 2);
        g.fill();
      }
    } else if (state === 'drink') {
      const p = frameIdx % 4;
      g.fillStyle = PALETTE.drinkGlow;
      g.strokeStyle = PALETTE.chromeBright;
      g.lineWidth = 1;
      g.fillRect(6.5, -20 + armRaise * 0.5, 4.4, 5.8);
      g.strokeRect(6.5, -20 + armRaise * 0.5, 4.4, 5.8);
      if (p >= 2) {
        g.beginPath();
        g.arc(8.7, -22 + armRaise * 0.5, 1.7, 0, Math.PI * 2);
        g.fill();
      }
    } else if (state === 'celebrate') {
      const p = frameIdx % 4;
      g.strokeStyle = p % 2 === 0 ? PALETTE.visorCyan : PALETTE.ravePink;
      g.lineWidth = 1.7;
      [[-14, -36, -18, -40], [14, -36, 18, -40], [0, -44, 0, -49]].forEach(([x1, y1, x2, y2]) => {
        g.beginPath();
        g.moveTo(x1, y1);
        g.lineTo(x2, y2);
        g.stroke();
      });
    }

    g.restore();
  }

  function generatePlayer1Canvas(sheetSpec) {
    const fw = sheetSpec.cw || CELL_W;
    const fh = sheetSpec.ch || CELL_H;
    const cols = 4;
    const rows = 28; // 0..7 idle, 8..15 move, 16..23 dance, 24..27 acciones
    const canvas = document.createElement('canvas');
    canvas.width = cols * fw;
    canvas.height = rows * fh;
    const g = canvas.getContext('2d');
    g.imageSmoothingEnabled = false;

    ['idle', 'move', 'dance'].forEach((animName) => {
      const base = sheetSpec.anims[animName];
      if (!base) return;
      DIRS.forEach((dir) => {
        const dirDef = sheetSpec.dirs[dir];
        const row = base.row + (dirDef ? dirDef.o : 0);
        for (let f = 0; f < base.n; f++) {
          drawStylizedFrame(g, f * fw, row * fh, {
            dir: dir,
            state: animName,
            frameIdx: f
          });
        }
      });
    });

    ['smoke', 'drink', 'fall', 'celebrate'].forEach((animName) => {
      const spec = sheetSpec.anims[animName];
      if (!spec) return;
      for (let f = 0; f < spec.n; f++) {
        drawStylizedFrame(g, f * fw, spec.row * fh, {
          dir: 'down',
          state: animName,
          frameIdx: f
        });
      }
    });

    return canvas;
  }

  // ---------------------------------------------------------------------------
  // PRESETS FIJOS DE LOS 4 PERSONAJES (character_generator.js)
  // Cada receta lo define TODO (cuerpo, paleta, pelo, piel, ropa): nada se sortea.
  // La 'seed' solo fija detalles menores (ligera variación de proporciones, estampado).
  // Catálogo de prendas: RaveCharacterSystem.WARDROBE_CATALOG
  // ---------------------------------------------------------------------------
  // Los presets base NO llevan gorro, gafas ni accesorios: esas 3 ranuras quedan en 'none'
  // para que los accesorios equipados (accessories.js) se vean claros en el personaje.
  const CHARACTER_PRESETS = {
    player1: {
      label: 'PLAYER 1 · TECH HARNESS',
      seed: 'preset_player1', zone: 'berghain', bodyRig: 'runway_slim',
      palette: 'berghain_mono', colors: { accent: '#00F5D4', lens: '#00F5D4' },
      skinColor: '#EBC1A8', hairColor: '#0E0E12', hairStyle: 'curtain_y2k',
      wardrobe: { tops: 'tech_harness_crop', bottoms: 'vinyl_rave_pants', shoes: 'platform_combat_boots',
                  hats: 'none', shades: 'none', accessories: 'none' }
    },
    player2: {
      label: 'PLAYER 2 · PINK MOHAWK',
      seed: 'preset_player2', zone: 'y2k_rave', bodyRig: 'hegemonic_fem',
      palette: 'y2k_chrome_pink', colors: { accent: '#FF2A85' },
      skinColor: '#C98A68', hairColor: '#FF2A85', hairStyle: 'tokyo_spiky',
      wardrobe: { tops: 'asym_cutout_top', bottoms: 'tech_shorts_leggings', shoes: 'knee_high_buckles',
                  hats: 'none', shades: 'none', accessories: 'none' }
    },
    player3: {
      label: 'PLAYER 3 · GREEN TWIN BUNS',
      seed: 'preset_player3', zone: 'tokyo', bodyRig: 'petite_compact',
      palette: 'harajuku_acid', colors: {},
      skinColor: '#A86B4C', hairColor: '#23D5AB', hairStyle: 'cyber_twin_buns',
      wardrobe: { tops: 'tokyo_oversized_hoodie', bottoms: 'wide_cargo_straps', shoes: 'y2k_chunky_sneakers',
                  hats: 'none', shades: 'none', accessories: 'none' }
    },
    player4: {
      label: 'PLAYER 4 · YELLOW PHONES',
      seed: 'preset_player4', zone: 'berghain', bodyRig: 'stocky_power',
      palette: 'berlin_industrial', colors: { accent: '#FEE440', metal: '#FEE440' },
      skinColor: '#5E3524', hairColor: '#1C1B22', hairStyle: 'buzz_fade',
      wardrobe: { tops: 'cyber_tactical_vest', bottoms: 'wide_cargo_straps', shoes: 'platform_combat_boots',
                  hats: 'none', shades: 'none', accessories: 'none' }
    }
  };

  // Disposición estándar de la hoja (la misma que player1 en manifest.js)
  const SHEET_ANIMS = {
    idle: { row: 0, n: 4, dirs: true }, move: { row: 8, n: 4, dirs: true }, dance: { row: 16, n: 4, dirs: true },
    smoke: { row: 24, n: 4 }, drink: { row: 25, n: 4 }, fall: { row: 26, n: 4 }, celebrate: { row: 27, n: 4 }
  };
  const SHEET_DIRS = {
    up: { o: 0 }, up_right: { o: 1 }, right: { o: 2 }, down_right: { o: 3 },
    down: { o: 4 }, down_left: { o: 5 }, left: { o: 6 }, up_left: { o: 7 }
  };
  // Nombres de dirección de la hoja -> direcciones del generador
  const GEN_DIR = { up: 'N', up_right: 'NE', right: 'E', down_right: 'SE', down: 'S', down_left: 'SW', left: 'W', up_left: 'NW' };

  const FIT_SCALE = 0.70;                  // escala del generador para que el personaje quepa en la celda 72x68
  const BEAT_TIME = (2 * Math.PI) / 7.2;   // un beat del ciclo interno del generador
  const presetSpecs = {};                  // specs ya resueltas (se crean una vez)

  function deepFreeze(o) {
    Object.keys(o).forEach((k) => { if (o[k] && typeof o[k] === 'object') deepFreeze(o[k]); });
    return Object.freeze(o);
  }

  function getPresetSpec(key) {
    if (!presetSpecs[key]) {
      const r = CHARACTER_PRESETS[key];
      presetSpecs[key] = deepFreeze(window.RaveCharacterSystem.generateCharacterSpec({
        seed: r.seed, zone: r.zone, bodyRig: r.bodyRig, palette: r.palette, colors: r.colors,
        skinColor: r.skinColor, hairColor: r.hairColor, hairStyle: r.hairStyle, wardrobe: r.wardrobe
      }));
    }
    return presetSpecs[key];
  }

  // Dibuja un frame de la hoja con character_generator (feet-anchored en la celda).
  function drawGeneratedFrame(g, ox, oy, spec, opts) {
    const RCS = window.RaveCharacterSystem;
    const state = opts.state, f = opts.frameIdx || 0;
    const cx = ox + CELL_W / 2, baseY = oy + CELL_H - 7;
    const phase = (f % 4) / 4;
    const rig = spec.rig;
    const body = { scale: FIT_SCALE, facing: GEN_DIR[opts.dir] || 'S', time: phase * BEAT_TIME, walkPhase: phase * Math.PI * 2,
                   danceEnergy: 0.35, isMoving: false };
    let px = cx, py = baseY, rot = 0;
    const headY = -(26 * rig.legLen + 24 * rig.torsoLen + 6) * FIT_SCALE * rig.heightScale;

    g.save();
    g.beginPath(); g.rect(ox, oy, CELL_W, CELL_H); g.clip();   // nunca invadir celdas vecinas

    if (state === 'move') { body.isMoving = true; }
    else if (state === 'dance') { body.danceEnergy = 1.0; }
    else if (state === 'celebrate') { body.danceEnergy = 1.0; py -= (f % 2 === 1 ? 4.2 : 1); }
    else if (state === 'fall') {
      rot = [0.14, 0.5, 1.0, 1.42][f % 4];
      px = cx - 8 * (f % 4);            // el pivote se desplaza para que el cuerpo caído quede dentro de la celda
      py = baseY - [0, 2, 6, 10][f % 4];   // sube el pivote: el cuerpo tumbado no debe salirse por abajo
    }
    if (rot) { g.translate(px, py); g.rotate(rot); body.x = 0; body.y = 0; }
    else { body.x = px; body.y = py; }

    RCS.drawStyledHuman25D(g, spec, body);
    if (rot) g.rotate(-rot), g.translate(-px, -py);

    // --- efectos de acción (sobre el personaje) ---
    const pal = spec.palette;
    if (state === 'smoke') {
      g.fillStyle = PALETTE.smoke;
      for (let i = 0; i <= f % 4; i++) {
        g.beginPath(); g.arc(cx + 7 + i * 2.6, baseY + headY - i * 4.6, 2.3 + i * 0.9, 0, Math.PI * 2); g.fill();
      }
    } else if (state === 'drink') {
      const p = f % 4, up = p >= 1 && p <= 2;
      const cy2 = baseY + headY * (up ? 0.62 : 0.42);
      g.fillStyle = PALETTE.drinkGlow; g.strokeStyle = PALETTE.chromeBright; g.lineWidth = 1;
      g.fillRect(cx + 9, cy2, 4.4, 5.8); g.strokeRect(cx + 9, cy2, 4.4, 5.8);
      if (p >= 2) { g.beginPath(); g.arc(cx + 11.2, cy2 - 2, 1.7, 0, Math.PI * 2); g.fill(); }
    } else if (state === 'celebrate') {
      g.strokeStyle = f % 2 === 0 ? (pal.accent || PALETTE.visorCyan) : PALETTE.ravePink;
      g.lineWidth = 1.7;
      [[-14, -2, -18, -6], [14, -2, 18, -6], [0, -9, 0, -14]].forEach(([x1, y1, x2, y2]) => {
        g.beginPath(); g.moveTo(cx + x1, baseY + headY + y1); g.lineTo(cx + x2, baseY + headY + y2); g.stroke();
      });
    }
    g.restore();
  }

  function generatePresetCanvas(key, sheetSpec) {
    const spec = getPresetSpec(key);
    const fw = sheetSpec.cw || CELL_W, fh = sheetSpec.ch || CELL_H;
    const canvas = document.createElement('canvas');
    canvas.width = 4 * fw; canvas.height = 28 * fh;
    const g = canvas.getContext('2d');
    ['idle', 'move', 'dance'].forEach((animName) => {
      const base = sheetSpec.anims[animName];
      DIRS.forEach((dir) => {
        const row = base.row + sheetSpec.dirs[dir].o;
        for (let f = 0; f < base.n; f++) drawGeneratedFrame(g, f * fw, row * fh, spec, { dir: dir, state: animName, frameIdx: f });
      });
    });
    ['smoke', 'drink', 'fall', 'celebrate'].forEach((animName) => {
      const a = sheetSpec.anims[animName];
      for (let f = 0; f < a.n; f++) drawGeneratedFrame(g, f * fw, a.row * fh, spec, { dir: 'down', state: animName, frameIdx: f });
    });
    return canvas;
  }

  // ---------------------------------------------------------------------------
  // Preparación de la hoja
  // ---------------------------------------------------------------------------
  window.SPRITE_MANIFEST = window.SPRITE_MANIFEST || { sheets: {} };
  window.SPRITE_MANIFEST.sheets = window.SPRITE_MANIFEST.sheets || {};

  let generatedSheetCanvas = null;
  const generatedSheets = {};   // { player1: canvas, ... } hojas creadas con character_generator

  // Crea (o recrea) la hoja de un preset y la registra en el manifest.
  function buildPresetSheet(key) {
    const sh = window.SPRITE_MANIFEST.sheets[key] || (window.SPRITE_MANIFEST.sheets[key] = { cw: CELL_W, ch: CELL_H });
    // Todos los personajes comparten la disposición estándar de player1 (la hoja la dibuja el generador).
    sh.cw = CELL_W; sh.ch = CELL_H;
    if (sh.generator !== 'character_generator') {   // solo la primera vez (en rebuild la hoja ya está expandida)
      sh.dirs = SHEET_DIRS; sh.anims = JSON.parse(JSON.stringify(SHEET_ANIMS)); sh._expanded = false;
    }
    if (sh.srcLegacy === undefined) sh.srcLegacy = sh.src || '';
    const canvas = generatePresetCanvas(key, sh);
    sh.canvas = canvas; sh.procedural = true; sh.generator = 'character_generator';
    sh.src = canvas.toDataURL('image/png');
    generatedSheets[key] = canvas;
    return canvas;
  }

  const usePresets = !!window.RaveCharacterSystem;
  if (usePresets) {
    Object.keys(CHARACTER_PRESETS).forEach((key) => {
      try { buildPresetSheet(key); } catch (e) { console.warn('[PlayerAnims] preset ' + key + ' falló:', e); }
    });
    generatedSheetCanvas = generatedSheets.player1 || null;
  }
  const p1 = window.SPRITE_MANIFEST.sheets.player1;
  if (!generatedSheetCanvas && p1 && (p1.procedural || !p1.src)) {   // respaldo: generador anterior
    generatedSheetCanvas = generatePlayer1Canvas(p1);
    p1.canvas = generatedSheetCanvas;
    p1.src = generatedSheetCanvas.toDataURL('image/png');
  }

  const M = window.SPRITE_MANIFEST || null;
  const sheets = {};                 // hojas de personaje registradas: { player1: {...}, player2: {...}, ... }
  if (M && M.sheets) {
    Object.keys(M.sheets).forEach((key) => { if (M.sheets[key].dirs) sheets[key] = M.sheets[key]; });
  }
  let current = sheets[DEFAULT_CHARACTER] ? DEFAULT_CHARACTER : (Object.keys(sheets)[0] || DEFAULT_CHARACTER);

  // Expande las animaciones direccionales: idle -> idle_down, idle_down_right, ...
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

  function setCharacter(key) {
    if (!sheets[key]) return false;
    current = key;
    return true;
  }

  function dirFromDelta(dx, dy) {
    const sx = Math.sign(dx || 0), sy = Math.sign(dy || 0);
    if (!sx && !sy) return null;
    if (!sx) return sy > 0 ? 'down' : 'up';
    if (!sy) return sx > 0 ? 'right' : 'left';
    return (sy > 0 ? 'down' : 'up') + '_' + (sx > 0 ? 'right' : 'left');
  }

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
    if (!a) {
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

  window.PlayerAnims = {
    get sheet() { return current; },
    get characters() { return Object.keys(sheets); },
    get sheetCanvas() { return generatedSheetCanvas; },
    get sheetCanvases() { return generatedSheets; },
    presets: CHARACTER_PRESETS,                                   // recetas editables de los 4 personajes
    getSpec: function (key) { return usePresets && CHARACTER_PRESETS[key] ? getPresetSpec(key) : null; },
    // Edita un preset y regenera su hoja: rebuild('player2', { wardrobe: { shades: 'goggles_forehead' } })
    rebuild: function (key, patch) {
      if (!usePresets || !CHARACTER_PRESETS[key]) return false;
      const r = CHARACTER_PRESETS[key];
      Object.keys(patch || {}).forEach((k) => {
        if (k === 'wardrobe' || k === 'colors') r[k] = Object.assign({}, r[k], patch[k]); else r[k] = patch[k];
      });
      delete presetSpecs[key];
      buildPresetSheet(key);
      if (sheets[key]) sheets[key] = window.SPRITE_MANIFEST.sheets[key];
      return true;
    },
    setCharacter: setCharacter,
    moveWindowMs: MOVE_WINDOW_MS,
    dirs: DIRS,
    states: STATES,
    rules: RULES,
    dirFromDelta: dirFromDelta,
    resolve: resolve
  };
})();
