/* =====================================================================
   zones_act4.js  —  ACTO 4: BASS & IMPACT  (Dubstep, Riddim & Breaks)
   Datos del acto (zona 4) y los escenarios (renderers) de sus mapas.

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
  id: 'act4', num: 4, name: 'ACT 4', genre: 'BASS & IMPACT', shortName: 'BASS',
  bpmRange: [134, 150], color: '#fee440',
  finale: { wall: { interval: [3, 2, 2], gaps: [2, 1, 1], speed: [1, 1, 2], dirs: 8, hitVibe: 5 } },   // dificultad del muro de bajo del tramo final (equivale al preset anterior de la zona)
  levels: [
      {
        id: 'paradox', name: 'ARENA DE IMPACTO', fullName: '1. Arena de Impacto',
        genre: 'Dubstep / Heavy Bass',
        renderer: 'paradox', cameraMonolith: true,
        bpm: 140, halfTime: false,
        primary: '#ff1a1a', secondary: '#ff6600', accent: '#ffbb00', bg: '#040001',
        floorA: [50, 8, 10], floorB: [26, 4, 6],
        musicKey: 'z5_l11', musicAlias: ['paradox'],
        music: {
          bass: [33,0,33,36, 33,0,40,38, 33,33,41,0, 36,35,33,45],
          bassWave: 'sawtooth', cut: 520, cutAccent: 240, q: 9, decay: 0.16, gain: 0.27,
          lead: [57,0,0,0, 60,0,0,0, 57,0,0,0, 64,0,0,0],
          leadWave: 'square', leadVol: 0.045, leadDur: 0.1, leadCut: 2400,
          hats: [0,0,.1,0, 0,0,.1,0, 0,0,.1,0, 0,0,.1,.06], clap: [4, 12]
        },
        difficulty: { scale: 1.3, tolerance: 0.70, perfect: 0.24 },
        npcs: allNpcs(),
        npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'cyclops_dome', name: 'JAULA DE BESTIA', fullName: '2. Jaula de Bestia',
        genre: 'Tearout / Riddim',
        renderer: 'cyclops',
        bpm: 150, halfTime: true,                       // 75 BPM efectivos (dubstep half-time)
        primary: '#a3ff12', secondary: '#b5179e', accent: '#00f5d4', bg: '#04010c',
        floorA: [60, 20, 110], floorB: [28, 10, 56],
        musicKey: 'z5_l2', musicAlias: ['cyclops'],
        music: {
          bass: [36,0,36,39, 36,0,42,41, 36,36,43,0, 39,37,36,48],
          bassWave: 'sawtooth', cut: 520, cutAccent: 220, q: 9, decay: 0.16, gain: 0.26,
          lead: [72,0,75,79, 84,0,79,78, 75,0,72,75, 79,84,87,84],
          leadWave: 'square', leadVol: 0.045, leadDur: 0.1, leadCut: 2800,
          hats: [0,0,.1,0, 0,0,.1,0, 0,0,.1,0, 0,0,.1,.06], clap: [4, 12]
        },
        difficulty: { scale: 1.3, tolerance: 0.70, perfect: 0.24 },
        // Mismo reparto del prototipo, con los NPC del juego: cañones de sub-bass = subwoofers,
        // público = festivalDancers, trenes de headbangers = friendTrains, seguridad = guards.
        npcs: {
          subwoofers: { everyRows: 8 }, festivalDancers: { density: 45 }, moshPits: { everyRows: 11 },
          friendTrains: { everyRows: 7 }, guards: { everyRows: 10 }
        },
        npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'cyber_gorilla', name: 'FOSA DE SELVA', fullName: '3. Fosa de Selva',
        genre: 'Jungle / Drum & Bass',
        renderer: 'gorilla', bossMechanic: 'cyber_gorilla',
        bpm: 150, halfTime: true,
        primary: '#a3ff12', secondary: '#b5179e', accent: '#00f5d4', bg: '#04010c',
        floorA: [60, 20, 110], floorB: [28, 10, 56],
        musicKey: 'z5_l3', musicAlias: ['gorilla'],
        music: {
          bass: [36,0,36,39, 36,0,42,41, 36,36,43,0, 39,37,36,48],
          bassWave: 'sawtooth', cut: 480, cutAccent: 200, q: 10, decay: 0.16, gain: 0.28,
          lead: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
          leadWave: 'square', leadVol: 0.04, leadDur: 0.1, leadCut: 2400,
          hats: [0,0,.1,0, 0,0,.1,0, 0,0,.1,0, 0,0,.1,.06], clap: [4, 12]
        },
        difficulty: { scale: 1.4, tolerance: 0.66, perfect: 0.22 },
        npcs: {
          subwoofers: { everyRows: 8 }, festivalDancers: { density: 45 }, moshPits: { everyRows: 11 },
          friendTrains: { everyRows: 7 }, guards: { everyRows: 10 }
        },
        npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'container_yard', name: 'PATIO DE CONTENEDORES', fullName: '4. Patio de Contenedores',
        genre: 'UK Garage / Bassline',
        renderer: 'container_yard', cameraMonolith: true,
        bpm: 134, halfTime: false,
        primary: '#ff9a3c', secondary: '#2ec4b6', accent: '#ffd166', bg: '#05070d',
        floorA: [30, 31, 36], floorB: [24, 25, 29],
        musicKey: 'a4_container', musicAlias: ['container_yard'],
        music: {
          bass: [33,0,0,33, 0,0,36,0, 0,33,0,0, 36,0,38,0],
          bassWave: 'square', cut: 420, cutAccent: 220, q: 6, decay: 0.14, gain: 0.25,
          lead: [69,0,0,72, 0,0,76,0, 0,0,72,0, 0,69,0,0],
          leadWave: 'sawtooth', leadVol: 0.05, leadDur: 0.1, leadCut: 2600,
          hats: [0,0,.1,.06, 0,0,.1,0, 0,.08,.1,0, 0,0,.1,.06], clap: [4, 12]
        },
        difficulty: { scale: 1.3, tolerance: 0.72, perfect: 0.25 },
        npcs: allNpcs(),
        npcScale: { rows: 0.92, density: 1.0 }
      }
  ]
}, function () {

  /* ===== EXCISION — THE PARADOX V2 (T-REX MECHA) =====
     Traído de excision_paradox_v2_3d.html: el T-Rex mecha emerge, carga plasma en la boca, ruge con un rayo,
     show de láseres rojos y pirotecnia, y se retira (5 fases). */
  const ParadoxFX = lazyModule(function () {
    const pal = { ember: ['#ff5500', '#ffbb00'], arc: '#ffaa33', wave: '255,120,40' };
    const arena = {
      bgTop: '#040001', bgBottom: '#1c0306', glowDrop: 'rgba(255,70,0,0.48)', glowIdle: 'rgba(255,25,25,0.24)', glowMid: 'rgba(180,10,15,0.1)',
      ring: (d, bp, z) => d ? `rgba(255,${65 + Math.floor(bp * 95)},25,${0.14 + z * 0.35})` : `rgba(255,40,30,${0.1 + z * 0.2})`,
      side: '#060102', goal: b => `rgba(255,40,30,${0.45 + b * 0.3})`, accent: '#ff2a1e', grid: 'rgba(255,36,36,0.30)', rail: d => d ? '#ff5500' : '#ff1a1a',
      floorA: [40, 6, 8], floorB: [22, 3, 5], deck: '#12060a', label: m => `🦖 PARADOX SECTOR ${m}m`, bar: ['#ff2a1e', '#ff8800'], arch: false,
      isDrop: G => G.phase === 'DROP_SHOW' || G.phase === 'ROAR', haloK: () => 0
    };
    const L = { aDrop: 0.58, aIdle: 0.25, nDrop: 110, nIdle: 38, sweepDrop: 3.5, sweepIdle: 1.15, laserCol: i => i % 3 === 0 ? '#ff6600' : (i % 7 === 0 ? '#ffbb00' : '#ff1a1a') };
    const P = { core: '#fff6c2', mid: '#ff5500', outer: '#c40014', big: G => G.phase === 'ROAR' };

    function trex(G, now) {
      const sc = Math.max(0.7, Math.min(2.2, G.as * 2.3 * (0.82 + G.fwd * 0.36))), t = now * 0.001, bfk = Math.sin(G.bf * Math.PI * 2);
      ctx.save(); ctx.translate(G.ax, G.ay + G.fwd * 28 * sc); ctx.scale(sc, sc);
      if (G.charge > 0.05 || G.roar > 0.05 || G.phase === 'DROP_SHOW') {
        const ar = 145 + G.charge * 110 + G.roar * 75, ag = ctx.createRadialGradient(0, -58, 12, 0, -58, ar);
        ag.addColorStop(0, 'rgba(255,235,145,0.88)'); ag.addColorStop(0.38, 'rgba(255,72,0,0.58)'); ag.addColorStop(0.75, 'rgba(220,10,20,0.22)'); ag.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(0, -58, ar, 0, 6.2832); ctx.fill();
      }
      ctx.strokeStyle = '#382226'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-66, -24); ctx.quadraticCurveTo(-140, -36 + Math.sin(t * 5.2) * 12, -195, -10); ctx.stroke();
      for (const ls of [-1, 1]) { const lx = ls * 38; ctx.fillStyle = '#160e11'; ctx.strokeStyle = '#ff3b22'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(lx - 14, -35); ctx.lineTo(lx + 16, -35); ctx.lineTo(lx + 24, 20); ctx.lineTo(lx - 8, 20); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      ctx.fillStyle = '#140c0f'; ctx.strokeStyle = '#ff2a1e'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(-66, -32); ctx.lineTo(-44, -100); ctx.lineTo(56, -100); ctx.lineTo(76, -34); ctx.lineTo(36, -18); ctx.lineTo(-32, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
      const cr = 17 * (1 + 0.24 * bfk + G.charge * 0.48), cg = ctx.createRadialGradient(4, -58, 2, 4, -58, cr * 1.7);
      cg.addColorStop(0, '#fff'); cg.addColorStop(0.4, '#ffbb00'); cg.addColorStop(0.8, '#ff2200'); cg.addColorStop(1, 'rgba(255,0,0,0)'); ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(4, -58, cr * 1.7, 0, 6.2832); ctx.fill();
      for (const as of [-1, 1]) { const ax = as * 58, ay = -74, lift = (G.phase === 'CHARGE' || G.phase === 'ROAR') ? -24 : 6; ctx.strokeStyle = '#ff4422'; ctx.lineWidth = 6.5; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + as * 28, ay + lift); ctx.lineTo(ax + as * 40, ay + lift + 18); ctx.stroke(); }
      ctx.save(); ctx.translate(18, -112); ctx.rotate(-0.12 - G.roar * 0.14);
      ctx.fillStyle = '#180f13'; ctx.strokeStyle = '#ff3b28'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(-46, -24); ctx.lineTo(24, -36); ctx.lineTo(98, -18); ctx.lineTo(98, -2); ctx.lineTo(14, 4); ctx.lineTo(-46, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ff5500'; for (let s = 0; s < 4; s++) { const sx = -36 + s * 18, sy = -24 - s * 2; ctx.beginPath(); ctx.moveTo(sx - 5, sy); ctx.lineTo(sx, sy - 17); ctx.lineTo(sx + 6, sy); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle = '#ffee77'; ctx.shadowColor = '#ff2200'; ctx.shadowBlur = 22; ctx.beginPath(); ctx.moveTo(12, -16); ctx.lineTo(44, -18); ctx.lineTo(38, -8); ctx.lineTo(14, -8); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0;
      ctx.fillStyle = '#ffe5cc'; for (let k = 0; k < 5; k++) { const tx = 28 + k * 13; ctx.beginPath(); ctx.moveTo(tx, -2); ctx.lineTo(tx + 4, 10); ctx.lineTo(tx + 8, -2); ctx.closePath(); ctx.fill(); }
      ctx.save(); ctx.translate(-14, 5); ctx.rotate(G.jaw * 0.58); ctx.fillStyle = '#140c0f'; ctx.strokeStyle = '#ff3b28'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(86, -4); ctx.lineTo(80, 12); ctx.lineTo(-22, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffd1a3'; for (let k = 0; k < 4; k++) { const tx = 24 + k * 14; ctx.beginPath(); ctx.moveTo(tx, -4); ctx.lineTo(tx + 4, -13); ctx.lineTo(tx + 8, -4); ctx.closePath(); ctx.fill(); }
      ctx.restore();
      if (G.charge > 0.15 || G.roar > 0.1) { const mx = 68, my = 2 + G.jaw * 12, orb = 10 + G.charge * 24 + G.roar * 30, og = ctx.createRadialGradient(mx, my, 2, mx, my, orb); og.addColorStop(0, '#fff'); og.addColorStop(0.42, '#ffcc00'); og.addColorStop(0.82, '#ff2a00'); og.addColorStop(1, 'rgba(255,0,0,0)'); ctx.fillStyle = og; ctx.beginPath(); ctx.arc(mx, my, orb, 0, 6.2832); ctx.fill(); }
      ctx.restore(); ctx.restore();
    }
    function beam(G) {
      if (G.beam < 0.05) return;
      const ox = G.ax + 10 * G.as, oy = G.ay - 28 * G.as * 2 + G.fwd * 14, spread = viewW * 0.62 * G.beam;
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createLinearGradient(ox, oy, ox, viewH); g.addColorStop(0, 'rgba(255,255,240,0.96)'); g.addColorStop(0.28, 'rgba(255,190,40,0.78)'); g.addColorStop(0.65, 'rgba(255,45,0,0.45)'); g.addColorStop(1, 'rgba(255,0,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(ox - 24, oy - 12); ctx.lineTo(ox + 24, oy - 12); ctx.lineTo(ox + spread, viewH); ctx.lineTo(ox - spread, viewH); ctx.closePath(); ctx.fill();
      ctx.fillStyle = `rgba(255,255,255,${0.75 * G.beam})`; ctx.beginPath(); ctx.moveTo(ox - 10, oy); ctx.lineTo(ox + 10, oy); ctx.lineTo(ox + spread * 0.25, viewH); ctx.lineTo(ox - spread * 0.25, viewH); ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    return nxShow({
      fx: pal, flashRGB: ['255,200,160,', '255,120,40,'], toast: '🦖 THE PARADOX — MECHA T-REX AWAKENS!', toastColor: '#ff2a1e',
      phases: [['EMERGE', 1.6], ['CHARGE', 2.5], ['ROAR', 1.6], ['DROP_SHOW', 10], ['RETREAT', 1.6]],
      init: () => ({ fwd: 0, jaw: 0, charge: 0, roar: 0, beam: 0 }),
      enter(G, n, fx) {
        if (n === 'CHARGE') fx.smokeB(G.ax, G.ay - 20, 22);
        else if (n === 'ROAR') { G.roar = 1; G.beam = 1; nxShake(22); G.flash = 0.72; fx.wave(G.ax, G.ay - 30); fx.spark(G.ax, G.ay - 30, 65, '#ff8800'); showToast('💥 PLASMA ROAR!', '#ffbb00'); }
        else if (n === 'DROP_SHOW') { G.beam = 0; nxShake(13); G.flash = 0.52; fx.smokeB(viewW * 0.2, viewH * 0.65, 16); fx.smokeB(viewW * 0.8, viewH * 0.65, 16); }
        else if (n === 'IDLE') { G.jaw = 0; G.charge = 0; G.roar = 0; G.beam = 0; G.fwd = 0; }
      },
      step(G, n, p, dt, now, fx) {
        const k4 = Math.min(1, dt * 4), bf = G.bf, W = viewW, H = viewH, sb = Math.sin(bf * Math.PI);
        if (n === 'IDLE') {
          G.dim += (0 - G.dim) * k4; G.fwd += (0 - G.fwd) * k4; G.jaw += (0.12 + 0.08 * Math.sin(G.time * 4) - G.jaw) * Math.min(1, dt * 6); G.charge += (0.15 - G.charge) * k4; G.roar += (0 - G.roar) * Math.min(1, dt * 6); G.beam += (0 - G.beam) * Math.min(1, dt * 8);
        } else if (n === 'EMERGE') {
          G.dim = p * 0.84; G.fwd = p * 0.48; G.jaw = p * 0.28; if (Math.random() < dt * 16) fx.smokeB(W * (0.15 + Math.random() * 0.7), H * 0.56, 2);
        } else if (n === 'CHARGE') {
          G.dim = 0.84 + p * 0.14; G.fwd = 0.48 + p * 0.48; G.jaw = 0.28 + p * 0.72 + Math.sin(G.time * 32) * 0.04 * p; G.charge = p; nxShake(p * 9);
          if (Math.random() < dt * 42) fx.spark(G.ax, G.ay - 50, 2, p > 0.6 ? '#ffdd33' : '#ff3311'); if (Math.random() < dt * 12) fx.arc(G.ax, G.ay - 50);
        } else if (n === 'ROAR') {
          G.dim = 0.98; G.fwd = 0.96 + Math.sin(p * Math.PI) * 0.12; G.jaw = 1 - p * 0.12; G.charge = 1 - p * 0.25; G.roar = 1 - p * 0.35; G.beam = Math.sin(Math.min(1, p * 1.15) * Math.PI); nxShake((1 - p * 0.4) * 18);
          if (Math.random() < dt * 65) fx.spark(G.ax, G.ay - 40, 3, '#ffcc00'); if (Math.random() < dt * 20) fx.arc(G.ax, G.ay - 50);
        } else if (n === 'DROP_SHOW') {
          G.dim = 0.7 + 0.16 * sb; G.fwd = 0.88 + 0.12 * Math.sin(bf * Math.PI * 0.5); G.jaw = 0.58 + 0.42 * Math.abs(sb); G.charge = 0.75 + 0.25 * Math.abs(sb); G.roar = Math.max(0, G.roar - dt * 2);
          if (Math.random() < dt * 36) fx.spark(W * (0.1 + Math.random() * 0.8), H * (0.2 + Math.random() * 0.5), 2, '#ff4500'); if (Math.random() < dt * 8) fx.arc(G.ax, G.ay - 50);
        } else if (n === 'RETREAT') {
          const e = 1 - p; G.dim = e * 0.7; G.fwd = e * 0.88; G.jaw = e * 0.58; G.charge = e * 0.75;
        }
      },
      background(G, now, fx) {
        const a = nxQ(COLS * 0.5, GOAL_ROW - 2.05, 120); G.ax = a.x; G.ay = a.y; G.as = a.scale;
        const info = nxShowArena(arena, G, now);
        const drop = G.phase === 'DROP_SHOW', charging = G.phase === 'CHARGE' || G.phase === 'ROAR';
        trex(G, now); beam(G); nxShowLasers(G, L, now, drop, charging);
        if (drop || G.phase === 'ROAR') nxPyro(G, P, now);
        nxSideCrowd(now, [-3.3, -2.2, -1.15, -0.5, COLS + 0.5, COLS + 1.15, COLS + 2.2, COLS + 3.3], info.fl.minRow, info.fl.maxRow, ['#ff1a1a', '#ff6600', '#ffbb00', '#fff5e6'], pulseScale);
        if (G.dim > 0.01) { ctx.fillStyle = `rgba(4,0,1,${G.dim * 0.4})`; ctx.fillRect(0, 0, viewW, viewH); }
      }
    });
  });
  registerStage('paradox', () => ({ drawBackground: (now) => ParadoxFX.drawBackground(now), drawFront: (now) => ParadoxFX.drawFront(now), onBeat: () => ParadoxFX.onBeat(), reset: () => ParadoxFX.reset() }));

  /* ===== PATIO DE CONTENEDORES — UK Garage / Bassline =====
     Puerto de noche bajo luz de sodio: pilas de contenedores de colores a ambos lados, grúa pórtico con reflectores,
     charcos que reflejan, llovizna, bengalas naranjas y un muro de bocinas (sound system) al fondo. */
  const ContainerYardFX = lazyModule(function () {
    const BOX = ['#b3392f', '#2f5f9e', '#2f7d5a', '#c9a227', '#d9622b', '#6b4a8a', '#8f9aa6'];
    let rain = [], puffs = [], hold = { lastT: 0 }, lastDrop = false;
    function reset() { hold.lastT = 0; puffs = []; lastDrop = false; rain = []; for (let i = 0; i < 90; i++) rain.push({ x: Math.random(), y: Math.random(), l: 10 + Math.random() * 16, sp: 0.8 + Math.random() * 0.8 }); }
    function onBeat() { const d = nxDrop(); if (d && beatCount % 4 === 0) for (let i = 0; i < 3; i++) puffs.push({ side: i % 2 ? 1 : -1, life: 1, off: Math.random() }); if (d && !lastDrop) showToast('🔊 SOUND SYSTEM ON • BASSLINE!', '#ff9a3c'); lastDrop = d; }
    function tick(now) { const dt = nxDt(hold, now); rain.forEach(r => { r.y += r.sp * dt; r.x -= 0.05 * dt; if (r.y > 1.05) { r.y = -0.05; r.x = Math.random() * 1.1; } }); for (let i = puffs.length - 1; i >= 0; i--) { puffs[i].life -= dt * 0.5; if (puffs[i].life <= 0) puffs.splice(i, 1); } }
    function box(cLo, cHi, r0, r1, z0, z1, col) {
      const inner = cLo < 0 ? cHi : cLo, a = nxQ(inner, r0, z0), b = nxQ(inner, r1, z0), c = nxQ(inner, r1, z1), d = nxQ(inner, r0, z1); if (b.scale < 0.1) return;
      nxPoly([a, b, c, d]); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = Math.max(1, 1.4 * a.scale); ctx.stroke();
      ctx.strokeStyle = 'rgba(0,0,0,0.28)'; ctx.lineWidth = Math.max(0.8, a.scale); for (let k = 1; k < 6; k++) { const u = k / 6; nxLine({ x: nxLerp(a.x, b.x, u), y: nxLerp(a.y, b.y, u) - (z1 - z0) * 0 }, { x: nxLerp(d.x, c.x, u), y: nxLerp(d.y, c.y, u) }); }
      const far = cLo < 0 ? cLo : cHi, e = nxQ(far, r0, z1), f = nxQ(inner, r0, z1), g = nxQ(inner, r1, z1), h = nxQ(far, r1, z1); nxPoly([e, f, g, h]); ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fill();
    }
    function drawBackground(now) {
      tick(now);
      const cfg = getActiveCamParams(), W = viewW, H = viewH, hz = H * cfg.horizonYRatio, t = now * 0.001, beat = pulseScale, drop = nxDrop();
      const sky = ctx.createLinearGradient(0, 0, 0, hz * 1.2); sky.addColorStop(0, '#05070d'); sky.addColorStop(0.6, '#1a1520'); sky.addColorStop(1, '#4a2a18'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 18; i++) { const cx = ((i * 137 + t * 6) % (W + 200)) - 100, cy = hz * (0.2 + nxHash(i) * 0.55); const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 90); g.addColorStop(0, 'rgba(255,150,70,0.07)'); g.addColorStop(1, 'rgba(255,150,70,0)'); ctx.fillStyle = g; ctx.fillRect(cx - 90, cy - 90, 180, 180); }
      // grúa pórtico a contraluz
      ctx.fillStyle = '#0a0c11'; const crX = [W * 0.14, W * 0.86], top = hz * 0.12; crX.forEach(x => { ctx.fillRect(x - 5, top, 10, hz - top); ctx.fillRect(x - 18, hz * 0.5, 36, 5); }); ctx.fillRect(crX[0], top, crX[1] - crX[0], 9);
      for (let k = 0; k < 6; k++) { const lx = nxLerp(crX[0], crX[1], (k + 0.5) / 6); ctx.fillStyle = '#ffd9a0'; ctx.fillRect(lx - 6, top + 9, 12, 5); const g = ctx.createLinearGradient(lx, top + 14, lx + (k - 2.5) * 14, hz); g.addColorStop(0, `rgba(255,200,130,${0.26 + beat * 0.1})`); g.addColorStop(1, 'rgba(255,200,130,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(lx - 6, top + 14); ctx.lineTo(lx + 6, top + 14); ctx.lineTo(lx + (k - 2.5) * 14 + 40, hz); ctx.lineTo(lx + (k - 2.5) * 14 - 40, hz); ctx.closePath(); ctx.fill(); }
      const fl = nxFloor({
        side: '#0b0c10', goal: `rgba(255,190,60,${0.5 + beat * 0.3})`, goalLine: '#ffd166', grid: 'rgba(255,200,120,0.10)', rail: '#ff9a3c', slip: 'rgba(120,180,230,0.34)', sticky: 'rgba(255,140,40,0.30)', labelCol: '#ffb86b', label: m => `▤ PATIO ${m}m`,
        tile: (r, c, ch) => { const g = beat * (drop ? 12 : 5); return `rgb(${((ch ? 30 : 24) + g) | 0},${((ch ? 31 : 25) + g * 0.8) | 0},${((ch ? 36 : 29) + g * 0.7) | 0})`; },
        over: (r, c) => { const h = nxHash(r * 11 + c * 5); if (h > 0.88) { ctx.save(); ctx.globalAlpha = 0.34; ctx.fillStyle = '#ffb072'; ctx.fill(); ctx.restore(); } if (c === 0 && (r % 2 === 0)) { ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = '#ffd166'; ctx.fill(); ctx.restore(); } }
      });
      // pilas de contenedores
      for (const side of [-1, 1]) {
        for (let r = fl.minRow - 2; r <= fl.maxRow; r += 3) {
          const base = Math.floor((r - GOAL_ROW) / 3), h = 1 + (Math.abs(base * 7 + (side < 0 ? 3 : 0)) % 3);
          for (let lv = 0; lv < h; lv++) { const col = BOX[Math.abs(base * 5 + lv * 3 + (side < 0 ? 1 : 4)) % BOX.length]; box(side < 0 ? -3.8 : COLS + 1.3, side < 0 ? -1.3 : COLS + 3.8, r + 0.1, r + 2.9, lv * 70, (lv + 1) * 70 - 2, col); }
        }
      }
      // muro de sonido y neón al fondo
      const sB = GOAL_ROW - 2.0;
      nxPoly([nxQ(-1.3, sB, 0), nxQ(COLS + 1.3, sB, 0), nxQ(COLS + 1.3, sB, 250), nxQ(-1.3, sB, 250)]); ctx.fillStyle = '#0d0e12'; ctx.fill(); ctx.strokeStyle = '#ff9a3c'; ctx.lineWidth = 2.4; ctx.stroke();
      for (let col = 0; col < 7; col++) for (let rw = 0; rw < 4; rw++) { const c0 = -1.0 + col * ((COLS + 2.0) / 7), p = nxQ(c0 + 0.45, sB, 30 + rw * 56), s = p.scale; if (s < 0.14) continue; const pump = 1 + (rw === 0 ? beat * 0.12 : beat * 0.05); ctx.fillStyle = '#17181d'; ctx.fillRect(p.x - 26 * s, p.y - 24 * s, 52 * s, 52 * s); ctx.strokeStyle = '#2a2c33'; ctx.lineWidth = 1; ctx.strokeRect(p.x - 26 * s, p.y - 24 * s, 52 * s, 52 * s); ctx.fillStyle = '#0a0a0d'; ctx.beginPath(); ctx.arc(p.x, p.y + 2 * s, 17 * s * pump, 0, 6.2832); ctx.fill(); ctx.strokeStyle = drop ? '#ff9a3c' : '#555'; ctx.lineWidth = Math.max(1, 1.6 * s); ctx.stroke(); }
      const sg = nxQ(COLS / 2, sB, 275); ctx.save(); ctx.shadowColor = '#ff9a3c'; ctx.shadowBlur = 18 + beat * 12; ctx.fillStyle = '#ffd9a0'; ctx.font = `900 ${Math.max(10, Math.round(24 * sg.scale))}px system-ui`; ctx.textAlign = 'center'; ctx.fillText('BASSLINE', sg.x, sg.y); ctx.restore();
      for (let k = 0; k < 5; k++) { const p = nxQ(0.2 + k * (COLS - 0.4) / 4, sB + 0.6, 262), c = ['#ff9a3c', '#ff4d6d', '#ffd166', '#2ec4b6', '#ff9a3c'][k]; const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 30 * p.scale * (1 + beat * 0.3)); g.addColorStop(0, nxRgba(c, 0.9)); g.addColorStop(1, nxRgba(c, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, 30 * p.scale * 1.3, 0, 6.2832); ctx.fill(); }
      const dL = nxQ(COLS * 0.3, sB + 0.9, 0), dR = nxQ(COLS * 0.7, sB + 0.9, 0), dTL = nxQ(COLS * 0.3, sB + 0.9, 32), dTR = nxQ(COLS * 0.7, sB + 0.9, 32);
      nxPoly([dTL, dTR, dR, dL]); ctx.fillStyle = '#20222a'; ctx.fill(); ctx.strokeStyle = '#ffb86b'; ctx.lineWidth = Math.max(1.5, 2.2 * dL.scale); ctx.stroke();
      puffs.forEach(p => { const pp = nxQ(p.side < 0 ? -1.0 : COLS + 1.0, GOAL_ROW + 2 + p.off * 18, 10 + (1 - p.life) * 90), rr = (30 + (1 - p.life) * 70) * pp.scale, g = ctx.createRadialGradient(pp.x, pp.y, 0, pp.x, pp.y, rr); g.addColorStop(0, `rgba(255,120,50,${0.45 * p.life})`); g.addColorStop(1, 'rgba(255,80,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(pp.x, pp.y, rr, 0, 6.2832); ctx.fill(); });
      nxSideCrowd(now, [-1.9, -1.2, -0.7, COLS + 0.7, COLS + 1.2, COLS + 1.9], fl.minRow, fl.maxRow, ['#ff9a3c', '#ffd166', '#2ec4b6', '#ff4d6d'], beat);
    }
    function drawFront() {
      ctx.strokeStyle = 'rgba(190,210,235,0.18)'; ctx.lineWidth = 1; ctx.beginPath(); rain.forEach(r => { const x = r.x * viewW, y = r.y * viewH; ctx.moveTo(x, y); ctx.lineTo(x - 3, y + r.l); }); ctx.stroke();
    }
    return { reset, onBeat, drawBackground, drawFront };
  });
  registerStage('container_yard', () => ({ drawBackground: (n) => ContainerYardFX.drawBackground(n), drawFront: (n) => ContainerYardFX.drawFront(n), onBeat: () => ContainerYardFX.onBeat(), reset: () => ContainerYardFX.reset() }));
});
