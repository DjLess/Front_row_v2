/* =====================================================================
   zones_act5.js  —  ACTO 5: MAINSTAGE & ENCORE  (Festival, Bosses & Afterhours)
   Datos del acto (zona 5) y los escenarios (renderers) de sus mapas.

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
  id: 'act5', num: 5, name: 'ACT 5', genre: 'MAINSTAGE & ENCORE', shortName: 'ENCORE',
  bpmRange: [124, 144], color: '#a3ff12',
  finale: { wall: { interval: [3, 2, 2], gaps: [2, 1, 1], dirs: 8, hitVibe: 5 } },   // dificultad del muro de bajo del tramo final (equivale al preset anterior de la zona)
  levels: [
      {
        id: 'tomorrowland', name: 'VALLE DEL TÓTEM', fullName: '1. Valle del Tótem',
        genre: 'Big Room / Festival EDM',
        renderer: 'tomorrowland', cameraMonolith: 'festival',
        bpm: 128, halfTime: false,
        primary: '#fbbf24', secondary: '#22d3ee', accent: '#f43f5e', bg: '#090616',
        floorA: [22, 15, 46], floorB: [14, 10, 32],
        musicKey: 'z5_l8', musicAlias: ['tomorrowland'],
        music: {
          bass: [45,0,57,45, 48,0,60,48, 41,0,53,41, 43,0,55,43],
          bassWave: 'sawtooth', cut: 520, cutAccent: 200, q: 6, decay: 0.13, gain: 0.22,
          lead: [69,72,76,81, 79,76,72,76, 65,69,72,77, 67,71,74,79],
          leadWave: 'sawtooth', leadVol: 0.05, leadDur: 0.12, leadCut: 3200,
          hats: [0,0,.12,0, 0,0,.12,0, 0,0,.12,0, 0,0,.12,.05], clap: [4, 12]
        },
        difficulty: { scale: 1.0, tolerance: 0.78, perfect: 0.29 },
        npcs: {
          festivalDancers: { density: 70 }, quietNpcs: { density: 10 }, friendTrains: { everyRows: 9 }, moshPits: { everyRows: 11 },
          totemHolders: true, cameraNpcs: true, danceCouples: true, fanDancers: true, poiSpinners: true
        },
        npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'edc_kinetic', name: 'CATEDRAL ELÉCTRICA', fullName: '2. Catedral Eléctrica',
        genre: 'Festival / Mainstage',
        renderer: 'edc', cameraMonolith: true,
        bpm: 128, halfTime: false,
        primary: '#00f5ff', secondary: '#ff007f', accent: '#fee440', bg: '#020308',
        floorA: [12, 32, 68], floorB: [22, 16, 48],
        musicKey: 'z5_l9', musicAlias: ['edc'],
        music: {
          bass: [36,0,48,36, 39,0,51,39, 41,0,53,41, 43,0,55,43],
          bassWave: 'sawtooth', cut: 340, cutAccent: 160, q: 4.5, decay: 0.19, gain: 0.22,
          lead: [72,0,75,79, 84,0,79,75, 77,0,80,84, 86,0,84,79],
          leadWave: 'sawtooth', leadVol: 0.065, leadDur: 0.28, leadCut: 2200,
          hats: [0,0,.08,0, 0,0,.08,0, 0,0,.08,0, 0,0,.08,0], clap: [4, 12]
        },
        difficulty: { scale: 1.0, tolerance: 0.78, perfect: 0.28 },
        npcs: {
          festivalDancers: { density: 70 }, quietNpcs: { density: 10 }, friendTrains: { everyRows: 9 }, moshPits: { everyRows: 11 }, guards: { everyRows: 8 },
          totemHolders: true, poiSpinners: true, cameraNpcs: true, fanDancers: true
        },
        npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'chained_man', name: 'ANFITEATRO DE CADENAS', fullName: '3. Anfiteatro de Cadenas',
        genre: 'Dark Festival / Anthem Core',
        renderer: 'chained_man', cameraMonolith: true,
        bpm: 126, halfTime: false,
        primary: '#ff9a2e', secondary: '#dc2626', accent: '#22d3ee', bg: '#030305',
        floorA: [20, 14, 16], floorB: [10, 8, 12],
        musicKey: 'z5_l17', musicAlias: ['chained_man'],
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
        id: 'outworld_mothership', name: 'NAVE NODRIZA', fullName: '4. Nave Nodriza',
        genre: 'Cross-Genre / Finale',
        renderer: 'outworld_mothership', cameraMonolith: 'portal',
        bpm: 144, halfTime: false,
        primary: '#38bdf8', secondary: '#ef4444', accent: '#e0f2fe', bg: '#010204',
        floorA: [16, 22, 31], floorB: [11, 17, 26],
        musicKey: 'z5_l13', musicAlias: ['outworld_mothership'],
        music: {
          bass: [38,0,38,38, 0,38,41,0, 38,0,38,38, 0,43,41,0],
          bassWave: 'sawtooth', cut: 300, cutAccent: 150, q: 6, decay: 0.15, gain: 0.26,
          lead: [62,0,0,0, 65,0,0,0, 62,0,0,0, 67,0,65,0],
          leadWave: 'sawtooth', leadVol: 0.05, leadDur: 0.1, leadCut: 2200,
          hats: [0,0,.11,0, 0,0,.11,0, 0,0,.11,0, 0,0,.11,.06], clap: [4, 12]
        },
        difficulty: { scale: 1.15, tolerance: 0.82, perfect: 0.32 },
        npcs: {
          subwoofers: true, festivalDancers: { density: 45 }, quietNpcs: { density: 10 }, friendTrains: { everyRows: 9 }, friendRows: true, guards: { everyRows: 7 },
          danceCouples: true, moshPits: { everyRows: 10 }, fanDancers: true, cameraNpcs: true, totemHolders: true, poiSpinners: true, drinkNpcs: true, bucketCrews: true, mirrorNpcs: true
        },
        npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'fog_rooftop', name: 'AZOTEA DE NIEBLA', fullName: '5. Azotea de Niebla',
        genre: 'Minimal / Microhouse',
        renderer: 'fog_rooftop', cameraMonolith: true,
        bpm: 124, halfTime: false,
        primary: '#cfe2f5', secondary: '#9db6cf', accent: '#ffffff', bg: '#0a1017',
        floorA: [34, 44, 56], floorB: [29, 38, 49],
        musicKey: 'a5_fog', musicAlias: ['fog_rooftop'],
        music: {
          bass: [33,0,0,0, 0,0,33,0, 0,0,0,33, 0,0,0,0],
          bassWave: 'sine', cut: 260, cutAccent: 130, q: 3, decay: 0.22, gain: 0.24,
          lead: [81,0,0,0, 0,0,0,84, 0,0,0,0, 81,0,0,0],
          leadWave: 'sine', leadVol: 0.05, leadDur: 0.12, leadCut: 3000,
          hats: [0,.05,0,.05, 0,.05,0,.05, 0,.05,0,.05, 0,.05,0,.05], clap: [4, 12]
        },
        difficulty: { scale: 1.2, tolerance: 0.74, perfect: 0.26 },
        npcs: allNpcs(),
        npcScale: { rows: 0.94, density: 1.0 }
      },
      {
        id: 'circle_zero', name: 'CÍRCULO CERO', fullName: '6. Círculo Cero',
        genre: 'Cross-Genre / Encore',
        renderer: 'circle_zero', cameraMonolith: true,
        bpm: 130, halfTime: false,
        primary: '#ffffff', secondary: '#ff2bd6', accent: '#00f5d4', bg: '#010103',
        floorA: [20, 10, 50], floorB: [10, 6, 30],
        musicKey: 'a5_circle_zero', musicAlias: ['circle_zero'],
        music: {
          bass: [33,33,0,33, 36,0,36,0, 31,31,0,31, 38,0,36,0],
          bassWave: 'sawtooth', cut: 400, cutAccent: 200, q: 6, decay: 0.15, gain: 0.26,
          lead: [69,72,76,81, 79,76,72,76, 67,71,74,79, 77,74,71,67],
          leadWave: 'sawtooth', leadVol: 0.06, leadDur: 0.12, leadCut: 3000,
          hats: [0,0,.09,0, 0,0,.09,0, 0,0,.09,0, 0,0,.09,.06], clap: [4, 12]
        },
        difficulty: { scale: 1.35, tolerance: 0.72, perfect: 0.24 },
        npcs: allNpcs(),
        npcScale: { rows: 0.9, density: 1.0 }
      }
  ]
}, function () {

  /* ===== TOMORROWLAND — MAINSTAGE (THE BOOK OF WISDOM) =====
     Traído de RAVE OF THE CIRCLE - Tomorrowland Mainstage Edition.html: reino mágico, torres con cascadas,
     arco con el Libro de la Sabiduría, fuentes, mariposas, láseres y fuegos artificiales. */
  const TomorrowFX = lazyModule(function () {
    const PAL = ['#fbbf24', '#22d3ee', '#f43f5e', '#a855f7', '#38bdf8', '#f59e0b'];
    const conf = nxConfetti(PAL, 150), fw = nxFireworks(PAL);
    let jets = [], bfly = [], hold = { lastT: 0 }, lastDrop = false;

    function reset() {
      jets = []; hold.lastT = 0; lastDrop = false; bfly = [];
      for (let i = 0; i < 42; i++) bfly.push({ col: -1.2 + Math.random() * (COLS + 2.4), row: GOAL_ROW + Math.random() * (LEVEL_STEPS - 2), z: 35 + Math.random() * 195, ph: Math.random() * 6.28, sp: 0.5 + Math.random() * 0.7, c: PAL[i % PAL.length] });
      conf.seed(110); fw.a.length = 0;
    }
    const fountains = () => { for (let i = 0; i < 6; i++) jets.push({ col: 0.55 + (i * (COLS - 1.1)) / 5, life: 1 }); };
    function onBeat() {
      const d = nxDrop();
      conf.burst(viewW * (0.2 + Math.random() * 0.6), viewH * 0.14, d ? 45 : 12, d ? 210 : 100);
      if (d && beatCount % 4 === 0) { fw.launch(3); fountains(); }
      if (player.row - GOAL_ROW <= 8 && beatCount % 4 === 2) fw.launch(2);
      if (d && !lastDrop) { fw.launch(5); fountains(); conf.burst(viewW * 0.5, viewH * 0.2, 95, 280); showToast('✨ THE BOOK OPENS • MAGICAL DROP!', '#fbbf24'); }
      lastDrop = d;
    }
    function tick(now) {
      const dt = nxDt(hold, now);
      conf.update(dt, now); fw.update(dt);
      for (let i = jets.length - 1; i >= 0; i--) { jets[i].life -= dt * 1.35; if (jets[i].life <= 0) jets.splice(i, 1); }
    }

    function mainstage(now, beat) {
      const t = now * 0.001, drop = nxDrop(), sBack = GOAL_ROW - 2.3, sFront = GOAL_ROW, deckZ = 40;
      const coreColor = drop ? (currentSongSection === 'drop2' ? '#f43f5e' : '#fbbf24') : (currentSongSection === 'break' ? '#22d3ee' : '#fbbf24');
      nxPoly([nxQ(-3.2, sBack, deckZ), nxQ(COLS + 3.2, sBack, deckZ), nxQ(COLS + 3.2, sFront, deckZ), nxQ(-3.2, sFront, deckZ)]); ctx.fillStyle = '#0c081c'; ctx.fill();
      nxPoly([nxQ(-3.2, sFront, 0), nxQ(COLS + 3.2, sFront, 0), nxQ(COLS + 3.2, sFront, deckZ), nxQ(-3.2, sFront, deckZ)]); ctx.fillStyle = '#070512'; ctx.fill();
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const wfL = nxQ(COLS * 0.36, sFront, deckZ), wfR = nxQ(COLS * 0.64, sFront, deckZ), wfBL = nxQ(COLS * 0.34, sFront, 0), wfBR = nxQ(COLS * 0.66, sFront, 0);
      nxPoly([wfL, wfR, wfBR, wfBL]);
      const wg = ctx.createLinearGradient(0, wfL.y, 0, wfBL.y); wg.addColorStop(0, 'rgba(34,211,238,0.55)'); wg.addColorStop(0.6, 'rgba(168,85,247,0.25)'); wg.addColorStop(1, 'rgba(34,211,238,0.05)');
      ctx.fillStyle = wg; ctx.fill(); ctx.restore();
      for (const side of [-1, 1]) {
        const outerX = side < 0 ? -3.4 : COLS + 3.4, innerX = side < 0 ? -1.15 : COLS + 1.15;
        const bO = nxQ(outerX, sBack + 0.15, deckZ), bI = nxQ(innerX, sBack + 0.15, deckZ), tO = nxQ(outerX, sBack + 0.15, 295), tI = nxQ(innerX, sBack + 0.15, 330), spire = nxQ((outerX + innerX) * 0.5, sBack + 0.15, 395);
        nxPoly([spire, tI, bI, bO, tO]); ctx.fillStyle = '#120b26'; ctx.fill(); ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.4; ctx.stroke();
        const fT = nxQ(side < 0 ? -1.6 : COLS + 1.6, sBack + 0.35, 210), fB = nxQ(side < 0 ? -1.6 : COLS + 1.6, sBack + 0.35, deckZ);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(34,211,238,0.52)'; ctx.lineWidth = Math.max(2, 10 * fT.scale); nxLine(fT, fB); ctx.restore();
        const gP = nxQ(side < 0 ? -0.75 : COLS + 0.75, sBack + 0.55, deckZ), gs = gP.scale * 1.35;
        ctx.save(); ctx.translate(gP.x, gP.y); ctx.fillStyle = '#1e1438'; ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = Math.max(1.5, 2.2 * gs);
        ctx.beginPath(); ctx.roundRect(-10 * gs, -56 * gs, 20 * gs, 56 * gs, 5 * gs); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#22d3ee'; ctx.beginPath(); ctx.arc(0, -64 * gs, 8 * gs * (1 + beat * 0.12), 0, 6.2832); ctx.stroke(); ctx.restore();
      }
      const aL = nxQ(-1.5, sBack, deckZ), aR = nxQ(COLS + 1.5, sBack, deckZ), aT = nxQ(COLS * 0.5, sBack, 365);
      const midX = (aL.x + aR.x) * 0.5, midY = (aT.y + aL.y) * 0.52, aW = aR.x - aL.x, aH = aL.y - aT.y;
      ctx.save();
      const ag = ctx.createRadialGradient(midX, midY, 10, midX, midY, aW * 0.65);
      ag.addColorStop(0, drop ? 'rgba(244,63,94,0.35)' : 'rgba(251,191,36,0.28)'); ag.addColorStop(0.55, 'rgba(88,28,135,0.55)'); ag.addColorStop(1, 'rgba(10,7,22,0.92)');
      ctx.fillStyle = ag; ctx.beginPath(); ctx.moveTo(aL.x, aL.y); ctx.quadraticCurveTo(aL.x, aT.y, midX, aT.y); ctx.quadraticCurveTo(aR.x, aT.y, aR.x, aL.y); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3; ctx.stroke();
      const roseR = Math.min(aW * 0.34, aH * 0.36) * (1 + beat * 0.06);
      ctx.strokeStyle = 'rgba(251,191,36,0.55)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(midX, midY - aH * 0.06, roseR, 0, 6.2832); ctx.stroke();
      for (let p = 0; p < 12; p++) { const a = t * 0.35 + (p / 12) * Math.PI * 2; ctx.strokeStyle = p % 2 === 0 ? '#fbbf24' : '#22d3ee'; ctx.beginPath(); ctx.moveTo(midX, midY - aH * 0.06); ctx.lineTo(midX + Math.cos(a) * roseR, midY - aH * 0.06 + Math.sin(a) * roseR); ctx.stroke(); }
      const bookY = midY + aH * 0.04, bw = Math.max(24, aW * 0.22) * (1 + beat * 0.05), bh = Math.max(16, aH * 0.16) * (1 + beat * 0.05);
      ctx.fillStyle = '#fef3c7'; ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2;
      for (const s of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(midX, bookY - bh * 0.45); ctx.quadraticCurveTo(midX + s * bw * 0.55, bookY - bh * 0.7, midX + s * bw, bookY - bh * 0.35);
        ctx.lineTo(midX + s * bw, bookY + bh * 0.45); ctx.quadraticCurveTo(midX + s * bw * 0.5, bookY + bh * 0.2, midX, bookY + bh * 0.45); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = coreColor; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.ellipse(midX, bookY - bh * 0.55, bw * 1.18, bh * 0.36, Math.sin(t * 0.9) * 0.25, 0, 6.2832); ctx.stroke();
      ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#fef08a'; ctx.font = `900 ${Math.max(10, Math.round(aW * 0.055))}px system-ui`; ctx.textAlign = 'center';
      ctx.shadowColor = coreColor; ctx.shadowBlur = 16; ctx.fillText('TOMORROWLAND • THE BOOK OF WISDOM', midX, aT.y + aH * 0.14); ctx.shadowBlur = 0; ctx.restore();
      const djL = nxQ(COLS * 0.33, sBack + 0.85, deckZ), djR = nxQ(COLS * 0.67, sBack + 0.85, deckZ), djTL = nxQ(COLS * 0.33, sBack + 0.85, deckZ + 28), djTR = nxQ(COLS * 0.67, sBack + 0.85, deckZ + 28);
      nxPoly([djTL, djTR, djR, djL]); ctx.fillStyle = '#181034'; ctx.fill(); ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.2; ctx.stroke();
      if (djTL.scale > 0.24) { ctx.fillStyle = '#fff'; ctx.font = `900 ${Math.max(8, Math.round(11 * djTL.scale))}px system-ui`; ctx.textAlign = 'center'; ctx.fillText('✨ FRONT ROW • MAINSTAGE ✨', (djTL.x + djTR.x) * 0.5, djTL.y - 8 * djTL.scale); }
      jets.forEach((j, i) => {
        const jp = nxQ(j.col, sFront, deckZ), jh = (115 + (1 - j.life) * 85) * jp.scale;
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const g = ctx.createLinearGradient(jp.x, jp.y, jp.x, jp.y - jh); g.addColorStop(0, `rgba(251,191,36,${0.75 * j.life})`); g.addColorStop(0.5, `rgba(34,211,238,${0.65 * j.life})`); g.addColorStop(1, 'rgba(34,211,238,0)');
        ctx.strokeStyle = g; ctx.lineWidth = Math.max(2, 10 * jp.scale); ctx.lineCap = 'round'; nxLine(jp, { x: jp.x + Math.sin(t * 10 + i) * 12 * jp.scale, y: jp.y - jh }); ctx.restore();
      });
    }

    function drawBackground(now) {
      tick(now);
      const cfg = getActiveCamParams(), horizonY = viewH * cfg.horizonYRatio, t = now * 0.001, beat = pulseScale, drop = nxDrop();
      const sky = ctx.createLinearGradient(0, 0, 0, horizonY + viewH * 0.26);
      sky.addColorStop(0, '#04030c'); sky.addColorStop(0.55, drop ? '#2d0b4e' : '#120b2e'); sky.addColorStop(1, '#180d36'); ctx.fillStyle = sky; ctx.fillRect(0, 0, viewW, viewH);
      for (let i = 0; i < 65; i++) { ctx.globalAlpha = 0.25 + 0.7 * Math.abs(Math.sin(t * 1.7 + i)); ctx.fillStyle = i % 3 === 0 ? '#fbbf24' : (i % 4 === 0 ? '#22d3ee' : '#fff'); ctx.fillRect((i * 181.7) % viewW, (i * 73.3) % (horizonY * 1.15), i % 3 === 0 ? 2 : 1.2, i % 3 === 0 ? 2 : 1.2); }
      ctx.globalAlpha = 1;
      const rows0 = Math.max(GOAL_ROW - 2, Math.floor(cameraRow - cfg.visibleDepthRows)), rows1 = Math.min(START_ROW + 2, Math.ceil(cameraRow + 2.4));
      const scan = rows0 + ((t * 8) % Math.max(1, rows1 - rows0 + 1));
      const fl = nxFloor({
        side: '#090616', goal: `rgba(251,191,36,${0.48 + beat * 0.3})`, goalLine: '#fef08a', grid: 'rgba(251,191,36,0.17)', rail: drop ? '#f43f5e' : '#fbbf24',
        slip: 'rgba(34,211,238,0.35)', sticky: 'rgba(168,85,247,0.32)', labelCol: '#fde68a', label: m => `✦ KINGDOM SECTOR ${m}m`,
        tile: (r, c, ch) => { const wave = Math.max(0, 1 - Math.abs(r - scan) / 1.8) * 32, glow = beat * (drop ? 26 : 15); return `rgb(${((ch ? 22 : 14) + glow + (drop ? wave * 0.5 : 0)) | 0},${((ch ? 15 : 10) + glow * 0.65 + wave * 0.4) | 0},${((ch ? 46 : 32) + glow * 0.5 + wave) | 0})`; }
      });
      mainstage(now, beat);
      nxSideCrowd(now, [-3.3, -2.2, -1.15, -0.5, COLS + 0.5, COLS + 1.15, COLS + 2.2, COLS + 3.3], fl.minRow, fl.maxRow, PAL, beat);
    }
    function drawFront(now) {
      const t = now * 0.001, drop = nxDrop();
      nxLasers(now, drop ? ['#fbbf24', '#f43f5e', '#22d3ee', '#a855f7'] : ['#fbbf24', '#22d3ee', '#a855f7', '#38bdf8'], 16, 255, 0.13, 0.58, drop ? 1.55 : 0.95);
      bfly.forEach(b => {
        const p = nxQ(b.col + Math.sin(t * b.sp + b.ph) * 0.55, b.row, b.z + Math.cos(t * 1.3 + b.ph) * 14);
        if (p.scale < 0.2 || p.y < 0 || p.y > viewH) return;
        const flap = Math.max(0.2, Math.abs(Math.cos(t * 12 + b.ph))), w = 7 * p.scale * flap, h = 6 * p.scale;
        ctx.fillStyle = b.c; ctx.beginPath(); ctx.ellipse(p.x - w * 0.6, p.y, w, h, -0.3, 0, 6.2832); ctx.ellipse(p.x + w * 0.6, p.y, w, h, 0.3, 0, 6.2832); ctx.fill();
      });
      ctx.save(); fw.draw(); ctx.restore();
      conf.draw();
    }
    return { reset, onBeat, drawBackground, drawFront };
  });
  registerStage('tomorrowland', () => ({ drawBackground: (now) => TomorrowFX.drawBackground(now), drawFront: (now) => TomorrowFX.drawFront(now), onBeat: () => TomorrowFX.onBeat(), reset: () => TomorrowFX.reset() }));

  /* ===== EDC LAS VEGAS — KINETIC FIELD HOLO =====
     Traído de RAVE OF THE CIRCLE - EDC Las Vegas HOLO Edition.html: Búho Cinético con alas LED, pantalla HOLO,
     catedrales laterales, nortias gigantes, sólidos wireframe, láseres, lanzallamas y fuegos artificiales. */
  const EdcFX = lazyModule(function () {
    const PAL = ['#00f5ff', '#ff007f', '#fee440', '#9b5de5', '#4ade80'];
    const fw = nxFireworks(PAL);
    let motes = [], hold = { lastT: 0 }, lastDrop = false;
    const PHI = (1 + Math.sqrt(5)) / 2;
    const ICO_V = (() => { const v = []; [-1, 1].forEach(a => [-PHI, PHI].forEach(b => v.push([0, a, b], [a, b, 0], [b, 0, a]))); return v; })();
    const ICO_E = (() => { const e = []; for (let i = 0; i < ICO_V.length; i++) for (let j = i + 1; j < ICO_V.length; j++) { const d = Math.hypot(ICO_V[i][0] - ICO_V[j][0], ICO_V[i][1] - ICO_V[j][1], ICO_V[i][2] - ICO_V[j][2]); if (Math.abs(d - 2) < 0.02) e.push([i, j]); } return e; })();

    function reset() {
      hold.lastT = 0; lastDrop = false; fw.a.length = 0; motes = [];
      for (let i = 0; i < 85; i++) motes.push({ c: -1.5 + Math.random() * (COLS + 3), r: GOAL_ROW - 2 + Math.random() * 44, z: 15 + Math.random() * 340, size: 1.4 + Math.random() * 2.4, col: i % 3 === 0 ? '#00f5ff' : (i % 3 === 1 ? '#ff007f' : '#fee440'), ph: Math.random() * 6.28 });
    }
    function onBeat() {
      const d = nxDrop();
      if (d && beatCount % 4 === 0) fw.launch(3);
      if (d && !lastDrop) { fw.launch(5); showToast('🔥 DROP ACTIVADO • KINETIC OWL AWAKENS!', '#ff007f'); }
      lastDrop = d;
    }

    function wire(cc, rr, zz, radius, rotY, rotX, color) {
      const cy = Math.cos(rotY), sy = Math.sin(rotY), cx = Math.cos(rotX), sx = Math.sin(rotX), zc = Math.max(120, viewW * 0.14);
      const pts = ICO_V.map(([x, y, z]) => { const X = x * cy + z * sy; let Z = -x * sy + z * cy; const Y = y * cx - Z * sx; Z = y * sx + Z * cx; return nxQ(cc + (X * radius) / zc, rr + (Z * radius) / (zc * 0.7), zz + Y * radius); });
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = color; ctx.lineWidth = Math.max(1, 1.5 * pts[0].scale);
      ICO_E.forEach(([i, j]) => nxLine(pts[i], pts[j])); ctx.fillStyle = '#fff';
      pts.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1, 2.1 * p.scale), 0, 6.2832); ctx.fill(); }); ctx.restore();
    }
    function ferris(x, y, r, t, beat) {
      ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-r * 0.55, r * 1.15); ctx.lineTo(0, 0); ctx.lineTo(r * 0.55, r * 1.15); ctx.stroke();
      const cols = ['#00f5ff', '#ff007f', '#fee440'];
      [1, 0.72].forEach((k, idx) => { ctx.strokeStyle = cols[idx]; ctx.lineWidth = idx === 0 ? 2.6 : 1.5; ctx.shadowColor = cols[idx]; ctx.shadowBlur = 12 + beat * 8; ctx.beginPath(); ctx.arc(0, 0, r * k, 0, 6.2832); ctx.stroke(); });
      ctx.shadowBlur = 0;
      for (let i = 0; i < 16; i++) { const a = t * 0.28 + (i / 16) * Math.PI * 2, gx = Math.cos(a) * r, gy = Math.sin(a) * r; ctx.strokeStyle = 'rgba(0,245,255,0.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(gx, gy); ctx.stroke(); ctx.fillStyle = cols[i % 3]; ctx.beginPath(); ctx.arc(gx, gy, 3.2, 0, 6.2832); ctx.fill(); }
      ctx.restore();
    }

    function stageDraw(now, beat) {
      const t = now * 0.001, drop = nxDrop(), sBack = GOAL_ROW - 2.2, sFront = GOAL_ROW, deckZ = 38;
      nxPoly([nxQ(-2.8, sBack, deckZ), nxQ(COLS + 2.8, sBack, deckZ), nxQ(COLS + 2.8, sFront, deckZ), nxQ(-2.8, sFront, deckZ)]); ctx.fillStyle = '#070b1a'; ctx.fill();
      nxPoly([nxQ(-2.8, sFront, 0), nxQ(COLS + 2.8, sFront, 0), nxQ(COLS + 2.8, sFront, deckZ), nxQ(-2.8, sFront, deckZ)]); ctx.fillStyle = '#03050c'; ctx.fill();
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = drop ? '#ff007f' : '#00f5ff'; ctx.lineWidth = 3; nxLine(nxQ(-2.8, sFront, deckZ), nxQ(COLS + 2.8, sFront, deckZ)); ctx.restore();
      for (const side of [-1, 1]) {
        const cO = side < 0 ? -3.2 : COLS + 1.1, cI = side < 0 ? -1.1 : COLS + 3.2;
        const wBL = nxQ(cO, sBack + 0.2, deckZ), wBR = nxQ(cI, sBack + 0.2, deckZ), wTL = nxQ(cO, sBack + 0.2, 290), wTR = nxQ(cI, sBack + 0.2, 290), spire = nxQ((cO + cI) * 0.5, sBack + 0.2, 365);
        nxPoly([spire, wTR, wBR, wBL, wTL]); ctx.fillStyle = '#060a18'; ctx.fill(); ctx.strokeStyle = side < 0 ? '#00f5ff' : '#ff007f'; ctx.lineWidth = 2; ctx.stroke();
        const pBL = nxQ(side < 0 ? -2.85 : COLS + 1.35, sBack + 0.22, deckZ + 12), pBR = nxQ(side < 0 ? -1.35 : COLS + 2.85, sBack + 0.22, deckZ + 12), pTL = nxQ(side < 0 ? -2.85 : COLS + 1.35, sBack + 0.22, 265), pTR = nxQ(side < 0 ? -1.35 : COLS + 2.85, sBack + 0.22, 265);
        nxPoly([pTL, pTR, pBR, pBL]); ctx.fillStyle = '#02040c'; ctx.fill();
        ctx.save(); nxPoly([pTL, pTR, pBR, pBL]); ctx.clip();
        const pw = Math.abs(pBR.x - pBL.x), ph = Math.abs(pBL.y - pTL.y), sx = Math.min(pBL.x, pBR.x);
        for (let b = 0; b < 8; b++) { const bh = ph * (0.2 + 0.72 * Math.abs(Math.sin(t * 4.5 + b * 0.8 + side))) * (0.65 + beat * 0.4); ctx.fillStyle = b % 2 === 0 ? 'rgba(0,245,255,0.5)' : 'rgba(255,0,127,0.48)'; ctx.fillRect(sx + (pw / 8) * b + 1, pBL.y - bh, pw / 8 - 2, bh); }
        ctx.restore();
      }
      const sBL = nxQ(-0.75, sBack, deckZ + 6), sBR = nxQ(COLS + 0.75, sBack, deckZ + 6), sTL = nxQ(-0.75, sBack, 365), sTR = nxQ(COLS + 0.75, sBack, 365);
      const scx = (sBL.x + sBR.x) * 0.5, scy = (sTL.y + sBL.y) * 0.5, scW = sBR.x - sBL.x, scH = sBL.y - sTL.y;
      nxPoly([sTL, sTR, sBR, sBL]);
      const sg = ctx.createRadialGradient(scx, scy, 12, scx, scy, scW * 0.85);
      sg.addColorStop(0, drop ? `rgba(255,0,127,${0.38 + beat * 0.25})` : `rgba(0,245,255,${0.32 + beat * 0.22})`); sg.addColorStop(0.55, 'rgba(16,24,64,0.86)'); sg.addColorStop(1, 'rgba(2,4,14,0.96)');
      ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = '#00f5ff'; ctx.lineWidth = 2.6; ctx.stroke();
      ctx.save(); nxPoly([sTL, sTR, sBR, sBL]); ctx.clip();
      ctx.strokeStyle = 'rgba(0,245,255,0.18)'; ctx.lineWidth = 1;
      for (let gx = sTL.x; gx <= sTR.x; gx += Math.max(10, scW / 16)) nxLine({ x: gx, y: sTL.y }, { x: gx, y: sBL.y });
      for (let gy = sTL.y; gy <= sBL.y; gy += Math.max(10, scH / 10)) nxLine({ x: sTL.x, y: gy }, { x: sTR.x, y: gy });
      const orbR = Math.min(scW, scH) * (0.34 + beat * 0.05); ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.5;
      for (let lat = -2; lat <= 2; lat++) { const ry = scy + lat * orbR * 0.34, rx = Math.sqrt(Math.max(0, orbR * orbR - (lat * orbR * 0.34) ** 2)); ctx.beginPath(); ctx.ellipse(scx, ry, rx, rx * 0.26, 0, 0, 6.2832); ctx.stroke(); }
      for (let lon = 0; lon < 4; lon++) { const ang = t * 1.1 + (lon * Math.PI) / 4; ctx.beginPath(); ctx.ellipse(scx, scy, Math.abs(Math.cos(ang)) * orbR, orbR, 0, 0, 6.2832); ctx.stroke(); }
      ctx.save(); ctx.translate(scx, scy); ctx.rotate(Math.sin(t * 0.65) * 0.4); ctx.strokeStyle = '#ff007f'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(0, 0, orbR * 1.55, orbR * 0.36, 0, 0, 6.2832); ctx.stroke(); ctx.restore();
      ctx.fillStyle = 'rgba(0,245,255,0.08)'; for (let y = sTL.y; y < sBL.y; y += 4) ctx.fillRect(sTL.x, y, scW, 1);
      ctx.fillStyle = '#fff'; ctx.font = `900 ${Math.max(10, Math.round(scW * 0.068))}px system-ui`; ctx.textAlign = 'center'; ctx.shadowColor = '#00f5ff'; ctx.shadowBlur = 16;
      ctx.fillText('EDC LAS VEGAS • KINETIC FIELD HOLO', scx, sTL.y + scH * 0.14); ctx.shadowBlur = 0; ctx.restore();
      // Búho Cinético
      const ow = nxQ(COLS * 0.5, sBack + 0.15, 195), os = ow.scale, spread = (drop ? 1.15 : 0.88) + beat * 0.16 + Math.sin(t * 2.2) * 0.06;
      ctx.save(); ctx.translate(ow.x, ow.y);
      for (const side of [-1, 1]) for (let f = 0; f < 8; f++) {
        const fr = f / 7, ang = side * (0.28 + fr * 1.08) * spread, len = (135 + (1 - Math.abs(fr - 0.35)) * 95) * os, wx = Math.sin(ang) * len, wy = -Math.cos(ang) * len * 0.55 + fr * 38 * os;
        ctx.strokeStyle = f % 2 === 0 ? '#00f5ff' : (drop ? '#ff007f' : '#fee440'); ctx.lineWidth = Math.max(2, (7 - f * 0.5) * os); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(side * 24 * os, 10 * os); ctx.quadraticCurveTo(wx * 0.55, wy - 25 * os, wx, wy); ctx.stroke();
      }
      ctx.fillStyle = '#070b1a'; ctx.strokeStyle = '#fee440'; ctx.lineWidth = Math.max(2, 3 * os);
      ctx.beginPath(); ctx.moveTo(0, -68 * os); ctx.lineTo(54 * os, -28 * os); ctx.lineTo(38 * os, 68 * os); ctx.lineTo(0, 86 * os); ctx.lineTo(-38 * os, 68 * os); ctx.lineTo(-54 * os, -28 * os); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#00f5ff'; ctx.lineWidth = Math.max(2, 3.5 * os);
      ctx.beginPath(); ctx.moveTo(-44 * os, -46 * os); ctx.lineTo(-14 * os, -22 * os); ctx.lineTo(0, -34 * os); ctx.lineTo(14 * os, -22 * os); ctx.lineTo(44 * os, -46 * os); ctx.stroke();
      const lookX = ((player.visualX - 3) / 3) * 6 * os;
      for (const side of [-1, 1]) {
        const ex = side * 22 * os, ey = -14 * os, er = 15 * os * (1 + beat * 0.08);
        ctx.fillStyle = '#02040a'; ctx.strokeStyle = drop ? '#ff007f' : '#fee440'; ctx.lineWidth = Math.max(1.5, 2.5 * os); ctx.beginPath(); ctx.arc(ex, ey, er, 0, 6.2832); ctx.fill(); ctx.stroke();
        ctx.fillStyle = drop ? '#ff007f' : '#00f5ff'; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(ex + lookX, ey, er * 0.55, 0, 6.2832); ctx.fill(); ctx.shadowBlur = 0;
      }
      ctx.fillStyle = '#fee440'; ctx.beginPath(); ctx.moveTo(-7 * os, -2 * os); ctx.lineTo(7 * os, -2 * os); ctx.lineTo(0, 14 * os); ctx.closePath(); ctx.fill(); ctx.restore();
      const djL = nxQ(COLS * 0.34, sBack + 0.85, deckZ), djR = nxQ(COLS * 0.66, sBack + 0.85, deckZ), djTL = nxQ(COLS * 0.34, sBack + 0.85, deckZ + 28), djTR = nxQ(COLS * 0.66, sBack + 0.85, deckZ + 28);
      nxPoly([djTL, djTR, djR, djL]); ctx.fillStyle = '#0c1633'; ctx.fill(); ctx.strokeStyle = '#00f5ff'; ctx.lineWidth = 2; ctx.stroke();
      if (djTL.scale > 0.25) { ctx.fillStyle = '#fff'; ctx.font = `900 ${Math.max(8, Math.round(11 * djTL.scale))}px system-ui`; ctx.textAlign = 'center'; ctx.fillText('⚡ FRONT ROW • KINETIC FIELD ⚡', (djTL.x + djTR.x) * 0.5, djTL.y - 8 * djTL.scale); }
      if (drop && beat > 0.15) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        for (let k = 0; k < 6; k++) {
          const p = nxQ(0.6 + (k * (COLS - 1.2)) / 5, sFront, deckZ), fh = (65 + beat * 95) * p.scale, gr = ctx.createRadialGradient(p.x, p.y - fh * 0.3, 2, p.x, p.y - fh * 0.5, fh * 0.7);
          gr.addColorStop(0, 'rgba(255,255,220,0.95)'); gr.addColorStop(0.45, 'rgba(255,140,0,0.75)'); gr.addColorStop(1, 'rgba(255,0,80,0)'); ctx.fillStyle = gr;
          ctx.beginPath(); ctx.ellipse(p.x, p.y - fh * 0.5, 16 * p.scale, fh * 0.65, 0, 0, 6.2832); ctx.fill();
        }
        ctx.restore();
      }
    }

    function drawBackground(now) {
      const dt = nxDt(hold, now); fw.update(dt);
      const cfg = getActiveCamParams(), horizonY = viewH * cfg.horizonYRatio, t = now * 0.001, beat = pulseScale, drop = nxDrop();
      const sky = ctx.createLinearGradient(0, 0, 0, horizonY + viewH * 0.25);
      sky.addColorStop(0, '#010208'); sky.addColorStop(0.5, drop ? '#1c0636' : '#07112e'); sky.addColorStop(1, '#09061c'); ctx.fillStyle = sky; ctx.fillRect(0, 0, viewW, viewH);
      for (let i = 0; i < 70; i++) { ctx.globalAlpha = 0.25 + 0.7 * Math.abs(Math.sin(t * 1.6 + i)); ctx.fillStyle = i % 4 === 0 ? '#00f5ff' : (i % 5 === 0 ? '#fee440' : '#fff'); ctx.fillRect((i * 197.3) % viewW, (i * 79.1) % (horizonY * 1.15), i % 3 === 0 ? 2 : 1.2, i % 3 === 0 ? 2 : 1.2); }
      ctx.globalAlpha = 1;
      ferris(viewW * 0.84, horizonY + 10, Math.min(viewW, viewH) * 0.13, t, beat); ferris(viewW * 0.15, horizonY + 18, Math.min(viewW, viewH) * 0.09, -t * 0.8, beat);
      const r0 = Math.max(GOAL_ROW - 2, Math.floor(cameraRow - cfg.visibleDepthRows)), r1 = Math.min(START_ROW + 2, Math.ceil(cameraRow + 2.4)), scan = r0 + ((t * 8) % Math.max(1, r1 - r0 + 1));
      const fl = nxFloor({
        side: '#040712', goal: `rgba(0,245,255,${0.48 + beat * 0.3})`, goalLine: '#fee440', grid: 'rgba(0,245,255,0.16)', rail: drop ? '#ff007f' : '#00f5ff',
        slip: 'rgba(56,189,248,0.35)', sticky: 'rgba(163,230,53,0.32)', labelCol: '#00f5ff', label: m => `▲ KINETIC SECTOR ${m}m`,
        tile: (r, c, ch) => { const base = ch ? 18 : 11, wave = Math.max(0, 1 - Math.abs(r - scan) / 1.8) * 36, glow = beat * (drop ? 28 : 16); return `rgb(${(base + (drop ? glow * 0.7 : 0)) | 0},${(base + 12 + glow * 0.6 + wave) | 0},${(base + 34 + glow + wave) | 0})`; }
      });
      stageDraw(now, beat);
      wire(0.7, GOAL_ROW + 3, 165, 42, t * 0.9, 0.5, '#00f5ff'); wire(COLS - 0.7, GOAL_ROW + 3, 165, 42, -t * 0.9, 0.5, '#ff007f');
      for (let r = Math.ceil(fl.minRow / 8) * 8; r <= fl.maxRow; r += 8) { if (r < GOAL_ROW + 5) continue; const sd = (r / 8) % 2 === 0 ? -0.65 : COLS + 0.65; wire(sd, r, 105 + Math.sin(t * 2 + r) * 18, 22, t * 1.2 + r, t * 0.7, sd < 0 ? '#00f5ff' : '#fee440'); }
      nxSideCrowd(now, [-3.4, -2.3, -1.2, -0.55, COLS + 0.55, COLS + 1.2, COLS + 2.3, COLS + 3.4], fl.minRow, fl.maxRow, PAL, beat);
    }
    function drawFront(now) {
      const t = now * 0.001, beat = pulseScale, drop = nxDrop();
      nxLasers(now, drop ? ['#ff007f', '#00f5ff', '#fee440', '#9b5de5'] : ['#00f5ff', '#38bdf8', '#9b5de5', '#ff007f'], 18, 240, 0.14, 0.62, drop ? 1.65 : 1.05);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      motes.forEach(m => { const p = nxQ(m.c + Math.sin(t + m.ph) * 0.25, m.r, m.z); if (p.scale < 0.18 || p.y < 0 || p.y > viewH) return; ctx.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(t * 2.2 + m.ph)); ctx.fillStyle = m.col; ctx.beginPath(); ctx.arc(p.x, p.y, m.size * p.scale + 0.6, 0, 6.2832); ctx.fill(); });
      fw.draw(); ctx.restore();
      if (drop && beat > 0.35) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const e = ctx.createRadialGradient(viewW * 0.5, viewH * 0.5, viewW * 0.25, viewW * 0.5, viewH * 0.5, viewW * 0.72); e.addColorStop(0, 'rgba(0,0,0,0)'); e.addColorStop(1, `rgba(255,0,127,${0.18 * Math.min(1, beat)})`); ctx.fillStyle = e; ctx.fillRect(0, 0, viewW, viewH); ctx.restore(); }
    }
    return { reset, onBeat, drawBackground, drawFront };
  });
  registerStage('edc', () => ({ drawBackground: (now) => EdcFX.drawBackground(now), drawFront: (now) => EdcFX.drawFront(now), onBeat: () => EdcFX.onBeat(), reset: () => EdcFX.reset() }));

  /* ===== ANYMA — CHAINED MAN (ÆDEN 2026) =====
     Traído de ANYMA_-_CHAINED_MAN.html (126 BPM): humanoide biomecánico articulado dentro de la pantalla LED monumental, anillo-portal,
     columnas monolíticas, láseres desde manos y visor, onda de energía y chorros de fuego. 4 fases según el progreso del mapa:
     I AWAKENING (0%) · II IGNITION (25%) · III LASERS (52%) · FINALE ÆDEN (75%). */
  const ChainedManFX = lazyModule(function () {
    const AMBER = '#ff9a2e', CYAN = '#22d3ee', CRIMSON = '#dc2626';
    const PHASES = [{ s: 0, l: 'PHASE I: AWAKENING' }, { s: 0.25, l: 'PHASE II: IGNITION' }, { s: 0.52, l: 'PHASE III: LASERS' }, { s: 0.75, l: 'FINALE: ÆDEN' }];
    let phase = 0, pyro = 0, laser = 0, wave = 0, fog = [], sparks = [], hold = { lastT: 0 }, started = false;
    const progress = () => nxClamp(1 - (player.row - GOAL_ROW) / LEVEL_STEPS);
    const phaseOf = (p) => { let k = 0; PHASES.forEach((x, i) => { if (p >= x.s) k = i; }); return k; };
    function reset() {
      phase = 0; pyro = 0; laser = 0; wave = 0; hold.lastT = 0; started = false; fog = []; sparks = [];
      for (let i = 0; i < 40; i++) fog.push({ col: -2.5 + nxHash(i * 1.3) * (COLS + 5), row: GOAL_ROW + nxHash(i * 2.9) * LEVEL_STEPS, z: nxHash(i * 4.7) * 190, size: 28 + nxHash(i * 5.9) * 90, a: 0.03 + nxHash(i * 3.1) * 0.09, ph: nxHash(i * 8.3) * 6.28 });
      for (let i = 0; i < 36; i++) sparks.push({ nx: (nxHash(i * 1.7) - 0.5) * 2, ny: nxHash(i * 2.9), sp: 0.04 + nxHash(i * 3.3) * 0.12, size: 1 + nxHash(i * 4.1) * 2.4, a: 0.3 + nxHash(i * 5.7) * 0.6, cyan: i % 3 === 0 });
    }
    function onBeat() {
      const np = phaseOf(progress());
      if (np !== phase) { phase = np; pyro = 1; laser = 1; wave = 8; if (started) showToast(PHASES[phase].l, phase === 0 ? CYAN : AMBER); }
      else if (phase >= 1 && beatCount % 4 === 0) { pyro = 0.72; wave = 8; }
      started = true;
    }
    function tick(now) {
      const dt = nxDt(hold, now);
      pyro = Math.max(0, pyro - dt * 2.2); laser = Math.max(0, laser - dt * 1.9);
      if (wave > 0) { wave += dt * 420; if (wave > 520) wave = 0; }
    }
    function pose(t, ph, beat) {
      const p = { breathY: Math.sin(t * 2.4) * 0.04 + beat * 0.025, headTilt: Math.sin(t * 1.1) * 0.08, armL: 0.18, armR: 0.18, elL: 0.35, elR: 0.35, chest: 0, core: 0.25 + beat * 0.35, visor: 0.65 + beat * 0.35, leg: 0.22 };
      if (ph === 0) { const w = (Math.sin(t * 1.2) + 1) * 0.5; p.armL = p.armR = 0.22 + w * 0.25; p.elL = p.elR = 0.45 - w * 0.12; p.chest = 0.1 + w * 0.15; p.core = 0.3 + beat * 0.3; }
      else if (ph === 1) { const sw = Math.sin(t * 2.1); p.armL = 0.85 + Math.abs(sw) * 0.35 + beat * 0.15; p.armR = 0.85 + Math.abs(Math.cos(t * 2.1)) * 0.35 + beat * 0.15; p.elL = p.elR = 0.25; p.chest = 0.55 + beat * 0.35; p.core = 0.75 + beat * 0.4; }
      else if (ph === 2) { const w = Math.sin(t * 3.1); p.armL = 0.95 + w * 0.28 + beat * 0.12; p.armR = 0.95 - w * 0.28 + beat * 0.12; p.elL = p.elR = 0.12; p.chest = 0.85 + beat * 0.2; p.core = 0.95 + beat * 0.45; p.leg = 0.3; }
      else { const sl = Math.sin(t * 4.2); p.armL = 1.15 + sl * 0.22 + beat * 0.22; p.armR = 1.15 - sl * 0.22 + beat * 0.22; p.elL = p.elR = 0.08; p.chest = 1; p.core = 1.25 + beat * 0.5; p.visor = 1.3; p.leg = 0.34; p.breathY += beat * 0.05; }
      return p;
    }
    function seg(x1, y1, x2, y2, th, fill, stroke, glow) {
      const len = Math.hypot(x2 - x1, y2 - y1); ctx.save(); ctx.translate(x1, y1); ctx.rotate(Math.atan2(y2 - y1, x2 - x1)); if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = 12; }
      ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = Math.max(1, th * 0.09); ctx.beginPath(); ctx.rect(0, -th * 0.5, len, th); ctx.fill(); ctx.stroke(); ctx.restore();
    }
    function joint(x, y, r, c) { ctx.save(); ctx.shadowColor = c; ctx.shadowBlur = 14; ctx.fillStyle = '#070a10'; ctx.strokeStyle = c; ctx.lineWidth = Math.max(1.2, r * 0.28); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, r * 0.38, 0, 6.2832); ctx.fill(); ctx.restore(); }
    function humanoid(t, cx, baseY, S) {
      const beat = pulseScale, ph = phase, po = pose(t, ph, beat), acc = ph === 0 ? CYAN : ph === 1 ? AMBER : ph === 2 ? '#38e8ff' : (Math.floor(t * 6) % 2 === 0 ? AMBER : CYAN), sec = ph >= 1 ? CRIMSON : CYAN;
      const hipY = baseY - S * (0.40 - po.breathY * 0.15), torsoH = S * 0.34, shY = hipY - torsoH, shW = S * 0.22, hipW = S * 0.11, headY = shY - S * 0.125, uA = S * 0.22, fA = S * 0.21;
      const lS = { x: cx - shW, y: shY }, rS = { x: cx + shW, y: shY }, a1 = Math.PI * 0.65 + po.armL * 0.92, lE = { x: lS.x + Math.cos(a1) * uA, y: lS.y - Math.sin(a1) * uA }, a2 = a1 - po.elL * 0.85, lH = { x: lE.x + Math.cos(a2) * fA, y: lE.y - Math.sin(a2) * fA };
      const b1 = Math.PI * 0.35 - po.armR * 0.92, rE = { x: rS.x + Math.cos(b1) * uA, y: rS.y - Math.sin(b1) * uA }, b2 = b1 + po.elR * 0.85, rH = { x: rE.x + Math.cos(b2) * fA, y: rE.y - Math.sin(b2) * fA };
      const lHip = { x: cx - hipW, y: hipY }, rHip = { x: cx + hipW, y: hipY }, lK = { x: cx - S * (0.14 + po.leg * 0.12), y: hipY + S * 0.20 }, rK = { x: cx + S * (0.14 + po.leg * 0.12), y: hipY + S * 0.20 }, lF = { x: cx - S * (0.16 + po.leg * 0.22), y: baseY }, rF = { x: cx + S * (0.16 + po.leg * 0.22), y: baseY };
      if (ph >= 1 || laser > 0.05) {
        ctx.save(); ctx.globalCompositeOperation = 'screen'; const la = (0.28 + beat * 0.35 + laser * 0.45) * 0.92;
        const beam = (ox, oy, tx, ty, c, w) => { const g = ctx.createLinearGradient(ox, oy, tx, ty); g.addColorStop(0, '#fff'); g.addColorStop(0.22, c); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.strokeStyle = g; ctx.lineWidth = w; ctx.globalAlpha = la; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(tx, ty); ctx.stroke(); };
        const swL = Math.sin(t * 2.1) * viewW * 0.34, swR = Math.cos(t * 2.1) * viewW * 0.34;
        beam(lH.x, lH.y, viewW * 0.22 + swL, viewH, acc, 4 + beat * 5); beam(rH.x, rH.y, viewW * 0.78 - swR, viewH, acc, 4 + beat * 5);
        if (ph >= 2) { beam(cx, headY, cx + Math.sin(t * 3.4) * viewW * 0.48, viewH * 0.85, CYAN, 2.5 + beat * 4); beam(cx, shY + torsoH * 0.42, cx + Math.cos(t * 2.7) * viewW * 0.42, viewH, AMBER, 5 + beat * 6); }
        ctx.restore();
      }
      if (wave > 2) { ctx.save(); ctx.strokeStyle = acc; ctx.globalAlpha = Math.max(0, 1 - wave / (S * 2.4)); ctx.lineWidth = 3 + beat * 4; ctx.beginPath(); ctx.arc(cx, shY + torsoH * 0.38, wave, 0, 6.2832); ctx.stroke(); ctx.restore(); }
      seg(lHip.x, lHip.y, lK.x, lK.y, S * 0.082, '#0a0d13', acc, sec); seg(lK.x, lK.y, lF.x, lF.y, S * 0.068, '#080b10', '#cbd5e1', null);
      seg(rHip.x, rHip.y, rK.x, rK.y, S * 0.082, '#0a0d13', acc, sec); seg(rK.x, rK.y, rF.x, rF.y, S * 0.068, '#080b10', '#cbd5e1', null);
      ctx.save(); ctx.fillStyle = '#0b0e14'; ctx.strokeStyle = acc; ctx.lineWidth = Math.max(1.4, S * 0.008); ctx.shadowColor = acc; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.moveTo(cx - hipW * 1.15, hipY - S * 0.05); ctx.lineTo(cx + hipW * 1.15, hipY - S * 0.05); ctx.lineTo(cx + hipW * 0.75, hipY + S * 0.07); ctx.lineTo(cx - hipW * 0.75, hipY + S * 0.07); ctx.closePath(); ctx.fill(); ctx.stroke();
      const po2 = po.chest * S * 0.045;
      ctx.beginPath(); ctx.moveTo(cx - po2 - S * 0.02, shY + S * 0.02); ctx.lineTo(cx - shW * 0.95 - po2, shY + S * 0.01); ctx.lineTo(cx - hipW * 1.05 - po2 * 0.5, hipY - S * 0.06); ctx.lineTo(cx - po2 - S * 0.02, hipY - S * 0.06); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + po2 + S * 0.02, shY + S * 0.02); ctx.lineTo(cx + shW * 0.95 + po2, shY + S * 0.01); ctx.lineTo(cx + hipW * 1.05 + po2 * 0.5, hipY - S * 0.06); ctx.lineTo(cx + po2 + S * 0.02, hipY - S * 0.06); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = Math.max(1, S * 0.005);
      for (let i = 0; i < 3; i++) { const ry = shY + torsoH * (0.58 + i * 0.11), rw = S * (0.11 - i * 0.015); ctx.beginPath(); ctx.moveTo(cx - rw - po2 * 0.5, ry); ctx.lineTo(cx + rw + po2 * 0.5, ry); ctx.stroke(); }
      ctx.restore();
      const cY = shY + torsoH * 0.36, cR = S * (0.048 + po.core * 0.026), cg = ctx.createRadialGradient(cx, cY, 2, cx, cY, cR * 2.1); cg.addColorStop(0, '#fff'); cg.addColorStop(0.32, acc); cg.addColorStop(0.7, sec); cg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cY, cR * 2.1, 0, 6.2832); ctx.fill();
      seg(lS.x, lS.y, lE.x, lE.y, S * 0.066, '#0b0e14', '#e2e8f0', acc); seg(lE.x, lE.y, lH.x, lH.y, S * 0.052, '#080b10', acc, acc);
      seg(rS.x, rS.y, rE.x, rE.y, S * 0.066, '#0b0e14', '#e2e8f0', acc); seg(rE.x, rE.y, rH.x, rH.y, S * 0.052, '#080b10', acc, acc);
      joint(lS.x, lS.y, S * 0.044, acc); joint(rS.x, rS.y, S * 0.044, acc); joint(lE.x, lE.y, S * 0.032, acc); joint(rE.x, rE.y, S * 0.032, acc); joint(lK.x, lK.y, S * 0.036, acc); joint(rK.x, rK.y, S * 0.036, acc);
      [lH, rH].forEach(h => { ctx.save(); ctx.shadowColor = acc; ctx.shadowBlur = 22; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(h.x, h.y, S * (0.028 + beat * 0.015), 0, 6.2832); ctx.fill(); ctx.restore(); });
      ctx.save(); ctx.translate(cx, headY); ctx.rotate(po.headTilt); ctx.fillStyle = '#090c12'; ctx.fillRect(-S * 0.032, S * 0.04, S * 0.064, S * 0.08);
      ctx.shadowColor = acc; ctx.shadowBlur = 16; ctx.fillStyle = '#0a0e16'; ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = Math.max(1.4, S * 0.008); ctx.beginPath(); ctx.ellipse(0, 0, S * 0.068, S * 0.092, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
      ctx.fillStyle = acc; ctx.shadowBlur = 18 * po.visor; ctx.fillRect(-S * 0.048, -S * 0.016, S * 0.096, S * 0.024); ctx.restore();
    }

    function drawBackground(now) {
      tick(now);
      const cfg = getActiveCamParams(), W = viewW, H = viewH, hz = H * cfg.horizonYRatio, t = now * 0.001, beat = pulseScale, prog = progress(), ph = phase;
      const sky = ctx.createLinearGradient(0, 0, 0, hz + 30); sky.addColorStop(0, '#020204'); sky.addColorStop(0.55, ph >= 1 ? '#140808' : '#050a12'); sky.addColorStop(1, ph >= 1 ? '#36130b' : '#0b2234'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
      const refC = ph === 0 ? 'rgba(34,211,238,' : 'rgba(255,138,43,';
      const fl = nxFloor({
        side: '#020204', goal: `${refC}${0.5 + beat * 0.3})`, goalLine: '#fff', grid: `${refC}0.20)`, rail: ph === 0 ? CYAN : AMBER, slip: 'rgba(34,211,238,0.30)', sticky: 'rgba(255,154,46,0.30)', labelCol: ph === 0 ? CYAN : AMBER, label: m => `▲ ÆDEN ${m}m`,
        tile: (r, c, ch) => { const g = beat * 9 + pyro * 14; return ph >= 1 ? `rgb(${((ch ? 26 : 17) + g) | 0},${((ch ? 12 : 8) + g * 0.4) | 0},${(ch ? 10 : 7)})` : `rgb(${ch ? 6 : 4},${((ch ? 22 : 14) + g * 0.6) | 0},${((ch ? 36 : 26) + g) | 0})`; }
      });
      const rg = ctx.createRadialGradient(W * 0.5, hz + 8, 12, W * 0.5, hz + (H - hz) * 0.45, W * 0.48); rg.addColorStop(0, `${refC}${0.12 + beat * 0.12 + pyro * 0.2})`); rg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = rg; ctx.fillRect(0, hz, W, H - hz);
      const sB = GOAL_ROW - 2.2, dz = 38;
      nxPoly([nxQ(-2.2, sB, dz), nxQ(COLS + 2.2, sB, dz), nxQ(COLS + 2.2, GOAL_ROW, dz), nxQ(-2.2, GOAL_ROW, dz)]); ctx.fillStyle = '#05060a'; ctx.fill();
      ctx.strokeStyle = ph >= 1 ? 'rgba(255,160,70,0.7)' : 'rgba(56,224,255,0.65)'; ctx.lineWidth = 2.6; nxLine(nxQ(-2.2, GOAL_ROW, dz), nxQ(COLS + 2.2, GOAL_ROW, dz));
      const mBL = nxQ(-1.2, sB, dz), mBR = nxQ(COLS + 1.2, sB, dz), mTL = nxQ(-1.2, sB, 360), mTR = nxQ(COLS + 1.2, sB, 360);
      const cx = (mBL.x + mBR.x) * 0.5, sW = mBR.x - mBL.x, sH = mBL.y - mTL.y, sY = mTL.y, base = mBL.y, colW = Math.max(14, sW * 0.07);
      [mTL.x - colW * 0.2, mTR.x - colW * 0.8].forEach(px => { ctx.fillStyle = '#07080c'; ctx.strokeStyle = ph >= 1 ? 'rgba(255,160,70,0.35)' : 'rgba(56,224,255,0.32)'; ctx.lineWidth = 1.5; ctx.fillRect(px, sY - 12, colW, sH + 18); ctx.strokeRect(px, sY - 12, colW, sH + 18); });
      nxPoly([mTL, mTR, mBR, mBL]); ctx.fillStyle = 'rgba(3,5,10,0.92)'; ctx.fill();
      const ringR = Math.min(sW, sH) * (0.44 + beat * 0.035), ringY = sY + sH * 0.48, ringC = ph === 0 ? CYAN : AMBER;
      ctx.save(); ctx.shadowColor = ringC; ctx.shadowBlur = 28 + beat * 24; ctx.strokeStyle = ringC; ctx.lineWidth = 3 + beat * 3.5; ctx.beginPath(); ctx.arc(cx, ringY, ringR, 0, 6.2832); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 1.5; ctx.setLineDash([14, 18]); ctx.beginPath(); ctx.arc(cx, ringY, ringR * 1.12, t * 0.45, t * 0.45 + 6.2832); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
      sparks.forEach(s => { const sy = sY + sH * (1 - ((s.ny + t * s.sp) % 1)); ctx.fillStyle = s.cyan ? CYAN : AMBER; ctx.globalAlpha = s.a * (0.45 + beat * 0.55); ctx.beginPath(); ctx.arc(cx + s.nx * sW * 0.5, sy, s.size, 0, 6.2832); ctx.fill(); });
      ctx.globalAlpha = 1;
      humanoid(t, cx, base, sH * 0.96);
      const fp = (pyro + (ph >= 1 ? beat * 0.55 : 0)) * 0.95;
      if (fp > 0.08) {
        [-0.48, -0.30, 0.30, 0.48].forEach(k => {
          const fx = cx + sW * k, fh = (55 + fp * 195) * (0.85 + Math.random() * 0.3) * Math.max(0.6, sH / 340), fw = (18 + fp * 30) * Math.max(0.6, sH / 340);
          const g = ctx.createLinearGradient(fx, base, fx, base - fh); g.addColorStop(0, '#fff7ed'); g.addColorStop(0.28, AMBER); g.addColorStop(0.7, CRIMSON); g.addColorStop(1, 'rgba(220,38,38,0)'); ctx.fillStyle = g;
          ctx.beginPath(); ctx.moveTo(fx - fw * 0.5, base + 4); ctx.quadraticCurveTo(fx - fw * 0.85, base - fh * 0.45, fx, base - fh); ctx.quadraticCurveTo(fx + fw * 0.85, base - fh * 0.45, fx + fw * 0.5, base + 4); ctx.closePath(); ctx.fill();
        });
      }
      nxSideCrowd(now, [-3.2, -2.1, -1.1, -0.5, COLS + 0.5, COLS + 1.1, COLS + 2.1, COLS + 3.2], fl.minRow, fl.maxRow, [AMBER, CYAN, '#f8fafc'], beat);
    }
    function drawFront(now) {
      const t = now * 0.001;
      ctx.save();
      fog.forEach(f => {
        const p = nxQ(f.col + Math.sin(t * 0.3 + f.ph) * 0.4, f.row, f.z); if (p.scale < 0.2 || p.y < 0 || p.y > viewH) return;
        const r = Math.min(180, f.size * p.scale * 1.6), a = f.a * 0.72 * 1.6, g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        g.addColorStop(0, phase === 0 ? `rgba(125,225,255,${a})` : `rgba(255,200,160,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill();
      });
      ctx.restore();
    }
    return { reset, onBeat, drawBackground, drawFront };
  });
  registerStage('chained_man', () => ({ drawBackground: (now) => ChainedManFX.drawBackground(now), drawFront: (now) => ChainedManFX.drawFront(now), onBeat: () => ChainedManFX.onBeat(), reset: () => ChainedManFX.reset() }));

  /* ===== OUTWORLD — MOTHERSHIP (SPACESHIP-OUTWORLD) =====
     Traído de SPACESHIP-OUTWORLD.html (KLANGKUENSTLER • OUTWORLD, 144 BPM hard techno): nave nodriza compacta
     de aros LED sobre la pista, portal circular gigante OUTWORLD, torres PA, chorros criogénicos, láseres y estrobos. */
  const OutShipFX = lazyModule(function () {
    let jets = [], fog = [], strobe = 0, lastDrop = false, hold = { lastT: 0 };
    function reset() {
      jets = []; fog = []; strobe = 0; lastDrop = false; hold.lastT = 0;
      for (let i = 0; i < 16; i++) fog.push({ col: i % 2 === 0 ? -1.4 : COLS + 1.4, row: GOAL_ROW + Math.random() * (LEVEL_STEPS + 2), z: 24 + Math.random() * 110, radius: 48 + Math.random() * 45, phase: Math.random() * 6.2832 });
    }
    const cryo = () => { for (let i = 0; i < 6; i++) jets.push({ col: 0.6 + (i * (COLS - 1.2)) / 5, life: 1 }); };
    function onBeat() {
      const d = nxDrop(), b = currentSongSection === 'build';
      if (d) strobe = 0.65; else if (b && beatCount % 2 === 0) strobe = 0.40; else if (beatCount % 4 === 0) strobe = 0.22;
      if (d && beatCount % 4 === 0) { cryo(); nxShake(6); }
      if (d && !lastDrop) { cryo(); strobe = 1; showToast('⚡ OUTWORLD DROP • MOTHERSHIP FULL POWER!', '#ef4444'); }
      lastDrop = d;
    }
    function tick(now) {
      const dt = nxDt(hold, now);
      strobe = Math.max(0, strobe - dt * 3.2);
      for (let i = jets.length - 1; i >= 0; i--) { jets[i].life -= dt * 1.4; if (jets[i].life <= 0) jets.splice(i, 1); }
    }
    const nxRingPoint = (row, centerCol, centerZ, radCol, radZ, angle) => nxQ(centerCol + Math.cos(angle) * radCol, row, centerZ + Math.sin(angle) * radZ);
    

      function nxTraceRing(row, centerCol, centerZ, radCol, radZ, segments = 32) {
        ctx.beginPath();
        for (let i = 0; i <= segments; i++) {
          const ang = (i / segments) * Math.PI * 2;
          const pt = nxRingPoint(row, centerCol, centerZ, radCol, radZ, ang);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.closePath();
      }

      function drawOverheadMothershipRig(now, beat) {
        const t = now * 0.001;
        const isDrop = currentSongSection === 'drop' || currentSongSection === 'drop2';
        const isBuild = currentSongSection === 'build';

        // Factor de escala al 30% del diámetro original (3.95 * 0.30 = 1.185, 148 * 0.30 = 44.4)
        const SHIP_SCALE = 0.30;
        const backRow = START_ROW + 4;
        const frontRow = GOAL_ROW - 1.5;
        const centerCol = COLS * 0.5;
        const centerZ = 310;
        const radCol = 3.95 * SHIP_SCALE;
        const radZ = 148 * SHIP_SCALE;

        const ringSpacing = 3.0;
        const rings = [];
        for (let r = backRow; r >= frontRow; r -= ringSpacing) {
          if (r > cameraRow + 3.6) continue;
          const totalSpan = backRow - frontRow;
          const progress = Math.max(0, Math.min(1, (backRow - r) / totalSpan));
          rings.push({ row: r, progress });
        }
        if (rings.length < 2) return;

        rings.sort((a, b) => b.row - a.row);

        ctx.save();

        // 1. VIGAS LONGITUDINALES DE TRUSS Y ANCLAJES AL TECHO
        const spineAngles = [
          Math.PI * 0.5,
          Math.PI * 0.25,
          Math.PI * 0.75,
          Math.PI * 0.05,
          Math.PI * 0.95
        ];

        for (let i = 0; i < rings.length; i += 2) {
          const rg = rings[i];
          const topCrown = nxRingPoint(rg.row, centerCol, centerZ, radCol, radZ, Math.PI * 0.5);
          const ceilAnchor = nxRingPoint(rg.row, centerCol, centerZ + radZ + 120, 0, 0, 0);
          if (topCrown.scale < 0.14) continue;
          ctx.strokeStyle = 'rgba(71, 85, 105, 0.55)';
          ctx.lineWidth = Math.max(1, 1.8 * topCrown.scale);
          nxLine(topCrown, ceilAnchor);
        }

        for (let i = 0; i < rings.length - 1; i++) {
          const rA = rings[i];
          const rB = rings[i + 1];
          const chasePhase = Math.sin(t * (isDrop ? 10 : 5.5) - rA.progress * 14);
          const isLit = chasePhase > 0.25;

          spineAngles.forEach((ang, sIdx) => {
            const pA = nxRingPoint(rA.row, centerCol, centerZ, radCol * 1.04, radZ * 1.04, ang);
            const pB = nxRingPoint(rB.row, centerCol, centerZ, radCol * 1.04, radZ * 1.04, ang);
            if (pA.scale < 0.12 && pB.scale < 0.12) return;

            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = Math.max(1.5, 4.2 * pB.scale);
            nxLine(pA, pB);

            ctx.strokeStyle = '#334155';
            ctx.lineWidth = Math.max(0.8, 1.6 * pB.scale);
            nxLine(pA, pB);

            if (isLit || sIdx === 0) {
              ctx.save();
              ctx.globalCompositeOperation = 'lighter';
              ctx.strokeStyle = isDrop && isLit
                ? (beatCount % 2 === 0 ? '#ef4444' : '#38bdf8')
                : 'rgba(186, 230, 253, 0.55)';
              ctx.lineWidth = Math.max(0.8, (isLit ? 1.8 : 1.0) * pB.scale);
              nxLine(pA, pB);
              ctx.restore();
            }
          });
        }

        // 2. AROS CONCÉNTRICOS COMPACTOS (30% DIÁMETRO) + LÁSERES + ESTROBOS
        rings.forEach((rg, idx) => {
          const r = rg.row;
          const prog = rg.progress;
          const pCenter = nxQ(centerCol, r, centerZ);
          if (pCenter.scale < 0.13) return;

          const wave = Math.sin(t * (isDrop ? 11 : 6) - prog * 15);
          const pulseBoost = Math.max(0, wave) * (0.45 + beat * 0.75);
          const breath = 1 + pulseBoost * 0.03;

          // Bastidor metálico del aro compacto
          ctx.save();
          nxTraceRing(r, centerCol, centerZ, radCol * 1.08 * breath, radZ * 1.08 * breath, 32);
          ctx.strokeStyle = '#070b14';
          ctx.lineWidth = Math.max(2, 6.5 * pCenter.scale);
          ctx.stroke();

          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = Math.max(1, 2.8 * pCenter.scale);
          ctx.stroke();

          const struts = 12;
          ctx.strokeStyle = 'rgba(51, 65, 85, 0.85)';
          ctx.lineWidth = Math.max(0.8, 1.3 * pCenter.scale);
          for (let s = 0; s < struts; s++) {
            const a1 = (s / struts) * Math.PI * 2;
            const a2 = ((s + 0.5) / struts) * Math.PI * 2;
            const pOut = nxRingPoint(r, centerCol, centerZ, radCol * 1.08 * breath, radZ * 1.08 * breath, a1);
            const pIn = nxRingPoint(r, centerCol, centerZ, radCol * 0.90 * breath, radZ * 0.90 * breath, a2);
            nxLine(pOut, pIn);
          }
          ctx.restore();

          const ringColor = isDrop
            ? (wave > 0.35 ? '#ef4444' : (wave > -0.2 ? '#ffffff' : '#38bdf8'))
            : (wave > 0.3 ? '#ffffff' : '#38bdf8');

          ctx.save();
          ctx.globalCompositeOperation = 'lighter';

          // Aro LED principal luminoso
          nxTraceRing(r, centerCol, centerZ, radCol * 0.94 * breath, radZ * 0.94 * breath, 32);
          ctx.strokeStyle = ringColor;
          ctx.globalAlpha = 0.25 + pulseBoost * 0.3;
          ctx.lineWidth = Math.max(2, (6.5 + beat * 3) * pCenter.scale);
          ctx.stroke();

          ctx.globalAlpha = 0.78 + pulseBoost * 0.22;
          ctx.lineWidth = Math.max(1, (2.4 + beat * 1.2) * pCenter.scale);
          ctx.stroke();

          // Sub-aro segmentado interior
          ctx.save();
          ctx.setLineDash([Math.max(4, 10 * pCenter.scale), Math.max(3, 8 * pCenter.scale)]);
          nxTraceRing(r, centerCol, centerZ, radCol * 0.78 * breath, radZ * 0.78 * breath, 28);
          ctx.strokeStyle = isDrop && idx % 2 === 0 ? '#ef4444' : '#e0f2fe';
          ctx.globalAlpha = 0.45 + pulseBoost * 0.42;
          ctx.lineWidth = Math.max(0.8, 1.5 * pCenter.scale);
          ctx.stroke();
          ctx.restore();

          // Conos de foco descendentes y láseres volumétricos desde los aros compactos
          if (idx % 2 === 1 && r <= cameraRow + 1.0 && r >= GOAL_ROW + 1.5) {
            const emitters = [Math.PI * 1.25, Math.PI * 1.50, Math.PI * 1.75];

            emitters.forEach((emAng, eIdx) => {
              const src = nxRingPoint(r, centerCol, centerZ, radCol * 0.95, radZ * 0.95, emAng);
              if (src.scale < 0.2) return;

              const sweepPhase = t * (isDrop ? 2.6 : 1.3) + idx * 0.7 + eIdx * 2.1;
              const targetCol = centerCol + Math.sin(sweepPhase) * (COLS * 0.85);
              const targetRow = Math.max(GOAL_ROW, r - 1.5 + Math.cos(sweepPhase * 0.8) * 2.5);
              const dst = nxQ(targetCol, targetRow, 0);

              const beamCol = isDrop
                ? (eIdx === 1 ? '#ef4444' : (idx % 2 === 0 ? '#ffffff' : '#38bdf8'))
                : (eIdx === 1 ? '#e0f2fe' : '#38bdf8');

              ctx.strokeStyle = beamCol;
              ctx.lineCap = 'round';
              ctx.globalAlpha = (isDrop ? 0.10 : 0.05) + beat * 0.08;
              ctx.lineWidth = Math.max(2.5, 10 * src.scale);
              nxLine(src, dst);

              ctx.globalAlpha = (isDrop ? 0.68 : 0.48) + beat * 0.22;
              ctx.lineWidth = Math.max(0.8, 1.7 * src.scale);
              nxLine(src, dst);
            });
          }

          // Cañones estroboscópicos en la corona y quilla de cada aro compacto
          if (nxStrobeOn() && (strobe > 0.25 || isBuild)) {
            const keel = nxRingPoint(r, centerCol, centerZ, radCol * 0.95, radZ * 0.95, Math.PI * 1.5);
            const flashR = (14 + strobe * 20) * keel.scale;
            const sg = ctx.createRadialGradient(keel.x, keel.y, 1, keel.x, keel.y, flashR);
            sg.addColorStop(0, `rgba(255, 255, 255, ${0.92 * strobe})`);
            sg.addColorStop(0.45, isDrop ? `rgba(239, 68, 68, ${0.62 * strobe})` : `rgba(56, 189, 248, ${0.62 * strobe})`);
            sg.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = sg;
            ctx.globalAlpha = 1;
            ctx.beginPath();
            ctx.arc(keel.x, keel.y, flashR, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        });

        ctx.restore();
      }

      function drawOutworldMainStage(now, beat) {
        const t = now * 0.001;
        const isDrop = currentSongSection === 'drop' || currentSongSection === 'drop2';
        const coreCol = isDrop ? (beatCount % 2 === 0 ? '#ef4444' : '#ffffff') : '#38bdf8';

        const sBack = GOAL_ROW - 2.3;
        const sFront = GOAL_ROW;
        const deckZ = 38;

        // Plataforma metálica del escenario
        nxPoly([nxQ(-3.2, sBack, deckZ), nxQ(COLS + 3.2, sBack, deckZ), nxQ(COLS + 3.2, sFront, deckZ), nxQ(-3.2, sFront, deckZ)]);
        ctx.fillStyle = '#070a12'; ctx.fill();
        nxPoly([nxQ(-3.2, sFront, 0), nxQ(COLS + 3.2, sFront, 0), nxQ(COLS + 3.2, sFront, deckZ), nxQ(-3.2, sFront, deckZ)]);
        ctx.fillStyle = '#030509'; ctx.fill();

        ctx.strokeStyle = isDrop ? '#ef4444' : '#38bdf8';
        ctx.lineWidth = 3;
        nxLine(nxQ(-3.2, sFront, deckZ), nxQ(COLS + 3.2, sFront, deckZ));

        // Torres laterales Line-Array de PA
        for (const side of [-1, 1]) {
          const innerC = side < 0 ? -1.1 : COLS + 1.1;
          const outerC = side < 0 ? -3.1 : COLS + 3.1;
          const bIn = nxQ(innerC, sBack + 0.2, deckZ);
          const bOut = nxQ(outerC, sBack + 0.2, deckZ);
          const tIn = nxQ(innerC, sBack + 0.2, 275);
          const tOut = nxQ(outerC, sBack + 0.2, 250);

          nxPoly([tIn, tOut, bOut, bIn]);
          ctx.fillStyle = '#060911';
          ctx.fill();
          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 2;
          ctx.stroke();

          // Subwoofers laterales pulsantes
          for (let tier = 0; tier < 4; tier++) {
            const z0 = deckZ + 12 + tier * 50;
            const pL = nxQ(side < 0 ? outerC + 0.25 : innerC + 0.25, sBack + 0.25, z0);
            const pR = nxQ(side < 0 ? innerC - 0.25 : outerC - 0.25, sBack + 0.25, z0);
            ctx.strokeStyle = isDrop && tier % 2 === beatCount % 2 ? '#ef4444' : '#38bdf8';
            ctx.lineWidth = Math.max(2, (4 + beat * 4) * pL.scale);
            nxLine(pL, pR);
          }
        }

        // PORTAL CIRCULAR GIGANTE OUTWORLD
        const center = nxQ(COLS * 0.5, sBack + 0.1, 195);
        const edgeR = nxQ(COLS + 1.8, sBack + 0.1, 195);
        const portalR = Math.max(42, Math.abs(edgeR.x - center.x)) * (1 + beat * 0.04);

        ctx.save();
        const halo = ctx.createRadialGradient(center.x, center.y, portalR * 0.1, center.x, center.y, portalR * 1.25);
        halo.addColorStop(0, isDrop ? 'rgba(239, 68, 68, 0.45)' : 'rgba(56, 189, 248, 0.36)');
        halo.addColorStop(0.65, 'rgba(15, 23, 42, 0.7)');
        halo.addColorStop(1, 'rgba(2, 3, 6, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath(); ctx.arc(center.x, center.y, portalR * 1.25, 0, Math.PI * 2); ctx.fill();

        // Anillos giratorios concéntricos
        const rings = [1.0, 0.84, 0.68, 0.52];
        rings.forEach((mult, idx) => {
          const r = portalR * mult;
          ctx.save();
          ctx.translate(center.x, center.y);
          ctx.rotate(t * (idx % 2 === 0 ? 0.55 : -0.75));
          ctx.strokeStyle = idx % 2 === 0 ? '#38bdf8' : (isDrop ? '#ef4444' : '#e0f2fe');
          ctx.lineWidth = Math.max(2, (5 - idx * 0.6) * center.scale);
          ctx.setLineDash([r * 0.28, r * 0.12]);
          ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
        });

        // Núcleo radial reactivo al beat
        const spokes = 24;
        ctx.globalCompositeOperation = 'lighter';
        for (let s = 0; s < spokes; s++) {
          const ang = t * 0.9 + (s / spokes) * Math.PI * 2;
          const innerR = portalR * 0.16;
          const outerR = portalR * (0.28 + Math.abs(Math.sin(t * 7 + s)) * 0.2 * (0.5 + beat));
          ctx.strokeStyle = s % 3 === 0 ? '#ef4444' : '#38bdf8';
          ctx.lineWidth = Math.max(1.2, 2.4 * center.scale);
          nxLine(
            { x: center.x + Math.cos(ang) * innerR, y: center.y + Math.sin(ang) * innerR },
            { x: center.x + Math.cos(ang) * outerR, y: center.y + Math.sin(ang) * outerR }
          );
        }

        // Título OUTWORLD
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = '#ffffff';
        ctx.font = `900 ${Math.max(11, Math.round(portalR * 0.17))}px Inter, system-ui`;
        ctx.textAlign = 'center';
        ctx.shadowColor = coreCol;
        ctx.shadowBlur = 16;
        ctx.fillText('OUTWORLD', center.x, center.y + 5 * center.scale);
        ctx.shadowBlur = 0;
        ctx.restore();

        // Cabina DJ elevada
        const djL = nxQ(COLS * 0.34, sBack + 0.85, deckZ);
        const djR = nxQ(COLS * 0.66, sBack + 0.85, deckZ);
        const djTL = nxQ(COLS * 0.34, sBack + 0.85, deckZ + 30);
        const djTR = nxQ(COLS * 0.66, sBack + 0.85, deckZ + 30);
        nxPoly([djTL, djTR, djR, djL]);
        ctx.fillStyle = '#090d16';
        ctx.fill();
        ctx.strokeStyle = isDrop ? '#ef4444' : '#38bdf8';
        ctx.lineWidth = 2.4;
        ctx.stroke();

        // Chorros criogénicos CO2 en los drops
        for (let i = jets.length - 1; i >= 0; i--) {
          const j = jets[i];
          const jp = nxQ(j.col, sFront, deckZ);
          const jh = (130 + (1 - j.life) * 90) * jp.scale;
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          const g = ctx.createLinearGradient(jp.x, jp.y, jp.x, jp.y - jh);
          g.addColorStop(0, `rgba(224, 242, 254, ${0.85 * j.life})`);
          g.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(jp.x - 5 * jp.scale, jp.y);
          ctx.lineTo(jp.x + 5 * jp.scale, jp.y);
          ctx.lineTo(jp.x + 26 * jp.scale, jp.y - jh);
          ctx.lineTo(jp.x - 26 * jp.scale, jp.y - jh);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }

      /* =====================================================================
         7. PREVISUALIZACIÓN TÁCTICA DEL CAMINO Y JUGADOR DE ALTO CONTRASTE
         ===================================================================== */
    function drawBackground(now) {
      tick(now);
      const cfg = getActiveCamParams(), horizonY = viewH * cfg.horizonYRatio, t = now * 0.001, beat = pulseScale, isDrop = nxDrop();
      const bg = ctx.createLinearGradient(0, 0, 0, horizonY + viewH * 0.25);
      bg.addColorStop(0, '#010204'); bg.addColorStop(0.55, isDrop ? '#14070c' : '#060b14'); bg.addColorStop(1, '#080d18');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, viewW, viewH);
      const minRow0 = Math.max(GOAL_ROW - 2, Math.floor(cameraRow - cfg.visibleDepthRows)), maxRow0 = Math.min(START_ROW + 2, Math.ceil(cameraRow + 2.4));
      const scanRow = minRow0 + ((t * 10) % Math.max(1, maxRow0 - minRow0 + 1));
      const fl = nxFloor({
        side: '#030509', goal: `rgba(56,189,248,${0.52 + beat * 0.35})`, goalLine: '#ffffff', grid: 'rgba(56,189,248,0.22)', rail: isDrop ? '#ef4444' : '#38bdf8',
        slip: 'rgba(34,211,238,0.36)', sticky: 'rgba(245,158,11,0.36)', labelCol: '#38bdf8', label: m => `▲ SECTOR ${m}m`,
        tile: (r, c, ch) => { const wave = Math.max(0, 1 - Math.abs(r - scanRow) / 1.8) * 28, glow = beat * (isDrop ? 22 : 12), base = ch ? 16 : 11; return `rgb(${(base + (isDrop ? glow * 0.8 : 0)) | 0},${(base + 6 + glow * 0.5 + wave * 0.65) | 0},${(base + 15 + glow + wave) | 0})`; }
      });
      for (let r = Math.ceil(fl.minRow / 6) * 6; r <= fl.maxRow; r += 6) {
        if (r < GOAL_ROW) continue;
        for (const sideCol of [-3.4, COLS + 3.4]) { const pBot = nxQ(sideCol, r, 0), pTop = nxQ(sideCol, r, 320); if (pBot.scale < 0.16) continue; ctx.strokeStyle = 'rgba(30,41,59,0.7)'; ctx.lineWidth = Math.max(2, 10 * pBot.scale); nxLine(pBot, pTop); }
      }
      drawOutworldMainStage(now, beat);
      nxSideCrowd(now, [-3.1, -2.0, -1.1, -0.5, COLS + 0.5, COLS + 1.1, COLS + 2.0, COLS + 3.1], fl.minRow, fl.maxRow, ['#38bdf8', '#38bdf8', '#38bdf8', '#ef4444'], beat);
    }
    function drawFront(now) {
      const t = now * 0.001, beat = pulseScale, isDrop = nxDrop();
      ctx.save();
      fog.forEach(fc => {
        const p = nxQ(fc.col + Math.sin(t * 0.4 + fc.phase) * 0.5, fc.row, fc.z);
        if (p.scale < 0.2 || p.y < 0 || p.y > viewH) return;
        const r = fc.radius * p.scale, fg = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, r);
        fg.addColorStop(0, isDrop ? 'rgba(239,68,68,0.07)' : 'rgba(56,189,248,0.07)'); fg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill();
      });
      ctx.restore();
      drawOverheadMothershipRig(now, beat);
      if (nxStrobeOn() && strobe > 0.02) {
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = isDrop && beatCount % 2 === 1 ? `rgba(239,68,68,${strobe * 0.22})` : `rgba(224,242,254,${strobe * 0.26})`;
        ctx.fillRect(0, 0, viewW, viewH); ctx.restore();
      }
    }
    return { reset, onBeat, drawBackground, drawFront };
  });
  registerStage('outworld_mothership', () => ({ drawBackground: (now) => OutShipFX.drawBackground(now), drawFront: (now) => OutShipFX.drawFront(now), onBeat: () => OutShipFX.onBeat(), reset: () => OutShipFX.reset() }));

  /* ===== AZOTEA DE NIEBLA — Minimal / Microhouse =====
     Azotea envuelta en niebla densa: paleta casi monocromática azul-gris, tanques de agua, mástiles con balizas rojas
     que parpadean, luces puntuales, y un escenario mínimo: una sola línea LED vertical. Los bancos de niebla avanzan
     en capas (parallax) y se espesan en los breaks. */
  const FogRoofFX = lazyModule(function () {
    let banks = [], hold = { lastT: 0 };
    function reset() { hold.lastT = 0; banks = []; for (let i = 0; i < 16; i++) banks.push({ x: Math.random(), y: 0.25 + Math.random() * 0.7, r: 120 + Math.random() * 220, vx: (0.004 + Math.random() * 0.012) * (i % 2 ? 1 : -1), a: 0.07 + Math.random() * 0.1, layer: i % 3 }); }
    function tick(now) { const dt = nxDt(hold, now); banks.forEach(b => { b.x += b.vx * dt; if (b.x > 1.3) b.x = -0.3; if (b.x < -0.3) b.x = 1.3; }); }
    function drawBackground(now) {
      tick(now);
      const cfg = getActiveCamParams(), W = viewW, H = viewH, hz = H * cfg.horizonYRatio, t = now * 0.001, beat = pulseScale, thick = currentSongSection === 'break' ? 1.6 : 1;
      const sky = ctx.createLinearGradient(0, 0, 0, hz * 1.2); sky.addColorStop(0, '#0a1017'); sky.addColorStop(0.6, '#18232f'); sky.addColorStop(1, '#2a3846'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
      // skyline fantasma + mástiles con balizas
      for (let i = 0, x = 0; x < W + 40; i++) { const w = 30 + nxHash(i * 2.3) * 50, h = (18 + nxHash(i * 5.7) * 80) * Math.max(0.55, hz / 220); ctx.fillStyle = 'rgba(14,22,32,0.85)'; ctx.fillRect(x, hz - h, w, h); x += w; }
      [0.16, 0.5, 0.83].forEach((fx, i) => { const x = W * fx, h = hz * (0.55 + i * 0.08); ctx.strokeStyle = 'rgba(20,30,42,0.95)'; ctx.lineWidth = 2; nxLine({ x, y: hz }, { x, y: hz - h }); const on = (beatCount + i) % 2 === 0 ? 0.95 : 0.15; const g = ctx.createRadialGradient(x, hz - h, 0, x, hz - h, 18); g.addColorStop(0, `rgba(255,60,50,${on})`); g.addColorStop(1, 'rgba(255,60,50,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, hz - h, 18, 0, 6.2832); ctx.fill(); });
      const fl = nxFloor({
        side: '#0c131b', goal: `rgba(220,235,250,${0.4 + beat * 0.25})`, goalLine: '#e8f2ff', grid: 'rgba(200,220,240,0.11)', rail: 'rgba(210,228,245,0.8)', slip: 'rgba(170,210,255,0.30)', sticky: 'rgba(200,200,220,0.28)', labelCol: '#cfe2f5', label: m => `▫ AZOTEA ${m}m`,
        tile: (r, c, ch) => { const g = beat * 7; return `rgb(${((ch ? 34 : 29) + g) | 0},${((ch ? 44 : 38) + g) | 0},${((ch ? 56 : 49) + g) | 0})`; }
      });
      // parapetos, tanques de agua y unidades de ventilación
      for (const cc of [-0.6, COLS + 0.6]) { ctx.strokeStyle = 'rgba(210,228,245,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); for (let r = fl.minRow; r <= fl.maxRow + 1; r++) { const p = nxQ(cc, r, 30); r === fl.minRow ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); } ctx.stroke();
        for (let r = fl.minRow; r <= fl.maxRow; r += 2) { const p = nxQ(cc, r, 30); if (p.scale < 0.14) continue; const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 14 * p.scale); g.addColorStop(0, 'rgba(235,245,255,0.8)'); g.addColorStop(1, 'rgba(235,245,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, 14 * p.scale, 0, 6.2832); ctx.fill(); } }
      for (let r = fl.minRow; r <= fl.maxRow; r++) { const rel = r - GOAL_ROW; if (rel < 2) continue;
        if (rel % 9 === 4) { const side = (rel / 9 | 0) % 2 ? -1 : 1, p = nxQ(side < 0 ? -1.9 : COLS + 1.9, r + 0.5, 0); if (p.scale > 0.14) { const s = p.scale; ctx.fillStyle = '#1b2733'; ctx.fillRect(p.x - 22 * s, p.y - 70 * s, 44 * s, 70 * s); ctx.beginPath(); ctx.ellipse(p.x, p.y - 70 * s, 22 * s, 7 * s, 0, 0, 6.2832); ctx.fillStyle = '#25364a'; ctx.fill(); ctx.strokeStyle = 'rgba(190,210,230,0.35)'; ctx.lineWidth = 1; ctx.strokeRect(p.x - 22 * s, p.y - 70 * s, 44 * s, 70 * s); } }
        if (rel % 6 === 2) { const side = (rel / 6 | 0) % 2 ? 1 : -1, a = nxQ(side < 0 ? -2.6 : COLS + 1.6, r, 0), b = nxQ(side < 0 ? -1.6 : COLS + 2.6, r, 0), c = nxQ(side < 0 ? -1.6 : COLS + 2.6, r, 34), d = nxQ(side < 0 ? -2.6 : COLS + 1.6, r, 34); if (a.scale > 0.14) { nxPoly([d, c, b, a]); ctx.fillStyle = '#18222d'; ctx.fill(); ctx.strokeStyle = 'rgba(190,210,230,0.3)'; ctx.lineWidth = 1; ctx.stroke(); } } }
      // escenario mínimo: línea LED vertical + mesa
      const sB = GOAL_ROW - 2.0, p0 = nxQ(COLS / 2, sB, 0), p1 = nxQ(COLS / 2, sB, 330);
      const lg = ctx.createLinearGradient(0, p1.y, 0, p0.y); lg.addColorStop(0, `rgba(235,245,255,${0.55 + beat * 0.4})`); lg.addColorStop(1, `rgba(150,190,230,${0.25 + beat * 0.3})`);
      ctx.save(); ctx.shadowColor = '#cfe6ff'; ctx.shadowBlur = 24 + beat * 20; ctx.fillStyle = lg; ctx.fillRect(p0.x - Math.max(2, 5 * p0.scale), p1.y, Math.max(4, 10 * p0.scale), p0.y - p1.y); ctx.restore();
      const g = ctx.createRadialGradient(p0.x, p0.y, 0, p0.x, p0.y, 170 * p0.scale); g.addColorStop(0, `rgba(210,230,255,${0.22 + beat * 0.15})`); g.addColorStop(1, 'rgba(210,230,255,0)'); ctx.save(); ctx.translate(0, p0.y); ctx.scale(1, 0.3); ctx.translate(0, -p0.y); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p0.x, p0.y, 170 * p0.scale, 0, 6.2832); ctx.fill(); ctx.restore();
      const dL = nxQ(COLS * 0.38, sB + 0.9, 0), dR = nxQ(COLS * 0.62, sB + 0.9, 0), dTL = nxQ(COLS * 0.38, sB + 0.9, 26), dTR = nxQ(COLS * 0.62, sB + 0.9, 26);
      nxPoly([dTL, dTR, dR, dL]); ctx.fillStyle = '#121a24'; ctx.fill(); ctx.strokeStyle = 'rgba(220,235,250,0.8)'; ctx.lineWidth = Math.max(1.2, 1.8 * dL.scale); ctx.stroke();
      nxSideCrowd(now, [-1.9, -1.2, COLS + 1.2, COLS + 1.9], fl.minRow, fl.maxRow, ['#cfe2f5', '#9db6cf', '#ffffff'], beat);
      // niebla en capas lejanas (detrás de los NPC)
      ctx.save(); banks.filter(b => b.layer === 0).forEach(b => { const x = b.x * W, y = b.y * H, rr = b.r, gg = ctx.createRadialGradient(x, y, 0, x, y, rr); gg.addColorStop(0, `rgba(180,200,220,${b.a * thick})`); gg.addColorStop(1, 'rgba(180,200,220,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, y, rr, 0, 6.2832); ctx.fill(); }); ctx.restore();
    }
    function drawFront(now) {
      const thick = currentSongSection === 'break' ? 1.6 : 1;
      ctx.save(); banks.filter(b => b.layer > 0).forEach(b => { const x = b.x * viewW, y = b.y * viewH, rr = b.r * (b.layer === 2 ? 1.3 : 1), gg = ctx.createRadialGradient(x, y, 0, x, y, rr); gg.addColorStop(0, `rgba(190,210,230,${b.a * 0.8 * thick})`); gg.addColorStop(1, 'rgba(190,210,230,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, y, rr, 0, 6.2832); ctx.fill(); }); ctx.restore();
      const fg = ctx.createLinearGradient(0, viewH * 0.3, 0, viewH); fg.addColorStop(0, 'rgba(160,185,210,0)'); fg.addColorStop(1, `rgba(160,185,210,${0.1 * thick})`); ctx.fillStyle = fg; ctx.fillRect(0, viewH * 0.3, viewW, viewH * 0.7);
    }
    return { reset, onBeat() { }, drawBackground, drawFront };
  });
  registerStage('fog_rooftop', () => ({ drawBackground: (n) => FogRoofFX.drawBackground(n), drawFront: (n) => FogRoofFX.drawFront(n), onBeat: () => FogRoofFX.onBeat(), reset: () => FogRoofFX.reset() }));

  /* ===== CÍRCULO CERO — Cross-Genre / Encore =====
     El cierre del juego: un círculo gigante de anillos segmentados que giran en sentidos opuestos, rayos de luz, satélites
     orbitando el símbolo ∅, un túnel de anillos sobre la pista con colores que recorren toda la paleta del festival,
     láseres arcoíris, fuegos artificiales y confeti en los drops. */
  const CircleZeroFX = lazyModule(function () {
    const PAL = ['#00f5d4', '#ff2bd6', '#ffbe0b', '#38bdf8', '#7cff6b', '#ff5d5d', '#c084fc'];
    const conf = nxConfetti(PAL, 140), fw = nxFireworks(PAL);
    let hold = { lastT: 0 }, lastDrop = false;
    const hue = (h, s, l, a) => `hsla(${((h % 360) + 360) % 360},${s}%,${l}%,${a === undefined ? 1 : a})`;
    function reset() { hold.lastT = 0; lastDrop = false; conf.seed(60); fw.a.length = 0; }
    function onBeat() {
      const d = nxDrop();
      if (d && beatCount % 2 === 0) conf.burst(viewW * (0.2 + Math.random() * 0.6), viewH * 0.15, 26, 220);
      if (d && beatCount % 4 === 0) fw.launch(3);
      if (d && !lastDrop) { fw.launch(6); conf.burst(viewW * 0.5, viewH * 0.2, 140, 320); nxShake(10); showToast('∅ CÍRCULO CERO • ENCORE!', '#ffffff'); }
      lastDrop = d;
    }
    function tick(now) { const dt = nxDt(hold, now); conf.update(dt, now); fw.update(dt); }
    function ringSet(cx, cy, R, t, beat, drop) {
      ctx.save(); ctx.translate(cx, cy); ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 24; i++) { const a = t * 0.12 + (i / 24) * 6.2832; ctx.strokeStyle = nxRgba(PAL[i % PAL.length], 0.06 + beat * 0.05); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(Math.cos(a) * R * 0.3, Math.sin(a) * R * 0.3); ctx.lineTo(Math.cos(a) * R * 2.6, Math.sin(a) * R * 2.6); ctx.stroke(); }
      for (let k = 0; k < 5; k++) {
        const rad = R * (0.38 + k * 0.17) * (1 + beat * 0.02), segs = 6 + k * 2, dir = k % 2 ? 1 : -1, rot = t * dir * (0.22 + k * 0.09), col = PAL[(k + Math.floor(t * 0.6)) % PAL.length];
        ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, R * 0.03 * (1 + (drop ? 0.4 : 0))); ctx.shadowColor = col; ctx.shadowBlur = 14 + beat * 14;
        for (let s = 0; s < segs; s++) { const a0 = rot + (s / segs) * 6.2832, a1 = a0 + (6.2832 / segs) * 0.62; ctx.beginPath(); ctx.arc(0, 0, rad, a0, a1); ctx.stroke(); }
      }
      ctx.shadowBlur = 0;
      for (let s = 0; s < 7; s++) { const a = t * (0.5 + s * 0.06) + s, orR = R * (0.5 + (s % 3) * 0.22); ctx.fillStyle = PAL[s]; ctx.beginPath(); ctx.arc(Math.cos(a) * orR, Math.sin(a) * orR, Math.max(2.5, R * 0.035), 0, 6.2832); ctx.fill(); }
      ctx.restore();
      ctx.save(); ctx.shadowColor = '#fff'; ctx.shadowBlur = 22 + beat * 18; ctx.fillStyle = '#fff'; ctx.font = `900 ${Math.max(18, Math.round(R * 0.5))}px system-ui`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('∅', cx, cy); ctx.restore();
    }
    function drawBackground(now) {
      tick(now);
      const cfg = getActiveCamParams(), W = viewW, H = viewH, hz = H * cfg.horizonYRatio, t = now * 0.001, beat = pulseScale, drop = nxDrop(), h0 = t * 30;
      const bg = ctx.createRadialGradient(W * 0.5, hz * 0.7, 10, W * 0.5, hz * 0.7, Math.max(W, H)); bg.addColorStop(0, hue(h0, 60, 10, 1)); bg.addColorStop(1, '#010103'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 60; i++) { ctx.globalAlpha = 0.2 + 0.7 * Math.abs(Math.sin(t * 1.5 + i)); ctx.fillStyle = '#fff'; ctx.fillRect((i * 191.3) % W, (i * 59.9) % (hz * 1.1), 1.4, 1.4); } ctx.globalAlpha = 1;
      const sB = GOAL_ROW - 2.2, c0 = nxQ(COLS / 2, sB, 190), R = Math.max(70, 190 * c0.scale * 1.55);
      ringSet(c0.x, c0.y, R, t, beat, drop);
      const fl = nxFloor({
        side: 'rgba(1,1,5,0.5)', goal: `rgba(255,255,255,${0.5 + beat * 0.35})`, goalLine: '#fff', grid: 'rgba(255,255,255,0.14)', rail: PAL[beatCount % PAL.length], slip: 'rgba(56,189,248,0.32)', sticky: 'rgba(255,43,214,0.30)', labelCol: '#e9e4ff', label: m => `∅ CERO ${m}m`,
        tile: (r, c, ch) => hue(h0 + r * 12 + c * 6, 70, (ch ? 9 : 6) + beat * (drop ? 13 : 6) + Math.max(0, Math.sin(t * 2 - r * 0.5)) * 4, 1)
      });
      // túnel de anillos sobre la pista
      for (let r = Math.ceil((fl.minRow - 1) / 4) * 4; r <= fl.maxRow; r += 4) {
        if (r < GOAL_ROW + 3) continue; const pts = []; for (let i = 0; i <= 40; i++) { const a = (i / 40) * 6.2832; pts.push(nxQ(COLS / 2 + Math.cos(a) * 4.5, r, 160 + Math.sin(a) * 160)); } if (pts[0].scale < 0.12) continue;
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = hue(h0 * 2 + r * 18, 95, 62, 0.4 + beat * 0.4); ctx.lineWidth = Math.max(1.5, 5 * pts[0].scale); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke(); ctx.restore();
      }
      nxPoly([nxQ(-1.4, sB, 36), nxQ(COLS + 1.4, sB, 36), nxQ(COLS + 1.4, GOAL_ROW, 36), nxQ(-1.4, GOAL_ROW, 36)]); ctx.fillStyle = '#07070f'; ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = hue(h0, 95, 65, 0.9); ctx.lineWidth = 3; nxLine(nxQ(-1.4, GOAL_ROW, 36), nxQ(COLS + 1.4, GOAL_ROW, 36)); ctx.restore();
      const dL = nxQ(COLS * 0.34, sB + 0.9, 36), dR = nxQ(COLS * 0.66, sB + 0.9, 36), dTL = nxQ(COLS * 0.34, sB + 0.9, 66), dTR = nxQ(COLS * 0.66, sB + 0.9, 66);
      nxPoly([dTL, dTR, dR, dL]); ctx.fillStyle = '#0d0d1c'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(1.5, 2.4 * dL.scale); ctx.stroke();
      nxSideCrowd(now, [-2.4, -1.6, -0.9, COLS + 0.9, COLS + 1.6, COLS + 2.4], fl.minRow, fl.maxRow, PAL, beat);
    }
    function drawFront(now) {
      nxLasers(now, PAL, 18, 250, 0.14, 0.62, nxDrop() ? 1.9 : 1.1);
      ctx.save(); fw.draw(); ctx.restore(); conf.draw();
    }
    return { reset, onBeat, drawBackground, drawFront };
  });
  registerStage('circle_zero', () => ({ drawBackground: (n) => CircleZeroFX.drawBackground(n), drawFront: (n) => CircleZeroFX.drawFront(n), onBeat: () => CircleZeroFX.onBeat(), reset: () => CircleZeroFX.reset() }));
});
