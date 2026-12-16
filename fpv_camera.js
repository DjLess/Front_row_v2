/* =========================================================================
   FPV_CAM — Cámara en primera persona (control táctil para el pulgar izquierdo)
   -------------------------------------------------------------------------
   · Un botón casi invisible en el HUD (zona del pulgar izquierdo).
   · Mantenerlo presionado > 1 s activa la vista en primera persona desde el jugador.
   · Mientras siga presionado la cámara queda activa; arrastrando ese mismo dedo
     (o un segundo dedo sobre el área de juego) se apunta libremente en cualquier dirección.
   · Al soltar, vuelve la vista normal.
   · Se habilita/deshabilita con un toggle en el menú (se guarda en localStorage).

   Archivo NUEVO: no modifica sprites ni funciones existentes. Se conecta con el juego
   mediante window.FPV_BRIDGE (definido en index.html) y una llamada FPV_CAM.draw(now)
   al final del render del nivel.

   Ajustes rápidos: ver CONFIG más abajo.
   ========================================================================= */
(function () {
  'use strict';

  const CONFIG = {
    holdMs: 1000,            // tiempo de presión para activar
    lookSens: 0.0085,        // radianes por píxel arrastrado
    pitchLimit: 0.95,        // límite de mirar arriba/abajo (rad)
    eyeHeight: 1.55,         // altura de los ojos (1 casilla = 1 unidad)
    wallHeight: 5.2,
    ceilingHeight: 5.6,
    viewDistance: 26,        // casillas visibles
    storageKey: 'rotc_fpv_enabled',
    // Control en el HUD (casi invisible)
    btnSize: 84,
    btnIdleAlpha: 0.07,
    btnChargeAlpha: 0.16
  };

  const FPV = {
    enabled: false,
    active: false,
    charging: false,
    yaw: 0,
    pitch: 0,
    config: CONFIG
  };
  window.FPV_CAM = FPV;

  /* ------------------------------ utilidades ------------------------------ */
  function hexToRgb(h) {
    if (!h || h[0] !== '#') return [20, 20, 30];
    let s = h.slice(1);
    if (s.length === 3) s = s.split('').map(c => c + c).join('');
    const n = parseInt(s, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mix(a, b, t) {
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  }
  function rgb(c, a) {
    const r = c[0] | 0, g = c[1] | 0, b = c[2] | 0;
    return a === undefined || a >= 1 ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${a})`;
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ------------------------------ UI (inyectada) ------------------------------ */
  let btn = null, ring = null, menuBtn = null;
  let holdTimer = 0, holdStart = 0, holdPointer = null, lastX = 0, lastY = 0;
  let lookTouchId = null, lookTouchX = 0, lookTouchY = 0;

  function injectStyle() {
    if (document.getElementById('fpvStyle')) return;
    const st = document.createElement('style');
    st.id = 'fpvStyle';
    st.textContent = `
#fpvHold{position:fixed;left:max(10px,env(safe-area-inset-left));bottom:calc(22vh + env(safe-area-inset-bottom));
width:${CONFIG.btnSize}px;height:${CONFIG.btnSize}px;border-radius:50%;z-index:31;display:none;
pointer-events:auto;touch-action:none;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;
-webkit-tap-highlight-color:transparent;background:rgba(255,255,255,0.03);
border:1.5px solid rgba(255,255,255,${CONFIG.btnIdleAlpha + 0.03});opacity:1;outline:none;padding:0;
display:none;align-items:center;justify-content:center;color:#fff;font-size:26px;}
#fpvHold .fpv-eye{opacity:${CONFIG.btnIdleAlpha + 0.04};pointer-events:none;filter:grayscale(1);}
#fpvHold .fpv-ring{position:absolute;inset:-3px;border-radius:50%;pointer-events:none;opacity:0;
-webkit-mask:radial-gradient(circle,transparent 62%,#000 64%);mask:radial-gradient(circle,transparent 62%,#000 64%);}
#fpvHold.fpv-on{display:flex;}
#fpvHold.fpv-charging .fpv-ring,#fpvHold.fpv-active .fpv-ring{opacity:${CONFIG.btnChargeAlpha};}
#fpvHold.fpv-active{background:rgba(255,255,255,0.05);}
#fpvToggleBtn.fpv-is-on{box-shadow:0 0 0 1.5px rgba(0,245,212,.55) inset;}
`;
    document.head.appendChild(st);
  }

  function buildControl() {
    if (btn) return;
    btn = document.createElement('button');
    btn.id = 'fpvHold';
    btn.type = 'button';
    btn.setAttribute('data-hud-id', 'btn-fpv');
    btn.setAttribute('aria-label', 'First-person camera (hold)');
    btn.innerHTML = '<span class="fpv-eye">👁</span><span class="fpv-ring"></span>';
    ring = btn.querySelector('.fpv-ring');
    (document.getElementById('hud') || document.body).appendChild(btn);

    btn.addEventListener('contextmenu', e => e.preventDefault());
    btn.addEventListener('pointerdown', onDown);
    btn.addEventListener('pointermove', onMove);
    btn.addEventListener('pointerup', onUp);
    btn.addEventListener('pointercancel', onUp);
    btn.addEventListener('lostpointercapture', onUp);
  }

  function buildMenuToggle() {
    if (menuBtn) return;
    const anchor = document.getElementById('strobeToggleBtn');
    if (!anchor || !anchor.parentNode) return;
    menuBtn = document.createElement('button');
    menuBtn.type = 'button';
    menuBtn.id = 'fpvToggleBtn';
    menuBtn.className = anchor.className;
    menuBtn.style.gridColumn = '1 / -1';
    anchor.parentNode.insertBefore(menuBtn, anchor.nextSibling);
    menuBtn.addEventListener('click', () => setEnabled(!FPV.enabled));
    syncMenuBtn();
  }

  function syncMenuBtn() {
    if (!menuBtn) return;
    menuBtn.textContent = '👁 First-person hold: ' + (FPV.enabled ? 'ON' : 'OFF');
    menuBtn.classList.toggle('fpv-is-on', FPV.enabled);
  }

  function setEnabled(v) {
    FPV.enabled = !!v;
    try { localStorage.setItem(CONFIG.storageKey, FPV.enabled ? '1' : '0'); } catch (e) {}
    if (!FPV.enabled) deactivate();
    syncMenuBtn();
    syncVisibility();
  }
  FPV.setEnabled = setEnabled;

  function bridge() { return window.FPV_BRIDGE || null; }
  function canUse() { const b = bridge(); return !!(b && b.canUse()); }

  function syncVisibility() {
    if (!btn) return;
    const show = FPV.enabled && canUse();
    btn.classList.toggle('fpv-on', show);
    if (!show && (FPV.active || FPV.charging)) deactivate();
  }

  /* ------------------------------ control del botón ------------------------------ */
  function setRing(p) {
    if (!ring) return;
    const deg = Math.round(clamp(p, 0, 1) * 360);
    ring.style.background = `conic-gradient(#fff ${deg}deg, rgba(255,255,255,0.25) ${deg}deg)`;
  }

  function onDown(e) {
    if (!FPV.enabled || !canUse() || holdPointer !== null) return;
    e.preventDefault();
    holdPointer = e.pointerId;
    try { btn.setPointerCapture(e.pointerId); } catch (err) {}
    lastX = e.clientX; lastY = e.clientY;
    holdStart = performance.now();
    FPV.charging = true;
    btn.classList.add('fpv-charging');
    setRing(0);
    clearInterval(holdTimer);
    holdTimer = setInterval(() => {
      const p = (performance.now() - holdStart) / CONFIG.holdMs;
      if (!FPV.active) setRing(p);
      if (p >= 1 && !FPV.active) activate();
    }, 30);
  }

  function onMove(e) {
    if (e.pointerId !== holdPointer) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    if (FPV.active) look(dx, dy);
  }

  function onUp(e) {
    if (e && e.pointerId !== undefined && e.pointerId !== holdPointer) return;
    deactivate();
  }

  function activate() {
    if (!canUse()) { deactivate(); return; }
    FPV.active = true;
    FPV.charging = false;
    FPV.yaw = 0;
    FPV.pitch = 0;
    setRing(1);
    btn.classList.add('fpv-active');
    try { if (navigator.vibrate) navigator.vibrate(14); } catch (e) {}
  }

  function deactivate() {
    clearInterval(holdTimer);
    holdTimer = 0;
    if (holdPointer !== null && btn) { try { btn.releasePointerCapture(holdPointer); } catch (e) {} }
    holdPointer = null;
    lookTouchId = null;
    FPV.active = false;
    FPV.charging = false;
    if (btn) { btn.classList.remove('fpv-active', 'fpv-charging'); setRing(0); }
  }
  FPV.deactivate = deactivate;

  function look(dx, dy) {
    FPV.yaw += dx * CONFIG.lookSens;
    if (FPV.yaw > Math.PI) FPV.yaw -= Math.PI * 2;
    if (FPV.yaw < -Math.PI) FPV.yaw += Math.PI * 2;
    FPV.pitch = clamp(FPV.pitch - dy * CONFIG.lookSens, -CONFIG.pitchLimit, CONFIG.pitchLimit);
  }

  /* Mientras la cámara está activa, un segundo dedo sobre el área de juego también apunta
     (y NO mueve al jugador). Se intercepta en fase de captura, antes de los handlers del juego. */
  function installCanvasLook() {
    const canvas = document.getElementById('gameCanvas');
    if (!canvas) return;
    const swallow = e => { if (FPV.active && e.target === canvas) { e.stopImmediatePropagation(); if (e.cancelable) e.preventDefault(); return true; } return false; };
    window.addEventListener('touchstart', e => {
      if (!swallow(e)) return;
      const t = e.changedTouches[0];
      lookTouchId = t.identifier; lookTouchX = t.clientX; lookTouchY = t.clientY;
    }, { capture: true, passive: false });
    window.addEventListener('touchmove', e => {
      if (!swallow(e)) return;
      for (const t of e.changedTouches) {
        if (t.identifier !== lookTouchId) continue;
        look(t.clientX - lookTouchX, t.clientY - lookTouchY);
        lookTouchX = t.clientX; lookTouchY = t.clientY;
      }
    }, { capture: true, passive: false });
    window.addEventListener('touchend', e => { if (swallow(e)) lookTouchId = null; }, { capture: true, passive: false });
    window.addEventListener('touchcancel', e => { if (swallow(e)) lookTouchId = null; }, { capture: true, passive: false });
  }

  /* ------------------------------ proyección 3D ------------------------------ */
  let W = 0, H = 0, F = 0, cx = 0, cy = 0;
  let sinY = 0, cosY = 0, sinP = 0, cosP = 0, ex = 0, ey = 0;
  const NEAR = 0.1;

  // Mundo (x=columna, y=fila, z=arriba) -> cámara (X derecha, Y arriba, D profundidad)
  function toCam(x, y, z, out) {
    const dx = x - ex, dy = y - ey, dz = z - CONFIG.eyeHeight;
    const r = dx * cosY + dy * sinY;          // derecha
    const f = dx * sinY - dy * cosY;          // adelante (horizontal)
    out.X = r;
    out.D = f * cosP + dz * sinP;
    out.Y = -f * sinP + dz * cosP;
    return out;
  }
  function screenOf(p, out) {
    out.x = cx + (p.X / p.D) * F;
    out.y = cy - (p.Y / p.D) * F;
    return out;
  }

  // Dibuja un polígono 3D (lista de [x,y,z]) con recorte contra el plano cercano.
  const _tmp = { X: 0, Y: 0, D: 0 }, _sp = { x: 0, y: 0 };
  function polyPath(ctx, pts) {
    const cam = [];
    for (let i = 0; i < pts.length; i++) {
      const o = toCam(pts[i][0], pts[i][1], pts[i][2], { X: 0, Y: 0, D: 0 });
      cam.push(o);
    }
    const out = [];
    for (let i = 0; i < cam.length; i++) {
      const a = cam[i], b = cam[(i + 1) % cam.length];
      const ain = a.D > NEAR, bin = b.D > NEAR;
      if (ain) out.push(a);
      if (ain !== bin) {
        const t = (NEAR - a.D) / (b.D - a.D);
        out.push({ X: a.X + (b.X - a.X) * t, Y: a.Y + (b.Y - a.Y) * t, D: NEAR });
      }
    }
    if (out.length < 3) return false;
    ctx.beginPath();
    for (let i = 0; i < out.length; i++) {
      screenOf(out[i], _sp);
      if (i === 0) ctx.moveTo(_sp.x, _sp.y); else ctx.lineTo(_sp.x, _sp.y);
    }
    ctx.closePath();
    return true;
  }

  function fogT(dist) { return clamp(dist / CONFIG.viewDistance, 0, 1) * 0.88; }

  /* ------------------------------ render principal ------------------------------ */
  function dirForView() {
    // Dirección del sprite según hacia dónde mira la cámara (los NPC miran al escenario = norte)
    const a = FPV.yaw;
    const ab = Math.abs(a);
    if (ab < Math.PI / 4) return 'up';
    if (ab > Math.PI * 3 / 4) return 'down';
    return a > 0 ? 'left' : 'right';
  }

  FPV.draw = function (now) {
    const b = bridge();
    if (!FPV.active || !b) return;
    if (!b.canUse()) { deactivate(); return; }
    const ctx = b.ctx;
    const v = b.view();
    W = b.width; H = b.height;
    F = W < H ? W * 0.85 : H * 0.8;
    cx = W / 2;
    cy = H / 2 + Math.tan(FPV.pitch) * F * 0 ; // el horizonte lo da la propia proyección
    sinY = Math.sin(FPV.yaw); cosY = Math.cos(FPV.yaw);
    sinP = Math.sin(FPV.pitch); cosP = Math.cos(FPV.pitch);

    const bobY = Math.sin(now * 0.006) * 0.012 + v.beatPulse * 0.03;   // leve balanceo al ritmo
    ex = v.px; ey = v.py;
    const eyeSave = CONFIG.eyeHeight;
    CONFIG.eyeHeight = eyeSave + bobY;

    const bg = hexToRgb(v.stage.bg), pri = hexToRgb(v.stage.primary), sec = hexToRgb(v.stage.secondary), acc = hexToRgb(v.stage.accent);
    const fogC = mix(bg, [0, 0, 0], 0.35);
    const COLS = v.COLS, rowTop = 0, rowBot = v.TOTAL_ROWS;
    const pulse = v.beatPulse;

    ctx.save();
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.shadowBlur = 0;

    // Fondo
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, rgb(mix(bg, [0, 0, 0], 0.6)));
    g.addColorStop(1, rgb(mix(bg, pri, 0.12)));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // ---- Techo + barras LED ----
    const zc = CONFIG.ceilingHeight;
    for (let r = rowTop; r < rowBot; r++) {
      const d = Math.hypot(COLS / 2 - ex, r + 0.5 - ey);
      if (d > CONFIG.viewDistance + 6) continue;
      const t = fogT(d);
      const led = (r % 4 === 0);
      if (polyPath(ctx, [[0, r, zc], [COLS, r, zc], [COLS, r + 1, zc], [0, r + 1, zc]])) {
        ctx.fillStyle = rgb(mix(mix(bg, [0, 0, 0], 0.55), fogC, t));
        ctx.fill();
      }
      if (led && polyPath(ctx, [[0.4, r + 0.35, zc - 0.02], [COLS - 0.4, r + 0.35, zc - 0.02], [COLS - 0.4, r + 0.55, zc - 0.02], [0.4, r + 0.55, zc - 0.02]])) {
        const c = (r / 4) % 2 ? sec : pri;
        ctx.fillStyle = rgb(mix(c, fogC, t), 0.55 + pulse * 0.4);
        ctx.fill();
      }
    }

    // ---- Paredes laterales ----
    const wh = CONFIG.wallHeight;
    for (let r = rowTop; r < rowBot; r++) {
      const d = Math.hypot(COLS / 2 - ex, r + 0.5 - ey);
      if (d > CONFIG.viewDistance + 6) continue;
      const t = fogT(d);
      const panel = (r % 2 === 0) ? 0.5 : 0.62;
      for (const wx of [0, COLS]) {
        if (polyPath(ctx, [[wx, r, 0], [wx, r + 1, 0], [wx, r + 1, wh], [wx, r, wh]])) {
          ctx.fillStyle = rgb(mix(mix(bg, [0, 0, 0], panel), fogC, t));
          ctx.fill();
        }
        // franjas de neón
        for (const zz of [0.25, 2.6]) {
          if (polyPath(ctx, [[wx, r + 0.04, zz], [wx, r + 0.96, zz], [wx, r + 0.96, zz + 0.07], [wx, r + 0.04, zz + 0.07]])) {
            const c = zz < 1 ? pri : sec;
            ctx.fillStyle = rgb(mix(c, fogC, t), 0.7 + pulse * 0.3);
            ctx.fill();
          }
        }
        // bocinas / luces cada 6 filas
        if (r % 6 === 3 && polyPath(ctx, [[wx, r + 0.15, 0.2], [wx, r + 0.85, 0.2], [wx, r + 0.85, 1.7], [wx, r + 0.15, 1.7]])) {
          ctx.fillStyle = rgb(mix([12, 14, 20], fogC, t));
          ctx.fill();
          ctx.strokeStyle = rgb(mix(pri, fogC, t), 0.6);
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    // ---- Pared norte (escenario / pantalla LED) y pared sur ----
    {
      const dN = Math.abs(ey - 0), tN = fogT(dN);
      if (polyPath(ctx, [[0, 0, 0], [COLS, 0, 0], [COLS, 0, wh], [0, 0, wh]])) {
        const sg = ctx.createLinearGradient(0, cy - F, 0, cy + F * 0.4);
        sg.addColorStop(0, rgb(mix(sec, fogC, tN), 0.75 + pulse * 0.2));
        sg.addColorStop(0.55, rgb(mix(pri, fogC, tN), 0.5 + pulse * 0.3));
        sg.addColorStop(1, rgb(mix(acc, fogC, tN), 0.4));
        ctx.fillStyle = sg;
        ctx.fill();
      }
      // pantalla central
      if (polyPath(ctx, [[0.8, 0, 1.2], [COLS - 0.8, 0, 1.2], [COLS - 0.8, 0, 4.6], [0.8, 0, 4.6]])) {
        ctx.fillStyle = rgb(mix([6, 6, 12], fogC, tN * 0.5));
        ctx.fill();
        ctx.strokeStyle = rgb(pri, 0.9);
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      const dS = Math.abs((v.TOTAL_ROWS) - ey);
      if (polyPath(ctx, [[0, rowBot, 0], [COLS, rowBot, 0], [COLS, rowBot, wh], [0, rowBot, wh]])) {
        ctx.fillStyle = rgb(mix(mix(bg, [0, 0, 0], 0.7), fogC, fogT(dS)));
        ctx.fill();
      }
    }

    // ---- Piso ----
    const moshCells = b.moshCells();
    for (let r = rowTop; r < rowBot; r++) {
      const dr = r + 0.5 - ey;
      if (Math.abs(dr) > CONFIG.viewDistance + 2) continue;
      for (let c = 0; c < COLS; c++) {
        const d = Math.hypot(c + 0.5 - ex, dr);
        if (d > CONFIG.viewDistance + 2) continue;
        if (!polyPath(ctx, [[c, r, 0], [c + 1, r, 0], [c + 1, r + 1, 0], [c, r + 1, 0]])) continue;
        const stageDeck = r < v.GOAL_ROW;
        const checker = ((c + r) & 1) === 0;
        let base = stageDeck ? mix(bg, sec, 0.20) : mix(bg, pri, checker ? 0.11 : 0.05);
        base = mix(base, [255, 255, 255], pulse * (checker ? 0.07 : 0.03));
        const sp = b.tileType(c, r);
        if (sp === 'slippery') base = mix(base, [90, 190, 255], 0.38);
        else if (sp === 'sticky') base = mix(base, [150, 90, 255], 0.38);
        else if (sp) base = mix(base, [255, 180, 60], 0.3);
        if (moshCells.get(c + ',' + r)) base = mix(base, [255, 90, 20], 0.35);
        ctx.fillStyle = rgb(mix(base, fogC, fogT(d)));
        ctx.fill();
        ctx.strokeStyle = rgb(mix(pri, fogC, fogT(d) + 0.08), 0.22);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    // línea de la pista (borde luminoso)
    for (const lx of [0.06, COLS - 0.06]) {
      if (polyPath(ctx, [[lx - 0.03, 0, 0.01], [lx + 0.03, 0, 0.01], [lx + 0.03, rowBot, 0.01], [lx - 0.03, rowBot, 0.01]])) {
        ctx.fillStyle = rgb(pri, 0.55);
        ctx.fill();
      }
    }

    // ---- Entidades (billboards) ordenadas lejos -> cerca ----
    const list = [];
    const rMin = Math.max(0, Math.floor(ey - CONFIG.viewDistance)), rMax = Math.min(v.TOTAL_ROWS - 1, Math.ceil(ey + CONFIG.viewDistance));
    for (let r = rMin; r <= rMax; r++) {
      for (let c = 0; c < COLS; c++) {
        if (c === v.col && r === v.row) continue;
        const type = b.npcAt(c, r);
        if (type) list.push({ kind: 'npc', type, c, r, x: c + 0.5, y: r + 0.5 });
      }
    }
    b.subwoofers().forEach(s => list.push({ kind: 'sub', c: s.col, r: s.row, x: s.col + 0.5, y: s.row + 0.5, pulse: s.pulse || 0 }));
    b.items().forEach(it => list.push(Object.assign({ kind: 'item', x: it.col + 0.5, y: it.row + 0.5 }, it)));

    const cam = { X: 0, Y: 0, D: 0 }, sp = { x: 0, y: 0 };
    list.forEach(o => { toCam(o.x, o.y, 0, cam); o.D = cam.D; o.X = cam.X; });
    list.sort((a, c2) => c2.D - a.D);
    const viewDir = dirForView();

    for (const o of list) {
      if (o.D < 0.45 || o.D > CONFIG.viewDistance) continue;
      toCam(o.x, o.y, 0, cam);
      screenOf(cam, sp);
      const u = F / cam.D;                 // píxeles por unidad a esa distancia
      if (sp.x < -u * 2 || sp.x > W + u * 2) continue;
      const t = fogT(Math.hypot(o.x - ex, o.y - ey));
      ctx.save();
      if (o.kind === 'npc') {
        const size = u * 1.9;
        ctx.globalAlpha = clamp(1 - t * 0.75, 0.2, 1) * clamp((o.D - 0.45) / 0.5, 0, 1);
        b.drawNpc(o.type, sp.x, sp.y - size * 0.37, size, o.c, o.r, viewDir, u);
        if (o.D > 6) { ctx.globalAlpha = t * 0.55; ctx.fillStyle = rgb(fogC); ctx.beginPath(); ctx.ellipse(sp.x, sp.y - size * 0.35, size * 0.22, size * 0.45, 0, 0, Math.PI * 2); ctx.fill(); }
      } else if (o.kind === 'sub') {
        const w = u * 0.95, h = u * 1.7;
        ctx.globalAlpha = clamp(1 - t * 0.6, 0.25, 1);
        ctx.fillStyle = '#0f1116'; ctx.strokeStyle = rgb(pri, 0.9); ctx.lineWidth = Math.max(1, u * 0.04);
        ctx.fillRect(sp.x - w / 2, sp.y - h, w, h); ctx.strokeRect(sp.x - w / 2, sp.y - h, w, h);
        for (const yy of [sp.y - h * 0.28, sp.y - h * 0.7]) {
          const rr = w * (0.3 + (o.pulse || 0) * 0.05);
          ctx.beginPath(); ctx.arc(sp.x, yy, rr, 0, Math.PI * 2); ctx.fillStyle = '#06070a'; ctx.fill(); ctx.stroke();
        }
      } else if (o.kind === 'item') {
        const bob = Math.sin(now * 0.008 + o.c * 1.7) * u * 0.06;
        const hy = sp.y - u * 0.55 + bob;
        ctx.globalAlpha = clamp(1 - t * 0.6, 0.3, 1);
        // sombra
        ctx.beginPath(); ctx.ellipse(sp.x, sp.y, u * 0.28, u * 0.08, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fill();
        if (o.item === 'vinyl') {
          ctx.beginPath(); ctx.arc(sp.x, hy, u * 0.3, 0, Math.PI * 2); ctx.fillStyle = '#14141f'; ctx.fill();
          ctx.strokeStyle = '#fee440'; ctx.lineWidth = Math.max(1.5, u * 0.05); ctx.stroke();
          ctx.beginPath(); ctx.arc(sp.x, hy, u * 0.1, 0, Math.PI * 2); ctx.fillStyle = '#ff007f'; ctx.fill();
        } else if (o.item === 'water') {
          b.drawWater(sp.x, hy, u * 0.7);
        } else {
          ctx.font = `${Math.round(u * 0.6)}px system-ui`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillStyle = '#fff'; ctx.fillText(o.emoji || '✨', sp.x, hy);
        }
      }
      ctx.restore();
    }

    // ---- Superposición: viñeta + tinte del escenario + punto de mira tenue ----
    const vg = ctx.createRadialGradient(cx, cy, Math.min(W, H) * 0.3, cx, cy, Math.max(W, H) * 0.78);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,0.6)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'overlay';
    ctx.fillStyle = rgb(pri, 0.08 + pulse * 0.05);
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.arc(cx, cy, 1.6, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
    CONFIG.eyeHeight = eyeSave;
  };

  /* ------------------------------ arranque ------------------------------ */
  function init() {
    injectStyle();
    try { FPV.enabled = localStorage.getItem(CONFIG.storageKey) === '1'; } catch (e) { FPV.enabled = false; }
    buildControl();
    buildMenuToggle();
    installCanvasLook();
    syncVisibility();
    setInterval(syncVisibility, 200);
    window.addEventListener('blur', deactivate);
    document.addEventListener('visibilitychange', () => { if (document.hidden) deactivate(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
