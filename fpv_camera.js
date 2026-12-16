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
    useGameRender: true,     // proyectar el render real del juego (escenario y efectos 3D) al frente
    panelFov: 1.9,           // ancho del panel del juego (en múltiplos de la focal)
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


  /* ---- Render real del juego: captura del fondo del escenario y de los efectos frontales ---- */
  const bd = document.createElement('canvas'), fr = document.createElement('canvas'), tmp = document.createElement('canvas');
  const bdc = bd.getContext('2d'), frc = fr.getContext('2d'), tmc = tmp.getContext('2d');
  let bdReady = false, frReady = false;
  function snap(dst, dctx, src) {
    if (dst.width !== src.width || dst.height !== src.height) { dst.width = src.width; dst.height = src.height; }
    dctx.setTransform(1, 0, 0, 1, 0, 0);
    dctx.globalCompositeOperation = 'copy';
    dctx.drawImage(src, 0, 0);
    dctx.globalCompositeOperation = 'source-over';
  }
  FPV.captureBackdrop = function (src) { if (!FPV.active || !CONFIG.useGameRender) return; snap(bd, bdc, src); bdReady = true; };
  FPV.wantFront = function () { return !!(FPV.active && CONFIG.useGameRender); };
  FPV.isolateFront = function (ctx, src, drawFn) {
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, src.width, src.height); ctx.restore();
    drawFn();
    snap(fr, frc, src); frReady = true;
  };
  // Dibuja una capa capturada como panel frontal, anclado al horizonte y girando con el yaw (bordes difuminados)
  function drawGameLayer(ctx, layer, cropH, fadeBottom, info) {
    const dpr = layer.width / W;
    const widthPx = F * CONFIG.panelFov, s = widthPx / W;
    const dstX = cx - widthPx / 2 - FPV.yaw * F;
    if (dstX > W || dstX + widthPx < 0) return;
    const srcH = Math.min(layer.height, Math.round(cropH * dpr)), dstH = (srcH / dpr) * s;
    const dstY = (cy + Math.tan(FPV.pitch) * F) - info.horizonY * s;
    const q = Math.min(2, dpr), tw = Math.max(2, Math.round(widthPx * q)), th = Math.max(2, Math.round(dstH * q));
    if (tmp.width !== tw || tmp.height !== th) { tmp.width = tw; tmp.height = th; }
    tmc.setTransform(1, 0, 0, 1, 0, 0); tmc.globalCompositeOperation = 'source-over'; tmc.clearRect(0, 0, tw, th);
    tmc.drawImage(layer, 0, 0, layer.width, srcH, 0, 0, tw, th);
    tmc.globalCompositeOperation = 'destination-in';
    let g = tmc.createLinearGradient(0, 0, tw, 0);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.16, 'rgba(0,0,0,1)'); g.addColorStop(0.84, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    tmc.fillStyle = g; tmc.fillRect(0, 0, tw, th);
    if (fadeBottom) {
      g = tmc.createLinearGradient(0, 0, 0, th);
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.86, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      tmc.fillStyle = g; tmc.fillRect(0, 0, tw, th);
    }
    ctx.drawImage(tmp, dstX, dstY, widthPx, dstH);
  }

  /* ---- helpers de dibujo 3D ---- */
  function projPt(x, y, z) {
    const c = toCam(x, y, z, { X: 0, Y: 0, D: 0 });
    if (c.D <= NEAR) return null;
    return { x: cx + (c.X / c.D) * F, y: cy - (c.Y / c.D) * F, D: c.D };
  }
  function seg(ctx, x1, y1, z1, x2, y2, z2) {
    const a = toCam(x1, y1, z1, { X: 0, Y: 0, D: 0 }), b = toCam(x2, y2, z2, { X: 0, Y: 0, D: 0 });
    if (a.D <= NEAR && b.D <= NEAR) return false;
    let A = a, B = b;
    if (a.D <= NEAR) { const t = (NEAR - a.D) / (b.D - a.D); A = { X: a.X + (b.X - a.X) * t, Y: a.Y + (b.Y - a.Y) * t, D: NEAR }; }
    else if (b.D <= NEAR) { const t = (NEAR - a.D) / (b.D - a.D); B = { X: a.X + (b.X - a.X) * t, Y: a.Y + (b.Y - a.Y) * t, D: NEAR }; }
    const p = screenOf(A, { x: 0, y: 0 }), q = screenOf(B, { x: 0, y: 0 });
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
    return true;
  }
  function beam(ctx, sx, sy, sz, tx, ty, tz, col, wTop, wBot, alpha) {
    const a = projPt(sx, sy, sz), b = projPt(tx, ty, tz);
    if (!a || !b) return;
    const wt = Math.max(1, wTop * F / a.D), wb = Math.max(2, wBot * F / b.D);
    ctx.fillStyle = rgb(col, alpha);
    ctx.beginPath(); ctx.moveTo(a.x - wt, a.y); ctx.lineTo(a.x + wt, a.y); ctx.lineTo(b.x + wb, b.y); ctx.lineTo(b.x - wb, b.y); ctx.closePath(); ctx.fill();
  }
  const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const OUTDOOR_RENDERERS = { afterlife: 1, temple: 1 };

  /* ------------------------------ render principal ------------------------------ */
  FPV.draw = function (now) {
    const b = bridge();
    if (!FPV.active || !b) return;
    if (!b.canUse()) { deactivate(); return; }
    const ctx = b.ctx;
    const v = b.view();
    W = b.width; H = b.height;
    F = W < H ? W * 0.85 : H * 0.8;
    cx = W / 2; cy = H / 2;
    sinY = Math.sin(FPV.yaw); cosY = Math.cos(FPV.yaw);
    sinP = Math.sin(FPV.pitch); cosP = Math.cos(FPV.pitch);

    const eyeSave = CONFIG.eyeHeight;
    CONFIG.eyeHeight = eyeSave + Math.sin(now * 0.006) * 0.012 + v.beatPulse * 0.03;
    ex = v.px; ey = v.py;

    const st = v.stage;
    const bg = hexToRgb(st.bg), pri = hexToRgb(st.primary), sec = hexToRgb(st.secondary), acc = hexToRgb(st.accent);
    const PAL = [pri, sec, acc, [34, 211, 238], [254, 228, 64]];
    const fogC = mix(mix(bg, [0, 0, 0], 0.2), pri, 0.14);
    const fog = d => clamp(d / 30, 0, 1) * 0.72;
    const COLS = v.COLS, xC = COLS / 2, pulse = v.beatPulse;
    const outdoor = !!OUTDOOR_RENDERERS[st.renderer];
    const hallL = -2.4, hallR = COLS + 2.4, EAVE = 5.7, RIDGE = 7.25, MEZZ = 2.75;
    const STAGE_DIST = 24;
    const y0 = Math.max(v.GOAL_ROW, ey - STAGE_DIST);          // borde frontal de la tarima (la línea naranja cuando estás cerca)
    const rowNear = Math.min(v.TOTAL_ROWS, Math.ceil(ey + 26));
    const r0 = Math.floor(y0);
    const rH = Math.floor(y0 - 4);                               // la nave llega hasta el fondo de la tarima
    const DH = 1.1;                                              // altura de la tarima
    const hy = cy + Math.tan(FPV.pitch) * F;                     // horizonte en pantalla

    ctx.save();
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;

    /* ===== Fondo / cielo ===== */
    if (outdoor) {
      const top = mix(bg, [0, 0, 0], 0.5), hor = mix(mix(sec, bg, 0.55), pri, 0.15);
      const sg = ctx.createLinearGradient(0, hy - F * 1.4, 0, hy);
      sg.addColorStop(0, rgb(top)); sg.addColorStop(1, rgb(hor));
      ctx.fillStyle = sg; ctx.fillRect(0, 0, W, Math.max(0, Math.min(H, hy)));
      ctx.fillStyle = rgb(mix(bg, [0, 0, 0], 0.65)); ctx.fillRect(0, Math.max(0, hy), W, H);
      // estrellas (fijas en la esfera celeste)
      for (let i = 0; i < 150; i++) {
        const az = hash(i) * Math.PI * 2, el = 0.06 + hash(i + 400) * 1.35, ce = Math.cos(el);
        const p = projPt(ex + Math.sin(az) * ce * 200, ey - Math.cos(az) * ce * 200, CONFIG.eyeHeight + Math.sin(el) * 200);
        if (!p) continue;
        ctx.fillStyle = `rgba(255,255,255,${0.35 + 0.5 * Math.abs(Math.sin(now * 0.002 + i))})`;
        ctx.fillRect(p.x, p.y, 1.6, 1.6);
      }
      // luna / sol
      const mp = projPt(ex + Math.sin(0.7) * 190, ey - Math.cos(0.7) * 190, CONFIG.eyeHeight + 110);
      if (mp) {
        const mr = F * 0.07, mg = ctx.createRadialGradient(mp.x, mp.y, 0, mp.x, mp.y, mr * 3.2);
        mg.addColorStop(0, 'rgba(255,245,225,0.95)'); mg.addColorStop(0.3, rgb(mix(sec, [255, 255, 255], 0.5), 0.35)); mg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mp.x, mp.y, mr * 3.2, 0, Math.PI * 2); ctx.fill();
      }
      // siluetas lejanas (colinas / árboles)
      ctx.fillStyle = rgb(mix(bg, [0, 0, 0], 0.75));
      for (let a = 0; a < 72; a++) {
        const az0 = a * Math.PI / 36, az1 = az0 + Math.PI / 36, hh = 0.03 + hash(a * 3.1) * 0.09;
        const q = (az, el) => projPt(ex + Math.sin(az) * 260, ey - Math.cos(az) * 260, CONFIG.eyeHeight + Math.tan(el) * 260);
        const p1 = q(az0, -0.1), p2 = q(az0, hh), p3 = q(az1, hh * (0.6 + hash(a + 9) * 0.8)), p4 = q(az1, -0.1);
        if (p1 && p2 && p3 && p4) { ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.lineTo(p4.x, p4.y); ctx.closePath(); ctx.fill(); }
      }
    } else {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, rgb(mix(bg, [0, 0, 0], 0.7))); g.addColorStop(1, rgb(mix(bg, pri, 0.1)));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }

    /* ===== Nave: paredes, techo a dos aguas, pasillos laterales ===== */
    for (let r = rH; r < rowNear; r++) {
      const d = Math.hypot(xC - ex, r + 0.5 - ey);
      const t = fog(d);
      if (!outdoor) {
        for (const wx of [hallL, hallR]) {
          if (polyPath(ctx, [[wx, r, 0], [wx, r + 1, 0], [wx, r + 1, EAVE], [wx, r, EAVE]])) { ctx.fillStyle = rgb(mix([12, 15, 22], fogC, t)); ctx.fill(); }
        }
        for (const side of [0, 1]) {
          const xe = side ? hallR : hallL;
          if (polyPath(ctx, [[xe, r, EAVE], [xC, r, RIDGE], [xC, r + 1, RIDGE], [xe, r + 1, EAVE]])) { ctx.fillStyle = rgb(mix([7, 9, 14], fogC, t)); ctx.fill(); }
        }
      } else {
        for (const wx of [0, COLS]) {
          if (polyPath(ctx, [[wx, r, 0], [wx, r + 1, 0], [wx, r + 1, 1.1], [wx, r, 1.1]])) { ctx.fillStyle = rgb(mix([14, 16, 24], fogC, t)); ctx.fill(); }
          if (polyPath(ctx, [[wx, r + 0.03, 1.1], [wx, r + 0.97, 1.1], [wx, r + 0.97, 1.18], [wx, r + 0.03, 1.18]])) { ctx.fillStyle = rgb(mix(pri, fogC, t), 0.85); ctx.fill(); }
        }
      }
      // pasillos laterales
      const ax0 = outdoor ? -14 : hallL, ax1 = outdoor ? COLS + 14 : hallR;
      for (const [xa, xb] of [[ax0, 0], [COLS, ax1]]) {
        if (polyPath(ctx, [[xa, r, 0], [xb, r, 0], [xb, r + 1, 0], [xa, r + 1, 0]])) { ctx.fillStyle = rgb(mix(outdoor ? [10, 16, 14] : [16, 20, 28], fogC, t)); ctx.fill(); }
      }
    }
    // cierre sur (entrada)
    if (rowNear >= v.TOTAL_ROWS && !outdoor) {
      if (polyPath(ctx, [[hallL, rowNear, 0], [hallR, rowNear, 0], [hallR, rowNear, EAVE], [xC, rowNear, RIDGE], [hallL, rowNear, EAVE]])) { ctx.fillStyle = rgb(mix([8, 10, 14], fogC, 0.5)); ctx.fill(); }
      ctx.strokeStyle = rgb(sec, 0.8); ctx.lineWidth = 3; seg(ctx, 1, rowNear, 3.2, COLS - 1, rowNear, 3.2);
    }

    /* ===== Piso ===== */
    const moshCells = b.moshCells();
    for (let r = r0; r < rowNear; r++) {
      const dr = r + 0.5 - ey;
      for (let c = 0; c < COLS; c++) {
        const d = Math.hypot(c + 0.5 - ex, dr);
        if (!polyPath(ctx, [[c, r, 0], [c + 1, r, 0], [c + 1, r + 1, 0], [c, r + 1, 0]])) continue;
        const checker = ((c + r) & 1) === 0;
        let base = mix(bg, pri, checker ? 0.12 : 0.055);
        base = mix(base, [255, 255, 255], pulse * (checker ? 0.08 : 0.035));
        if (r === v.GOAL_ROW) base = mix(base, [255, 158, 0], 0.4 + pulse * 0.2);
        const sp = b.tileType(c, r);
        if (sp === 'slippery') base = mix(base, [90, 190, 255], 0.38);
        else if (sp === 'sticky') base = mix(base, [150, 90, 255], 0.38);
        else if (sp) base = mix(base, [255, 180, 60], 0.3);
        if (moshCells.get(c + ',' + r)) base = mix(base, [255, 90, 20], 0.35);
        ctx.fillStyle = rgb(mix(base, fogC, fog(d)));
        ctx.fill();
        ctx.strokeStyle = rgb(mix(pri, fogC, fog(d) + 0.08), 0.2);
        ctx.lineWidth = 1; ctx.stroke();
      }
      const sectors = v.START_ROW - r;
      if (sectors > 0 && sectors % 10 === 0) { ctx.strokeStyle = rgb(pri, 0.55); ctx.lineWidth = 2; seg(ctx, 0, r + 1, 0.01, COLS, r + 1, 0.01); }
    }
    // bordes luminosos de la pista
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
    for (const [lw, al] of [[7, 0.12], [2, 0.8]]) {
      ctx.strokeStyle = rgb(pri, al * (0.8 + pulse * 0.3)); ctx.lineWidth = lw;
      for (const xx of [0, COLS]) for (let r = r0; r < rowNear; r += 2) seg(ctx, xx, r, 0.02, xx, Math.min(r + 2, rowNear), 0.02);
    }
    ctx.restore();

    /* ===== Cerchas, columnas y mezzanine (nave industrial) ===== */
    if (!outdoor) {
      const firstBay = Math.floor(rH / 6) * 6;
      ctx.lineCap = 'round';
      for (let r = firstBay; r <= rowNear; r += 6) {
        if (r < y0 - 4) continue;
        const dd = Math.hypot(xC - ex, r - ey), t = fog(dd), sc = Math.max(1, F / Math.max(dd, 1) * 0.14);
        ctx.strokeStyle = rgb(mix([36, 44, 60], fogC, t)); ctx.lineWidth = sc;
        seg(ctx, -2.15, r, 0, -2.15, r, EAVE); seg(ctx, COLS + 2.15, r, 0, COLS + 2.15, r, EAVE);
        seg(ctx, -2.15, r, EAVE, xC, r, RIDGE); seg(ctx, xC, r, RIDGE, COLS + 2.15, r, EAVE);
        ctx.lineWidth = Math.max(1, sc * 0.6);
        seg(ctx, -2.15, r, EAVE - 0.45, COLS + 2.15, r, EAVE - 0.45);
        for (let k = 0; k < 6; k++) {                          // celosía
          const f0 = k / 6, f1 = (k + 1) / 6, xa = -2.15 + (COLS + 4.3) * f0, xb = -2.15 + (COLS + 4.3) * f1;
          const za = EAVE + (RIDGE - EAVE) * (1 - Math.abs(f0 * 2 - 1)), zb = EAVE + (RIDGE - EAVE) * (1 - Math.abs(f1 * 2 - 1));
          seg(ctx, xa, r, EAVE - 0.45, xb, r, zb); seg(ctx, xa, r, za, xb, r, EAVE - 0.45);
        }
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = rgb(mix(PAL[(r / 6) % 5], fogC, t * 0.6), 0.75 + pulse * 0.25); ctx.lineWidth = Math.max(1.5, sc * 0.8);
        seg(ctx, -1.7, r, EAVE - 0.5, COLS + 1.7, r, EAVE - 0.5);
        ctx.restore();
      }
      // pasamanos del mezzanine
      ctx.strokeStyle = 'rgba(70,84,110,0.8)'; ctx.lineWidth = 2;
      for (const xx of [-2.15, COLS + 2.15]) for (let r = rH; r < rowNear; r += 3) seg(ctx, xx, r, MEZZ, xx, Math.min(r + 3, rowNear), MEZZ);
    }

    /* ===== Tarima / escenario monumental (siempre visible) ===== */
    {
      const yb = y0 - 4, dd = Math.max(1, ey - y0), t = clamp(fog(dd) * 0.5, 0, 0.45);
      const dark = [8, 10, 16], hl = hallL, hr = hallR;
      // cubierta de la tarima: casillas LED que laten con el ritmo
      for (let r = 0; r < 4; r++) {
        for (let c = Math.ceil(hl); c < Math.floor(hr); c++) {
          if (!polyPath(ctx, [[c, yb + r, DH], [c + 1, yb + r, DH], [c + 1, yb + r + 1, DH], [c, yb + r + 1, DH]])) continue;
          const chk = ((c + r) & 1) === 0;
          let base = mix(mix(bg, sec, 0.20), [255, 255, 255], pulse * (chk ? 0.10 : 0.04));
          ctx.fillStyle = rgb(mix(chk ? mix(base, pri, 0.08) : base, fogC, t)); ctx.fill();
          ctx.strokeStyle = rgb(mix(pri, fogC, t), 0.28); ctx.lineWidth = 1; ctx.stroke();
        }
      }
      // frente de la tarima + tira LED del borde
      if (polyPath(ctx, [[hl, y0, 0], [hr, y0, 0], [hr, y0, DH], [hl, y0, DH]])) { ctx.fillStyle = rgb(mix([9, 11, 16], fogC, t)); ctx.fill(); }
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = rgb(pri, 0.25 + pulse * 0.2); ctx.lineWidth = 8; seg(ctx, hl, y0, DH, hr, y0, DH);
      ctx.strokeStyle = rgb(pri, 0.95); ctx.lineWidth = 2.5; seg(ctx, hl, y0, DH, hr, y0, DH);
      for (let c = Math.ceil(hl) + 1; c < hr; c += 2) { ctx.strokeStyle = rgb(PAL[c & 3], 0.55 + pulse * 0.35); ctx.lineWidth = 2; seg(ctx, c, y0, 0.15, c, y0, DH - 0.12); }
      // líneas de luz sobre la cubierta
      ctx.lineWidth = 2;
      for (let k = 0; k < 4; k++) { ctx.strokeStyle = rgb(PAL[k % 3], 0.4 + pulse * 0.3); const xx = xC - 4.5 + k * 3; seg(ctx, xx, y0 - 0.2, DH + 0.02, xx, yb + 0.3, DH + 0.02); }
      ctx.restore();
      // pantalla LED gigante (al fondo, detrás de la tarima)
      const ys = yb - 0.3, zs0 = DH + 0.25, zs1 = DH + 6.4;
      if (polyPath(ctx, [[xC - 8, ys, zs0], [xC + 8, ys, zs0], [xC + 8, ys, zs1], [xC - 8, ys, zs1]])) {
        ctx.fillStyle = rgb(mix([4, 5, 9], fogC, t * 0.5)); ctx.fill();
        ctx.strokeStyle = rgb(mix(pri, [255, 255, 255], 0.15), 0.95); ctx.lineWidth = 3; ctx.stroke();
      }
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let k = 0; k < 24; k++) {                              // ecualizador
        const hh = 0.5 + 4.6 * Math.abs(Math.sin(now * 0.0045 + k * 0.7)) * (0.6 + pulse * 0.5);
        const x1 = xC - 7.6 + k * (15.2 / 24), x2 = x1 + 15.2 / 24 * 0.72;
        if (polyPath(ctx, [[x1, ys, zs0 + 0.1], [x2, ys, zs0 + 0.1], [x2, ys, zs0 + 0.1 + hh], [x1, ys, zs0 + 0.1 + hh]])) { ctx.fillStyle = rgb(PAL[k % 3], 0.55 + pulse * 0.25); ctx.fill(); }
      }
      const sp0 = projPt(xC, ys, DH + 3.6);
      if (sp0) {                                                  // resplandor de la pantalla sobre el público
        const gr = ctx.createRadialGradient(sp0.x, sp0.y, 0, sp0.x, sp0.y, F * 1.4 / sp0.D * 8);
        gr.addColorStop(0, rgb(pri, 0.22 + pulse * 0.18)); gr.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
      }
      ctx.restore();
      // torres laterales de LED (más allá del fondo de la nave)
      for (const sx of [xC - 9.8, xC + 9.8]) {
        if (polyPath(ctx, [[sx - 0.7, ys - 0.3, 0], [sx + 0.7, ys - 0.3, 0], [sx + 0.7, ys - 0.3, 7.8], [sx - 0.7, ys - 0.3, 7.8]])) { ctx.fillStyle = rgb(mix(dark, fogC, t)); ctx.fill(); }
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgb(sec, 0.85); ctx.lineWidth = 3; seg(ctx, sx, ys - 0.35, 0.8, sx, ys - 0.35, 7.6); ctx.restore();
      }
      // truss superior con focos
      ctx.strokeStyle = rgb(mix([40, 48, 64], fogC, t)); ctx.lineWidth = 4;
      seg(ctx, xC - 9.8, y0 - 2, 7.0, xC + 9.8, y0 - 2, 7.0); seg(ctx, xC - 9.8, y0 - 2, 6.4, xC + 9.8, y0 - 2, 6.4);
      // cabina DJ, bocinas y monitores de escenario sobre la tarima
      if (polyPath(ctx, [[xC - 2.2, y0 - 2.7, DH], [xC + 2.2, y0 - 2.7, DH], [xC + 2.2, y0 - 2.7, DH + 1.2], [xC - 2.2, y0 - 2.7, DH + 1.2]])) {
        ctx.fillStyle = rgb(mix([22, 27, 38], fogC, t)); ctx.fill(); ctx.strokeStyle = rgb(pri, 0.95); ctx.lineWidth = 2; ctx.stroke();
      }
      for (const sx of [xC - 5.4, xC + 5.4]) if (polyPath(ctx, [[sx - 0.9, y0 - 2.2, DH], [sx + 0.9, y0 - 2.2, DH], [sx + 0.9, y0 - 2.2, DH + 2.2], [sx - 0.9, y0 - 2.2, DH + 2.2]])) { ctx.fillStyle = rgb(mix([12, 14, 20], fogC, t)); ctx.fill(); ctx.strokeStyle = rgb(pri, 0.5); ctx.lineWidth = 1.5; ctx.stroke(); }
      for (const mx of [xC - 3.4, xC - 1.1, xC + 1.1, xC + 3.4]) {   // monitores (cuñas)
        if (polyPath(ctx, [[mx - 0.45, y0 - 0.7, DH], [mx + 0.45, y0 - 0.7, DH], [mx + 0.35, y0 - 0.7, DH + 0.5], [mx - 0.35, y0 - 0.7, DH + 0.5]])) { ctx.fillStyle = rgb(mix([10, 12, 18], fogC, t)); ctx.fill(); ctx.strokeStyle = rgb(pri, 0.6); ctx.lineWidth = 1; ctx.stroke(); }
      }
      // baranda de seguridad frente a la tarima (el límite del Front Row)
      if (ey - y0 < 12) {
        const yr = y0 + 0.1, tb = clamp(fog(Math.max(0.5, ey - yr)) * 0.5, 0, 0.4);
        ctx.lineCap = 'round';
        ctx.strokeStyle = rgb(mix([150, 160, 178], fogC, tb)); ctx.lineWidth = Math.max(2, F / Math.max(0.6, ey - yr) * 0.045);
        seg(ctx, hl + 0.2, yr, 1.0, hr - 0.2, yr, 1.0);
        ctx.strokeStyle = rgb(mix([70, 78, 92], fogC, tb)); ctx.lineWidth = Math.max(1.5, F / Math.max(0.6, ey - yr) * 0.03);
        for (let c = Math.ceil(hl) ; c <= Math.floor(hr); c++) seg(ctx, c, yr, 0, c, yr, 1.0);
      }
    }

    /* ===== Luces: haces del escenario, focos de techo, láseres y tiras LED (aditivo) ===== */
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {                                 // haces móviles del truss
      const sx = xC - 8.8 + i * (17.6 / 7), sw = Math.sin(now * 0.0008 + i * 1.15), col = PAL[i % 5];
      const tx = xC + sw * 8, ty = y0 + 4 + (i % 4) * 4.5;
      beam(ctx, sx, y0 - 2, 6.4, tx, ty, 0, col, 0.08, 1.4, 0.10 + pulse * 0.08);
      beam(ctx, sx, y0 - 2, 6.4, tx, ty, 0, col, 0.03, 0.35, 0.22 + pulse * 0.14);
      if (polyPath(ctx, [[tx - 1.5, ty - 0.5, 0.02], [tx + 1.5, ty - 0.5, 0.02], [tx + 1.5, ty + 0.5, 0.02], [tx - 1.5, ty + 0.5, 0.02]])) { ctx.fillStyle = rgb(col, 0.16 + pulse * 0.12); ctx.fill(); }
    }
    for (let r = Math.max(Math.floor(y0 / 3) * 3, 0); r <= rowNear; r += 3) {   // focos de techo a lo largo de la nave
      for (const side of [-1, 1]) {
        if (Math.abs(r - ey) > 22) continue;
        const k = Math.abs((r / 3) | 0) + (side < 0 ? 0 : 2), col = PAL[k % 5];
        const sx = side < 0 ? 0.9 : COLS - 0.9, sw = Math.sin(now * 0.001 + r * 0.7 + side);
        const tx = xC + sw * COLS * 0.38, ty = r - 2.5;
        beam(ctx, sx, r, EAVE - 0.7, tx, ty, 0, col, 0.06, 1.1, 0.05 + pulse * 0.045);
        if (polyPath(ctx, [[tx - 1.4, ty - 0.45, 0.02], [tx + 1.4, ty - 0.45, 0.02], [tx + 1.4, ty + 0.45, 0.02], [tx - 1.4, ty + 0.45, 0.02]])) { ctx.fillStyle = rgb(col, 0.1 + pulse * 0.1); ctx.fill(); }
        const lp = projPt(sx, r, EAVE - 0.7);
        if (lp) { ctx.fillStyle = rgb(col, 0.9); ctx.beginPath(); ctx.arc(lp.x, lp.y, Math.max(1.5, F / lp.D * 0.09), 0, Math.PI * 2); ctx.fill(); }
      }
    }
    for (let i = 0; i < 7; i++) {                                 // láseres desde la pantalla
      const col = i % 2 ? sec : pri, ph = now * 0.0006 + i * 0.9;
      ctx.strokeStyle = rgb(col, 0.5 + pulse * 0.35); ctx.lineWidth = 1.6;
      seg(ctx, xC + (i - 3) * 2.2, y0 - 3, 5.6, xC + Math.sin(ph) * 11, y0 + 10 + ((i * 7) % 12) + Math.cos(ph * 1.3) * 3, outdoor ? 0.2 : 5.3 - ((i * 3) % 4) * 1.1);
    }
    if (!outdoor) {                                               // tiras LED a lo largo del techo
      const strips = [[-1.3, EAVE - 0.5, 0], [1.2, EAVE - 0.3, 1], [xC, RIDGE - 0.35, 2], [COLS - 1.2, EAVE - 0.3, 3], [COLS + 1.3, EAVE - 0.5, 4]];
      for (const [sx2, sz, ci] of strips) {
        for (const [lw, al] of [[6, 0.1], [2, 0.7]]) {
          ctx.strokeStyle = rgb(PAL[ci], al * (0.7 + pulse * 0.3)); ctx.lineWidth = lw;
          for (let r = rH; r < rowNear; r += 2) seg(ctx, sx2, r, sz, sx2, Math.min(r + 2, rowNear), sz);
        }
      }
    }
    ctx.restore();

    /* ===== Render real del juego (escenario + efectos 3D) al frente ===== */
    const texInfo = (bdReady || frReady) ? b.texInfo() : null;
    if (bdReady && texInfo) drawGameLayer(ctx, bd, texInfo.horizonY + H * 0.04, true, texInfo);

    /* ===== Bruma ===== */
    {
      const hz = ctx.createLinearGradient(0, hy - H * 0.14, 0, hy + H * 0.26);
      hz.addColorStop(0, rgb(fogC, 0)); hz.addColorStop(0.35, rgb(mix(fogC, pri, 0.25), 0.34)); hz.addColorStop(1, rgb(fogC, 0));
      ctx.fillStyle = hz; ctx.fillRect(0, 0, W, H);
    }

    /* ===== Entidades (billboards) ordenadas lejos -> cerca ===== */
    const list = [];
    // Solo se dibuja lo que el render normal del juego también dibuja (misma ventana de filas visibles)
    const vis = b.visibleRows();
    const rMin = Math.max(Math.ceil(y0), Math.floor(ey - CONFIG.viewDistance), vis.start), rMax = Math.min(v.TOTAL_ROWS - 1, Math.ceil(ey + CONFIG.viewDistance), vis.end);
    const fadeOf = r => clamp((r - vis.start + 1) / 3, 0, 1);
    for (let r = rMin; r <= rMax; r++) {
      for (let c = 0; c < COLS; c++) {
        if (c === v.col && r === v.row) continue;
        const type = b.npcAt(c, r);
        if (type) list.push({ kind: 'npc', type, c, r, x: c + 0.5, y: r + 0.5, fade: fadeOf(r) });
      }
      if (r >= v.GOAL_ROW && r % 4 === 1) for (const tx of [-0.55, COLS + 0.55]) list.push({ kind: 'tower', c: r, r, x: tx, y: r + 0.5, fade: fadeOf(r) });
    }
    b.subwoofers().forEach(s => { if (s.row + 0.5 >= y0 && s.row >= vis.start && s.row <= vis.end) list.push({ kind: 'sub', c: s.col, r: s.row, x: s.col + 0.5, y: s.row + 0.5, pulse: s.pulse || 0, fade: fadeOf(s.row) }); });
    b.items().forEach(it => { if (it.row + 0.5 >= y0 && it.row >= vis.start && it.row <= vis.end) list.push(Object.assign({ kind: 'item', x: it.col + 0.5, y: it.row + 0.5, fade: fadeOf(it.row) }, it)); });

    const cam = { X: 0, Y: 0, D: 0 }, sp = { x: 0, y: 0 };
    list.forEach(o => { toCam(o.x, o.y, 0, cam); o.D = cam.D; });
    list.sort((a, c2) => c2.D - a.D);
    const viewDir = dirForView();

    for (const o of list) {
      if (o.D < 0.45 || o.D > CONFIG.viewDistance) continue;
      toCam(o.x, o.y, 0, cam);
      screenOf(cam, sp);
      const u = F / cam.D;
      if (sp.x < -u * 2 || sp.x > W + u * 2) continue;
      const t = fog(Math.hypot(o.x - ex, o.y - ey));
      const fd = o.fade === undefined ? 1 : o.fade;
      ctx.save();
      if (o.kind === 'npc') {
        const size = u * 1.9;
        ctx.globalAlpha = clamp(1 - t * 0.6, 0.3, 1) * clamp((o.D - 0.45) / 0.5, 0, 1) * fd;
        b.drawNpc(o.type, sp.x, sp.y - size * 0.37, size, o.c, o.r, viewDir, u);
      } else if (o.kind === 'tower') {
        const w = u * 0.5, h = u * 1.6;
        ctx.globalAlpha = clamp(1 - t * 0.6, 0.3, 1) * fd;
        ctx.fillStyle = '#0b0d12'; ctx.strokeStyle = '#2b3342'; ctx.lineWidth = Math.max(1, u * 0.03);
        ctx.fillRect(sp.x - w / 2, sp.y - h, w, h); ctx.strokeRect(sp.x - w / 2, sp.y - h, w, h);
        ctx.fillStyle = rgb(pri, 0.9); ctx.fillRect(sp.x - w * 0.3, sp.y - h * 0.78, w * 0.6, h * 0.06);
        ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgb(PAL[(o.r >> 2) % 5], 0.5 + pulse * 0.4);
        ctx.beginPath(); ctx.arc(sp.x, sp.y - h - u * 0.05, Math.max(1.5, u * 0.12), 0, Math.PI * 2); ctx.fill();
      } else if (o.kind === 'sub') {
        const w = u * 0.95, h = u * 1.7;
        ctx.globalAlpha = clamp(1 - t * 0.6, 0.25, 1) * fd;
        ctx.fillStyle = '#0f1116'; ctx.strokeStyle = rgb(pri, 0.9); ctx.lineWidth = Math.max(1, u * 0.04);
        ctx.fillRect(sp.x - w / 2, sp.y - h, w, h); ctx.strokeRect(sp.x - w / 2, sp.y - h, w, h);
        for (const yy of [sp.y - h * 0.28, sp.y - h * 0.7]) {
          const rr = w * (0.3 + (o.pulse || 0) * 0.05);
          ctx.beginPath(); ctx.arc(sp.x, yy, rr, 0, Math.PI * 2); ctx.fillStyle = '#06070a'; ctx.fill(); ctx.stroke();
        }
      } else if (o.kind === 'item') {
        const bob = Math.sin(now * 0.008 + o.c * 1.7) * u * 0.06;
        const hy2 = sp.y - u * 0.55 + bob;
        ctx.globalAlpha = clamp(1 - t * 0.6, 0.3, 1) * fd;
        ctx.beginPath(); ctx.ellipse(sp.x, sp.y, u * 0.28, u * 0.08, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fill();
        if (o.item === 'vinyl') {
          ctx.beginPath(); ctx.arc(sp.x, hy2, u * 0.3, 0, Math.PI * 2); ctx.fillStyle = '#14141f'; ctx.fill();
          ctx.strokeStyle = '#fee440'; ctx.lineWidth = Math.max(1.5, u * 0.05); ctx.stroke();
          ctx.beginPath(); ctx.arc(sp.x, hy2, u * 0.1, 0, Math.PI * 2); ctx.fillStyle = '#ff007f'; ctx.fill();
        } else if (o.item === 'water') {
          b.drawWater(sp.x, hy2, u * 0.7);
        } else {
          ctx.font = `${Math.round(u * 0.6)}px system-ui`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillStyle = '#fff'; ctx.fillText(o.emoji || '✨', sp.x, hy2);
        }
      }
      ctx.restore();
    }

    /* ===== Efectos frontales reales del juego (humo, estrobo, brazos, etc.) ===== */
    if (frReady && texInfo) drawGameLayer(ctx, fr, H, false, texInfo);
    bdReady = false; frReady = false;

    /* ===== Superposición: viñeta + tinte + punto de mira tenue ===== */
    const vg = ctx.createRadialGradient(cx, cy, Math.min(W, H) * 0.34, cx, cy, Math.max(W, H) * 0.8);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.5)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'overlay';
    ctx.fillStyle = rgb(pri, 0.07 + pulse * 0.05); ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.arc(cx, cy, 1.6, 0, Math.PI * 2); ctx.fill();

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
