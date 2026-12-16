/* =====================================================================
   accessories.js  —  RAVE OF THE CIRCLE
   Todos los ACCESORIOS del jugador: datos, efectos y aspecto visual.
   Se carga con <script src="accessories.js"></script> DESPUÉS de player_anims.js
   y ANTES del script principal del juego.

   El jugador lleva UN accesorio a la vez (se compra/desbloquea en el HUB con vinilos).

   CAMPOS DE UN ACCESORIO
   id, name, emoji, price, color → identidad, precio en vinilos y color de HUD / partículas
   shield                        → golpes que absorbe (0 = no es escudo)
   desc                          → texto completo (tooltip al mantener pulsado el slot), con números
   short                         → texto corto que se muestra al equipar (efecto clave, sin números largos)
   (Mismo vocabulario fijo que consumables.js: SHIELD, TIMING, SAVE, GRIP, HYDRATION, INTOX, VINYLS...)
   tag                           → etiqueta de 6-7 letras bajo el icono del slot
   effects                       → { clave: valor }  (ver tabla de abajo)
   wardrobe                      → prenda de character_generator que se ve en el personaje.
                                   Ranuras: hats | shades | accessories
                                   (los presets player1-4 salen SIN gorro/gafas/accesorios,
                                    así que lo único que se ve es este accesorio)
   colors                        → (opcional) color del lente de las gafas; solo afecta a las gafas
   screenTint                    → (opcional) tinte de pantalla mientras el accesorio está equipado:
                                   { color, color2?, alpha, mode, vignette }
                                   color/color2 = color del tinte (con color2 es un degradado diagonal)
                                   alpha        = intensidad (screen: ~0.10-0.14 · soft-light: ~0.25-0.35 · overlay: ~0.15)
                                   mode         = modo de mezcla del canvas ('overlay', 'soft-light', 'multiply'...)
                                   vignette     = oscurece/tiñe los bordes (0 = sin viñeta)
                                   Por ahora solo Golden Shades y Neon Shades lo usan (prueba).

   EFECTOS DISPONIBLES (los lee index.html con accFx('clave'))
   beatTolerance    → +X a la ventana de acierto del ritmo (0.07 = +7 % del beat)
   perfectWindow    → +X a la ventana de PERFECT
   vinylBonus       → vinilos extra por cada vinilo recogido
   forgiveMiss      → fallos de ritmo perdonados por nivel (sin perder hidratación ni combo)
   intoxReduction   → fracción menos de intoxicación al consumir (0.35 = -35 %)
   floorImmunity    → 1 = inmune a pisos resbalosos y pegajosos
   effectDuration   → fracción extra de duración de los efectos de consumibles (0.4 = +40 %)
   offBeatReduction → fracción menos de hidratación perdida al fallar el ritmo (0.5 = la mitad)

   PARA AGREGAR UN ACCESORIO: añade un objeto a ACCESSORY_DEFS. Con 10 puestos el HUB ya
   usa dos columnas de vitrinas (5 + 5): un accesorio nº 11 requeriría otro hueco en el HUB.
   ===================================================================== */
