/* =====================================================================
   zones_act2.js  —  ACTO 2: MELODIC & AV  (Melodic, Trance & Visual)
   Datos del acto (zona 2) y los escenarios (renderers) de sus mapas.

   CÓMO SE CARGA: index.html lo incluye DESPUÉS de zones.js (que define registerAct):
       <script src="zones.js"></script>
       <script src="zones_act1.js"></script> … <script src="zones_act5.js"></script>

   registerAct(zona, escenarios):
     · zona        → objeto de la zona (id, num, name, genre, shortName, bpmRange, color, finale, levels[]).
                     Los campos de un nivel están documentados en zones.js.
     · escenarios  → función con los registerStage(...) de este acto. zones.js la evalúa DENTRO de
                     STAGES_BUILDER (en el ámbito del motor), así que aquí se pueden usar ctx, projectPoint,
                     nxQ, nxFloor, registerStage, lazyModule, etc. igual que en zones.js.
   Para mover un mapa a otro acto: corta su objeto de levels[] y pégalo en el levels[] del otro acto
   (y, si tiene escenario propio, mueve también su bloque de código dentro de la función de escenarios).
   ===================================================================== */
registerAct({
  id: 'act2', num: 2, name: 'ACT 2', genre: 'MELODIC & AV', shortName: 'MELODIC',
  bpmRange: [124, 145], color: '#9b5de5',
  finale: { wall: {} },   // dificultad del muro de bajo del tramo final (equivale al preset anterior de la zona)
  levels: [
      {
        id: 'afterlife', name: 'CATEDRAL DE ANILLOS', fullName: '1. Catedral de Anillos',
        genre: 'Melodic Techno',
        renderer: 'afterlife', cameraMonolith: true, bossMechanic: 'afterlife_colossus',
        bpm: 126, halfTime: false,
        primary: '#7dd3fc', secondary: '#f43f5e', accent: '#e2e8f0', bg: '#030408',
        floorA: [26, 32, 48], floorB: [16, 20, 32],
        musicKey: 'z5_l4', musicAlias: ['afterlife'],
        music: {
          bass: [38,0,38,0, 38,0,41,0, 38,0,38,0, 36,0,34,0],
          bassWave: 'sawtooth', cut: 380, cutAccent: 240, q: 4.5, decay: 0.21, gain: 0.24,
          lead: [62,65,69,74, 72,69,65,69, 62,65,69,76, 74,72,69,65],
          leadWave: 'sawtooth', leadVol: 0.085, leadDur: 0.22, leadCut: 2600,
          hats: [0,0,0.09,0, 0,0,0.09,0, 0,0,0.09,0, 0,0,0.11,0.05], clap: [4, 12]
        },
        difficulty: { scale: 1.0, tolerance: 0.78, perfect: 0.26 },
        npcs: {
          subwoofers: true, festivalDancers: true, quietNpcs: true, friendTrains: true, friendRows: true,
          guards: true, danceCouples: true, moshPits: true, fanDancers: true, cameraNpcs: true,
          totemHolders: true, poiSpinners: true, spaceSnatchers: true, drinkNpcs: true,
          backToBackDuos: true, bucketCrews: true, mirrorNpcs: true, singer: true
        },
        npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'afterlife_original', name: 'CATEDRAL CLÁSICA', fullName: '2. Catedral Clásica / Archivo',
        genre: 'Melodic / Heritage Techno',
        renderer: 'afterlife_original', cameraMonolith: true,
        bpm: 124, halfTime: false,
        primary: '#5ce1ff', secondary: '#eaf8ff', accent: '#9ab4c8', bg: '#020407',
        floorA: [5, 16, 28], floorB: [3, 10, 19],
        musicKey: 'z5_l16', musicAlias: ['afterlife_original'],
        music: {
          bass: [38,0,38,0, 38,0,41,0, 38,0,38,0, 36,0,34,0],
          bassWave: 'sawtooth', cut: 380, cutAccent: 240, q: 4.5, decay: 0.21, gain: 0.24,
          lead: [62,65,69,74, 72,69,65,69, 62,65,69,76, 74,72,69,65],
          leadWave: 'sawtooth', leadVol: 0.085, leadDur: 0.22, leadCut: 2600,
          hats: [0,0,0.09,0, 0,0,0.09,0, 0,0,0.09,0, 0,0,0.11,0.05], clap: [4, 12]
        },
        difficulty: { scale: 1.0, tolerance: 0.78, perfect: 0.27 },
        npcs: allNpcs(),
        npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'holo', name: 'DOMO HOLOGRÁFICO', fullName: '3. Domo Holográfico',
        genre: 'Visual / AV Techno',
        renderer: 'holo', cameraMonolith: true,
        bpm: 128, halfTime: false,
        primary: '#00f5ff', secondary: '#ff007f', accent: '#3b82f6', bg: '#020308',
        floorA: [10, 28, 58], floorB: [18, 18, 40],
        musicKey: 'z5_l6', musicAlias: ['holo'],
        music: {
          bass: [36,0,48,0, 39,0,51,0, 41,0,53,0, 43,0,55,0],
          bassWave: 'sawtooth', cut: 340, cutAccent: 160, q: 4.5, decay: 0.19, gain: 0.22,
          lead: [72,0,75,79, 84,0,79,75, 77,0,80,84, 86,0,84,79],
          leadWave: 'sawtooth', leadVol: 0.065, leadDur: 0.28, leadCut: 2200,
          hats: [0,0,.08,0, 0,0,.08,0, 0,0,.08,0, 0,0,.08,0], clap: [4, 12]
        },
        difficulty: { scale: 1.0, tolerance: 0.78, perfect: 0.26 },
        npcs: {
          festivalDancers: true, quietNpcs: true, friendTrains: true, friendRows: true, danceCouples: true,
          moshPits: true, fanDancers: true, cameraNpcs: true, totemHolders: true, poiSpinners: true,
          drinkNpcs: true, backToBackDuos: true, mirrorNpcs: true
        },
        npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'holo_green', name: 'DOMO VERDE / MATRIX', fullName: '4. Domo Verde / Matrix',
        genre: 'Acid / AV Techno',
        renderer: 'holo_green', cameraMonolith: true,
        bpm: 128, halfTime: false,
        primary: '#00ff55', secondary: '#88ffaa', accent: '#ffffff', bg: '#020305',
        floorA: [0, 48, 18], floorB: [2, 10, 5],
        musicKey: 'z5_l12', musicAlias: ['holo_green'],
        music: {
          bass: [41,41,44,41, 41,48,46,44, 37,37,41,37, 39,39,44,46],
          bassWave: 'sawtooth', cut: 360, cutAccent: 170, q: 5, decay: 0.17, gain: 0.22,
          lead: [65,0,0,68, 0,0,72,0, 65,0,0,68, 0,0,72,0],
          leadWave: 'triangle', leadVol: 0.06, leadDur: 0.26, leadCut: 2400,
          hats: [0,0,.08,0, 0,0,.08,0, 0,0,.08,0, 0,0,.08,0], clap: [4, 12]
        },
        difficulty: { scale: 1.1, tolerance: 0.76, perfect: 0.26 },
        npcs: allNpcs(),
        npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'aeden', name: 'SANTUARIO DE LUZ', fullName: '5. Santuario de Luz',
        genre: 'Progressive / Melodic',
        renderer: 'aeden', cameraMonolith: true,
        bpm: 126, halfTime: false,
        primary: '#ffaa22', secondary: '#ff4500', accent: '#fff5dd', bg: '#050101',
        floorA: [40, 12, 4], floorB: [22, 6, 2],
        musicKey: 'z5_l10', musicAlias: ['aeden'],
        music: {
          bass: [31,0,0,31, 0,0,34,0, 27,0,0,27, 0,29,0,31],
          bassWave: 'sawtooth', cut: 340, cutAccent: 170, q: 4.5, decay: 0.2, gain: 0.24,
          lead: [67,70,74,70, 67,72,74,75, 67,70,74,70, 67,72,74,75],
          leadWave: 'sawtooth', leadVol: 0.06, leadDur: 0.18, leadCut: 2400,
          hats: [0,0,.09,0, 0,0,.09,0, 0,0,.09,0, 0,0,.11,.05], clap: [4, 12]
        },
        difficulty: { scale: 1.1, tolerance: 0.76, perfect: 0.27 },
        npcs: allNpcs(),
        npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'neon_bridge', name: 'PUENTE DE NEÓN', fullName: '6. Puente de Neón',
        genre: 'Psy / Goa Trance',
        renderer: 'neon_bridge', cameraMonolith: true,
        bpm: 145, halfTime: false,
        primary: '#00ffd0', secondary: '#ff2bd6', accent: '#fcee0a', bg: '#07021a',
        floorA: [30, 10, 70], floorB: [14, 6, 40],
        musicKey: 'a2_neon_bridge', musicAlias: ['neon_bridge'],
        music: {
          bass: [0,38,38,38, 0,38,38,38, 0,38,38,38, 0,38,38,41],
          bassWave: 'sawtooth', cut: 520, cutAccent: 260, q: 8, decay: 0.1, gain: 0.24,
          lead: [74,0,77,0, 81,0,77,74, 72,0,76,0, 79,0,76,72],
          leadWave: 'sawtooth', leadVol: 0.05, leadDur: 0.1, leadCut: 3200,
          hats: [.05,.05,.1,.05, .05,.05,.1,.05, .05,.05,.1,.05, .05,.1,.1,.1], clap: [4, 12]
        },
        difficulty: { scale: 1.15, tolerance: 0.76, perfect: 0.27 },
        npcs: allNpcs(),
        npcScale: { rows: 1.0, density: 1.0 }
      }
  ]
}, function () {

  /* ===== AFTERLIFE ORIGINAL — EL HOMBRE QUE CAE =====
     Traído de AFTERLIFE_ORIGINAL.html (2.5D Rhythm Map Mockup, 124 BPM melodic techno): pantalla LED monumental con la
     silueta del hombre colgado de cabeza, 14 hombres suspendidos con cables de luz, haces de luz, niebla y reflejo en el suelo.
     El tramo final (72% del mapa) intensifica la pantalla y los haces. */
  const AfterlifeOrigFX = lazyModule(function () {
    let figs = [], fog = [], dust = [];
    function reset() {
      figs = []; fog = []; dust = [];
      for (let i = 0; i < 14; i++) {
        const center = i % 4 === 0, side = i % 2 === 0 ? -1 : 1;
        figs.push({
          col: center ? COLS * 0.5 + (nxHash(i * 5.1) - 0.5) * 2.6 : (side < 0 ? -0.5 - nxHash(i * 3.3) * 3 : COLS + 0.5 + nxHash(i * 3.3) * 3),
          row: GOAL_ROW + 6 + (i / 14) * (LEVEL_STEPS - 8), z: 150 + (center ? 4.4 + nxHash(i * 1.9) * 1.4 : 2.8 + nxHash(i * 1.9) * 2.8) * 34,
          scale: 0.72 + nxHash(i * 7.7) * 0.65, ph: nxHash(i * 2.3) * 6.28, amp: 0.08 + nxHash(i * 4.1) * 0.12, cable: i % 3 !== 0, glow: 0.35 + nxHash(i * 6.1) * 0.45
        });
      }
      for (let i = 0; i < 42; i++) fog.push({ col: -2.5 + nxHash(i * 1.3) * (COLS + 5), row: GOAL_ROW + nxHash(i * 2.9) * LEVEL_STEPS, z: nxHash(i * 4.7) * 190, size: 28 + nxHash(i * 5.9) * 90, a: 0.03 + nxHash(i * 3.1) * 0.09, ph: nxHash(i * 8.3) * 6.28 });
      for (let i = 0; i < 55; i++) dust.push({ nx: (nxHash(i * 1.7) - 0.5) * 2, ny: (nxHash(i * 2.1) - 0.5) * 2, r: 0.8 + nxHash(i * 3.7) * 2.2, sp: 0.08 + nxHash(i * 4.3) * 0.25, a: 0.15 + nxHash(i * 5.3) * 0.55 });
    }
    function fallingMan(cx, cy, size, o) {
      const { angle = 0, glow = 'rgba(125,211,252,0.85)', body = '#04080f', rim = 'rgba(224,246,255,0.92)', alpha = 1, cable = false, cableTop = -120 } = o || {};
      ctx.save(); ctx.globalAlpha = alpha;
      if (cable) { const g = ctx.createLinearGradient(cx, cableTop, cx, cy - size * 0.85); g.addColorStop(0, 'rgba(125,211,252,0)'); g.addColorStop(1, 'rgba(186,230,253,0.48)'); ctx.strokeStyle = g; ctx.lineWidth = Math.max(1, size * 0.015); ctx.beginPath(); ctx.moveTo(cx, cableTop); ctx.lineTo(cx, cy + size * 0.48); ctx.stroke(); }
      ctx.translate(cx, cy); ctx.rotate(angle);
      if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = Math.max(8, size * 0.28); }
      const s = size; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.fillStyle = body; ctx.strokeStyle = rim; ctx.lineWidth = Math.max(1.1, s * 0.022);
      const shape = (fn) => { ctx.beginPath(); fn(); ctx.closePath(); ctx.fill(); ctx.stroke(); };
      shape(() => { ctx.moveTo(-s * 0.07, -s * 0.14); ctx.quadraticCurveTo(-s * 0.14, -s * 0.38, -s * 0.09, -s * 0.62); ctx.lineTo(-s * 0.02, -s * 0.64); ctx.quadraticCurveTo(-s * 0.02, -s * 0.38, 0, -s * 0.16); });
      shape(() => { ctx.moveTo(s * 0.06, -s * 0.14); ctx.quadraticCurveTo(s * 0.18, -s * 0.34, s * 0.12, -s * 0.56); ctx.lineTo(s * 0.19, -s * 0.57); ctx.quadraticCurveTo(s * 0.26, -s * 0.31, s * 0.11, -s * 0.12); });
      shape(() => { ctx.moveTo(-s * 0.09, -s * 0.16); ctx.lineTo(s * 0.10, -s * 0.15); ctx.quadraticCurveTo(s * 0.15, s * 0.05, s * 0.16, s * 0.20); ctx.lineTo(-s * 0.14, s * 0.20); ctx.quadraticCurveTo(-s * 0.13, s * 0.05, -s * 0.09, -s * 0.16); });
      shape(() => { ctx.moveTo(-s * 0.13, s * 0.17); ctx.quadraticCurveTo(-s * 0.32, s * 0.25, -s * 0.44, s * 0.44); ctx.lineTo(-s * 0.38, s * 0.48); ctx.quadraticCurveTo(-s * 0.25, s * 0.31, -s * 0.08, s * 0.22); });
      shape(() => { ctx.moveTo(s * 0.14, s * 0.17); ctx.quadraticCurveTo(s * 0.35, s * 0.22, s * 0.46, s * 0.36); ctx.lineTo(s * 0.41, s * 0.42); ctx.quadraticCurveTo(s * 0.28, s * 0.29, s * 0.09, s * 0.22); });
      ctx.beginPath(); ctx.ellipse(s * 0.01, s * 0.34, s * 0.088, s * 0.115, 0.08, 0, 6.2832); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    function drawBackground(now) {
      const cfg = getActiveCamParams(), W = viewW, H = viewH, hz = H * cfg.horizonYRatio, t = now * 0.001, beat = pulseScale;
      const prog = nxClamp(1 - (player.row - GOAL_ROW) / LEVEL_STEPS), finale = prog > 0.72;
      const sky = ctx.createLinearGradient(0, 0, 0, hz + 40); sky.addColorStop(0, '#010204'); sky.addColorStop(0.55, '#040a12'); sky.addColorStop(1, finale ? '#0d2940' : '#081a2b'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
      const sB = GOAL_ROW - 2.2, dz = 38, mBL = nxQ(-0.9, sB, dz), mBR = nxQ(COLS + 0.9, sB, dz), mTL = nxQ(-0.9, sB, 340), mTR = nxQ(COLS + 0.9, sB, 340);
      const sx = (mBL.x + mBR.x) * 0.5, sW = mBR.x - mBL.x, sH = mBL.y - mTL.y, sY = mTL.y, sbase = mBL.y;
      // haces volumétricos desde el escenario
      const bc = finale ? 7 : 5; ctx.save(); ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < bc; i++) {
        const norm = i / (bc - 1) - 0.5, ox = W * 0.5 + norm * W * 0.42, sweep = Math.sin(t * (finale ? 1.55 : 0.72) + i * 1.15) * (finale ? 0.46 : 0.28), ang = -Math.PI / 2 + norm * 0.7 + sweep, len = Math.max(W, H) * 0.9, sp = 0.055 + beat * 0.032 + (finale ? 0.025 : 0);
        const g = ctx.createLinearGradient(ox, sbase, ox + Math.cos(ang) * len, sbase + Math.sin(ang) * len); g.addColorStop(0, `rgba(186,238,255,${0.14 + beat * 0.16 + (finale ? 0.08 : 0)})`); g.addColorStop(0.5, `rgba(56,189,248,${0.06 + beat * 0.06})`); g.addColorStop(1, 'rgba(56,189,248,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(ox, sbase); ctx.lineTo(ox + Math.cos(ang - sp) * len, sbase + Math.sin(ang - sp) * len); ctx.lineTo(ox + Math.cos(ang + sp) * len, sbase + Math.sin(ang + sp) * len); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      // pista reflectante
      const fl = nxFloor({
        side: '#020407', goal: `rgba(92,225,255,${0.45 + beat * 0.3})`, goalLine: '#eaf8ff', grid: 'rgba(130,210,245,0.22)', rail: '#7dd3fc', slip: 'rgba(125,211,252,0.30)', sticky: 'rgba(154,180,200,0.30)', labelCol: '#bae6fd', label: m => `▲ AFTERLIFE ${m}m`,
        tile: (r, c, ch) => { const g = beat * 10; return `rgb(${(ch ? 5 : 3) + g * 0.3 | 0},${((ch ? 16 : 10) + g * 0.8) | 0},${((ch ? 28 : 19) + g) | 0})`; }
      });
      const rg = ctx.createRadialGradient(W * 0.5, hz + 12, 10, W * 0.5, hz + (H - hz) * 0.42, W * 0.46); rg.addColorStop(0, `rgba(140,225,255,${0.1 + beat * 0.14})`); rg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = rg; ctx.fillRect(0, hz, W, H - hz);
      // plataforma + marco + pantalla LED
      nxPoly([nxQ(-1.4, sB, dz), nxQ(COLS + 1.4, sB, dz), nxQ(COLS + 1.4, GOAL_ROW, dz), nxQ(-1.4, GOAL_ROW, dz)]); ctx.fillStyle = '#04080f'; ctx.fill();
      ctx.strokeStyle = `rgba(186,230,253,${0.5 + beat * 0.3})`; ctx.lineWidth = 2.5; nxLine(nxQ(-1.4, GOAL_ROW, dz), nxQ(COLS + 1.4, GOAL_ROW, dz));
      const og = ctx.createRadialGradient(sx, sY + sH * 0.5, sW * 0.1, sx, sY + sH * 0.5, sW * 0.85); og.addColorStop(0, `rgba(110,215,255,${0.22 + beat * 0.18 + (finale ? 0.12 : 0)})`); og.addColorStop(1, 'rgba(2,6,12,0)'); ctx.fillStyle = og; ctx.fillRect(0, 0, W, sbase + 40);
      ctx.save(); nxPoly([mTL, mTR, mBR, mBL]); ctx.fillStyle = '#030811'; ctx.fill(); ctx.strokeStyle = `rgba(186,230,253,${0.35 + beat * 0.3})`; ctx.lineWidth = 2; ctx.stroke(); ctx.clip();
      const lg = ctx.createRadialGradient(sx, sY + sH * 0.42, sH * 0.05, sx, sY + sH * 0.5, sW * 0.68); lg.addColorStop(0, `rgba(220,246,255,${0.52 + beat * 0.25})`); lg.addColorStop(0.35, `rgba(56,189,248,${0.24 + beat * 0.14})`); lg.addColorStop(1, '#02060c'); ctx.fillStyle = lg; ctx.fillRect(mTL.x, sY, sW, sH);
      ctx.fillStyle = 'rgba(235,250,255,0.7)';
      dust.forEach(p => { const py = ((p.ny - t * p.sp + 2) % 2) - 1; ctx.globalAlpha = p.a * (0.5 + beat * 0.5); ctx.beginPath(); ctx.arc(sx + sW * p.nx * 0.5, sY + sH * (0.5 + py * 0.5), p.r, 0, 6.2832); ctx.fill(); });
      ctx.globalAlpha = 1;
      fallingMan(sx, sY + sH * 0.46 + Math.sin(t * 1.1) * 5, sH * (0.58 + beat * 0.045 + (finale ? 0.1 : 0)), { angle: Math.sin(t * 0.75) * 0.06, glow: `rgba(186,238,255,${0.65 + beat * 0.35})`, body: '#02050a', rim: `rgba(235,250,255,${0.75 + beat * 0.25})`, alpha: 0.96, cable: true, cableTop: sY - 10 });
      ctx.fillStyle = 'rgba(0,0,0,0.18)'; for (let y = sY; y < sY + sH; y += 4) ctx.fillRect(mTL.x, y, sW, 1.5);
      ctx.restore();
      // hombres suspendidos
      const lo = cameraRow - cfg.visibleDepthRows, vis = figs.filter(f => f.row >= lo && f.row <= cameraRow + 1).sort((a, b) => a.row - b.row);
      vis.forEach(f => {
        const p = nxQ(f.col, f.row, f.z + Math.sin(t * 0.7 + f.ph) * 6); if (p.scale < 0.16) return;
        const ahead = cameraRow - f.row, alpha = Math.min(0.9, Math.max(0.18, (1 - ahead / cfg.visibleDepthRows) * 0.95));
        fallingMan(p.x, p.y, p.scale * 92 * f.scale, { angle: Math.sin(t * 0.9 + f.ph) * f.amp, glow: `rgba(125,211,252,${f.glow * (0.7 + beat * 0.5)})`, body: '#050b14', rim: `rgba(210,240,255,${0.45 + beat * 0.3})`, alpha, cable: f.cable, cableTop: -20 });
      });
      nxSideCrowd(now, [-3.2, -2.1, -1.1, -0.5, COLS + 0.5, COLS + 1.1, COLS + 2.1, COLS + 3.2], fl.minRow, fl.maxRow, ['#5ce1ff', '#eaf8ff', '#9ab4c8'], beat);
    }
    function drawFront(now) {
      const t = now * 0.001;
      ctx.save();
      fog.forEach(f => {
        const p = nxQ(f.col + Math.sin(t * 0.3 + f.ph) * 0.4, f.row, f.z); if (p.scale < 0.2 || p.y < 0 || p.y > viewH) return;
        const r = Math.min(180, f.size * p.scale * 1.6), a = f.a * 0.68 * 1.6, g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); g.addColorStop(0, `rgba(165,225,255,${a})`); g.addColorStop(1, 'rgba(10,24,40,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill();
      });
      ctx.restore();
    }
    return { reset, onBeat() { }, drawBackground, drawFront };
  });
  registerStage('afterlife_original', () => ({ drawBackground: (now) => AfterlifeOrigFX.drawBackground(now), drawFront: (now) => AfterlifeOrigFX.drawFront(now), onBeat: () => AfterlifeOrigFX.onBeat(), reset: () => AfterlifeOrigFX.reset() }));

  /* ===== ANYMA — ÆDEN (THE BURNING ANGEL) =====
     Traído de ANYMA PRESENTS ÆDEN - The Burning Angel.html: el Ángel en llamas desciende, se carga,
     erupciona en un pilar de fuego, show de láseres y pirotecnia y se retira (6 fases). */
  const AedenFX = lazyModule(function () {
    const pal = { ember: ['#ffaa22', '#ff4500'], arc: '#ffd27d', wave: '255,195,85' };
    const arena = {
      bgTop: '#050101', bgBottom: '#1a0602', glowDrop: 'rgba(255,170,34,0.44)', glowIdle: 'rgba(255,90,20,0.22)', glowMid: 'rgba(180,40,6,0.12)',
      ring: (d, bp, z) => d ? `rgba(255,${140 + Math.floor(bp * 70)},35,${0.15 + z * 0.32})` : `rgba(255,110,30,${0.09 + z * 0.18})`,
      side: '#080201', goal: b => `rgba(255,170,34,${0.45 + b * 0.3})`, accent: '#ffaa22', grid: 'rgba(255,170,34,0.28)', rail: d => d ? '#ffaa22' : '#ff6a00',
      floorA: [34, 10, 4], floorB: [18, 5, 2], deck: '#14070a', label: m => `🔥 ÆDEN SECTOR ${m}m`, bar: ['#ffaa22', '#ff4500'], arch: true,
      isDrop: G => G.phase === 'DROP_SHOW' || G.phase === 'ERUPTION', haloK: G => Math.min(1, G.halo)
    };
    const L = { aDrop: 0.56, aIdle: 0.2, nDrop: 110, nIdle: 34, sweepDrop: 2.8, sweepIdle: 1.05, laserCol: i => i % 4 === 0 ? '#fff5dd' : (i % 3 === 0 ? '#ffaa22' : (i % 2 === 0 ? '#ff6a00' : '#ff2200')) };
    const P = { core: '#fff9d6', mid: '#ff8800', outer: '#c41800', big: G => G.phase === 'ERUPTION' };

    function angel(G, now) {
      const t = now * 0.001, sc = Math.max(0.7, Math.min(2.2, G.as * 2.3 * (0.8 + G.descent * 0.4)));
      ctx.save(); ctx.translate(G.ax, G.ay - (1 - G.descent) * 230 * sc); ctx.scale(sc, sc);
      if (G.halo > 0.05) {
        ctx.save(); ctx.translate(0, -68); ctx.rotate(G.haloAngle);
        const ro = 96 + G.halo * 32, ri = 64 + G.halo * 18;
        ctx.strokeStyle = `rgba(255,200,90,${Math.min(0.9, G.halo * 0.65)})`; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(0, 0, ro, 0, 6.2832); ctx.stroke();
        ctx.setLineDash([12, 10]); ctx.strokeStyle = `rgba(255,95,10,${Math.min(0.85, G.halo * 0.58)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, ri, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]);
        for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.2832; ctx.beginPath(); ctx.moveTo(Math.cos(a) * (ri - 6), Math.sin(a) * (ri - 6)); ctx.lineTo(Math.cos(a) * (ro + 18), Math.sin(a) * (ro + 18)); ctx.strokeStyle = `rgba(255,225,150,${Math.min(0.7, G.halo * 0.45)})`; ctx.lineWidth = 1.6; ctx.stroke(); }
        ctx.restore();
      }
      const ar = 145 + G.fire * 95, ag = ctx.createRadialGradient(0, -56, 8, 0, -56, ar);
      ag.addColorStop(0, `rgba(255,245,200,${Math.min(0.88, 0.2 + G.fire * 0.6)})`); ag.addColorStop(0.35, `rgba(255,120,10,${Math.min(0.65, 0.12 + G.fire * 0.42)})`); ag.addColorStop(0.75, 'rgba(190,20,0,0.18)'); ag.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(0, -56, ar, 0, 6.2832); ctx.fill();
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(side * 16, -68); ctx.scale(side, 1); ctx.rotate(-0.42 + G.wing * 0.58 + G.wingFlap);
        for (let f = 0; f < 9; f++) {
          const fr = f / 8, fa = -0.35 + fr * 1.15, fl = (95 + (1 - Math.abs(fr - 0.3)) * 155) * (0.42 + G.wing * 0.65), fw = 14 + (1 - fr) * 14;
          ctx.save(); ctx.rotate(fa);
          const fg = ctx.createLinearGradient(0, 0, fl, 0); fg.addColorStop(0, `rgba(255,248,220,${0.42 + G.fire * 0.45})`); fg.addColorStop(0.45, `rgba(255,145,20,${0.38 + G.fire * 0.45})`); fg.addColorStop(0.85, `rgba(220,35,0,${0.28 + G.fire * 0.35})`); fg.addColorStop(1, 'rgba(180,10,0,0)');
          ctx.fillStyle = fg; ctx.beginPath(); ctx.moveTo(0, -fw * 0.35); ctx.quadraticCurveTo(fl * 0.55, -fw, fl, Math.sin(t * 12 + f) * 4); ctx.quadraticCurveTo(fl * 0.55, fw * 0.65, 0, fw * 0.35); ctx.closePath(); ctx.fill(); ctx.restore();
        }
        ctx.restore();
      }
      ctx.restore();
      ctx.fillStyle = '#140503'; ctx.strokeStyle = `rgba(255,190,80,${0.55 + G.fire * 0.4})`; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-18, -82); ctx.lineTo(18, -82); ctx.lineTo(28, -18); ctx.lineTo(16, 22); ctx.lineTo(-16, 22); ctx.lineTo(-28, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (const side of [-1, 1]) {
        const rx = side * (22 + G.arm * 56), ry = -74 + (1 - G.arm) * 42 - G.arm * 14;
        ctx.strokeStyle = '#ffbb44'; ctx.lineWidth = 5.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(side * 16, -74); ctx.lineTo(rx, ry); ctx.stroke();
        if (G.fire > 0.35) { const hr = 16 + G.fire * 12, hg = ctx.createRadialGradient(rx, ry, 2, rx, ry, hr); hg.addColorStop(0, '#fff7d6'); hg.addColorStop(0.5, '#ff7700'); hg.addColorStop(1, 'rgba(255,30,0,0)'); ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(rx, ry, hr, 0, 6.2832); ctx.fill(); }
      }
      ctx.fillStyle = '#1d0804'; ctx.strokeStyle = '#ffd27d'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, -100, 12, 15, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#fff3c4'; ctx.lineWidth = 2.6; ctx.shadowColor = '#ffaa22'; ctx.shadowBlur = 18 + G.halo * 16; ctx.beginPath(); ctx.ellipse(0, -124, 22, 6, 0, 0, 6.2832); ctx.stroke(); ctx.shadowBlur = 0;
      const cr = 11 + G.fire * 12, cg = ctx.createRadialGradient(0, -58, 1, 0, -58, cr); cg.addColorStop(0, '#fff'); cg.addColorStop(0.45, '#ffbb33'); cg.addColorStop(1, 'rgba(255,69,0,0)'); ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, -58, cr, 0, 6.2832); ctx.fill();
      ctx.restore();
    }
    function pillar(G) {
      const p = G.pillar; if (p < 0.04) return;
      const cx = G.ax, st = viewW * 0.14 * p, sb = viewW * 0.54 * p;
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createLinearGradient(cx, 0, cx, viewH); g.addColorStop(0, `rgba(255,250,220,${0.9 * p})`); g.addColorStop(0.32, `rgba(255,175,45,${0.72 * p})`); g.addColorStop(0.7, `rgba(255,60,0,${0.45 * p})`); g.addColorStop(1, 'rgba(200,15,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - st, 0); ctx.lineTo(cx + st, 0); ctx.lineTo(cx + sb, viewH); ctx.lineTo(cx - sb, viewH); ctx.closePath(); ctx.fill();
      ctx.fillStyle = `rgba(255,255,240,${0.65 * p})`; ctx.beginPath(); ctx.moveTo(cx - st * 0.35, 0); ctx.lineTo(cx + st * 0.35, 0); ctx.lineTo(cx + sb * 0.22, viewH); ctx.lineTo(cx - sb * 0.22, viewH); ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    return nxShow({
      fx: pal, flashRGB: ['255,232,185,', '255,165,50,'], toast: '🔥 ÆDEN — THE BURNING ANGEL DESCENDS!', toastColor: '#ffaa22',
      phases: [['EMERGE', 2.2], ['CHARGE', 2.8], ['ERUPTION', 1.7], ['DROP_SHOW', 10.5], ['RETREAT', 2.2]],
      init: () => ({ descent: 0, wing: 0.14, wingFlap: 0, arm: 0.15, halo: 0.28, fire: 0.16, pillar: 0, haloAngle: 0 }),
      enter(G, n, fx) {
        if (n === 'EMERGE') fx.smokeB(G.ax, G.ay - 60, 14);
        else if (n === 'CHARGE') fx.ember(G.ax, G.ay - 50, 26);
        else if (n === 'ERUPTION') { G.pillar = 1; nxShake(22); G.flash = 0.78; fx.wave(G.ax, G.ay - 40); fx.spark(G.ax, G.ay - 40, 72, '#ffaa22'); fx.ember(G.ax, G.ay - 60, 40); showToast('☀️ ERUPTION!', '#fff5dd'); }
        else if (n === 'DROP_SHOW') { G.pillar = 0; nxShake(12); G.flash = 0.45; fx.smokeB(viewW * 0.22, viewH * 0.62, 14); fx.smokeB(viewW * 0.78, viewH * 0.62, 14); }
        else if (n === 'IDLE') { G.descent = 0; G.wing = 0.14; G.arm = 0.15; G.halo = 0.25; G.fire = 0.15; G.pillar = 0; }
      },
      step(G, n, p, dt, now, fx) {
        const k = Math.min(1, dt * 4), bf = G.bf, W = viewW;
        G.haloAngle += dt * (n === 'CHARGE' ? 1.8 : (n === 'DROP_SHOW' ? 1.25 : 0.35));
        if (n === 'IDLE') {
          G.dim += (0 - G.dim) * k; G.descent += (0 - G.descent) * Math.min(1, dt * 3); G.wing += (0.14 + 0.04 * Math.sin(G.time * 2) - G.wing) * k; G.wingFlap = Math.sin(G.time * 1.8) * 0.05;
          G.arm += (0.15 - G.arm) * k; G.halo += (0.28 - G.halo) * k; G.fire += (0.16 - G.fire) * k; G.pillar = 0;
          if (Math.random() < dt * 8) fx.ember(W * (0.25 + Math.random() * 0.5), G.ay, 1);
        } else if (n === 'EMERGE') {
          const e = 1 - Math.pow(1 - p, 3); G.dim = e * 0.82; G.descent = e * 0.9; G.wing = 0.14 + e * 0.72; G.wingFlap = Math.sin(p * Math.PI * 2) * 0.08; G.arm = 0.15 + e * 0.35; G.halo = 0.28 + e * 0.62; G.fire = 0.16 + e * 0.55;
          if (Math.random() < dt * 22) fx.ember(W * (0.2 + Math.random() * 0.6), G.ay, 2);
        } else if (n === 'CHARGE') {
          G.dim = 0.82 + p * 0.16; G.descent = 0.9 + p * 0.08; G.wing = 0.86 + p * 0.14; G.wingFlap = Math.sin(G.time * 10) * 0.06 * p; G.arm = 0.5 + p * 0.5; G.halo = 0.9 + p * 0.6; G.fire = 0.7 + p * 0.6; nxShake(p * 8);
          if (Math.random() < dt * 45) fx.ember(G.ax + (Math.random() - 0.5) * 280, G.ay - 60, 2);
          if (Math.random() < dt * 10) fx.arc(G.ax, G.ay - 55);
        } else if (n === 'ERUPTION') {
          G.dim = 0.95; G.descent = 1 + Math.sin(p * Math.PI) * 0.08; G.wing = 1.05; G.wingFlap = Math.sin(p * Math.PI * 5) * 0.22; G.arm = 1; G.halo = 1.5; G.fire = 1.4; G.pillar = Math.sin(Math.min(1, p * 1.1) * Math.PI); nxShake((1 - p * 0.35) * 18);
          if (Math.random() < dt * 70) fx.spark(G.ax, G.ay - 30, 3, '#ffcc33'); if (Math.random() < dt * 20) fx.arc(G.ax, G.ay - 55);
        } else if (n === 'DROP_SHOW') {
          G.dim = 0.66 + 0.14 * Math.sin(bf * Math.PI); G.descent = 0.95 + Math.sin(bf * Math.PI * 0.5) * 0.06; G.wing = 1; G.wingFlap = Math.sin(bf * Math.PI * 2) * 0.24; G.arm = 0.92 + 0.08 * Math.cos(bf * Math.PI);
          G.halo = 1.1 + 0.35 * Math.abs(Math.sin(bf * Math.PI)); G.fire = 1.05 + 0.35 * Math.abs(Math.sin(bf * Math.PI));
          if (Math.random() < dt * 40) fx.ember(W * (0.1 + Math.random() * 0.8), G.ay - 80, 2); if (Math.random() < dt * 7) fx.arc(G.ax, G.ay - 55);
        } else if (n === 'RETREAT') {
          const e = 1 - p; G.dim = e * 0.66; G.descent = e * 0.95; G.wing = 0.14 + e * 0.86; G.wingFlap = Math.sin(p * Math.PI * 3) * 0.12 * e; G.arm = 0.15 + e * 0.77; G.halo = 0.28 + e * 0.82; G.fire = 0.16 + e * 0.88;
        }
      },
      background(G, now, fx) {
        const a = nxQ(COLS * 0.5, GOAL_ROW - 2.05, 150); G.ax = a.x; G.ay = a.y; G.as = a.scale;
        const info = nxShowArena(arena, G, now);
        const drop = G.phase === 'DROP_SHOW', charging = G.phase === 'CHARGE' || G.phase === 'ERUPTION';
        angel(G, now); pillar(G); nxShowLasers(G, L, now, drop, charging);
        if (drop || G.phase === 'ERUPTION') nxPyro(G, P, now);
        nxSideCrowd(now, [-3.3, -2.2, -1.15, -0.5, COLS + 0.5, COLS + 1.15, COLS + 2.2, COLS + 3.3], info.fl.minRow, info.fl.maxRow, ['#ffaa22', '#ff6a00', '#ff2200', '#fff5dd'], pulseScale);
        if (G.dim > 0.01) { ctx.fillStyle = `rgba(4,1,0,${G.dim * 0.4})`; ctx.fillRect(0, 0, viewW, viewH); }
      }
    });
  });

  /* ===== ERIC PRYDZ — HOLO (GREEN LASER ARENA) =====
     Traído de ERIC PRYDZ - HOLO - 2.5D Green Laser Arena.html: monolito LED, agente holográfico que emerge,
     te mira, se pone las gafas láser y dispara un show de láseres solo verdes (5 fases). */
  const HoloGreenFX = lazyModule(function () {
    const GREENS = ['#00ff55', '#39ff14', '#88ffaa', '#00cc44'];
    const pal = { ember: ['#00ff55', '#88ffaa'], arc: '#88ffaa', wave: '0,255,85' };
    let stageL = [], glassL = [];
    (function init() {
      for (let i = 0; i < 80; i++) stageL.push({ side: i % 2 === 0 ? -1 : 1, orr: (i % 18) / 17, base: ((i / 80) - 0.5) * 1.95, sp: 0.9 + (i % 7) * 0.24, ph: i * 0.34, c: GREENS[i % 4], w: i % 6 === 0 ? 2.6 : 1.15 });
      for (let i = 0; i < 40; i++) glassL.push({ eye: i % 2 === 0 ? -1 : 1, fan: (((i % 36) / 35) - 0.5) * 2.1, sp: 1.5 + (i % 5) * 0.32, ph: i * 0.26, c: GREENS[i % 4], w: i % 4 === 0 ? 2.4 : 1.1 });
    })();
    const hazeB = []; for (let i = 0; i < 16; i++) hazeB.push({ x: Math.random(), y: 0.35 + Math.random() * 0.45, r: 0.16 + Math.random() * 0.22, sp: 0.015 + Math.random() * 0.025, ph: Math.random() * 6.28 });

    function agent(G, now, scx, scBottom, screenH) {
      if (G.depth <= 0.01) return null;
      const t = now * 0.001, beat = pulseScale, depth = G.depth, aS = screenH * (0.48 + depth * 0.86 + beat * 0.025), aY = scBottom - screenH * 0.38 + depth * screenH * 0.24;
      const gx = G.flicker > 0.1 ? (Math.random() - 0.5) * 14 * G.flicker : 0, scan = G.phase === 'STARE' ? Math.sin(t * 1.15) * 0.09 : 0;
      ctx.save(); ctx.translate(scx + gx, aY); ctx.globalAlpha = Math.min(1, depth * 1.2);
      const au = ctx.createRadialGradient(0, -aS * 0.1, aS * 0.06, 0, -aS * 0.1, aS * 0.95); au.addColorStop(0, `rgba(0,255,85,${0.24 + beat * 0.16})`); au.addColorStop(0.55, `rgba(0,180,60,${0.08 + beat * 0.06})`); au.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = au; ctx.beginPath(); ctx.arc(0, -aS * 0.1, aS * 0.95, 0, 6.2832); ctx.fill();
      const tw = aS * 0.62, th = aS * 0.56;
      ctx.fillStyle = 'rgba(2,12,5,0.92)'; ctx.strokeStyle = '#00ff55'; ctx.lineWidth = Math.max(1.5, aS * 0.008); ctx.shadowColor = '#00ff55'; ctx.shadowBlur = 18;
      ctx.beginPath(); ctx.moveTo(-tw * 0.52, th * 0.45); ctx.lineTo(-tw * 0.45, -th * 0.12); ctx.quadraticCurveTo(0, -th * 0.34, tw * 0.45, -th * 0.12); ctx.lineTo(tw * 0.52, th * 0.45); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(136,255,170,0.65)'; ctx.beginPath(); ctx.moveTo(-tw * 0.16, -th * 0.18); ctx.lineTo(0, th * 0.34); ctx.lineTo(tw * 0.16, -th * 0.18); ctx.stroke();
      const hw = aS * 0.19, hh = aS * 0.25, hy = -aS * 0.28 + Math.sin(t * 1.9) * 2.5;
      ctx.save(); ctx.translate(0, hy); ctx.rotate(scan);
      ctx.fillStyle = 'rgba(2,14,7,0.96)'; ctx.strokeStyle = '#00cc44'; ctx.beginPath(); ctx.ellipse(0, 0, hw, hh, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, hw, hh, 0, 0, 6.2832); ctx.clip(); ctx.fillStyle = 'rgba(0,255,85,0.14)'; for (let sy = -hh; sy < hh; sy += 6) ctx.fillRect(-hw, sy, hw * 2, 1.5); ctx.restore();
      const gy = -hh * 0.12;
      if (G.glasses < 0.85) { ctx.fillStyle = `rgba(136,255,170,${(1 - G.glasses) * (0.55 + Math.sin(t * 4) * 0.2)})`; ctx.shadowColor = '#00ff55'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.ellipse(-hw * 0.34, gy, hw * 0.16, hh * 0.055, 0, 0, 6.2832); ctx.ellipse(hw * 0.34, gy, hw * 0.16, hh * 0.055, 0, 0, 6.2832); ctx.fill(); }
      const gW = hw * 1.92, gH = hh * 0.42;
      if (G.glasses > 0.02) {
        const sy = gy - (1 - G.glasses) * hh * 0.9;
        ctx.save(); ctx.globalAlpha = Math.min(1, G.glasses * 1.25); ctx.shadowColor = '#39ff14'; ctx.shadowBlur = 24 + beat * 22 + G.glint * 40; ctx.fillStyle = '#010d04'; ctx.strokeStyle = '#00ff55'; ctx.lineWidth = Math.max(2, aS * 0.012);
        ctx.beginPath(); ctx.roundRect(-gW * 0.5, sy - gH * 0.5, gW, gH, 8); ctx.fill(); ctx.stroke();
        const vg = ctx.createLinearGradient(-gW * 0.45, sy, gW * 0.45, sy); vg.addColorStop(0, '#00ff55'); vg.addColorStop(0.5, '#fff'); vg.addColorStop(1, '#39ff14'); ctx.fillStyle = vg; ctx.fillRect(-gW * 0.44, sy - gH * 0.24, gW * 0.88, gH * 0.48);
        if (G.glint > 0.08) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.globalAlpha = G.glint; const gs = gW * 0.55 * G.glint; ctx.beginPath(); ctx.moveTo(gW * 0.25 - gs, sy); ctx.lineTo(gW * 0.25 + gs, sy); ctx.moveTo(gW * 0.25, sy - gs * 0.6); ctx.lineTo(gW * 0.25, sy + gs * 0.6); ctx.stroke(); }
        ctx.restore();
      }
      ctx.restore();
      if (G.hand > 0.02) {
        const sx0 = tw * 0.36, sy0 = th * 0.22, tx = hw * 0.85, ty = hy - hh * 0.08, hx = sx0 + (tx - sx0) * G.hand, hy2 = sy0 + (ty - sy0) * G.hand;
        ctx.strokeStyle = '#00ff55'; ctx.lineWidth = Math.max(4, aS * 0.032); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(tw * 0.44, -th * 0.08); ctx.lineTo(hx, hy2); ctx.stroke();
        ctx.fillStyle = '#041a0a'; ctx.beginPath(); ctx.arc(hx, hy2, aS * 0.045, 0, 6.2832); ctx.fill(); ctx.stroke();
      }
      const eyes = { l: { x: scx + gx - gW * 0.26, y: aY + hy + gy }, r: { x: scx + gx + gW * 0.26, y: aY + hy + gy } };
      ctx.restore(); return eyes;
    }

    return nxShow({
      fx: pal, flashRGB: ['136,255,170,', '0,255,85,'], toast: '🟢 HOLO AGENT EMERGING — LASER SHOW INCOMING!', toastColor: '#00ff55',
      phases: [['EMERGE', 1.8], ['STARE', 3.2], ['GLASSES', 1.2], ['LASER_SHOW', 10], ['RETREAT', 1.8]],
      init: () => ({ depth: 0, glasses: 0, hand: 0, glint: 0, laser: 0, flicker: 0, eyes: null }),
      enter(G, n) {
        if (n === 'EMERGE') { G.glasses = 0; G.hand = 0; G.glint = 0; G.flicker = 1; }
        else if (n === 'LASER_SHOW') { G.glasses = 1; G.hand = 0; G.glint = 1; nxShake(8); G.flash = 0.35; }
        else if (n === 'IDLE') { G.depth = 0; G.glasses = 0; G.dim = 0; G.laser = 0; G.hand = 0; }
      },
      step(G, n, p, dt) {
        G.flicker = Math.max(0, G.flicker - dt * 1.4); G.glint = Math.max(0, G.glint - dt * 2.1);
        if (n === 'EMERGE') { G.depth = p; G.dim = p * 0.9; }
        else if (n === 'STARE') { G.depth = 1; G.dim = 0.9; }
        else if (n === 'GLASSES') { G.hand = p < 0.5 ? p * 2 : (1 - p) * 2; G.glasses = nxClamp((p - 0.15) / 0.65); if (p > 0.72 && G.glint < 0.2) G.glint = 1; }
        else if (n === 'LASER_SHOW') { G.laser = Math.min(1, G.laser + dt * 2.5); G.depth = 1; G.dim = 0.9; }
        else if (n === 'RETREAT') { const q = 1 - p; G.laser = Math.max(0, q - 0.2); G.depth = q; G.dim = q * 0.9; }
      },
      background(G, now) {
        const cfg = getActiveCamParams(), W = viewW, H = viewH, hz = H * cfg.horizonYRatio, t = now * 0.001, beat = pulseScale, dim = G.dim;
        ctx.fillStyle = '#020305'; ctx.fillRect(0, 0, W, H);
        const amb = Math.max(0.03, (0.2 + beat * 0.08) * (1 - dim * 0.85)), sg = ctx.createRadialGradient(W * 0.5, hz * 0.72, 20, W * 0.5, hz * 0.72, W * 0.65);
        sg.addColorStop(0, `rgba(0,255,85,${amb})`); sg.addColorStop(0.55, `rgba(0,120,40,${amb * 0.35})`); sg.addColorStop(1, 'rgba(2,3,5,0)'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, hz + 80);
        const info = nxFloor({
          side: '#010503', goal: `rgba(0,255,85,${0.4 + beat * 0.3})`, goalLine: '#88ffaa', grid: `rgba(0,255,85,${Math.max(0.1, 0.26 * (1 - dim * 0.5) + G.laser * 0.2)})`, rail: '#00ff55', slip: 'rgba(0,255,150,0.25)', sticky: 'rgba(120,255,80,0.22)', labelCol: '#00ff55', label: m => `▲ HOLO SECTOR ${m}m`,
          tile: (r, c, ch) => { const gl = beat * 10 + G.laser * 18; return `rgb(${ch ? 3 : 2},${((ch ? 16 : 9) + gl) | 0},${ch ? 8 : 5})`; }
        });
        const sB = GOAL_ROW - 2.2, sF = GOAL_ROW, dz = 38;
        nxPoly([nxQ(-2.4, sB, dz), nxQ(COLS + 2.4, sB, dz), nxQ(COLS + 2.4, sF, dz), nxQ(-2.4, sF, dz)]); ctx.fillStyle = '#020a04'; ctx.fill();
        nxPoly([nxQ(-2.4, sF, 0), nxQ(COLS + 2.4, sF, 0), nxQ(COLS + 2.4, sF, dz), nxQ(-2.4, sF, dz)]); ctx.fillStyle = '#010302'; ctx.fill();
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = '#00ff55'; ctx.lineWidth = 3; ctx.globalAlpha = 0.6 + beat * 0.4; nxLine(nxQ(-2.4, sF, dz), nxQ(COLS + 2.4, sF, dz)); ctx.restore();
        const mBL = nxQ(-0.9, sB, dz + 6), mBR = nxQ(COLS + 0.9, sB, dz + 6), mTL = nxQ(-0.9, sB, 345), mTR = nxQ(COLS + 0.9, sB, 345);
        const flick = G.flicker > 0.05 ? (0.4 + Math.random() * 0.6) : 1, mW = mBR.x - mBL.x, mH = mBL.y - mTL.y;
        nxPoly([mTL, mTR, mBR, mBL]); ctx.fillStyle = '#010803'; ctx.fill(); ctx.strokeStyle = `rgba(0,255,85,${(0.35 + beat * 0.25) * flick * (1 - dim * 0.4)})`; ctx.lineWidth = 2; ctx.stroke();
        ctx.save(); nxPoly([mTL, mTR, mBR, mBL]); ctx.clip();
        const mg = ctx.createLinearGradient(0, mTL.y, 0, mBL.y); mg.addColorStop(0, `rgba(0,255,85,${0.14 * flick * (1 - dim * 0.6)})`); mg.addColorStop(0.5, `rgba(0,80,28,${0.08 * flick})`); mg.addColorStop(1, 'rgba(0,0,0,0.92)'); ctx.fillStyle = mg; ctx.fillRect(mTL.x, mTL.y, mW, mH);
        ctx.fillStyle = 'rgba(0,255,85,0.05)'; for (let y = mTL.y + 4; y < mBL.y; y += 6) ctx.fillRect(mTL.x, y, mW, 1);
        ctx.restore();
        nxSideCrowd(now, [-3.3, -2.2, -1.15, -0.5, COLS + 0.5, COLS + 1.15, COLS + 2.2, COLS + 3.3], info.minRow, info.maxRow, GREENS, beat);
        // bruma verde
        if (G.laser > 0.05 || G.depth > 0.05) {
          const ab = 0.04 + G.laser * 0.09; ctx.save(); ctx.globalCompositeOperation = 'screen';
          hazeB.forEach(b => { const bx = ((b.x + Math.sin(t * b.sp * 10 + b.ph) * 0.14 + 1) % 1) * W, by = b.y * H, br = b.r * Math.min(W, H), g = ctx.createRadialGradient(bx, by, 4, bx, by, br); g.addColorStop(0, `rgba(0,255,85,${ab})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, br, 0, 6.2832); ctx.fill(); });
          ctx.restore();
        }
        const eyes = agent(G, now, (mBL.x + mBR.x) * 0.5, mBL.y, mH); G.eyes = eyes;
        if (G.laser > 0.02) {
          ctx.save(); ctx.globalCompositeOperation = 'screen';
          stageL.forEach((l, i) => {
            const ox = W * 0.5 + l.side * (mW * 0.1 + l.orr * mW * 0.54), oy = mBL.y - (1 - l.orr) * H * 0.3, ang = Math.PI * 0.5 + l.base + Math.sin(t * l.sp + l.ph) * 0.85, len = Math.max(W, H) * 1.18;
            ctx.strokeStyle = l.c; ctx.globalAlpha = G.laser * (0.16 + beat * 0.22); ctx.lineWidth = l.w + beat * 1.8; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + Math.cos(ang) * len, oy + Math.sin(ang) * len); ctx.stroke();
            if (i % 5 === 0) { ctx.strokeStyle = '#fff'; ctx.globalAlpha = G.laser * (0.12 + beat * 0.16); ctx.lineWidth = 0.8; ctx.stroke(); }
          });
          if (eyes && G.depth > 0.1 && G.glasses > 0.78) glassL.forEach(g => {
            const o = g.eye === -1 ? eyes.l : eyes.r, ang = Math.PI * 0.5 + g.fan + Math.sin(t * g.sp + g.ph) * 0.44, len = Math.max(W, H) * 1.28;
            ctx.strokeStyle = g.c; ctx.globalAlpha = G.laser * (0.34 + beat * 0.36); ctx.lineWidth = g.w + beat * 2.2; ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(o.x + Math.cos(ang) * len, o.y + Math.sin(ang) * len); ctx.stroke();
            ctx.strokeStyle = '#fff'; ctx.globalAlpha = G.laser * (0.2 + beat * 0.24); ctx.lineWidth = 0.85; ctx.stroke();
          });
          ctx.restore();
        }
        if (dim > 0.01) { ctx.fillStyle = `rgba(1,3,2,${dim * 0.45})`; ctx.fillRect(0, 0, W, H); }
      }
    });
  });
  registerStage('aeden', () => ({ drawBackground: (now) => AedenFX.drawBackground(now), drawFront: (now) => AedenFX.drawFront(now), onBeat: () => AedenFX.onBeat(), reset: () => AedenFX.reset() }));
  registerStage('holo_green', () => ({ drawBackground: (now) => HoloGreenFX.drawBackground(now), drawFront: (now) => HoloGreenFX.drawFront(now), onBeat: () => HoloGreenFX.onBeat(), reset: () => HoloGreenFX.reset() }));

  /* ===== PUENTE DE NEÓN — Psy / Goa Trance =====
     Puente colgante sobre un abismo psicodélico: mandala fractal gigante, aurora, cables y torres de neón,
     banderas UV, hongos luminosos y partículas fractales con colores que ciclan al ritmo. */
  const NeonBridgeFX = lazyModule(function () {
    let spores = [], hold = { lastT: 0 };
    const hue = (h, s, l, a) => `hsla(${((h % 360) + 360) % 360},${s}%,${l}%,${a === undefined ? 1 : a})`;
    function reset() { hold.lastT = 0; spores = []; for (let i = 0; i < 60; i++) spores.push({ x: Math.random(), y: Math.random(), vy: -0.01 - Math.random() * 0.03, r: 1 + Math.random() * 2.6, h: Math.random() * 360 }); }
    function tick(now) { const dt = nxDt(hold, now); spores.forEach(s => { s.y += s.vy * dt; if (s.y < -0.02) { s.y = 1.02; s.x = Math.random(); } }); }
    function mandala(cx, cy, R, t, beat, h0) {
      ctx.save(); ctx.translate(cx, cy); ctx.globalCompositeOperation = 'lighter';
      for (let ring = 0; ring < 6; ring++) {
        const n = 8 + ring * 4, rr = R * (0.2 + ring * 0.16) * (1 + beat * 0.025), rot = t * (ring % 2 ? 0.25 : -0.32) + ring;
        ctx.strokeStyle = hue(h0 + ring * 38, 90, 60, 0.55); ctx.lineWidth = 1.6 + (ring === 0 ? 1.4 : 0);
        for (let i = 0; i < n; i++) { const a = rot + (i / n) * 6.2832, pr = R * 0.07 * (1 + ring * 0.25); ctx.beginPath(); ctx.ellipse(Math.cos(a) * rr, Math.sin(a) * rr, pr, pr * 2.1, a, 0, 6.2832); ctx.stroke(); }
        ctx.beginPath(); ctx.arc(0, 0, rr, 0, 6.2832); ctx.globalAlpha = 0.25; ctx.stroke(); ctx.globalAlpha = 1;
      }
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 0.22); g.addColorStop(0, hue(h0 + 180, 100, 80, 0.95)); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R * 0.22, 0, 6.2832); ctx.fill();
      ctx.restore();
    }
    function drawBackground(now) {
      tick(now);
      const cfg = getActiveCamParams(), W = viewW, H = viewH, hz = H * cfg.horizonYRatio, t = now * 0.001, beat = pulseScale, drop = nxDrop(), h0 = t * 24;
      const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#07021a'); sky.addColorStop(0.5, '#150638'); sky.addColorStop(1, '#030012'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let b = 0; b < 4; b++) { ctx.beginPath(); ctx.moveTo(0, hz * 0.2 + b * hz * 0.1); for (let x = 0; x <= W; x += 24) ctx.lineTo(x, hz * (0.22 + b * 0.1) + Math.sin(x * 0.006 + t * 0.6 + b) * hz * 0.07); ctx.lineTo(W, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fillStyle = hue(h0 + b * 70 + 90, 85, 55, 0.06 + beat * 0.03); ctx.fill(); }
      ctx.restore();
      for (let i = 0; i < 50; i++) { ctx.globalAlpha = 0.2 + 0.7 * Math.abs(Math.sin(t * 1.6 + i)); ctx.fillStyle = '#fff'; ctx.fillRect((i * 173.3) % W, (i * 61.7) % hz, 1.5, 1.5); } ctx.globalAlpha = 1;
      mandala(W * 0.5, hz * 0.72, Math.min(W * 0.34, hz * 1.1), t, beat, h0);
      const fl = nxFloor({
        side: 'rgba(3,0,14,0.2)', goal: hue(h0, 90, 55, 0.5 + beat * 0.3), goalLine: '#fff', grid: hue(h0 + 120, 90, 60, 0.3), rail: hue(h0 + 60, 95, 60, 1), slip: 'rgba(0,255,180,0.30)', sticky: 'rgba(255,0,200,0.30)', labelCol: hue(h0 + 200, 90, 70, 1), label: m => `∞ PUENTE ${m}m`,
        tile: (r, c, ch) => hue(h0 + r * 9 + c * 14, 70, (ch ? 11 : 7) + beat * (drop ? 12 : 6) + (Math.sin(t * 3 + r * 0.6) > 0.8 ? 6 : 0), 1)
      });
      // cables principales y tirantes
      for (const cc of [-0.8, COLS + 0.8]) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = hue(h0 + (cc < 0 ? 0 : 140), 95, 62, 0.85); ctx.lineWidth = 2.4; ctx.beginPath();
        for (let r = fl.minRow; r <= fl.maxRow + 1; r++) { const dist = r - GOAL_ROW, z = 120 + 90 * Math.abs(Math.sin(dist * 0.09)) + Math.min(60, dist * 3), p = nxQ(cc, r, z); r === fl.minRow ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); } ctx.stroke();
        for (let r = fl.minRow; r <= fl.maxRow; r++) { if ((r - GOAL_ROW) % 2) continue; const dist = r - GOAL_ROW, z = 120 + 90 * Math.abs(Math.sin(dist * 0.09)) + Math.min(60, dist * 3), a = nxQ(cc, r, z), b = nxQ(cc, r, 0); ctx.globalAlpha = 0.55; nxLine(a, b); }
        ctx.restore();
      }
      // banderas UV colgadas de los cables
      for (let r = Math.ceil(fl.minRow / 5) * 5; r <= fl.maxRow; r += 5) { if (r < GOAL_ROW + 3) continue; const side = (r / 5 | 0) % 2 ? -1 : 1, dist = r - GOAL_ROW, z = 120 + 90 * Math.abs(Math.sin(dist * 0.09)) + Math.min(60, dist * 3), p = nxQ(side < 0 ? -0.8 : COLS + 0.8, r, z); if (p.scale < 0.16) continue;
        ctx.fillStyle = hue(h0 + r * 20, 95, 58, 0.8); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - side * 26 * p.scale, p.y + 8 * p.scale + Math.sin(t * 4 + r) * 3 * p.scale); ctx.lineTo(p.x, p.y + 32 * p.scale); ctx.closePath(); ctx.fill(); }
      // hongos luminosos en el abismo
      for (let r = fl.minRow; r <= fl.maxRow; r++) { const rel = r - GOAL_ROW; if (rel < 2 || rel % 4 !== 1) continue; for (const side of [-1, 1]) { const p = nxQ(side < 0 ? -2.0 - nxHash(r + side) * 1.3 : COLS + 2.0 + nxHash(r + side) * 1.3, r, 0); if (p.scale < 0.16) continue; const s = p.scale, hh = h0 + r * 25 + (side < 0 ? 0 : 140), pulse = 1 + beat * 0.2;
        ctx.fillStyle = hue(hh, 60, 25, 1); ctx.fillRect(p.x - 4 * s, p.y - 26 * s, 8 * s, 26 * s);
        const g = ctx.createRadialGradient(p.x, p.y - 30 * s, 0, p.x, p.y - 30 * s, 36 * s * pulse); g.addColorStop(0, hue(hh, 100, 65, 0.8)); g.addColorStop(1, hue(hh, 100, 50, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y - 30 * s, 36 * s * pulse, 0, 6.2832); ctx.fill();
        ctx.fillStyle = hue(hh, 95, 60, 1); ctx.beginPath(); ctx.ellipse(p.x, p.y - 28 * s, 18 * s, 11 * s * pulse, 0, Math.PI, 0); ctx.fill(); } }
      // torres de neón + escenario con mandala
      const sB = GOAL_ROW - 2.2, dz = 36;
      nxPoly([nxQ(-1.4, sB, dz), nxQ(COLS + 1.4, sB, dz), nxQ(COLS + 1.4, GOAL_ROW, dz), nxQ(-1.4, GOAL_ROW, dz)]); ctx.fillStyle = '#0b0420'; ctx.fill();
      for (const side of [-1, 1]) { const c0 = side < 0 ? -1.9 : COLS + 1.9, a = nxQ(c0 - 0.3, sB, 0), b = nxQ(c0 + 0.3, sB, 0), c = nxQ(c0 + 0.2, sB, 380), d = nxQ(c0 - 0.2, sB, 380); nxPoly([a, b, c, d]); ctx.fillStyle = '#0a0320'; ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = hue(h0 + (side < 0 ? 0 : 160), 100, 62, 0.95); ctx.lineWidth = Math.max(2, 4 * a.scale); ctx.stroke(); ctx.restore(); }
      const dL = nxQ(COLS * 0.32, sB + 0.9, dz), dR = nxQ(COLS * 0.68, sB + 0.9, dz), dTL = nxQ(COLS * 0.32, sB + 0.9, dz + 30), dTR = nxQ(COLS * 0.68, sB + 0.9, dz + 30);
      nxPoly([dTL, dTR, dR, dL]); ctx.fillStyle = '#100530'; ctx.fill(); ctx.strokeStyle = hue(h0 + 80, 100, 62, 1); ctx.lineWidth = Math.max(1.5, 2.6 * dL.scale); ctx.stroke();
      const sp = nxQ(COLS * 0.5, sB + 0.3, 200); mandala(sp.x, sp.y, Math.max(40, 120 * sp.scale), t * 1.4, beat, h0 + 120);
      nxSideCrowd(now, [-1.9, -1.2, -0.7, COLS + 0.7, COLS + 1.2, COLS + 1.9], fl.minRow, fl.maxRow, ['#00ffd0', '#ff2bd6', '#fcee0a', '#7c4dff'], beat);
    }
    function drawFront(now) {
      const t = now * 0.001, drop = nxDrop();
      nxLasers(now, drop ? ['#00ffd0', '#ff2bd6', '#fcee0a', '#7c4dff'] : ['#00ffd0', '#7c4dff', '#ff2bd6'], 14, 250, 0.12, 0.55, drop ? 1.8 : 1.1);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      spores.forEach(s => { ctx.fillStyle = hue(t * 24 + s.h, 100, 65, 0.65); ctx.beginPath(); ctx.arc(s.x * viewW + Math.sin(t + s.h) * 12, s.y * viewH, s.r, 0, 6.2832); ctx.fill(); });
      ctx.restore();
    }
    return { reset, onBeat() { }, drawBackground, drawFront };
  });
  registerStage('neon_bridge', () => ({ drawBackground: (n) => NeonBridgeFX.drawBackground(n), drawFront: (n) => NeonBridgeFX.drawFront(n), onBeat: () => NeonBridgeFX.onBeat(), reset: () => NeonBridgeFX.reset() }));
});
