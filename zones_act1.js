/* =====================================================================
   zones_act1.js  —  ACTO 1: WARM-UP & GROOVE  (House, Groove & Fiesta)
   Datos del acto (zona 1) y los escenarios (renderers) de sus mapas.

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
  id: 'act1', num: 1, name: 'ACT 1', genre: 'WARM-UP & GROOVE', shortName: 'WARM-UP',
  bpmRange: [116, 127], color: '#00f5d4',
  finale: { wall: { required: 6, interval: [4, 4, 3], gaps: [3, 2, 2], pulseWarn: [2, 2, 1], hitVibe: 3 } },   // dificultad del muro de bajo del tramo final (equivale al preset anterior de la zona)
  levels: [
      {
        id: 'rave', name: 'CÍRCULO DE FIESTA', fullName: '1. Círculo de Fiesta',
        genre: 'House / Groove',
        renderer: 'rave',
        bpm: 118, halfTime: false,
        primary: '#00f5d4', secondary: '#ff007f', accent: '#9b5de5', bg: '#06060c',
        floorA: [0, 190, 210], floorB: [40, 110, 230],
        musicKey: 'z1_l1', musicAlias: ['1'],
        music: {
          bass: [33,0,0,33, 0,0,36,0, 33,0,0,33, 0,38,0,36],
          bassWave: 'sawtooth', cut: 340, cutAccent: 140, q: 5, decay: 0.14, gain: 0.22,
          lead: [69,0,0,0, 0,0,72,0, 0,0,76,0, 0,0,72,0],
          leadWave: 'triangle', leadVol: 0.08, leadDur: 0.2, leadCut: 2200,
          hats: [0,0,.09,0, 0,0,.09,0, 0,0,.09,0, 0,0,.09,0], clap: [4, 12]
        },
        difficulty: { scale: 1.0, tolerance: 0.84, perfect: 0.30 },
        npcs: Z1_NPCS_L1, npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'elrow', name: 'CARNAVAL / CONFETI', fullName: '2. Carnaval / Confeti Arena',
        genre: 'Elrow / Tech-House Festivo',
        renderer: 'elrow', cameraMonolith: 'festival',
        bpm: 127, halfTime: false,
        primary: '#ffbe0b', secondary: '#ff006e', accent: '#00f5d4', bg: '#140326',
        floorA: [38, 8, 69], floorB: [27, 5, 51],
        musicKey: 'z5_l7', musicAlias: ['elrow'],
        music: {
          bass: [42,0,42,45, 0,42,49,47, 42,0,42,45, 49,0,52,49],
          bassWave: 'sawtooth', cut: 410, cutAccent: 115, q: 6.5, decay: 0.17, gain: 0.22,
          lead: [66,0,0,69, 0,0,73,0, 0,0,76,0, 0,0,69,0],
          leadWave: 'sawtooth', leadVol: 0.045, leadDur: 0.14, leadCut: 2600,
          hats: [0,0,.12,0, 0,0,.12,0, 0,0,.12,0, 0,0,.12,.05], clap: [4, 12]
        },
        difficulty: { scale: 1.0, tolerance: 0.80, perfect: 0.30 },
        npcs: {
          festivalDancers: { density: 70 }, quietNpcs: { density: 10 }, friendTrains: { everyRows: 8, beatStep: 2, length: 3 }, moshPits: { everyRows: 10 },
          totemHolders: true, fanDancers: true, poiSpinners: true, bucketCrews: true, danceCouples: true, mirrorNpcs: true, drinkNpcs: true, guards: { everyRows: 12 }
        },
        npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'lounge_rooftop', name: 'LOUNGE / ROOFTOP', fullName: '3. Lounge / Rooftop Warm-up',
        genre: 'Deep House',
        renderer: 'lounge', cameraMonolith: 'festival',
        bpm: 120, halfTime: false,
        primary: '#ffb86b', secondary: '#ff6fae', accent: '#c77dff', bg: '#0f0828',
        floorA: [46, 28, 40], floorB: [36, 22, 34],
        musicKey: 'a1_lounge', musicAlias: ['lounge'],
        music: {
          bass: [33,0,0,33, 0,0,36,0, 33,0,0,31, 0,0,36,0],
          bassWave: 'triangle', cut: 260, cutAccent: 140, q: 3.5, decay: 0.22, gain: 0.26,
          lead: [64,0,0,0, 67,0,0,0, 71,0,0,0, 69,0,0,67],
          leadWave: 'triangle', leadVol: 0.06, leadDur: 0.28, leadCut: 2000,
          hats: [0,0,.07,0, 0,0,.07,0, 0,0,.07,0, 0,0,.07,.06], clap: [4, 12]
        },
        difficulty: { scale: 0.95, tolerance: 0.86, perfect: 0.32 },
        npcs: Z1_NPCS_L1,
        npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'yacht_sunset', name: 'YACHT / SUNSET', fullName: '4. Yacht / Sunset Deck',
        genre: 'Nu-Disco / Balearic',
        renderer: 'yacht', cameraMonolith: 'festival',
        bpm: 116, halfTime: false,
        primary: '#ffd166', secondary: '#2ec4b6', accent: '#ff8fa3', bg: '#16224d',
        floorA: [150, 98, 58], floorB: [132, 86, 50],
        musicKey: 'a1_yacht', musicAlias: ['yacht'],
        music: {
          bass: [36,0,48,36, 0,48,36,0, 38,0,50,38, 0,50,38,0],
          bassWave: 'sawtooth', cut: 520, cutAccent: 260, q: 4, decay: 0.14, gain: 0.22,
          lead: [72,0,76,0, 79,0,76,0, 74,0,77,0, 81,0,77,0],
          leadWave: 'triangle', leadVol: 0.07, leadDur: 0.2, leadCut: 2800,
          hats: [0,0,.1,0, 0,.05,.1,0, 0,0,.1,0, 0,.05,.1,.06], clap: [4, 12]
        },
        difficulty: { scale: 1.0, tolerance: 0.84, perfect: 0.30 },
        npcs: Z1_NPCS_L2,
        npcScale: { rows: 1.0, density: 1.0 }
      }
  ]
}, function () {

  /* ===== ELROW — PSYCHEDELIC JUNGLE & CARNIVAL =====
     Traído de RAVE OF THE CIRCLE - elrow Edition.html (ambientación y diseño sin cambios):
     carpa psicodélica, gallina Rowgelia, palmeras, banderines, hinchables gigantes, confeti, cañones de CO2. */
  const ElrowFX = lazyModule(function () {
    const PAL = ['#ff006e', '#ffbe0b', '#00f5d4', '#38b000', '#fb5607', '#8338ec', '#ff4d6d', '#70e000'];
    const conf = nxConfetti(PAL, 150);
    let streamers = [], jets = [], infl = [], hold = { lastT: 0 }, lastDrop = false;
    const kinds = ['flamingo', 'banana', 'mushroom', 'toucan'];

    function reset() {
      streamers = []; jets = []; infl = []; hold.lastT = 0; lastDrop = false;
      for (let i = 0; i < 14; i++) infl.push({ kind: kinds[i % 4], col: 0.6 + ((i * 2.3) % (COLS - 1.2)), row: GOAL_ROW + 3 + i * 3.3, z: 95 + (i % 3) * 28, phase: i * 1.1, bob: 1.8 + (i % 4) * 0.35 });
      conf.seed(140);
    }
    const co2 = () => { for (let i = 0; i < 6; i++) jets.push({ col: 0.5 + (i * (COLS - 1)) / 5, life: 1 }); };
    const streamBurst = (n) => { for (let i = 0; i < n; i++) streamers.push({ x: viewW * (0.1 + Math.random() * 0.8), y: viewH * (0.08 + Math.random() * 0.16), vx: (Math.random() - 0.5) * 140, vy: 45 + Math.random() * 90, ph: Math.random() * 6.28, c: PAL[Math.floor(Math.random() * PAL.length)], life: 2.2 }); };

    function onBeat() {
      const d = nxDrop();
      conf.burst(viewW * (0.2 + Math.random() * 0.6), viewH * 0.12, d ? 55 : 16, d ? 240 : 120);
      if (d && beatCount % 2 === 0) { streamBurst(5); co2(); }
      if (d && !lastDrop) { co2(); streamBurst(14); conf.burst(viewW * 0.5, viewH * 0.18, 120, 320); showToast('🎊 ¡EXPLOSIÓN DE CONFETI ELROW!', '#ffbe0b'); }
      lastDrop = d;
    }

    function tick(now) {
      const dt = nxDt(hold, now);
      conf.update(dt, now);
      for (let i = streamers.length - 1; i >= 0; i--) { const s = streamers[i]; s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt; if (s.life <= 0) streamers.splice(i, 1); }
      for (let i = jets.length - 1; i >= 0; i--) { jets[i].life -= dt * 1.35; if (jets[i].life <= 0) jets.splice(i, 1); }
    }

    function mainstage(now, beat) {
      const t = now * 0.001, drop = nxDrop(), sBack = GOAL_ROW - 2.3, sFront = GOAL_ROW, deckZ = 38;
      nxPoly([nxQ(-2.8, sBack, deckZ), nxQ(COLS + 2.8, sBack, deckZ), nxQ(COLS + 2.8, sFront, deckZ), nxQ(-2.8, sFront, deckZ)]); ctx.fillStyle = '#22073b'; ctx.fill();
      nxPoly([nxQ(-2.8, sFront, 0), nxQ(COLS + 2.8, sFront, 0), nxQ(COLS + 2.8, sFront, deckZ), nxQ(-2.8, sFront, deckZ)]); ctx.fillStyle = '#130324'; ctx.fill();
      ctx.strokeStyle = '#ffbe0b'; ctx.lineWidth = 3.5; nxLine(nxQ(-2.8, sFront, deckZ), nxQ(COLS + 2.8, sFront, deckZ));
      const bgBL = nxQ(-2.6, sBack, deckZ), bgBR = nxQ(COLS + 2.6, sBack, deckZ), bgTL = nxQ(-2.6, sBack, 330), bgTR = nxQ(COLS + 2.6, sBack, 330);
      const cx = (bgBL.x + bgBR.x) * 0.5, cy = (bgTL.y + bgBL.y) * 0.5, w = bgBR.x - bgBL.x, h = bgBL.y - bgTL.y;
      nxPoly([bgTL, bgTR, bgBR, bgBL]);
      const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, w * 0.75);
      g.addColorStop(0, drop ? '#ff006e' : '#8338ec'); g.addColorStop(0.5, '#3a0ca3'); g.addColorStop(1, '#140326'); ctx.fillStyle = g; ctx.fill();
      ctx.save(); nxPoly([bgTL, bgTR, bgBR, bgBL]); ctx.clip();
      for (let i = 0; i < 18; i++) {
        const a1 = t * (drop ? 0.65 : 0.3) + (i / 18) * Math.PI * 2, a2 = a1 + Math.PI / 18;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,190,11,0.24)' : 'rgba(0,245,212,0.2)';
        ctx.beginPath(); ctx.moveTo(cx, cy + h * 0.15); ctx.lineTo(cx + Math.cos(a1) * w, cy + Math.sin(a1) * w); ctx.lineTo(cx + Math.cos(a2) * w, cy + Math.sin(a2) * w); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      for (const side of [-1, 1]) {
        const baseP = nxQ(side < 0 ? -1.9 : COLS + 1.9, sBack + 0.2, deckZ), topP = nxQ(side < 0 ? -1.3 : COLS + 1.3, sBack + 0.2, 260), sc = baseP.scale;
        ctx.strokeStyle = '#7f4f24'; ctx.lineWidth = Math.max(4, 14 * sc); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(baseP.x, baseP.y); ctx.quadraticCurveTo(baseP.x - side * 24 * sc, (baseP.y + topP.y) * 0.5, topP.x, topP.y); ctx.stroke();
        const lc = ['#38b000', '#70e000', '#00f5d4', '#ffbe0b'];
        for (let lf = 0; lf < 7; lf++) {
          const ang = -Math.PI * 0.85 + (lf / 6) * Math.PI * 1.1 + Math.sin(t * 2 + lf) * 0.08, len = (75 + (lf % 2) * 20) * sc;
          ctx.strokeStyle = lc[lf % 4]; ctx.lineWidth = Math.max(2, 6 * sc);
          ctx.beginPath(); ctx.moveTo(topP.x, topP.y); ctx.quadraticCurveTo(topP.x + Math.cos(ang) * len * 0.6, topP.y + Math.sin(ang) * len * 0.4 - 16 * sc, topP.x + Math.cos(ang) * len, topP.y + Math.sin(ang) * len + 18 * sc); ctx.stroke();
        }
      }
      // Gallina Rowgelia
      const rp = nxQ(COLS * 0.5, sBack + 0.15, 195), rs = rp.scale * (1 + beat * 0.08), bob = Math.sin(t * 6) * 8 * rs;
      ctx.save(); ctx.translate(rp.x, rp.y + bob);
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(side * 52 * rs, 10 * rs); ctx.rotate(side * (0.35 + Math.sin(t * 8) * 0.28 + beat * 0.3));
        ctx.fillStyle = '#ffbe0b'; ctx.strokeStyle = '#ff006e'; ctx.lineWidth = Math.max(1.5, 3 * rs);
        ctx.beginPath(); ctx.ellipse(side * 24 * rs, 0, 32 * rs, 16 * rs, 0, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore();
      }
      ctx.fillStyle = '#ffd60a'; ctx.strokeStyle = '#ff006e'; ctx.lineWidth = Math.max(2, 3.5 * rs);
      ctx.beginPath(); ctx.ellipse(0, 0, 56 * rs, 62 * rs, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ff0055';
      for (let c = -1; c <= 1; c++) { ctx.beginPath(); ctx.ellipse(c * 16 * rs, -64 * rs + Math.abs(c) * 6 * rs, 13 * rs, 22 * rs, c * 0.25, 0, 6.2832); ctx.fill(); }
      for (const side of [-1, 1]) {
        ctx.fillStyle = '#140324'; ctx.strokeStyle = '#00f5d4'; ctx.lineWidth = Math.max(1.5, 3 * rs);
        ctx.beginPath(); ctx.arc(side * 21 * rs, -12 * rs, 17 * rs, 0, 6.2832); ctx.fill(); ctx.stroke();
        ctx.fillStyle = side < 0 ? '#ff006e' : '#00f5d4'; ctx.beginPath(); ctx.arc(side * 17 * rs, -16 * rs, 5 * rs, 0, 6.2832); ctx.fill();
      }
      ctx.strokeStyle = '#00f5d4'; ctx.lineWidth = Math.max(2, 4 * rs); nxLine({ x: -5 * rs, y: -12 * rs }, { x: 5 * rs, y: -12 * rs });
      ctx.fillStyle = '#fb5607'; ctx.beginPath(); ctx.moveTo(-18 * rs, 12 * rs); ctx.lineTo(18 * rs, 12 * rs); ctx.lineTo(0, 34 * rs); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ff0055'; ctx.beginPath(); ctx.arc(0, 40 * rs, 10 * rs, 0, 6.2832); ctx.fill();
      ctx.restore();
      // Cabina DJ
      const djL = nxQ(COLS * 0.3, sBack + 0.85, deckZ), djR = nxQ(COLS * 0.7, sBack + 0.85, deckZ), djTL = nxQ(COLS * 0.3, sBack + 0.85, deckZ + 32), djTR = nxQ(COLS * 0.7, sBack + 0.85, deckZ + 32);
      nxPoly([djTL, djTR, djR, djL]); ctx.fillStyle = '#ff006e'; ctx.fill(); ctx.strokeStyle = '#ffbe0b'; ctx.lineWidth = 3; ctx.stroke();
      if (djTL.scale > 0.25) { ctx.fillStyle = '#fff'; ctx.font = `900 ${Math.max(11, Math.round(18 * djTL.scale))}px system-ui`; ctx.textAlign = 'center'; ctx.fillText('elrow', (djTL.x + djTR.x) * 0.5, (djTL.y + djL.y) * 0.5 + 5 * djTL.scale); }
      for (const jet of jets) {
        const p = nxQ(jet.col, sFront, deckZ), jH = (120 + (1 - jet.life) * 90) * p.scale, gr = ctx.createLinearGradient(p.x, p.y, p.x, p.y - jH);
        gr.addColorStop(0, `rgba(255,255,255,${0.85 * jet.life})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gr;
        ctx.beginPath(); ctx.moveTo(p.x - 6 * p.scale, p.y); ctx.lineTo(p.x + 6 * p.scale, p.y); ctx.lineTo(p.x + 28 * p.scale, p.y - jH); ctx.lineTo(p.x - 28 * p.scale, p.y - jH); ctx.closePath(); ctx.fill();
      }
    }

    function bunting(now, beat) {
      const t = now * 0.001;
      [6, 14, 22, 30, 38].forEach((rr, idx) => {
        const r = GOAL_ROW + rr, pL = nxQ(-0.8, r, 210), pR = nxQ(COLS + 0.8, r, 210);
        if (pL.scale < 0.2 || pL.y > viewH * 0.65) return;
        ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = Math.max(1, 1.5 * pL.scale);
        ctx.beginPath(); ctx.moveTo(pL.x, pL.y); ctx.quadraticCurveTo((pL.x + pR.x) * 0.5, pL.y + 24 * pL.scale, pR.x, pR.y); ctx.stroke();
        for (let f = 0; f < 12; f++) {
          const u = (f + 0.5) / 12, fx = nxLerp(pL.x, pR.x, u), fy = nxLerp(pL.y, pR.y, u) + Math.sin(u * Math.PI) * 24 * pL.scale, sway = Math.sin(t * 4 + f + idx) * 3 * pL.scale, fw = 8 * pL.scale, fh = (14 + beat * 3) * pL.scale;
          ctx.fillStyle = PAL[(f + idx * 2) % PAL.length]; ctx.beginPath(); ctx.moveTo(fx - fw, fy); ctx.lineTo(fx + fw, fy); ctx.lineTo(fx + sway, fy + fh); ctx.closePath(); ctx.fill();
        }
      });
    }

    function inflatable(inf, now, beat) {
      const t = now * 0.001, bob = Math.sin(t * inf.bob + inf.phase) * 14 + beat * 8, sway = Math.cos(t * 1.4 + inf.phase) * 0.35;
      const p = nxQ(inf.col + sway, inf.row, inf.z + bob);
      if (p.scale < 0.22 || p.y > viewH * 0.82) return;
      const sc = p.scale * 1.25;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(Math.sin(t * 1.8 + inf.phase) * 0.16);
      if (inf.kind === 'flamingo') {
        ctx.fillStyle = '#ff4d94'; ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(1.5, 2.2 * sc);
        ctx.beginPath(); ctx.ellipse(0, 0, 28 * sc, 15 * sc, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#ff4d94'; ctx.lineWidth = Math.max(3, 7 * sc); ctx.beginPath(); ctx.moveTo(16 * sc, -4 * sc); ctx.quadraticCurveTo(28 * sc, -30 * sc, 14 * sc, -34 * sc); ctx.stroke();
        ctx.fillStyle = '#140324'; ctx.beginPath(); ctx.arc(10 * sc, -34 * sc, 3.5 * sc, 0, 6.2832); ctx.fill();
      } else if (inf.kind === 'banana') {
        ctx.fillStyle = '#ffd60a'; ctx.strokeStyle = '#fb5607'; ctx.lineWidth = Math.max(1.5, 2.2 * sc);
        ctx.beginPath(); ctx.arc(0, -10 * sc, 30 * sc, 0.2, Math.PI - 0.2); ctx.quadraticCurveTo(0, 8 * sc, 29 * sc, -4 * sc); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (inf.kind === 'mushroom') {
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(-8 * sc, 0, 16 * sc, 18 * sc);
        ctx.fillStyle = '#ff006e'; ctx.beginPath(); ctx.arc(0, 0, 26 * sc, Math.PI, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffbe0b';
        [[-10, -10, 4], [9, -12, 4.5], [0, -18, 3.5]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x * sc, y * sc, r * sc, 0, 6.2832); ctx.fill(); });
      } else {
        ctx.fillStyle = '#1e1b4b'; ctx.beginPath(); ctx.ellipse(0, 0, 22 * sc, 14 * sc, 0, 0, 6.2832); ctx.fill();
        ctx.fillStyle = '#ffbe0b'; ctx.beginPath(); ctx.moveTo(14 * sc, -6 * sc); ctx.lineTo(36 * sc, -2 * sc); ctx.lineTo(14 * sc, 5 * sc); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }

    function drawBackground(now) {
      tick(now);
      const cfg = getActiveCamParams(), horizonY = viewH * cfg.horizonYRatio, t = now * 0.001, beat = pulseScale, drop = nxDrop();
      const sky = ctx.createLinearGradient(0, 0, 0, horizonY + viewH * 0.28);
      sky.addColorStop(0, '#120224'); sky.addColorStop(0.55, drop ? '#4a0754' : '#280747'); sky.addColorStop(1, '#190530');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, viewW, viewH);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 14; i++) {
        const bx = viewW * (0.08 + (i / 13) * 0.84), sweep = Math.sin(t * (drop ? 2.1 : 1.1) + i * 0.7) * viewW * 0.28;
        ctx.strokeStyle = PAL[i % PAL.length]; ctx.globalAlpha = 0.14 + beat * 0.1; ctx.lineWidth = 22 + beat * 10; nxLine({ x: bx, y: -20 }, { x: bx + sweep, y: viewH * 0.75 });
      }
      ctx.restore();
      const fl = nxFloor({
        side: '#18042e', goal: `rgba(255,190,11,${0.55 + beat * 0.3})`, goalLine: '#ffffff', grid: 'rgba(255,190,11,0.22)', rail: '#ffbe0b',
        slip: 'rgba(0,245,212,0.38)', sticky: 'rgba(0,245,212,0.38)', labelCol: '#ffbe0b', label: m => `🌴 ROWSHOW SECTOR ${m}m`,
        tile: (r, c, ch) => ch ? '#260845' : '#1b0533',
        over: (r, c) => { ctx.save(); ctx.globalAlpha = (drop ? 0.22 : 0.10) + beat * 0.12; ctx.fillStyle = PAL[(r + c) % PAL.length]; ctx.fill(); ctx.restore(); }
      });
      mainstage(now, beat);
      bunting(now, beat);
      nxSideCrowd(now, [-3.2, -2.1, -1.1, -0.5, COLS + 0.5, COLS + 1.1, COLS + 2.1, COLS + 3.2], fl.minRow, fl.maxRow, PAL, beat);
    }
    function drawFront(now) {
      const beat = pulseScale;
      infl.forEach(inf => { const lo = Math.floor(cameraRow - 22), hi = Math.ceil(cameraRow + 2.4); if (inf.row >= lo && inf.row <= hi) inflatable(inf, now, beat); });
      conf.draw();
      const t = now * 0.001;
      streamers.forEach(st => { ctx.save(); ctx.strokeStyle = st.c; ctx.lineWidth = 3.5; ctx.beginPath(); for (let k = 0; k < 6; k++) { const sx = st.x + Math.sin(t * 7 + st.ph + k * 0.9) * 14, sy = st.y - k * 9; k === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy); } ctx.stroke(); ctx.restore(); });
    }
    return { reset, onBeat, drawBackground, drawFront };
  });
  registerStage('elrow', () => ({ drawBackground: (now) => ElrowFX.drawBackground(now), drawFront: (now) => ElrowFX.drawFront(now), onBeat: () => ElrowFX.onBeat(), reset: () => ElrowFX.reset() }));

  /* ===== LOUNGE / ROOFTOP WARM-UP — Deep House =====
     Azotea al atardecer: skyline con ventanas, luces de cuerda (bistro), barandal de cristal, palmeras en macetas,
     sofás con velas, pérgola con faroles y cabina DJ con letrero de neón. Mapa de calentamiento: luz cálida y suave. */
  const LoungeFX = lazyModule(function () {
    const WARM = ['#ffb86b', '#ff6fae', '#ffd9a0', '#c77dff'];
    let motes = [], hold = { lastT: 0 };
    function reset() {
      hold.lastT = 0; motes = [];
      for (let i = 0; i < 34; i++) motes.push({ x: Math.random(), y: 0.1 + Math.random() * 0.85, r: 6 + Math.random() * 22, vx: (Math.random() - 0.5) * 0.012, vy: -0.006 - Math.random() * 0.012, a: 0.05 + Math.random() * 0.12, c: WARM[i % 4] });
    }
    function tick(now) { const dt = nxDt(hold, now); motes.forEach(m => { m.x += m.vx * dt; m.y += m.vy * dt; if (m.y < 0.04) { m.y = 1.02; m.x = Math.random(); } }); }
    function skyline(hz, t) {
      [{ col: '#1d1033', hmin: 26, hr: 60, w: 46, off: 0 }, { col: '#120a24', hmin: 14, hr: 42, w: 34, off: 17 }].forEach((L, li) => {
        for (let x = -L.off, i = 0; x < viewW + 40; i++) {
          const w = L.w * (0.7 + nxHash(i * 3.1 + li * 9) * 0.8), h = (L.hmin + nxHash(i * 7.7 + li * 5) * L.hr) * Math.max(0.55, hz / 220);
          ctx.fillStyle = L.col; ctx.fillRect(x, hz - h, w + 1, h);
          if (li === 0) for (let k = 0; k < 6; k++) { const wx = x + 5 + nxHash(i * 13 + k) * (w - 10), wy = hz - h + 6 + nxHash(i * 29 + k * 3) * (h - 10); if (nxHash(i * 5 + k + Math.floor(t * 0.15)) > 0.45) { ctx.fillStyle = k % 3 === 0 ? 'rgba(255,214,150,0.85)' : 'rgba(255,170,110,0.6)'; ctx.fillRect(wx, wy, 2.4, 3.2); } }
          x += w;
        }
      });
    }
    function drawBackground(now) {
      tick(now);
      const cfg = getActiveCamParams(), W = viewW, H = viewH, hz = H * cfg.horizonYRatio, t = now * 0.001, beat = pulseScale, drop = nxDrop();
      const sky = ctx.createLinearGradient(0, 0, 0, hz * 1.25); sky.addColorStop(0, '#0f0828'); sky.addColorStop(0.45, '#35124d'); sky.addColorStop(0.8, '#a5427a'); sky.addColorStop(1, '#ff9a5c');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,240,225,0.9)'; ctx.beginPath(); ctx.arc(W * 0.8, hz * 0.32, Math.max(10, hz * 0.07), 0, 6.2832); ctx.fill();
      for (let i = 0; i < 26; i++) { ctx.globalAlpha = 0.2 + 0.6 * Math.abs(Math.sin(t * 1.3 + i)); ctx.fillStyle = '#fff'; ctx.fillRect((i * 211.3) % W, (i * 67.7) % (hz * 0.6), 1.5, 1.5); } ctx.globalAlpha = 1;
      skyline(hz, t);
      const fl = nxFloor({
        side: '#140a22', goal: `rgba(255,184,107,${0.5 + beat * 0.3})`, goalLine: '#ffe2b8', grid: 'rgba(255,184,107,0.16)', rail: '#ffb86b', slip: 'rgba(199,125,255,0.30)', sticky: 'rgba(255,111,174,0.30)', labelCol: '#ffb86b', label: m => `☾ LOUNGE ${m}m`,
        tile: (r, c, ch) => { const g = beat * (drop ? 14 : 8); return `rgb(${((ch ? 46 : 36) + g) | 0},${((ch ? 28 : 22) + g * 0.6) | 0},${((ch ? 40 : 34) + g * 0.5) | 0})`; }
      });
      // barandal de cristal + postes
      for (const cc of [-0.55, COLS + 0.55]) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,200,140,0.55)'; ctx.lineWidth = 2; ctx.beginPath();
        for (let r = fl.minRow; r <= fl.maxRow + 1; r++) { const p = nxQ(cc, r, 46); r === fl.minRow ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); } ctx.stroke(); ctx.restore();
        for (let r = fl.minRow; r <= fl.maxRow; r++) { if ((r - GOAL_ROW) % 2) continue; const b = nxQ(cc, r, 0), a = nxQ(cc, r, 46); ctx.strokeStyle = 'rgba(255,225,190,0.5)'; ctx.lineWidth = Math.max(1, 2.4 * b.scale); nxLine(b, a); }
      }
      // luces de cuerda (bistro)
      for (let r = Math.ceil(fl.minRow / 6) * 6; r <= fl.maxRow; r += 6) {
        if (r < GOAL_ROW + 3) continue; const pL = nxQ(-0.9, r, 215), pR = nxQ(COLS + 0.9, r, 215); if (pL.scale < 0.15 || pL.y > H * 0.7) continue;
        ctx.strokeStyle = 'rgba(30,20,30,0.8)'; ctx.lineWidth = Math.max(1, 1.4 * pL.scale); ctx.beginPath(); ctx.moveTo(pL.x, pL.y); ctx.quadraticCurveTo((pL.x + pR.x) / 2, pL.y + 34 * pL.scale, pR.x, pR.y); ctx.stroke();
        for (let b = 0; b < 15; b++) { const u = (b + 0.5) / 15, bx = nxLerp(pL.x, pR.x, u), by = nxLerp(pL.y, pR.y, u) + Math.sin(u * Math.PI) * 17 * pL.scale, tw = 0.6 + 0.4 * Math.sin(t * 3 + b + r), rr = Math.max(2, 5.5 * pL.scale * (1 + beat * 0.2));
          const g = ctx.createRadialGradient(bx, by, 0, bx, by, rr * 3); g.addColorStop(0, `rgba(255,214,140,${0.9 * tw})`); g.addColorStop(1, 'rgba(255,160,80,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, rr * 3, 0, 6.2832); ctx.fill(); }
      }
      // palmeras en macetas y sofás con velas
      for (let r = fl.minRow; r <= fl.maxRow; r++) {
        const rel = r - GOAL_ROW; if (rel < 2) continue;
        if (rel % 5 === 1) { const side = (rel / 5 | 0) % 2 ? -1 : 1, p = nxQ(side < 0 ? -1.4 : COLS + 1.4, r + 0.5, 0); if (p.scale > 0.16) {
          const s = p.scale; ctx.fillStyle = '#3a2338'; ctx.fillRect(p.x - 11 * s, p.y - 20 * s, 22 * s, 20 * s);
          for (let l = 0; l < 7; l++) { const a = -Math.PI * 0.95 + (l / 6) * Math.PI * 0.9 + Math.sin(t * 1.4 + l + r) * 0.05; ctx.strokeStyle = l % 2 ? '#2f7d5a' : '#3fa070'; ctx.lineWidth = Math.max(1.5, 4 * s); ctx.beginPath(); ctx.moveTo(p.x, p.y - 20 * s); ctx.quadraticCurveTo(p.x + Math.cos(a) * 30 * s, p.y - 20 * s - 30 * s + Math.sin(a) * 18 * s, p.x + Math.cos(a) * 56 * s, p.y - 20 * s + Math.sin(a) * 38 * s + 22 * s); ctx.stroke(); } } }
        if (rel % 7 === 3) { const side = (rel / 7 | 0) % 2 ? -1 : 1, c0 = side < 0 ? -2.5 : COLS + 1.5, a = nxQ(c0, r, 0), b = nxQ(c0 + 1, r, 0), c = nxQ(c0 + 1, r, 26), d = nxQ(c0, r, 26);
          if (a.scale > 0.16) { nxPoly([d, c, b, a]); ctx.fillStyle = '#3b2347'; ctx.fill(); ctx.strokeStyle = '#ff6fae'; ctx.lineWidth = Math.max(1, 1.6 * a.scale); ctx.stroke();
            const cx = (a.x + b.x) / 2, cy = a.y - 34 * a.scale, g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 20 * a.scale * (1 + beat * 0.3)); g.addColorStop(0, 'rgba(255,200,120,0.9)'); g.addColorStop(1, 'rgba(255,140,60,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 20 * a.scale * 1.3, 0, 6.2832); ctx.fill(); } }
      }
      // pérgola, faroles, cabina DJ y neón
      const sB = GOAL_ROW - 2.0, dz = 36;
      nxPoly([nxQ(-1.6, sB, dz), nxQ(COLS + 1.6, sB, dz), nxQ(COLS + 1.6, GOAL_ROW, dz), nxQ(-1.6, GOAL_ROW, dz)]); ctx.fillStyle = '#2a1626'; ctx.fill();
      const wBL = nxQ(0.2, sB, dz), wBR = nxQ(COLS - 0.2, sB, dz), wT = nxQ(COLS * 0.5, sB, 300), mx = (wBL.x + wBR.x) / 2;
      ctx.beginPath(); ctx.moveTo(wBL.x, wBL.y); ctx.lineTo(wBL.x, wT.y + 40 * wT.scale); ctx.quadraticCurveTo(wBL.x, wT.y, mx, wT.y); ctx.quadraticCurveTo(wBR.x, wT.y, wBR.x, wT.y + 40 * wT.scale); ctx.lineTo(wBR.x, wBR.y); ctx.closePath();
      const wg = ctx.createLinearGradient(0, wT.y, 0, wBL.y); wg.addColorStop(0, 'rgba(255,150,90,0.85)'); wg.addColorStop(1, 'rgba(120,40,90,0.9)'); ctx.fillStyle = wg; ctx.fill(); ctx.strokeStyle = '#ffd9a0'; ctx.lineWidth = Math.max(2, 4 * wT.scale); ctx.stroke();
      const beam1 = nxQ(-0.4, sB + 0.3, 250), beam2 = nxQ(COLS + 0.4, sB + 0.3, 250); ctx.strokeStyle = '#5a3a2a'; ctx.lineWidth = Math.max(3, 8 * beam1.scale); nxLine(beam1, beam2);
      [0.8, COLS * 0.5, COLS - 0.8].forEach((c, i) => { const p = nxQ(c, sB + 0.3, 250), sw = Math.sin(t * 1.5 + i * 2) * 5 * p.scale, ly = p.y + 34 * p.scale, g = ctx.createRadialGradient(p.x + sw, ly, 0, p.x + sw, ly, 40 * p.scale * (1 + beat * 0.25)); g.addColorStop(0, 'rgba(255,200,120,0.95)'); g.addColorStop(1, 'rgba(255,120,60,0)');
        ctx.strokeStyle = '#2a1a1a'; ctx.lineWidth = 1.4; nxLine(p, { x: p.x + sw, y: ly - 8 * p.scale }); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x + sw, ly, 40 * p.scale, 0, 6.2832); ctx.fill(); ctx.fillStyle = '#ffe2b8'; ctx.fillRect(p.x + sw - 6 * p.scale, ly - 8 * p.scale, 12 * p.scale, 16 * p.scale); });
      const dL = nxQ(COLS * 0.3, sB + 0.9, dz), dR = nxQ(COLS * 0.7, sB + 0.9, dz), dTL = nxQ(COLS * 0.3, sB + 0.9, dz + 30), dTR = nxQ(COLS * 0.7, sB + 0.9, dz + 30);
      nxPoly([dTL, dTR, dR, dL]); ctx.fillStyle = '#1b0f1c'; ctx.fill(); ctx.strokeStyle = '#ff6fae'; ctx.lineWidth = Math.max(1.5, 2.4 * dL.scale); ctx.stroke();
      if (dTL.scale > 0.2) { ctx.save(); ctx.shadowColor = '#ff6fae'; ctx.shadowBlur = 16 + beat * 10; ctx.fillStyle = '#ffd1ec'; ctx.font = `900 ${Math.max(10, Math.round(20 * dTL.scale))}px system-ui`; ctx.textAlign = 'center'; ctx.fillText('LOUNGE', mx, wT.y + 62 * wT.scale); ctx.restore(); }
      nxSideCrowd(now, [-2.6, -1.9, -1.2, COLS + 1.2, COLS + 1.9, COLS + 2.6], fl.minRow, fl.maxRow, WARM, beat);
    }
    function drawFront() {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      motes.forEach(m => { const x = m.x * viewW, y = m.y * viewH, g = ctx.createRadialGradient(x, y, 0, x, y, m.r); g.addColorStop(0, nxRgba(m.c, m.a)); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, m.r, 0, 6.2832); ctx.fill(); });
      ctx.restore();
    }
    return { reset, onBeat() { }, drawBackground, drawFront };
  });
  registerStage('lounge', () => ({ drawBackground: (n) => LoungeFX.drawBackground(n), drawFront: (n) => LoungeFX.drawFront(n), onBeat: () => LoungeFX.onBeat(), reset: () => LoungeFX.reset() }));

  /* ===== YACHT / SUNSET DECK — Nu-Disco / Balearic =====
     Cubierta de madera al atardecer: sol que baja a medida que avanzas, mar con destellos, velas lejanas, gaviotas,
     barandas cromadas con cabo y salvavidas, banderines y la popa con toldo a rayas y cabina DJ. */
  const YachtFX = lazyModule(function () {
    const SUN = ['#ffd166', '#ff8fa3', '#2ec4b6', '#fff3d6'];
    let gulls = [], hold = { lastT: 0 };
    const progress = () => nxClamp(1 - (player.row - GOAL_ROW) / LEVEL_STEPS);
    function reset() { hold.lastT = 0; gulls = []; for (let i = 0; i < 6; i++) gulls.push({ x: Math.random(), y: 0.08 + Math.random() * 0.5, sp: 0.02 + Math.random() * 0.03, ph: Math.random() * 6.28, s: 0.7 + Math.random() * 0.8 }); }
    function drawBackground(now) {
      const dt = nxDt(hold, now); gulls.forEach(g => { g.x += g.sp * dt; if (g.x > 1.1) { g.x = -0.1; g.y = 0.08 + Math.random() * 0.5; } });
      const cfg = getActiveCamParams(), W = viewW, H = viewH, hz = H * cfg.horizonYRatio, t = now * 0.001, beat = pulseScale, drop = nxDrop(), prog = progress();
      const sunY = hz - hz * (0.38 - prog * 0.3), sunR = Math.max(20, hz * 0.2), sx = W * 0.5;
      const sky = ctx.createLinearGradient(0, 0, 0, hz); sky.addColorStop(0, '#16224d'); sky.addColorStop(0.4, '#6d3a8c'); sky.addColorStop(0.75, '#ff7aa2'); sky.addColorStop(1, '#ffb36b'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, hz + 2);
      const sea = ctx.createLinearGradient(0, hz, 0, H); sea.addColorStop(0, '#d8785a'); sea.addColorStop(0.12, '#2b5d8a'); sea.addColorStop(1, '#0a2a4d'); ctx.fillStyle = sea; ctx.fillRect(0, hz, W, H - hz);
      const sg = ctx.createRadialGradient(sx, sunY, 0, sx, sunY, sunR * 3.2); sg.addColorStop(0, 'rgba(255,230,160,0.95)'); sg.addColorStop(0.3, 'rgba(255,160,110,0.45)'); sg.addColorStop(1, 'rgba(255,120,120,0)'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, hz + 4);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, hz); ctx.clip(); ctx.fillStyle = '#fff1c4'; ctx.beginPath(); ctx.arc(sx, sunY, sunR * (1 + beat * 0.03), 0, 6.2832); ctx.fill(); ctx.restore();
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 16; i++) { const y = hz + 4 + i * (H - hz) * 0.035, w = sunR * (1.2 + i * 0.22) * (0.7 + 0.3 * Math.sin(t * 2 + i)), a = 0.34 * (1 - i / 16); ctx.fillStyle = `rgba(255,200,130,${a})`; ctx.fillRect(sx - w, y, w * 2, 2 + i * 0.25); }
      ctx.restore();
      [[0.22, 0.9], [0.7, 0.7], [0.86, 1.1]].forEach(([fx, s], i) => { const bx = W * fx, by = hz + 2 + Math.sin(t + i) * 1.5, k = s * Math.max(0.6, hz / 220); ctx.fillStyle = '#2a1c3a'; ctx.beginPath(); ctx.moveTo(bx, by - 26 * k); ctx.lineTo(bx + 15 * k, by - 3 * k); ctx.lineTo(bx, by - 3 * k); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(bx - 3 * k, by - 22 * k); ctx.lineTo(bx - 14 * k, by - 3 * k); ctx.lineTo(bx - 3 * k, by - 3 * k); ctx.closePath(); ctx.fill(); ctx.fillRect(bx - 12 * k, by - 3 * k, 26 * k, 3 * k); });
      const fl = nxFloor({
        side: 'rgba(10,50,90,0.55)', goal: `rgba(255,209,102,${0.5 + beat * 0.3})`, goalLine: '#fff3d6', grid: 'rgba(60,30,10,0.55)', rail: '#e8eef5', slip: 'rgba(46,196,182,0.30)', sticky: 'rgba(255,143,163,0.30)', labelCol: '#fff3d6', label: m => `⚓ CUBIERTA ${m}m`,
        tile: (r, c, ch) => { const g = beat * (drop ? 12 : 6); return `rgb(${((ch ? 150 : 132) + g) | 0},${((ch ? 98 : 86) + g * 0.6) | 0},${((ch ? 58 : 50) + g * 0.3) | 0})`; },
        over: (r, c) => { ctx.save(); ctx.globalAlpha = 0.16 + prog * 0.1; ctx.fillStyle = '#ff7a3d'; ctx.fill(); ctx.restore(); }
      });
      // espuma de las olas a los costados
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(235,248,255,0.5)'; ctx.lineWidth = 1.6;
      for (const cc of [-1.9, COLS + 1.9, -3.4, COLS + 3.4]) for (let r = fl.minRow; r <= fl.maxRow; r++) { const ph = (r * 0.7 + t * 1.6) % 2; if (ph > 0.9) continue; const a = nxQ(cc, r + ph * 0.5, 0), b = nxQ(cc + (cc < 0 ? -0.5 : 0.5), r + ph * 0.5 + 0.35, 0); nxLine(a, b); }
      ctx.restore();
      // barandas cromadas con cabo y salvavidas
      for (const cc of [-0.45, COLS + 0.45]) {
        ctx.strokeStyle = 'rgba(235,242,250,0.85)'; ctx.lineWidth = 2.4; ctx.beginPath(); for (let r = fl.minRow; r <= fl.maxRow + 1; r++) { const p = nxQ(cc, r, 44); r === fl.minRow ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); } ctx.stroke();
        ctx.strokeStyle = 'rgba(210,225,240,0.5)'; ctx.lineWidth = 1.4; ctx.beginPath(); for (let r = fl.minRow; r <= fl.maxRow + 1; r++) { const p = nxQ(cc, r, 24); r === fl.minRow ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); } ctx.stroke();
        for (let r = fl.minRow; r <= fl.maxRow; r++) { if ((r - GOAL_ROW) % 2) continue; const b = nxQ(cc, r, 0), a = nxQ(cc, r, 44); ctx.strokeStyle = '#f4f8fc'; ctx.lineWidth = Math.max(1, 2.6 * b.scale); nxLine(b, a); }
        for (let r = fl.minRow; r <= fl.maxRow; r++) { if ((r - GOAL_ROW) % 12 !== 5) continue; const p = nxQ(cc, r + 0.5, 28), s = p.scale * 11; if (p.scale < 0.18) continue; ctx.strokeStyle = '#ff4d5a'; ctx.lineWidth = Math.max(2, s * 0.5); ctx.beginPath(); ctx.arc(p.x, p.y, s, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.setLineDash([s * 0.9, s * 0.9]); ctx.stroke(); ctx.setLineDash([]); }
      }
      // banderines
      for (let r = Math.ceil(fl.minRow / 8) * 8; r <= fl.maxRow; r += 8) { if (r < GOAL_ROW + 4) continue; const pL = nxQ(-0.45, r, 210), pR = nxQ(COLS + 0.45, r, 210); if (pL.scale < 0.15 || pL.y > H * 0.6) continue;
        ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(pL.x, pL.y); ctx.quadraticCurveTo((pL.x + pR.x) / 2, pL.y + 26 * pL.scale, pR.x, pR.y); ctx.stroke();
        for (let f = 0; f < 13; f++) { const u = (f + 0.5) / 13, fx = nxLerp(pL.x, pR.x, u), fy = nxLerp(pL.y, pR.y, u) + Math.sin(u * Math.PI) * 13 * pL.scale, sw = Math.sin(t * 3 + f + r) * 2 * pL.scale; ctx.fillStyle = SUN[(f + r) % 4]; ctx.beginPath(); ctx.moveTo(fx - 7 * pL.scale, fy); ctx.lineTo(fx + 7 * pL.scale, fy); ctx.lineTo(fx + sw, fy + 14 * pL.scale); ctx.closePath(); ctx.fill(); } }
      // popa: toldo a rayas, palmeras y cabina DJ
      const sB = GOAL_ROW - 2.0, dz = 34;
      nxPoly([nxQ(-1.4, sB, dz), nxQ(COLS + 1.4, sB, dz), nxQ(COLS + 1.4, GOAL_ROW, dz), nxQ(-1.4, GOAL_ROW, dz)]); ctx.fillStyle = '#7a4f2f'; ctx.fill(); ctx.strokeStyle = '#e8eef5'; ctx.lineWidth = 2.6; nxLine(nxQ(-1.4, GOAL_ROW, dz), nxQ(COLS + 1.4, GOAL_ROW, dz));
      const aL = nxQ(-0.9, sB, 210), aR = nxQ(COLS + 0.9, sB, 210), aL2 = nxQ(-1.3, sB + 1.4, 150), aR2 = nxQ(COLS + 1.3, sB + 1.4, 150);
      for (let s = 0; s < 8; s++) { const u0 = s / 8, u1 = (s + 1) / 8; nxPoly([{ x: nxLerp(aL.x, aR.x, u0), y: nxLerp(aL.y, aR.y, u0) }, { x: nxLerp(aL.x, aR.x, u1), y: nxLerp(aL.y, aR.y, u1) }, { x: nxLerp(aL2.x, aR2.x, u1), y: nxLerp(aL2.y, aR2.y, u1) }, { x: nxLerp(aL2.x, aR2.x, u0), y: nxLerp(aL2.y, aR2.y, u0) }]); ctx.fillStyle = s % 2 ? '#f4f8fc' : '#2ec4b6'; ctx.fill(); }
      for (const c of [-0.9, COLS + 0.9]) { ctx.strokeStyle = '#e8eef5'; ctx.lineWidth = Math.max(2, 5 * aL.scale); nxLine(nxQ(c, sB, dz), nxQ(c, sB, 210)); }
      const dL = nxQ(COLS * 0.3, sB + 0.8, dz), dR = nxQ(COLS * 0.7, sB + 0.8, dz), dTL = nxQ(COLS * 0.3, sB + 0.8, dz + 30), dTR = nxQ(COLS * 0.7, sB + 0.8, dz + 30);
      nxPoly([dTL, dTR, dR, dL]); ctx.fillStyle = '#f4f8fc'; ctx.fill(); ctx.strokeStyle = '#2ec4b6'; ctx.lineWidth = Math.max(1.5, 2.4 * dL.scale); ctx.stroke();
      if (dTL.scale > 0.2) { ctx.fillStyle = '#16224d'; ctx.font = `900 ${Math.max(8, Math.round(11 * dTL.scale))}px system-ui`; ctx.textAlign = 'center'; ctx.fillText('SUNSET DECK • BALEARIC', (dTL.x + dTR.x) / 2, (dTL.y + dL.y) / 2 + 4 * dTL.scale); }
      nxSideCrowd(now, [-2.0, -1.3, -0.8, COLS + 0.8, COLS + 1.3, COLS + 2.0], fl.minRow, fl.maxRow, SUN, beat);
      gulls.forEach(g => { const x = g.x * W, y = g.y * hz + Math.sin(t * 2 + g.ph) * 6, fl2 = Math.sin(t * 7 + g.ph) * 5 * g.s; ctx.strokeStyle = 'rgba(30,20,50,0.7)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - 10 * g.s, y + fl2); ctx.quadraticCurveTo(x - 4 * g.s, y - 4 * g.s, x, y); ctx.quadraticCurveTo(x + 4 * g.s, y - 4 * g.s, x + 10 * g.s, y + fl2); ctx.stroke(); });
    }
    function drawFront(now) {
      const W = viewW, H = viewH, hz = H * getActiveCamParams().horizonYRatio, sunY = hz - hz * (0.38 - progress() * 0.3);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(W * 0.5, sunY, 0, W * 0.5, sunY, W * 0.7); g.addColorStop(0, 'rgba(255,200,130,0.12)'); g.addColorStop(1, 'rgba(255,120,80,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
    }
    return { reset, onBeat() { }, drawBackground, drawFront };
  });
  registerStage('yacht', () => ({ drawBackground: (n) => YachtFX.drawBackground(n), drawFront: (n) => YachtFX.drawFront(n), onBeat: () => YachtFX.onBeat(), reset: () => YachtFX.reset() }));
});