(function () {
  'use strict';

  // Ranuras visuales que los accesorios pueden ocupar (los presets base las tienen en 'none').
  const CLEAR = { hats: 'none', shades: 'none', accessories: 'none' };

  const ACCESSORY_DEFS = [
    // ---- Escudos (ya existían) ---------------------------------------------------------
    { id: 'shades_1', name: 'Shades', emoji: '🕶️', price: 20, shield: 2, color: '#38bdf8',
      desc: 'SHIELD: absorbs 2 hits.',
      short: 'SHIELD x2', tag: 'SHIELD',
      effects: {},
      wardrobe: { shades: 'berlin_speed_shades' }, colors: { lens: '#38bdf8' } },
    { id: 'shades_2', name: 'Golden Shades', emoji: '🕶️', price: 45, shield: 3, color: '#facc15',
      desc: 'SHIELD: absorbs 3 hits.',
      short: 'SHIELD x3', tag: 'SHIELD',
      effects: {},
      wardrobe: { shades: 'y2k_wraparound' }, colors: { lens: '#facc15' },
      screenTint: { color: '#d99a00', alpha: 0.12, mode: 'screen', vignette: 0.22 } },
    { id: 'shades_3', name: 'Neon Shades', emoji: '🕶️', price: 80, shield: 4, color: '#e879f9',
      desc: 'SHIELD: absorbs 4 hits.',
      short: 'SHIELD x4', tag: 'SHIELD',
      effects: {},
      wardrobe: { shades: 'tinted_rimless_pink_cyan' }, colors: { lens: '#e879f9' },
      screenTint: { color: '#e879f9', color2: '#22d3ee', alpha: 0.30, mode: 'soft-light', vignette: 0.20 } },

    // ---- Nuevos ------------------------------------------------------------------------
    { id: 'studio_headphones', name: 'Studio Headphones', emoji: '🎧', price: 60, shield: 0, color: '#fee440',
      desc: 'TIMING: wider beat window (+7%) and easier PERFECT (+4%).',
      short: 'TIMING+', tag: 'TIMING',
      effects: { beatTolerance: 0.07, perfectWindow: 0.04 },
      wardrobe: { hats: 'tech_headband_phones' } },
    { id: 'leg_warmers', name: 'Flared Leg Warmers', emoji: '🧦', price: 50, shield: 0, color: '#f59e0b',
      desc: 'VINYLS: +1 extra vinyl for every vinyl you pick up.',
      short: 'VINYLS +1', tag: 'VINYLS',
      effects: { vinylBonus: 1 },
      wardrobe: { accessories: 'leg_warmers_flared' } },
    { id: 'led_cuffs', name: 'LED Glow Cuffs', emoji: '✨', price: 70, shield: 0, color: '#00f5d4',
      desc: 'SAVE: forgives the first missed beat of each level (no hydration lost, combo kept).',
      short: 'SAVE x1', tag: 'SAVE',
      effects: { forgiveMiss: 1 },
      wardrobe: { accessories: 'led_glow_cuffs' } },
    { id: 'smoke_goggles', name: 'Smoke Goggles', emoji: '🥽', price: 55, shield: 0, color: '#22d3ee',
      desc: 'INTOX: consumables raise intoxication 35% less.',
      short: 'INTOX -35%', tag: 'INTOX-',
      effects: { intoxReduction: 0.35 },
      wardrobe: { shades: 'goggles_forehead' }, colors: { lens: '#22d3ee' } },
    { id: 'grip_gloves', name: 'Grip Gloves', emoji: '🧤', price: 65, shield: 0, color: '#fb923c',
      desc: 'GRIP: immune to slippery and sticky floors.',
      short: 'GRIP', tag: 'GRIP',
      effects: { floorImmunity: 1 },
      wardrobe: { accessories: 'fingerless_gloves_armwarmers' } },
    { id: 'chest_rig', name: 'Chest Rig', emoji: '🎒', price: 75, shield: 0, color: '#94a3b8',
      desc: 'TIME: consumable effects last 40% longer.',
      short: 'EFFECTS +40%', tag: 'TIME+',
      effects: { effectDuration: 0.4 },
      wardrobe: { accessories: 'crossbody_chest_rig' } },
    { id: 'fur_hood', name: 'Fur Hood', emoji: '🧥', price: 85, shield: 0, color: '#f472b6',
      desc: 'HYDRATION: missing the beat costs half the hydration.',
      short: 'HYDRATION', tag: 'HYDRO',
      effects: { offBeatReduction: 0.5 },
      wardrobe: { hats: 'fur_rave_hood' } }
  ];

  // Escudos sobre el personaje: un emoji por golpe que puede absorber (los gastados se ven apagados).
  const SHIELD_DISPLAY = { emoji: '🛡️', lostAlpha: 0.25 };

  const byId = {};
  ACCESSORY_DEFS.forEach((d) => { byId[d.id] = d; });

  // Aviso si alguna prenda no existe en el catálogo de character_generator.js
  (function validate() {
    const RCS = window.RaveCharacterSystem;
    if (!RCS || !RCS.WARDROBE_CATALOG) return;
    ACCESSORY_DEFS.forEach((d) => {
      Object.keys(d.wardrobe || {}).forEach((slot) => {
        const list = RCS.WARDROBE_CATALOG[slot];
        if (!list || list.indexOf(d.wardrobe[slot]) < 0) {
          console.warn('[accessories] prenda inexistente en ' + d.id + ': ' + slot + ' = ' + d.wardrobe[slot]);
        }
      });
    });
  })();

  // Valor de un efecto para un accesorio (0 si no lo tiene).
  function fx(id, key) {
    const d = byId[id];
    const v = d && d.effects ? d.effects[key] : 0;
    return typeof v === 'number' ? v : 0;
  }

  // ---------------------------------------------------------------------------
  // ASPECTO: el accesorio equipado se ve en el personaje activo.
  // Regenera la hoja del personaje con PlayerAnims.rebuild y, al quitarlo (o al
  // cambiar de personaje), devuelve el aspecto base (sin gorro, gafas ni accesorios).
  // Solo trabaja cuando algo cambia, así que es barato llamarlo muchas veces.
  // ---------------------------------------------------------------------------
  let applied = { char: null, acc: null };
  const baseColors = {};   // colores originales de cada preset, para restaurarlos al quitar el accesorio

  function setColors(P, char, def) {
    const r = P.presets && P.presets[char];
    if (!r) return;
    if (!baseColors[char]) baseColors[char] = Object.assign({}, r.colors);
    r.colors = Object.assign({}, baseColors[char], def && def.colors ? def.colors : {});
  }

  function syncVisual(P, accId, onRebuilt) {
    if (!P || typeof P.rebuild !== 'function' || !P.sheet) return false;
    const char = P.sheet;
    const def = accId ? byId[accId] : null;
    const want = def && def.wardrobe ? def.id : null;
    if (applied.char === char && applied.acc === want) return false;

    const rebuilt = [];
    try {
      if (applied.acc && applied.char && applied.char !== char) {      // cambio de personaje: limpia el anterior
        setColors(P, applied.char, null);
        if (P.rebuild(applied.char, { wardrobe: CLEAR })) rebuilt.push(applied.char);
      }
      if (want) {
        setColors(P, char, def);
        if (P.rebuild(char, { wardrobe: Object.assign({}, CLEAR, def.wardrobe) })) rebuilt.push(char);
      } else if (applied.acc && applied.char === char) {                // accesorio retirado
        setColors(P, char, null);
        if (P.rebuild(char, { wardrobe: CLEAR })) rebuilt.push(char);
      }
    } catch (e) {
      console.warn('[accessories] no se pudo actualizar el aspecto:', e);
    }
    applied = { char: char, acc: want };
    if (onRebuilt) rebuilt.forEach(onRebuilt);
    return rebuilt.length > 0;
  }

  window.ACCESSORY_DEFS = ACCESSORY_DEFS;
  window.AccessorySystem = {
    defs: ACCESSORY_DEFS,
    byId: byId,
    shieldDisplay: SHIELD_DISPLAY,
    fx: fx,
    syncVisual: syncVisual
  };
})();
