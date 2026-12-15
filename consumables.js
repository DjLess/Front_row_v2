/* =====================================================================
   consumables.js  —  RAVE OF THE CIRCLE
   Todos los CONSUMIBLES del juego, sus EFECTOS y los SÍMBOLOS DE ESTADO que se
   muestran sobre el personaje.
   Se carga con <script src="consumables.js"></script> ANTES del script principal.

   CAMPOS DE UN CONSUMIBLE
   id, name, emoji, shortTag, color  → identidad y aspecto (HUD, avisos, partículas)
   price                             → precio en vinilos (hub y tiendas secretas)
   durationSec                       → duración del efecto en segundos (0 = instantáneo)
   intoxDelta                        → cambio de intoxicación al consumirlo (negativo = baja)
   waterDelta                        → cambio de hidratación al consumirlo
   family, extremeMixWith,           → reglas de mezcla (EXTREME = colapso; MODERATE = castigo)
   moderateMixWith                     (solo los consumibles originales tienen mezclas)
   desc                              → texto completo (tooltip al mantener pulsado): con números y duración
   useMsg, badMsg                    → aviso corto al usarlo: useMsg = lo bueno (color del consumible),
                                       badMsg = lo malo (en rojo, 1-2 palabras; opcional)
   findable                          → 'always' = aparece en el piso y en tiendas secretas
                                       'unlock' = antes hay que comprarlo en el hub
   dropWeight                        → peso al elegir un hallazgo aleatorio (por defecto 1)
   instant                           → true = efecto inmediato, sin duración (p. ej. Cooling Mints)
   anim                              → animación del personaje al usarlo: 'drink' | 'smoke'
   immuneMsg                         → aviso cuando absorbe un golpe (si tiene 'invulnerable')
   effects                           → { clave: número }  (se SUMAN entre consumibles activos)

   EFECTOS DISPONIBLES (los lee index.html con conFx('clave'))
   invulnerable      → 1 = absorbe golpes (el golpe se ignora y da 0.9 s de invulnerabilidad)
   pushImmune        → 1 = inmune al empujón de los subwoofers
   hazardImmune      → 1 = inmune a ventiladores, pisos pegajosos y resbalosos
   clumsy            → probabilidad (0-1) de que un paso se desvíe de lado
   beatTolerance     → +X a la ventana de acierto del ritmo (0.14 = +14 % del beat)
   perfectWindow     → +X a la ventana de PERFECT
   fastMove          → 1 = doble paso por movimiento (lo anula slowMove)
   slowMove          → 1 = movimiento y entorno más lentos
   scoreBonus        → +X a los puntos por acierto (1 = x2, 0.5 = x1.5)
   comboBonus        → combo extra por acierto (1 = el combo sube de 2 en 2)
   vinylBonus        → vinilos extra por cada vinilo recogido
   levelBonus        → vinilos extra al terminar el nivel
   vibeGainReduction → resta a la hidratación recuperada por acierto (base 1.8)
   waterDrain        → suma al gasto pasivo de hidratación por segundo (base 0.72; negativo = gasta menos)
   forgiveMiss       → 1 = perdona el siguiente fallo de ritmo (el consumible se gasta al usarlo)
   psyVision         → 1 = revela secretos y zonas de peligro en el piso

   GUÍA DE REDACCIÓN (misma que los accesorios)
   - Aviso corto: EMOJI + NOMBRE • EFECTO CLAVE (2-3 palabras). La desventaja va en badMsg.
   - Los números y la duración solo van en desc (el tooltip).
   - Vocabulario fijo, siempre la misma palabra para el mismo efecto:
       SHIELD (absorbe golpes) · SPEED (doble paso) · SLOW (movimiento lento)
       SCORE (puntos) · TIMING (ventana de ritmo) · SAVE (perdona un fallo)
       GRIP (inmune a pisos y ventiladores) · VISION (ver secretos)
       HYDRATION · INTOX · VINYLS · DRAIN (gasta hidratación) · CLUMSY (pasos torpes)

   PARA AGREGAR UN CONSUMIBLE: añade un objeto a CONSUMABLE_DEFS con findable: 'always'.
   Para venderlo en el hub, ponlo en hubShop (el hub tiene sitio para 6 vitrinas) y
   usa findable: 'unlock'.
   ===================================================================== */
