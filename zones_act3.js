/* =====================================================================
   zones_act3.js  —  ACTO 3: WAREHOUSE & GRIT  (Industrial & Hard Techno)
   Datos del acto (zona 3) y los escenarios (renderers) de sus mapas.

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
  id: 'act3', num: 3, name: 'ACT 3', genre: 'WAREHOUSE & GRIT', shortName: 'GRIT',
  bpmRange: [123, 142], color: '#ff007f',
  finale: { wall: { interval: [3, 3, 2], gaps: [2, 1, 1], dirs: 8, hitVibe: 5 } },   // dificultad del muro de bajo del tramo final (equivale al preset anterior de la zona)
  levels: [
      {
        id: 'industrial', name: 'NÚCLEO BASE', fullName: '1. Núcleo Base',
        genre: 'Industrial Techno',
        renderer: 'industrial',
        bpm: 123, halfTime: false,
        primary: '#fb923c', secondary: '#facc15', accent: '#3b82f6', bg: '#0d0704',
        floorA: [230, 120, 30], floorB: [185, 80, 20],
        musicKey: 'z1_l3', musicAlias: ['3'],
        music: {
          bass: [28,0,28,28, 0,28,28,0, 28,28,0,28, 28,0,31,28],
          bassWave: 'sawtooth', cut: 420, cutAccent: 240, q: 8, decay: 0.11, gain: 0.24,
          lead: [0,0,64,0, 0,0,0,64, 0,0,64,0, 0,0,67,0],
          leadWave: 'sawtooth', leadVol: 0.065, leadDur: 0.11, leadCut: 1900,
          hats: [.05,.05,.11,.05, .05,.05,.11,.05, .05,.05,.11,.05, .05,.05,.11,.05], clap: [4, 12, 15]
        },
        difficulty: { scale: 1.2, tolerance: 0.66, perfect: 0.22 },
        npcs: Z1_NPCS_L3, npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'overpass_breaks', name: 'PASO ELEVADO', fullName: '2. Paso Elevado',
        genre: 'Hard Techno / Schranz',
        renderer: 'overpass', cameraMonolith: true,
        bpm: 142, halfTime: false,
        primary: '#00f5d4', secondary: '#ff6b00', accent: '#3a86ff', bg: '#040711',
        floorA: [13, 17, 24], floorB: [18, 22, 29],
        musicKey: 'z5_l15', musicAlias: ['overpass_breaks'],
        music: {
          bass: [33,0,0,33, 0,36,0,33, 31,0,0,31, 0,38,0,36],
          bassWave: 'sawtooth', cut: 460, cutAccent: 220, q: 8, decay: 0.15, gain: 0.25,
          lead: [69,0,0,72, 0,76,0,72, 65,0,0,69, 0,72,0,69],
          leadWave: 'square', leadVol: 0.04, leadDur: 0.1, leadCut: 2800,
          hats: [0,0,.11,0, 0,0,.11,0, 0,0,.11,0, 0,0,.11,.06], clap: [4, 12]
        },
        difficulty: { scale: 1.2, tolerance: 0.74, perfect: 0.25 },
        npcs: {
          festivalDancers: { density: 55 }, quietNpcs: { density: 10 }, friendTrains: { everyRows: 9 }, moshPits: { everyRows: 10 }, guards: { everyRows: 8 },
          totemHolders: true, poiSpinners: true, fanDancers: true, drinkNpcs: true, cameraNpcs: true, danceCouples: true
        },
        npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'mysteryland', name: 'TEMPLO SUBTERRÁNEO', fullName: '3. Templo Subterráneo',
        genre: 'Industrial / Ritual Techno',
        renderer: 'temple', cameraMonolith: 'pyramid',
        bpm: 128, halfTime: false,
        primary: '#fbbf24', secondary: '#f43f8e', accent: '#22d3ee', bg: '#05030d',
        floorA: [28, 16, 54], floorB: [20, 12, 42],
        musicKey: 'z5_l5', musicAlias: ['mysteryland'],
        music: {
          bass: [42,0,42,42, 45,0,42,0, 47,0,45,0, 42,40,38,40],
          bassWave: 'sawtooth', cut: 560, cutAccent: 280, q: 5, decay: 0.2, gain: 0.24,
          lead: [66,69,73,78, 76,73,69,73, 66,70,73,78, 76,74,73,69],
          leadWave: 'triangle', leadVol: 0.08, leadDur: 0.2, leadCut: 2600,
          hats: [0,0,.06,0, 0,0,.06,0, 0,0,.06,0, 0,0,.11,.04], clap: [4, 12]
        },
        difficulty: { scale: 1.0, tolerance: 0.76, perfect: 0.25 },
        // Reparto del prototipo con los NPC del juego: público = festivalDancers, tótems = totemHolders,
        // círculos de baile = moshPits (pulso cada 4 beats), trenes de ravers = friendTrains (cada 2 beats).
        npcs: {
          festivalDancers: { density: 60 }, totemHolders: { everyRows: 8 },
          moshPits: { everyRows: 9, beatStep: 4 }, friendTrains: { everyRows: 7, beatStep: 2, length: 3 }
        },
        npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'bunker', name: 'BÚNKER DE CONCRETO', fullName: '4. Búnker de Concreto',
        genre: 'Hypnotic / Deep Techno',
        renderer: 'bunker', cameraMonolith: true,
        bpm: 128, halfTime: false,
        primary: '#ffb86b', secondary: '#d8dde6', accent: '#9aa4b2', bg: '#07080a',
        floorA: [44, 46, 50], floorB: [36, 38, 42],
        musicKey: 'a3_bunker', musicAlias: ['bunker'],
        music: {
          bass: [31,0,0,0, 31,0,0,31, 0,0,31,0, 0,0,34,0],
          bassWave: 'sawtooth', cut: 300, cutAccent: 150, q: 6, decay: 0.2, gain: 0.26,
          lead: [55,0,0,0, 0,0,58,0, 55,0,0,0, 0,0,0,0],
          leadWave: 'square', leadVol: 0.04, leadDur: 0.16, leadCut: 1800,
          hats: [0,0,.06,0, 0,0,.06,0, 0,0,.06,0, 0,0,.06,.04], clap: [4, 12]
        },
        difficulty: { scale: 1.25, tolerance: 0.72, perfect: 0.25 },
        npcs: allNpcs(),
        npcScale: { rows: 0.95, density: 1.0 }
      },
      {
        id: 'outworld', name: 'OUTWORLD', fullName: '5. Outworld',
        renderer: 'outworld',
        bpm: 140, halfTime: false,
        primary: '#eaf6ff', secondary: '#7cc8ff', accent: '#ff3d2e', bg: '#04070d',
        floorA: [60, 72, 92], floorB: [36, 44, 60],
        musicKey: 'z5_l1', musicAlias: ['outworld'],
        music: {
          bass: [0,0,33,0, 0,0,33,0, 0,0,33,0, 0,0,36,33],
          bassWave: 'sawtooth', cut: 320, cutAccent: 140, q: 6, decay: 0.2, gain: 0.2,
          lead: [57,0,0,0, 0,0,60,0, 0,0,0,0, 58,0,0,0],
          leadWave: 'sawtooth', leadVol: 0.05, leadDur: 0.12, leadCut: 1800,
          hats: [0.04,0,0.1,0, 0.04,0,0.1,0, 0.04,0,0.1,0, 0.04,0,0.1,0.05], clap: [4, 12]
        },
        difficulty: { scale: 1.1, tolerance: 0.82, perfect: 0.29 },
        npcs: {
          subwoofers: true, festivalDancers: { density: 45 }, quietNpcs: { density: 10 }, friendTrains: true,
          friendRows: true, guards: true, danceCouples: true, moshPits: true, fanDancers: true,
          cameraNpcs: true, totemHolders: true, poiSpinners: true, spaceSnatchers: true, drinkNpcs: true,
          backToBackDuos: true, bucketCrews: true, mirrorNpcs: true, singer: true
        },
        npcScale: { rows: 1.0, density: 1.0 }
      }
  ]
}, function () {

  /* ===== OVERPASS-2K (SKATEPARK BAJO EL PUENTE) =====
     Traído de underground1.html / undergrnd2.html (RAVE OF THE CIRCLE — OVERPASS-2K): autopista elevada con tráfico,
     pilares con monitores CRT, skatepark con bancos laterales, fogatas en barriles, escenario Y2K cromado,
     humo urbano, chispas y scanlines CRT. Los dos archivos son el mismo mapa: 134 BPM Y2K Electro y 142 BPM Dystopian Breaks. */
  const OverpassFX = lazyModule(function () {
    const TEAL = '#00f5d4', BLUE = '#3a86ff', ORANGE = '#ff6b00', CHROME = '#c4d7eb';
    let cars = [], embers = [], smog = [], strobe = 0, hold = { lastT: 0 };
    function reset() {
      hold.lastT = 0; strobe = 0; cars = []; embers = []; smog = [];
      for (let i = 0; i < 8; i++) cars.push({ x: Math.random(), speed: (0.18 + Math.random() * 0.28) * (i % 2 === 0 ? 1 : -1), lane: i % 2, size: 16 + Math.random() * 18 });
      for (let i = 0; i < 42; i++) embers.push({ x: Math.random(), y: 0.35 + Math.random() * 0.65, vy: -0.06 - Math.random() * 0.12, vx: (Math.random() - 0.5) * 0.03, size: 1.5 + Math.random() * 2.2, a: 0.3 + Math.random() * 0.7 });
      for (let i = 0; i < 24; i++) smog.push({ x: Math.random(), y: 0.25 + Math.random() * 0.7, r: 55 + Math.random() * 110, vx: (Math.random() - 0.5) * 0.025, a: 0.03 + Math.random() * 0.05 });
    }
    function onBeat() { if (nxDrop() && beatCount % 4 === 0) strobe = 0.12; }
    function tick(now) {
      const dt = nxDt(hold, now);
      strobe = Math.max(0, strobe - dt * 0.6);
      cars.forEach(c => { c.x += c.speed * dt; if (c.x > 1.15) c.x = -0.15; if (c.x < -0.15) c.x = 1.15; });
      smog.forEach(s => { s.x += s.vx * dt; if (s.x < -0.15) s.x = 1.15; if (s.x > 1.15) s.x = -0.15; });
      embers.forEach(e => { e.y += e.vy * dt; e.x += e.vx * dt; if (e.y < 0.22) { e.y = 0.92; e.x = Math.random(); } });
    }

    function highway(hz, beat) {
      const W = viewW, deckTop = hz * 0.14, deckBottom = hz * 0.54;
      const dg = ctx.createLinearGradient(0, deckTop, 0, deckBottom); dg.addColorStop(0, '#161d29'); dg.addColorStop(0.6, '#0d121a'); dg.addColorStop(1, '#06080d'); ctx.fillStyle = dg; ctx.fillRect(0, deckTop, W, deckBottom - deckTop);
      ctx.strokeStyle = 'rgba(196,215,235,0.35)'; ctx.lineWidth = 2; nxLine({ x: 0, y: deckTop + 3 }, { x: W, y: deckTop + 3 });
      const signW = Math.min(210, W * 0.44), signX = W * 0.5 - signW * 0.5, sh = Math.max(12, hz * 0.05);
      ctx.fillStyle = '#070b12'; ctx.strokeStyle = BLUE; ctx.lineWidth = 1.5; ctx.fillRect(signX, deckTop - sh - 2, signW, sh); ctx.strokeRect(signX, deckTop - sh - 2, signW, sh);
      ctx.fillStyle = TEAL; ctx.font = `bold ${Math.max(7, Math.round(sh * 0.5))}px monospace`; ctx.textAlign = 'center'; ctx.fillText('HWY-99 // SECTOR OVERPASS // 2000', W * 0.5, deckTop - 5);
      cars.forEach(car => {
        const cx = car.x * W, cy = deckTop + (car.lane === 0 ? 7 : 12) * Math.max(0.6, hz / 220), head = car.speed > 0, tl = car.size * 2.5 * (head ? 1 : -1);
        const tg = ctx.createLinearGradient(cx - tl, cy, cx, cy); tg.addColorStop(0, 'rgba(0,0,0,0)'); tg.addColorStop(1, head ? 'rgba(0,245,212,0.85)' : 'rgba(255,75,20,0.85)');
        ctx.strokeStyle = tg; ctx.lineWidth = 3; nxLine({ x: cx - tl, y: cy }, { x: cx, y: cy });
      });
      const us = ctx.createLinearGradient(0, deckBottom, 0, hz); us.addColorStop(0, 'rgba(2,4,8,0.92)'); us.addColorStop(1, 'rgba(2,4,8,0.25)'); ctx.fillStyle = us; ctx.fillRect(0, deckBottom, W, hz - deckBottom);
    }
    function skyline(hz) {
      const blocks = 14, bw = viewW / blocks, baseH = hz;
      for (let i = 0; i < blocks; i++) {
        const bh = (28 + ((i * 37) % 65)) * Math.max(0.5, hz / 220);
        ctx.fillStyle = '#060912'; ctx.fillRect(i * bw, baseH - bh, bw + 1, bh);
        if (i % 2 === 0) { ctx.fillStyle = i % 4 === 0 ? 'rgba(0,245,212,0.28)' : 'rgba(255,107,0,0.25)'; ctx.fillRect(i * bw + bw * 0.3, baseH - bh + 8, 3, 3); ctx.fillRect(i * bw + bw * 0.6, baseH - bh + 18, 3, 3); }
      }
    }
    function pillars(fl, beat) {
      for (let r = fl.minRow; r <= fl.maxRow; r++) {
        const rel = r - GOAL_ROW; if (rel < 2 || rel % 5 !== 2) continue;
        [-1.6, COLS + 1.6].forEach(cc => {
          const b1 = nxQ(cc - 0.25, r, 0), b2 = nxQ(cc + 0.25, r, 0), t1 = nxQ(cc - 0.25, r, 360), t2 = nxQ(cc + 0.25, r, 360);
          if (b1.scale < 0.14) return;
          nxPoly([t1, t2, b2, b1]); ctx.fillStyle = '#0c1018'; ctx.fill();
          const s1 = nxQ(cc - 0.25, r, 36), s2 = nxQ(cc + 0.25, r, 36), s3 = nxQ(cc + 0.25, r, 28), s4 = nxQ(cc - 0.25, r, 28);
          nxPoly([s1, s2, s3, s4]); ctx.fillStyle = beatCount % 2 === 0 ? 'rgba(0,245,212,0.35)' : 'rgba(58,134,255,0.35)'; ctx.fill();
          if (rel % 10 === 2) {
            const m1 = nxQ(cc - 0.55, r, 250), m2 = nxQ(cc + 0.55, r, 250), m3 = nxQ(cc + 0.55, r, 175), m4 = nxQ(cc - 0.55, r, 175);
            nxPoly([m1, m2, m3, m4]); ctx.fillStyle = '#071422'; ctx.fill(); ctx.strokeStyle = CHROME; ctx.lineWidth = Math.max(1, 1.5 * m1.scale); ctx.stroke();
            const bh = (m4.y - m1.y) * (0.25 + beat * 0.55); ctx.fillStyle = TEAL; ctx.fillRect(m1.x + (m2.x - m1.x) * 0.2, m4.y - bh - 2, (m2.x - m1.x) * 0.6, bh);
          }
        });
      }
    }
    function banksAndKickers(fl) {
      for (let r = fl.minRow; r <= fl.maxRow; r++) {
        [[-0.9, 0], [COLS + 0.9, COLS]].forEach(([outer, inner]) => {
          const a = nxQ(inner, r, 0), b = nxQ(outer, r, 40), c = nxQ(outer, r + 1, 40), d = nxQ(inner, r + 1, 0);
          nxPoly([a, b, c, d]); ctx.fillStyle = '#0d131d'; ctx.fill(); ctx.strokeStyle = 'rgba(0,245,212,0.22)'; ctx.lineWidth = 1; ctx.stroke();
        });
        const rel = r - GOAL_ROW;
        if (rel > 2 && rel % 5 === 0) {
          const c = 1 + Math.floor(nxHash(r * 3.7) * (COLS - 3)), p1 = nxQ(c + 0.08, r, 0), p2 = nxQ(c + 0.92, r, 0), p3 = nxQ(c + 0.86, r + 0.85, 20), p4 = nxQ(c + 0.14, r + 0.85, 20);
          nxPoly([p1, p2, p3, p4]); ctx.fillStyle = 'rgba(58,134,255,0.26)'; ctx.fill(); ctx.strokeStyle = TEAL; ctx.lineWidth = Math.max(1, 1.5 * p1.scale); ctx.stroke();
        }
      }
    }
    function bonfires(fl, now, beat) {
      for (let r = fl.minRow; r <= fl.maxRow; r++) {
        const rel = r - GOAL_ROW; if (rel < 2) continue;
        let side = 0; if ((rel - 2) % 4 === 0) side = -1; else if ((rel - 4) % 4 === 0) side = 1; if (!side) continue;
        const p = nxQ(side < 0 ? -0.7 : COLS + 0.7, r + 0.5, 0); if (p.scale < 0.16) continue;
        const bw = Math.max(6, 24 * p.scale), bh = Math.max(9, 32 * p.scale), by = p.y, bx = p.x, flick = 0.85 + Math.sin(now * 0.015 + r * 1.7) * 0.18 + beat * 0.22, fr = bw * 3.8 * flick;
        const gl = ctx.createRadialGradient(bx, by - bh, 2, bx, by - bh, fr); gl.addColorStop(0, 'rgba(255,145,0,0.55)'); gl.addColorStop(0.5, 'rgba(255,65,0,0.18)'); gl.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(bx, by - bh, fr, 0, 6.2832); ctx.fill();
        ctx.fillStyle = '#1b1615'; ctx.strokeStyle = ORANGE; ctx.lineWidth = 1; ctx.fillRect(bx - bw * 0.5, by - bh, bw, bh); ctx.strokeRect(bx - bw * 0.5, by - bh, bw, bh);
        const fh = bh * (0.75 + beat * 0.45) * flick;
        ctx.fillStyle = ORANGE; ctx.beginPath(); ctx.moveTo(bx - bw * 0.45, by - bh); ctx.lineTo(bx, by - bh - fh); ctx.lineTo(bx + bw * 0.45, by - bh); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.moveTo(bx - bw * 0.22, by - bh); ctx.lineTo(bx, by - bh - fh * 0.65); ctx.lineTo(bx + bw * 0.22, by - bh); ctx.closePath(); ctx.fill();
      }
    }
    function y2kStage(now, beat) {
      const sB = GOAL_ROW - 1.6, pl = nxQ(0, sB, 0), pr = nxQ(COLS, sB, 0), cx = (pl.x + pr.x) * 0.5, baseY = pl.y, stageW = (pr.x - pl.x) * 1.04, stageH = stageW * 0.28;
      const aura = ctx.createRadialGradient(cx, baseY - stageH * 0.5, 4, cx, baseY - stageH * 0.5, stageW);
      aura.addColorStop(0, 'rgba(0,245,212,0.5)'); aura.addColorStop(0.55, 'rgba(58,134,255,0.22)'); aura.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = aura; ctx.fillRect(cx - stageW, baseY - stageH * 1.9, stageW * 2, stageH * 2.1);
      ctx.strokeStyle = CHROME; ctx.lineWidth = Math.max(2, 5 * pl.scale); ctx.beginPath(); ctx.arc(cx, baseY - stageH * 0.35, stageW * 0.46, Math.PI, 0); ctx.stroke();
      ctx.fillStyle = '#08101d'; ctx.strokeStyle = TEAL; ctx.lineWidth = Math.max(1, 2 * pl.scale);
      ctx.fillRect(cx - stageW * 0.42, baseY - stageH * 0.65, stageW * 0.84, stageH * 0.65); ctx.strokeRect(cx - stageW * 0.42, baseY - stageH * 0.65, stageW * 0.84, stageH * 0.65);
      const bars = 8, bw = (stageW * 0.72) / bars;
      for (let i = 0; i < bars; i++) { const val = 0.2 + Math.abs(Math.sin(now * 0.01 + i)) * (0.3 + beat * 0.5), bh = stageH * 0.45 * val; ctx.fillStyle = i % 2 === 0 ? TEAL : BLUE; ctx.fillRect(cx - stageW * 0.36 + i * bw + 1, baseY - stageH * 0.12 - bh, Math.max(1, bw - 2), bh); }
    }

    function drawBackground(now) {
      tick(now);
      const cfg = getActiveCamParams(), hz = viewH * cfg.horizonYRatio, beat = pulseScale, drop = nxDrop();
      const sky = ctx.createLinearGradient(0, 0, 0, hz * 1.2); sky.addColorStop(0, '#040711'); sky.addColorStop(0.55, '#0b1528'); sky.addColorStop(1, '#181116'); ctx.fillStyle = sky; ctx.fillRect(0, 0, viewW, viewH);
      skyline(hz); highway(hz, beat);
      const g = Math.floor(beat * (drop ? 16 : 7));
      const fl = nxFloor({
        side: '#05070c', goal: `rgba(0,245,212,${0.4 + beat * 0.3})`, goalLine: TEAL, grid: 'rgba(120,200,255,0.10)', rail: TEAL, slip: 'rgba(0,245,212,0.30)', sticky: 'rgba(255,107,0,0.28)', labelCol: TEAL, label: m => `▲ OVERPASS SECTOR ${m}m`,
        tile: (r, c, ch) => { const base = ch ? 13 : 18; return `rgb(${base + g},${base + 4 + g},${base + 11 + g})`; }
      });
      banksAndKickers(fl); pillars(fl, beat); y2kStage(now, beat); bonfires(fl, now, beat);
      nxSideCrowd(now, [-2.4, -1.5, -0.8, COLS + 0.8, COLS + 1.5, COLS + 2.4], fl.minRow, fl.maxRow, [TEAL, BLUE], beat);
    }
    function drawFront(now) {
      smog.forEach(s => { const gx = s.x * viewW, gy = s.y * viewH, gr = ctx.createRadialGradient(gx, gy, 5, gx, gy, s.r); gr.addColorStop(0, `rgba(130,155,185,${s.a})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(gx, gy, s.r, 0, 6.2832); ctx.fill(); });
      embers.forEach(e => { ctx.fillStyle = `rgba(255,140,20,${e.a})`; ctx.fillRect(e.x * viewW, e.y * viewH, e.size, e.size); });
      ctx.fillStyle = 'rgba(0,0,0,0.09)'; for (let y = 0; y < viewH; y += 4) ctx.fillRect(0, y, viewW, 1);
      if (nxStrobeOn() && strobe > 0.005) { ctx.fillStyle = `rgba(0,245,212,${strobe})`; ctx.fillRect(0, 0, viewW, viewH); }
    }
    return { reset, onBeat, drawBackground, drawFront };
  });
  registerStage('overpass', () => ({ drawBackground: (now) => OverpassFX.drawBackground(now), drawFront: (now) => OverpassFX.drawFront(now), onBeat: () => OverpassFX.onBeat(), reset: () => OverpassFX.reset() }));

  /* ===== BÚNKER DE CONCRETO — Hypnotic / Deep Techno =====
     Sala brutalista: paneles de concreto con rendijas de luz, tuberías y ductos, lámparas de sodio, charcos que reflejan,
     una espiral hipnótica giratoria en el muro del fondo y polvo flotando en los haces de luz. Oscuro y minimalista. */
  const BunkerFX = lazyModule(function () {
    let dust = [], hold = { lastT: 0 };
    function reset() { hold.lastT = 0; dust = []; for (let i = 0; i < 70; i++) dust.push({ x: Math.random(), y: Math.random(), vy: 0.004 + Math.random() * 0.012, vx: (Math.random() - 0.5) * 0.006, r: 0.8 + Math.random() * 1.6, a: 0.15 + Math.random() * 0.35 }); }
    function tick(now) { const dt = nxDt(hold, now); dust.forEach(d => { d.y += d.vy * dt; d.x += d.vx * dt; if (d.y > 1.02) { d.y = -0.02; d.x = Math.random(); } }); }
    function spiral(cx, cy, R, t, beat, drop) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * (drop ? 0.9 : 0.5));
      for (let arm = 0; arm < 3; arm++) { ctx.strokeStyle = arm === 0 ? `rgba(255,170,70,${0.55 + beat * 0.3})` : `rgba(235,235,235,${0.35 + beat * 0.2})`; ctx.lineWidth = 2.2 + (arm === 0 ? 1.2 : 0); ctx.beginPath();
        for (let a = 0; a < 6.2832 * 4.2; a += 0.09) { const r = (a / (6.2832 * 4.2)) * R * (1 + beat * 0.02), ang = a + arm * 2.0944; const x = Math.cos(ang) * r, y = Math.sin(ang) * r; a === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
      ctx.restore();
    }
    function drawBackground(now) {
      tick(now);
      const cfg = getActiveCamParams(), W = viewW, H = viewH, hz = H * cfg.horizonYRatio, t = now * 0.001, beat = pulseScale, drop = nxDrop();
      ctx.fillStyle = '#07080a'; ctx.fillRect(0, 0, W, H);
      const cg = ctx.createLinearGradient(0, 0, 0, hz + 30); cg.addColorStop(0, '#0e1013'); cg.addColorStop(1, '#16181c'); ctx.fillStyle = cg; ctx.fillRect(0, 0, W, hz + 20);
      const fl = nxFloor({
        side: '#0b0c0f', goal: `rgba(255,170,70,${0.45 + beat * 0.3})`, goalLine: '#ffd9a0', grid: 'rgba(200,205,215,0.10)', rail: 'rgba(255,170,70,0.9)', slip: 'rgba(120,170,220,0.32)', sticky: 'rgba(255,150,60,0.30)', labelCol: '#ffb86b', label: m => `▮ BÚNKER ${m}m`,
        tile: (r, c, ch) => { const g = beat * (drop ? 10 : 4); return `rgb(${((ch ? 44 : 36) + g) | 0},${((ch ? 46 : 38) + g) | 0},${((ch ? 50 : 42) + g) | 0})`; },
        over: (r, c) => { if (nxHash(r * 7 + c * 3) > 0.9) { ctx.save(); ctx.globalAlpha = 0.38; ctx.fillStyle = '#7a8ea8'; ctx.fill(); ctx.restore(); } }
      });
      // muros de concreto con paneles, rendijas de luz y tuberías
      for (const side of [-1, 1]) {
        const cc = side < 0 ? -2.3 : COLS + 2.3;
        for (let r = fl.minRow; r <= fl.maxRow; r++) {
          const a = nxQ(cc, r, 0), b = nxQ(cc, r + 1, 0), c = nxQ(cc, r + 1, 360), d = nxQ(cc, r, 360); if (b.scale < 0.1) continue;
          nxPoly([a, b, c, d]); ctx.fillStyle = (r % 2) ? '#15171b' : '#1a1c21'; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.65)'; ctx.lineWidth = 1; ctx.stroke();
          if ((r - GOAL_ROW) % 4 === 1) { const s1 = nxQ(cc, r + 0.45, 40), s2 = nxQ(cc, r + 0.55, 40), s3 = nxQ(cc, r + 0.55, 300), s4 = nxQ(cc, r + 0.45, 300); const on = drop || ((r + beatCount) % 4 === 0); nxPoly([s1, s2, s3, s4]); ctx.fillStyle = on ? `rgba(255,214,150,${0.5 + beat * 0.45})` : 'rgba(255,214,150,0.12)'; ctx.fill(); }
        }
        for (const z of [250, 292]) { ctx.strokeStyle = z === 250 ? '#2b2f36' : '#3a2f26'; ctx.lineWidth = Math.max(2, 9 * nxQ(cc, GOAL_ROW + 10, 0).scale); ctx.beginPath(); for (let r = fl.minRow; r <= fl.maxRow + 1; r++) { const p = nxQ(cc * 0.985, r, z); r === fl.minRow ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); } ctx.stroke(); }
      }
      // vigas del techo con tiras de luz y lámparas de sodio en el piso
      for (let r = Math.ceil(fl.minRow / 4) * 4; r <= fl.maxRow; r += 4) { const pl = nxQ(-2.3, r, 360), pr = nxQ(COLS + 2.3, r, 360); if (pl.scale < 0.1) continue; ctx.strokeStyle = '#1f2227'; ctx.lineWidth = Math.max(3, 14 * pl.scale); nxLine(pl, pr);
        const m = nxQ(COLS / 2, r, 352); ctx.fillStyle = `rgba(255,210,150,${0.5 + beat * 0.2})`; ctx.fillRect(m.x - 40 * m.scale, m.y, 80 * m.scale, Math.max(2, 4 * m.scale));
        if ((r - GOAL_ROW) % 8 === 0) { const gp = nxQ(COLS / 2, r + 0.5, 0), g = ctx.createRadialGradient(gp.x, gp.y, 0, gp.x, gp.y, 150 * gp.scale); g.addColorStop(0, 'rgba(255,170,70,0.22)'); g.addColorStop(1, 'rgba(255,170,70,0)'); ctx.save(); ctx.translate(0, gp.y); ctx.scale(1, 0.35); ctx.translate(0, -gp.y); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(gp.x, gp.y, 150 * gp.scale, 0, 6.2832); ctx.fill(); ctx.restore(); } }
      // muro del fondo: espiral hipnótica + cabina minimalista
      const sB = GOAL_ROW - 2.2, dz = 30, bl = nxQ(-2.3, sB, 0), br = nxQ(COLS + 2.3, sB, 0), tl = nxQ(-2.3, sB, 360), tr = nxQ(COLS + 2.3, sB, 360);
      nxPoly([tl, tr, br, bl]); ctx.fillStyle = '#101216'; ctx.fill(); ctx.strokeStyle = 'rgba(255,170,70,0.5)'; ctx.lineWidth = 2; ctx.stroke();
      const cx = (bl.x + br.x) / 2, cy = (tl.y + bl.y) * 0.46, R = Math.min(br.x - bl.x, bl.y - tl.y) * 0.46;
      ctx.save(); nxPoly([tl, tr, br, bl]); ctx.clip(); const vg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.3); vg.addColorStop(0, `rgba(255,150,60,${0.14 + beat * 0.12})`); vg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = vg; ctx.fillRect(bl.x, tl.y, br.x - bl.x, bl.y - tl.y); spiral(cx, cy, R, t, beat, drop); ctx.restore();
      const dL = nxQ(COLS * 0.34, sB + 0.9, 0), dR = nxQ(COLS * 0.66, sB + 0.9, 0), dTL = nxQ(COLS * 0.34, sB + 0.9, dz), dTR = nxQ(COLS * 0.66, sB + 0.9, dz);
      nxPoly([dTL, dTR, dR, dL]); ctx.fillStyle = '#1a1c21'; ctx.fill(); ctx.strokeStyle = '#ffb86b'; ctx.lineWidth = Math.max(1.5, 2 * dL.scale); ctx.stroke();
      for (const side of [-1, 1]) { const p = nxQ(side < 0 ? 0.3 : COLS - 0.3, sB + 0.4, 40), g = ctx.createLinearGradient(p.x, p.y, p.x + side * -20, p.y - 200 * p.scale); g.addColorStop(0, `rgba(255,230,190,${0.3 + beat * 0.2})`); g.addColorStop(1, 'rgba(255,230,190,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(p.x - 8 * p.scale, p.y); ctx.lineTo(p.x + 8 * p.scale, p.y); ctx.lineTo(p.x - side * 60 * p.scale, p.y - 260 * p.scale); ctx.lineTo(p.x - side * 20 * p.scale, p.y - 260 * p.scale); ctx.closePath(); ctx.fill(); }
      nxSideCrowd(now, [-1.9, -1.2, -0.7, COLS + 0.7, COLS + 1.2, COLS + 1.9], fl.minRow, fl.maxRow, ['#d8dde6', '#ffb86b', '#9aa4b2'], beat);
    }
    function drawFront(now) {
      const beat = pulseScale;
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      dust.forEach(d => { ctx.fillStyle = `rgba(255,225,190,${d.a * (0.5 + beat * 0.5)})`; ctx.beginPath(); ctx.arc(d.x * viewW, d.y * viewH, d.r, 0, 6.2832); ctx.fill(); });
      ctx.restore();
      if (nxStrobeOn() && nxDrop() && beat > 0.6) { ctx.fillStyle = `rgba(255,240,220,${0.05 * beat})`; ctx.fillRect(0, 0, viewW, viewH); }
    }
    return { reset, onBeat() { }, drawBackground, drawFront };
  });
  registerStage('bunker', () => ({ drawBackground: (n) => BunkerFX.drawBackground(n), drawFront: (n) => BunkerFX.drawFront(n), onBeat: () => BunkerFX.onBeat(), reset: () => BunkerFX.reset() }));
});
```[cite: 1, 2]