(function () {
  'use strict';

  const CONSUMABLE_DEFS = {
    // ---- Originales (comportamiento idéntico al juego anterior) ----------------------
    water: {
      id: 'water', shortTag: 'HYDRATE', name: 'Water', emoji: '', price: 15, color: '#22d3ee',
      durationSec: 0, intoxDelta: -22, waterDelta: 38,
      family: 'clean', extremeMixWith: [], moderateMixWith: [],
      desc: '+38 HYDRATION, -22 INTOX. Instant.',
      useMsg: '💧 WATER • HYDRATION+ • INTOX-',
      findable: 'always', dropWeight: 4, anim: 'drink', effects: {}
    },
    alcohol: {
      id: 'alcohol', shortTag: 'SHIELD', name: 'Alcohol', emoji: '🍺', price: 20, color: '#facc15',
      durationSec: 18, intoxDelta: 24, waterDelta: -10,
      family: 'depressant', extremeMixWith: ['opioids', 'ketamine'], moderateMixWith: ['marijuana', 'stimulants'],
      desc: 'SHIELD vs bumps and pushes, TIMING +14%. CLUMSY: steps may veer sideways. +24 INTOX, -10 HYDRATION. 18s.',
      useMsg: '🍺 ALCOHOL • SHIELD • TIMING+',
      badMsg: 'CLUMSY',
      immuneMsg: '🍺 ALCOHOL SHIELD',
      findable: 'always', anim: 'drink',
      effects: { invulnerable: 1, pushImmune: 1, clumsy: 0.22, beatTolerance: 0.14 }
    },
    cigarettes: {
      id: 'cigarettes', shortTag: 'SPEED x2', name: 'Cigarettes', emoji: '🚬', price: 20, color: '#fb923c',
      durationSec: 18, intoxDelta: 10, waterDelta: -12,
      family: 'light', extremeMixWith: [], moderateMixWith: [],
      desc: 'SPEED x2: moves 2 tiles per step. DRAIN: hydration falls faster. +10 INTOX, -12 HYDRATION. 18s.',
      useMsg: '🚬 CIGARETTES • SPEED x2',
      badMsg: 'DRAIN',
      findable: 'always', anim: 'smoke',
      effects: { fastMove: 1, waterDrain: 0.30 }
    },
    stimulants: {
      id: 'stimulants', shortTag: 'SPEED x2', name: 'Stimulants', emoji: '⚡', price: 30, color: '#38bdf8',
      durationSec: 18, intoxDelta: 20, waterDelta: -18,
      family: 'stimulant', extremeMixWith: ['opioids', 'ketamine'], moderateMixWith: ['alcohol', 'ecstasy'],
      desc: 'SPEED x2 and GRIP: immune to fans, sticky/slippery floors and subwoofer pushes. DRAIN: hydration falls much faster. +20 INTOX, -18 HYDRATION. 18s.',
      useMsg: '⚡ STIMULANTS • SPEED x2 • GRIP',
      badMsg: 'BIG DRAIN',
      findable: 'unlock',
      effects: { fastMove: 1, pushImmune: 1, hazardImmune: 1, waterDrain: 0.65 }
    },
    psychedelics: {
      id: 'psychedelics', shortTag: 'VISION', name: 'Psychedelics', emoji: '🍄', price: 30, color: '#c084fc',
      durationSec: 22, intoxDelta: 16, waterDelta: -6,
      family: 'psychedelic', extremeMixWith: [], moderateMixWith: ['marijuana', 'ketamine'],
      desc: 'VISION: reveals floor secrets and danger zones, with a subtle tint. +16 INTOX, -6 HYDRATION. 22s.',
      useMsg: '🍄 PSYCHEDELICS • VISION',
      badMsg: 'TINT',
      findable: 'unlock',
      effects: { psyVision: 1 }
    },
    ecstasy: {
      id: 'ecstasy', shortTag: 'SCORE x2', name: 'Ecstasy', emoji: '🍬', price: 30, color: '#f472b6',
      durationSec: 20, intoxDelta: 20, waterDelta: -18,
      family: 'empathogen', extremeMixWith: [], moderateMixWith: ['stimulants', 'alcohol'],
      desc: 'SCORE x2 and combo climbs by 2. VINYLS x2 and +5 VINYLS at level end. DRAIN: hydration falls faster. +20 INTOX, -18 HYDRATION. 20s.',
      useMsg: '🍬 ECSTASY • SCORE x2 • VINYLS x2',
      badMsg: 'DRAIN',
      findable: 'unlock',
      effects: { scoreBonus: 1, comboBonus: 1, vinylBonus: 1, levelBonus: 5, waterDrain: 0.45 }
    },
    opioids: {
      id: 'opioids', shortTag: 'SLOW', name: 'Opioids', emoji: '💊', price: 35, color: '#a855f7',
      durationSec: 18, intoxDelta: 28, waterDelta: -8,
      family: 'depressant', extremeMixWith: ['alcohol', 'stimulants'], moderateMixWith: ['marijuana', 'ketamine'],
      desc: 'SLOW: movement and environment run slower. +28 INTOX, -8 HYDRATION. 18s.',
      useMsg: '💊 OPIOIDS • SLOW RHYTHM',
      findable: 'unlock',
      effects: { slowMove: 1 }
    },
    ketamine: {
      id: 'ketamine', shortTag: 'SLOW', name: 'Kreatine', emoji: '❄️', price: 35, color: '#67e8f9',
      durationSec: 18, intoxDelta: 24, waterDelta: -4,
      family: 'dissociative', extremeMixWith: ['alcohol', 'stimulants'], moderateMixWith: ['psychedelics', 'opioids'],
      desc: 'SLOW: slower, floaty movement. +24 INTOX, -4 HYDRATION. 18s.',
      useMsg: '❄️ KREATINE • SLOW • FLOAT',
      findable: 'unlock',
      effects: { slowMove: 1 }
    },
    marijuana: {
      id: 'marijuana', shortTag: 'DRAIN', name: 'Zaza', emoji: '🌿', price: 25, color: '#4ade80',
      durationSec: 20, intoxDelta: 12, waterDelta: -16,
      family: 'cannabinoid', extremeMixWith: [], moderateMixWith: ['alcohol', 'psychedelics', 'opioids'],
      desc: 'DRAIN: hydration falls faster, and each hit restores less. +12 INTOX, -16 HYDRATION. 20s.',
      useMsg: '🌿 ZAZA • CHILL',
      badMsg: 'DRAIN',
      findable: 'unlock',
      effects: { vibeGainReduction: 1.0, waterDrain: 0.55 }
    },

    // ---- Nuevos (se encuentran en el piso y en tiendas secretas, sin comprarlos en el hub)
    energy_drink: {
      id: 'energy_drink', shortTag: 'SCORE x1.5', name: 'Energy Drink', emoji: '🥤', price: 20, color: '#a3e635',
      durationSec: 15, intoxDelta: 0, waterDelta: 0,
      family: 'light', extremeMixWith: [], moderateMixWith: [],
      desc: 'SCORE x1.5 on every hit. DRAIN: hydration falls faster. 15s.',
      useMsg: '🥤 ENERGY DRINK • SCORE x1.5',
      badMsg: 'DRAIN',
      findable: 'always', anim: 'drink',
      effects: { scoreBonus: 0.5, waterDrain: 0.4 }
    },
    electrolyte_mix: {
      id: 'electrolyte_mix', shortTag: 'HYDRATION', name: 'Electrolyte Mix', emoji: '🧃', price: 15, color: '#2dd4bf',
      durationSec: 20, intoxDelta: -10, waterDelta: 25,
      family: 'clean', extremeMixWith: [], moderateMixWith: [],
      desc: '+25 HYDRATION, -10 INTOX; hydration drains 50% slower. 20s.',
      useMsg: '🧃 ELECTROLYTES • HYDRATION+ • SLOW DRAIN',
      findable: 'always', anim: 'drink',
      effects: { waterDrain: -0.36 }
    },
    glow_stick: {
      id: 'glow_stick', shortTag: 'TIMING', name: 'Glow Stick', emoji: '🟢', price: 20, color: '#d946ef',
      durationSec: 20, intoxDelta: 0, waterDelta: 0,
      family: 'light', extremeMixWith: [], moderateMixWith: [],
      desc: 'TIMING: wider beat window and easier PERFECT. 20s.',
      useMsg: '🟢 GLOW STICK • TIMING+',
      findable: 'always',
      effects: { beatTolerance: 0.08, perfectWindow: 0.06 }
    },
    coffee: {
      id: 'coffee', shortTag: 'SPEED x2', name: 'Coffee', emoji: '☕', price: 15, color: '#d6a35c',
      durationSec: 15, intoxDelta: 6, waterDelta: -4,
      family: 'light', extremeMixWith: [], moderateMixWith: [],
      desc: 'SPEED x2: moves 2 tiles per step. +6 INTOX, -4 HYDRATION. 15s.',
      useMsg: '☕ COFFEE • SPEED x2',
      badMsg: '+INTOX',
      findable: 'always', anim: 'drink',
      effects: { fastMove: 1 }
    },
    cooling_mints: {
      id: 'cooling_mints', shortTag: 'CLEAR', name: 'Cooling Mints', emoji: '🍃', price: 15, color: '#99f6e4',
      durationSec: 0, intoxDelta: -15, waterDelta: 0, instant: true,
      family: 'clean', extremeMixWith: [], moderateMixWith: [],
      desc: '-15 INTOX and clears dizziness. Instant.',
      useMsg: '🍃 MINTS • INTOX- • HEAD CLEAR',
      findable: 'always',
      effects: {}
    },
    lollipop: {
      id: 'lollipop', shortTag: 'VINYLS x2', name: 'Lollipop', emoji: '🍭', price: 15, color: '#fb7185',
      durationSec: 20, intoxDelta: 0, waterDelta: 10,
      family: 'light', extremeMixWith: [], moderateMixWith: [],
      desc: '+10 HYDRATION and VINYLS x2 from pickups. 20s.',
      useMsg: '🍭 LOLLIPOP • VINYLS x2',
      findable: 'always',
      effects: { vinylBonus: 1 }
    },
    protein_bar: {
      id: 'protein_bar', shortTag: 'SAVE', name: 'Protein Bar', emoji: '🍫', price: 20, color: '#f59e0b',
      durationSec: 20, intoxDelta: 0, waterDelta: 15,
      family: 'light', extremeMixWith: [], moderateMixWith: [],
      desc: '+15 HYDRATION. SAVE: forgives your next missed beat. 20s.',
      useMsg: '🍫 PROTEIN BAR • HYDRATION+ • SAVE',
      findable: 'always',
      effects: { forgiveMiss: 1 }
    },
    fog_cloak: {
      id: 'fog_cloak', shortTag: 'SHIELD', name: 'Fog Cloak', emoji: '💨', price: 25, color: '#cbd5e1',
      durationSec: 12, intoxDelta: 0, waterDelta: -8,
      family: 'light', extremeMixWith: [], moderateMixWith: [],
      desc: 'SHIELD vs bumps and pushes, with normal controls. DRAIN: hydration falls faster. -8 HYDRATION. 12s.',
      useMsg: '💨 FOG CLOAK • SHIELD',
      badMsg: 'DRAIN',
      immuneMsg: '💨 FOG CLOAK SHIELD',
      findable: 'always',
      effects: { invulnerable: 1, pushImmune: 1, waterDrain: 0.3 }
    }
  };

  // Vitrinas de consumibles del HUB (el hub tiene sitio para 6). Deben ser 'unlock'.
  const CONSUMABLE_CONFIG = {
    hubShop: ['stimulants', 'psychedelics', 'ecstasy', 'opioids', 'ketamine', 'marijuana']
  };

  // ---------------------------------------------------------------------------
  // SÍMBOLOS DE ESTADO sobre el personaje
  // Cada símbolo: emoji, color, priority (los de mayor prioridad se muestran primero),
  //   when(s) → ¿se muestra?   pulse(s) → ¿late?   color puede ser texto o función(s)
  // s = { intoxication, hydration, hydrationMax, stuck, dizzy, now, effects }
  // Los consumibles activos se agregan solos (su emoji + anillo de tiempo restante,
  // y parpadean en los últimos blinkLastSec segundos).
  // ---------------------------------------------------------------------------
  const STATUS_CONFIG = {
    max: 4,                  // máximo de símbolos a la vez
    hydrationLowPct: 50,     // 💧 aparece cuando la hidratación baja de este %
    hydrationCriticalPct: 25,// y se pone rojo y late por debajo de este %
    intoxMidPct: 50,         // 🌀 desde este % de intoxicación
    intoxHighPct: 80,        // ⚠️ desde este % (a punto de colapsar)
    blinkLastSec: 3,         // los consumibles parpadean cuando quedan estos segundos
    effectPriority: 50
  };

  const STATUS_SYMBOLS = [
    { id: 'intox_high', emoji: '⚠️', priority: 100, color: '#ff2a55',
      when: (s) => s.intoxication >= STATUS_CONFIG.intoxHighPct, pulse: () => true },
    { id: 'hydration_low', emoji: '💧', priority: 90,
      color: (s) => (s.hydration / s.hydrationMax * 100 < STATUS_CONFIG.hydrationCriticalPct ? '#ff2a55' : '#38bdf8'),
      when: (s) => s.hydration / s.hydrationMax * 100 < STATUS_CONFIG.hydrationLowPct,
      pulse: (s) => s.hydration / s.hydrationMax * 100 < STATUS_CONFIG.hydrationCriticalPct },
    { id: 'intox_mid', emoji: '🌀', priority: 80, color: '#c084fc',
      when: (s) => s.intoxication >= STATUS_CONFIG.intoxMidPct && s.intoxication < STATUS_CONFIG.intoxHighPct },
    { id: 'dizzy', emoji: '😵', priority: 70, color: '#fb923c',
      when: (s) => s.dizzy && s.intoxication < STATUS_CONFIG.intoxMidPct },
    { id: 'stuck', emoji: '🕸️', priority: 60, color: '#facc15',
      when: (s) => s.stuck }
  ];

  const val = (x, s) => (typeof x === 'function' ? x(s) : x);

  // Lista ordenada de símbolos a dibujar: [{ emoji, color, pulse, blink, ring }]
  function statusSymbols(s) {
    const out = [];
    STATUS_SYMBOLS.forEach((d) => {
      if (d.when(s)) out.push({ emoji: d.emoji, color: val(d.color, s), priority: d.priority, pulse: !!(d.pulse && d.pulse(s)), blink: false, ring: null });
    });
    (s.effects || []).forEach((ef) => {
      const left = ef.endsAt - s.now;
      if (left <= 0) return;
      const total = ef.durationMs || left;
      out.push({
        emoji: ef.emoji || '💧', color: ef.color || '#ffffff', priority: STATUS_CONFIG.effectPriority,
        pulse: false, blink: left <= STATUS_CONFIG.blinkLastSec * 1000,
        ring: Math.max(0, Math.min(1, left / total))
      });
    });
    out.sort((a, b) => b.priority - a.priority);
    return out.slice(0, STATUS_CONFIG.max);
  }

  // Valor de un efecto para un consumible (0 si no lo tiene).
  function fx(id, key) {
    const d = CONSUMABLE_DEFS[id];
    const v = d && d.effects ? d.effects[key] : 0;
    return typeof v === 'number' ? v : 0;
  }

  // Avisa si algo está mal escrito en la tabla.
  (function validate() {
    Object.keys(CONSUMABLE_DEFS).forEach((id) => {
      const d = CONSUMABLE_DEFS[id];
      if (d.id !== id) console.warn('[consumables] id distinto de su clave:', id);
      ['extremeMixWith', 'moderateMixWith'].forEach((k) => (d[k] || []).forEach((o) => {
        if (!CONSUMABLE_DEFS[o]) console.warn('[consumables] mezcla con consumible inexistente en ' + id + ': ' + o);
      }));
    });
    CONSUMABLE_CONFIG.hubShop.forEach((id) => {
      if (!CONSUMABLE_DEFS[id]) console.warn('[consumables] hubShop con consumible inexistente:', id);
      else if (CONSUMABLE_DEFS[id].findable !== 'unlock') console.warn('[consumables] ' + id + ' está en hubShop: usa findable "unlock"');
    });
  })();

  window.CONSUMABLE_DEFS = CONSUMABLE_DEFS;
  window.CONSUMABLE_CONFIG = CONSUMABLE_CONFIG;
  window.ConsumableSystem = {
    defs: CONSUMABLE_DEFS,
    config: CONSUMABLE_CONFIG,
    status: STATUS_CONFIG,
    fx: fx,
    statusSymbols: statusSymbols
  };
})();
