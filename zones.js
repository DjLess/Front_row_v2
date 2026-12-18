/* =====================================================================
   zones.js  —  RAVE OF THE CIRCLE
   Toda la información de zonas y niveles vive aquí. index.html solo la lee.
   Se carga con <script src="zones.js"></script> ANTES del script principal.

   ESTRUCTURA
   ZONES[]                 → 4 zonas (house, trance, hard techno, psitrance)
     .levels[]             → 4 niveles jugables + 1 nivel de boss (placeholder)

   CAMPOS DE UN NIVEL
   id, name, fullName      → identificadores y textos
   bpm, halfTime           → tempo del nivel (halfTime = el juego usa bpm/2)
   primary/secondary/accent/bg/floorA/floorB → identidad visual del nivel
   musicKey                → nombre de los .wav: kick_<musicKey>.wav, hat_…, clap_…, bass_…, lead_…
                             (carpeta assets/music/). Ej: kick_z2_l3.wav
   musicAlias              → (opcional) nombres alternativos a probar si no existe el principal
   music                   → patrón sintetizado de RESPALDO. Se usa, instrumento por
                             instrumento, cuando no existe el .wav correspondiente
   difficulty              → scale     = multiplicador de pisos resbalosos/pegajosos
                             tolerance = ventana de acierto al ritmo (más bajo = más difícil)
                             perfect   = ventana de PERFECT (más bajo = más difícil)
   npcs                    → NPC activos en el nivel. Un NPC que NO aparece aquí queda desactivado.
                               true            → activo con sus valores por defecto
                               { param: valor } → activo con parámetros propios
                                                  (everyRows, density, beatStep, length, count...)
   npcScale                → { rows, density }  multiplicadores sobre TODOS los NPC activos
                             rows < 1  → NPC más seguidos (más difícil)
                             density > 1 → más NPC de relleno (más difícil)
   renderer                → (opcional) escenario propio del nivel: 'outworld' | 'cyclops' | 'gorilla' | 'afterlife' | 'temple' | 'holo'.
                             Si no se pone, se usa el almacén industrial de siempre.
   bossMechanic            → (informativo) 'cyber_gorilla' / 'afterlife_colossus': el jefe marca una zona y golpea.
                             La mecánica la activa el renderer ('gorilla' / 'afterlife').
   cameraMonolith          → true ('afterlife') o 'pyramid' ('temple'): la cámara se acerca al escenario al llegar a la meta.
   finale                  → (opcional) tramo final: cámara congelada + barrera + desafío de ritmo.
                             Activo por defecto en todos los niveles (menos jefes).
                             finale: false lo desactiva; finale: { steps: 10, required: 8 } ajusta valores.
                             También sirve a nivel de zona. Ver FINALE_DEFAULTS para todos los campos.
   isBoss                  → true = nivel de boss (por ahora vacío: sin NPC, sin sala secreta,
                             sin misiones). placeholderText = cartel que se muestra.

   PARA AGREGAR UN NPC NUEVO AL JUEGO: añádelo a DEFAULT_NPC_CONFIG en index.html y
   luego actívalo aquí en los niveles que quieras.
   ===================================================================== */

/* ---- Todos los NPC del juego (zonas 2-4 los usan todos) ----------------
   syncSquads ("Squad x5") queda fuera porque está desactivado por defecto
   en el juego actual. Para activarlo, cámbialo a true.                     */
const ALL_NPCS = {
  subwoofers: true, festivalDancers: true, quietNpcs: true, friendTrains: true,
  friendRows: true, guards: true, danceCouples: true, moshPits: true,
  syncSquads: false,
  fanDancers: true, cameraNpcs: true, totemHolders: true, poiSpinners: true,
  spaceSnatchers: true, drinkNpcs: true, backToBackDuos: true, bucketCrews: true,
  mirrorNpcs: true, singer: true
};

/* Genera la lista de NPC activos de las zonas "con todo" (se puede sobrescribir por nivel). */
function allNpcs(extra) {
  const out = {};
  Object.keys(ALL_NPCS).forEach(k => { if (ALL_NPCS[k]) out[k] = true; });
  return Object.assign(out, extra || {});
}

/* ---- Progresión de NPC de la ZONA 1 (de fáciles a difíciles) ----------- */
const Z1_NPCS_L1 = {                      // Nivel 1: estáticos y fáciles
  quietNpcs: { density: 18 },
  festivalDancers: { density: 32 },
  cameraNpcs: true,
  totemHolders: true,
  singer: true
};
const Z1_NPCS_L2 = Object.assign({}, Z1_NPCS_L1, {   // Nivel 2: + empujones y bebidas
  subwoofers: true,
  drinkNpcs: true,
  fanDancers: true
});
const Z1_NPCS_L3 = Object.assign({}, Z1_NPCS_L2, {   // Nivel 3: + movimiento lateral y giros
  friendTrains: true,
  friendRows: true,
  danceCouples: true,
  poiSpinners: true,
  bucketCrews: true
});
const Z1_NPCS_L4 = Object.assign({}, Z1_NPCS_L3, {   // Nivel 4: + los más agresivos
  guards: true,
  spaceSnatchers: true,
  mirrorNpcs: true,
  backToBackDuos: true,
  moshPits: true
});

const ZONES = [

  /* ===================== ZONA 1 — HOUSE (118–126 BPM) ===================== */
  {
    id: 'house', num: 1, name: 'ZONE 1', genre: 'HOUSE', shortName: 'HOUSE',
    bpmRange: [118, 126], color: '#00f5d4',
    levels: [
      {
        id: 'warehouse', name: 'WAREHOUSE', fullName: '1. Underground Warehouse',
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
        id: 'ultraviolet', name: 'CLUB UV', fullName: '2. Club Ultravioleta',
        bpm: 121, halfTime: false,
        primary: '#c084fc', secondary: '#00e5ff', accent: '#ff2a85', bg: '#090514',
        floorA: [150, 70, 230], floorB: [110, 50, 200],
        musicKey: 'z1_l2', musicAlias: ['2'],
        music: {
          bass: [38,38,0,50, 38,0,41,38, 0,38,50,0, 43,38,0,41],
          bassWave: 'sawtooth', cut: 580, cutAccent: 500, q: 9, decay: 0.11, gain: 0.22,
          lead: [62,0,65,0, 69,0,65,0, 62,0,65,0, 72,0,69,0],
          leadWave: 'square', leadVol: 0.05, leadDur: 0.1, leadCut: 2600,
          hats: [0,0,.09,0, 0,0,.09,0, 0,0,.09,0, 0,0,.09,0], clap: [4, 12]
        },
        difficulty: { scale: 1.1, tolerance: 0.70, perfect: 0.235 },
        npcs: Z1_NPCS_L2, npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'furnace', name: 'IND. FURNACE', fullName: '3. Industrial Furnace',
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
        // Antes "PSY DESERT / Desert Psytrance": se renombra y su patrón de respaldo pasa a
        // sonar house, porque el psytrance ahora es el género de la Zona 4.
        id: 'desert', name: 'DESERT CLUB', fullName: '4. Desert Club',
        bpm: 126, halfTime: false,
        primary: '#fee440', secondary: '#9b5de5', accent: '#00f5d4', bg: '#0b0514',
        floorA: [235, 195, 45], floorB: [140, 65, 215],
        musicKey: 'z1_l4', musicAlias: ['4'],
        music: {
          bass: [35,0,35,0, 35,0,47,0, 38,0,38,0, 40,0,52,0],
          bassWave: 'sawtooth', cut: 660, cutAccent: 320, q: 7, decay: 0.12, gain: 0.24,
          lead: [71,0,74,0, 78,0,74,0, 69,0,73,0, 76,0,73,0],
          leadWave: 'sawtooth', leadVol: 0.055, leadDur: 0.12, leadCut: 3200,
          hats: [.05,.05,.1,.05, .05,.05,.1,.05, .05,.05,.1,.05, .05,.12,.12,.12], clap: [4, 12]
        },
        difficulty: { scale: 1.3, tolerance: 0.62, perfect: 0.205 },
        npcs: Z1_NPCS_L4, npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'house_boss', name: 'HOUSE BOSS', fullName: '5. Boss — House',
        isBoss: true, placeholderText: 'BOSS FIGHT — COMING SOON',
        bpm: 126, halfTime: false,
        primary: '#00f5d4', secondary: '#fee440', accent: '#ff007f', bg: '#05080c',
        floorA: [20, 120, 130], floorB: [10, 60, 80],
        musicKey: 'z1_l5', musicAlias: [],
        music: {
          bass: [35,0,35,0, 35,0,47,0, 38,0,38,0, 40,0,52,0],
          bassWave: 'sawtooth', cut: 660, cutAccent: 320, q: 7, decay: 0.12, gain: 0.24,
          lead: [71,0,74,0, 78,0,74,0, 69,0,73,0, 76,0,73,0],
          leadWave: 'sawtooth', leadVol: 0.055, leadDur: 0.12, leadCut: 3200,
          hats: [.05,.05,.1,.05, .05,.05,.1,.05, .05,.05,.1,.05, .05,.12,.12,.12], clap: [4, 12]
        },
        difficulty: { scale: 1.3, tolerance: 0.62, perfect: 0.205 },
        npcs: {}, npcScale: { rows: 1.0, density: 1.0 }
      }
    ]
  },

  /* ===================== ZONA 2 — TRANCE (130–138 BPM) ==================== */
  {
    id: 'trance', num: 2, name: 'ZONE 2', genre: 'TRANCE', shortName: 'TRANCE',
    bpmRange: [130, 138], color: '#9b5de5',
    levels: [
      {
        id: 'neon_horizon', name: 'NEON HORIZON', fullName: '1. Neon Horizon',
        bpm: 130, halfTime: false,
        primary: '#38bdf8', secondary: '#a78bfa', accent: '#f0abfc', bg: '#050b18',
        floorA: [30, 130, 230], floorB: [80, 70, 200],
        musicKey: 'z2_l1', musicAlias: [],
        music: {
          bass: [0,0,33,33, 0,0,33,33, 0,0,33,33, 0,0,33,36],
          bassWave: 'sawtooth', cut: 520, cutAccent: 200, q: 6, decay: 0.1, gain: 0.22,
          lead: [69,72,76,72, 69,72,76,81, 77,81,84,81, 76,72,69,72],
          leadWave: 'sawtooth', leadVol: 0.05, leadDur: 0.12, leadCut: 3000,
          hats: [0,0,.1,0, 0,0,.1,0, 0,0,.1,0, 0,0,.1,.06], clap: [4, 12]
        },
        difficulty: { scale: 1.35, tolerance: 0.64, perfect: 0.200 },
        npcs: allNpcs(), npcScale: { rows: 1.00, density: 1.00 }
      },
      {
        id: 'sunrise_arena', name: 'SUNRISE ARENA', fullName: '2. Sunrise Arena',
        bpm: 133, halfTime: false,
        primary: '#fb7185', secondary: '#fbbf24', accent: '#c084fc', bg: '#14070f',
        floorA: [240, 110, 120], floorB: [200, 80, 170],
        musicKey: 'z2_l2', musicAlias: [],
        music: {
          bass: [0,0,35,35, 0,0,35,35, 0,0,38,38, 0,0,40,40],
          bassWave: 'sawtooth', cut: 560, cutAccent: 220, q: 6, decay: 0.1, gain: 0.22,
          lead: [72,76,79,76, 72,76,79,84, 71,74,78,74, 71,74,78,83],
          leadWave: 'sawtooth', leadVol: 0.05, leadDur: 0.12, leadCut: 3200,
          hats: [0,0,.1,0, 0,0,.1,0, 0,0,.1,0, 0,0,.1,.06], clap: [4, 12]
        },
        difficulty: { scale: 1.40, tolerance: 0.63, perfect: 0.195 },
        npcs: allNpcs(), npcScale: { rows: 0.97, density: 1.03 }
      },
      {
        id: 'cosmic_dome', name: 'COSMIC DOME', fullName: '3. Cosmic Dome',
        bpm: 135, halfTime: false,
        primary: '#818cf8', secondary: '#22d3ee', accent: '#e879f9', bg: '#07061a',
        floorA: [90, 90, 240], floorB: [40, 170, 220],
        musicKey: 'z2_l3', musicAlias: [],
        music: {
          bass: [0,0,31,31, 0,0,31,31, 0,0,34,34, 0,0,36,36],
          bassWave: 'sawtooth', cut: 600, cutAccent: 260, q: 7, decay: 0.1, gain: 0.22,
          lead: [67,71,74,71, 67,71,74,79, 69,72,76,72, 69,72,76,81],
          leadWave: 'sawtooth', leadVol: 0.052, leadDur: 0.12, leadCut: 3400,
          hats: [0,0,.1,0, 0,.05,.1,0, 0,0,.1,0, 0,.05,.1,.07], clap: [4, 12]
        },
        difficulty: { scale: 1.45, tolerance: 0.62, perfect: 0.190 },
        npcs: allNpcs(), npcScale: { rows: 0.94, density: 1.06 }
      },
      {
        id: 'euphoria_peak', name: 'EUPHORIA PEAK', fullName: '4. Euphoria Peak',
        bpm: 138, halfTime: false,
        primary: '#f0abfc', secondary: '#fde047', accent: '#67e8f9', bg: '#10061a',
        floorA: [230, 130, 250], floorB: [250, 210, 70],
        musicKey: 'z2_l4', musicAlias: [],
        music: {
          bass: [0,0,33,33, 0,0,33,33, 0,0,36,36, 0,0,38,38],
          bassWave: 'sawtooth', cut: 640, cutAccent: 300, q: 7, decay: 0.1, gain: 0.23,
          lead: [81,76,72,76, 81,76,72,88, 79,74,71,74, 79,74,71,86],
          leadWave: 'sawtooth', leadVol: 0.055, leadDur: 0.13, leadCut: 3600,
          hats: [0,.05,.1,.05, 0,.05,.1,.05, 0,.05,.1,.05, 0,.05,.1,.08], clap: [4, 12]
        },
        difficulty: { scale: 1.50, tolerance: 0.61, perfect: 0.185 },
        npcs: allNpcs(), npcScale: { rows: 0.91, density: 1.09 }
      },
      {
        id: 'trance_boss', name: 'TRANCE BOSS', fullName: '5. Boss — Trance',
        isBoss: true, placeholderText: 'BOSS FIGHT — COMING SOON',
        bpm: 138, halfTime: false,
        primary: '#a78bfa', secondary: '#fde047', accent: '#22d3ee', bg: '#08051a',
        floorA: [90, 60, 200], floorB: [40, 30, 110],
        musicKey: 'z2_l5', musicAlias: [],
        music: {
          bass: [0,0,33,33, 0,0,33,33, 0,0,36,36, 0,0,38,38],
          bassWave: 'sawtooth', cut: 640, cutAccent: 300, q: 7, decay: 0.1, gain: 0.23,
          lead: [81,76,72,76, 81,76,72,88, 79,74,71,74, 79,74,71,86],
          leadWave: 'sawtooth', leadVol: 0.055, leadDur: 0.13, leadCut: 3600,
          hats: [0,.05,.1,.05, 0,.05,.1,.05, 0,.05,.1,.05, 0,.05,.1,.08], clap: [4, 12]
        },
        difficulty: { scale: 1.50, tolerance: 0.61, perfect: 0.185 },
        npcs: {}, npcScale: { rows: 0.91, density: 1.09 }
      }
    ]
  },

  /* ================= ZONA 3 — HARD TECHNO (145–155 BPM) =================== */
  {
    id: 'hardtechno', num: 3, name: 'ZONE 3', genre: 'HARD TECHNO', shortName: 'HARD TECH',
    bpmRange: [145, 155], color: '#ff007f',
    levels: [
      {
        id: 'concrete_bunker', name: 'CONCRETE BUNKER', fullName: '1. Concrete Bunker',
        bpm: 145, halfTime: false,
        primary: '#94a3b8', secondary: '#ef4444', accent: '#f97316', bg: '#07080a',
        floorA: [100, 110, 125], floorB: [55, 62, 75],
        musicKey: 'z3_l1', musicAlias: [],
        music: {
          bass: [0,26,26,0, 0,26,26,0, 0,26,26,0, 0,26,29,26],
          bassWave: 'sawtooth', cut: 380, cutAccent: 160, q: 10, decay: 0.12, gain: 0.26,
          lead: [0,0,0,0, 62,0,0,0, 0,0,0,0, 65,0,0,62],
          leadWave: 'square', leadVol: 0.05, leadDur: 0.09, leadCut: 2200,
          hats: [.05,.05,.11,.05, .05,.05,.11,.05, .05,.05,.11,.05, .05,.05,.11,.08], clap: [4, 12]
        },
        difficulty: { scale: 1.55, tolerance: 0.60, perfect: 0.180 },
        npcs: allNpcs(), npcScale: { rows: 0.88, density: 1.12 }
      },
      {
        id: 'drain_tunnel', name: 'DRAIN TUNNEL', fullName: '2. Drain Tunnel',
        bpm: 148, halfTime: false,
        primary: '#84cc16', secondary: '#ef4444', accent: '#22d3ee', bg: '#050a05',
        floorA: [90, 150, 40], floorB: [40, 80, 30],
        musicKey: 'z3_l2', musicAlias: [],
        music: {
          bass: [0,28,28,0, 0,28,28,0, 0,28,31,0, 0,28,28,26],
          bassWave: 'sawtooth', cut: 420, cutAccent: 180, q: 11, decay: 0.12, gain: 0.26,
          lead: [0,0,65,0, 0,0,0,0, 0,0,68,0, 0,0,0,65],
          leadWave: 'square', leadVol: 0.05, leadDur: 0.09, leadCut: 2400,
          hats: [.05,.05,.11,.05, .05,.05,.11,.05, .05,.05,.11,.05, .05,.05,.11,.08], clap: [4, 12]
        },
        difficulty: { scale: 1.60, tolerance: 0.59, perfect: 0.175 },
        npcs: allNpcs(), npcScale: { rows: 0.85, density: 1.15 }
      },
      {
        id: 'strobe_hangar', name: 'STROBE HANGAR', fullName: '3. Strobe Hangar',
        bpm: 152, halfTime: false,
        primary: '#f8fafc', secondary: '#ef4444', accent: '#64748b', bg: '#050508',
        floorA: [220, 225, 235], floorB: [60, 60, 75],
        musicKey: 'z3_l3', musicAlias: [],
        music: {
          bass: [0,24,24,0, 0,24,24,0, 0,24,24,0, 0,26,26,24],
          bassWave: 'sawtooth', cut: 460, cutAccent: 200, q: 12, decay: 0.11, gain: 0.27,
          lead: [60,0,0,60, 0,0,63,0, 60,0,0,60, 0,0,67,0],
          leadWave: 'square', leadVol: 0.052, leadDur: 0.08, leadCut: 2600,
          hats: [.06,.06,.12,.06, .06,.06,.12,.06, .06,.06,.12,.06, .06,.06,.12,.09], clap: [4, 12, 15]
        },
        difficulty: { scale: 1.65, tolerance: 0.58, perfect: 0.170 },
        npcs: allNpcs(), npcScale: { rows: 0.82, density: 1.18 }
      },
      {
        id: 'black_reactor', name: 'BLACK REACTOR', fullName: '4. Black Reactor',
        bpm: 155, halfTime: false,
        primary: '#ef4444', secondary: '#f97316', accent: '#fde047', bg: '#0d0404',
        floorA: [220, 40, 40], floorB: [110, 15, 20],
        musicKey: 'z3_l4', musicAlias: [],
        music: {
          bass: [0,24,24,24, 0,24,24,0, 0,24,24,24, 0,26,26,24],
          bassWave: 'sawtooth', cut: 520, cutAccent: 240, q: 13, decay: 0.1, gain: 0.28,
          lead: [60,0,63,0, 0,0,60,0, 66,0,63,0, 0,0,67,0],
          leadWave: 'square', leadVol: 0.055, leadDur: 0.08, leadCut: 2800,
          hats: [.06,.06,.12,.06, .06,.06,.12,.06, .06,.06,.12,.06, .06,.12,.12,.12], clap: [4, 12, 15]
        },
        difficulty: { scale: 1.70, tolerance: 0.57, perfect: 0.165 },
        npcs: allNpcs(), npcScale: { rows: 0.79, density: 1.21 }
      },
      {
        id: 'hardtechno_boss', name: 'TECHNO BOSS', fullName: '5. Boss — Hard Techno',
        isBoss: true, placeholderText: 'BOSS FIGHT — COMING SOON',
        bpm: 155, halfTime: false,
        primary: '#ef4444', secondary: '#f8fafc', accent: '#f97316', bg: '#0a0303',
        floorA: [120, 20, 25], floorB: [40, 8, 10],
        musicKey: 'z3_l5', musicAlias: [],
        music: {
          bass: [0,24,24,24, 0,24,24,0, 0,24,24,24, 0,26,26,24],
          bassWave: 'sawtooth', cut: 520, cutAccent: 240, q: 13, decay: 0.1, gain: 0.28,
          lead: [60,0,63,0, 0,0,60,0, 66,0,63,0, 0,0,67,0],
          leadWave: 'square', leadVol: 0.055, leadDur: 0.08, leadCut: 2800,
          hats: [.06,.06,.12,.06, .06,.06,.12,.06, .06,.06,.12,.06, .06,.12,.12,.12], clap: [4, 12, 15]
        },
        difficulty: { scale: 1.70, tolerance: 0.57, perfect: 0.165 },
        npcs: {}, npcScale: { rows: 0.79, density: 1.21 }
      }
    ]
  },

  /* ================== ZONA 4 — PSITRANCE (142–150 BPM) ==================== */
  {
    id: 'psytrance', num: 4, name: 'ZONE 4', genre: 'PSITRANCE', shortName: 'PSYTRANCE',
    bpmRange: [142, 150], color: '#fee440',
    levels: [
      {
        id: 'jungle_forest', name: 'JUNGLE FOREST', fullName: '1. Jungle Forest',
        bpm: 142, halfTime: false,
        primary: '#4ade80', secondary: '#f0abfc', accent: '#fde047', bg: '#04100a',
        floorA: [30, 190, 100], floorB: [120, 60, 200],
        musicKey: 'z4_l1', musicAlias: [],
        music: {
          bass: [35,35,47,35, 35,47,35,35, 35,35,47,35, 35,47,38,35],
          bassWave: 'sawtooth', cut: 620, cutAccent: 300, q: 7, decay: 0.1, gain: 0.24,
          lead: [71,74,78,83, 78,74,78,83, 71,74,78,83, 78,74,78,86],
          leadWave: 'sawtooth', leadVol: 0.055, leadDur: 0.1, leadCut: 3200,
          hats: [.05,.05,.1,.05, .05,.05,.1,.05, .05,.05,.1,.05, .05,.12,.12,.12], clap: [4, 12]
        },
        difficulty: { scale: 1.75, tolerance: 0.56, perfect: 0.160 },
        npcs: allNpcs(), npcScale: { rows: 0.76, density: 1.24 }
      },
      {
        id: 'fractal_valley', name: 'FRACTAL VALLEY', fullName: '2. Fractal Valley',
        bpm: 145, halfTime: false,
        primary: '#fb923c', secondary: '#a855f7', accent: '#22d3ee', bg: '#0e0618',
        floorA: [250, 140, 50], floorB: [160, 60, 220],
        musicKey: 'z4_l2', musicAlias: [],
        music: {
          bass: [33,33,45,33, 33,45,33,33, 36,36,48,36, 38,38,50,38],
          bassWave: 'sawtooth', cut: 660, cutAccent: 320, q: 7, decay: 0.1, gain: 0.24,
          lead: [69,73,76,81, 76,73,76,81, 72,76,79,84, 79,76,79,84],
          leadWave: 'sawtooth', leadVol: 0.055, leadDur: 0.1, leadCut: 3300,
          hats: [.05,.05,.1,.05, .05,.05,.1,.05, .05,.05,.1,.05, .05,.12,.12,.12], clap: [4, 12]
        },
        difficulty: { scale: 1.80, tolerance: 0.55, perfect: 0.155 },
        npcs: allNpcs(), npcScale: { rows: 0.74, density: 1.27 }
      },
      {
        id: 'moon_temple', name: 'MOON TEMPLE', fullName: '3. Moon Temple',
        bpm: 147, halfTime: false,
        primary: '#e0f2fe', secondary: '#6366f1', accent: '#f472b6', bg: '#060818',
        floorA: [160, 200, 240], floorB: [90, 70, 200],
        musicKey: 'z4_l3', musicAlias: [],
        music: {
          bass: [31,31,43,31, 31,43,31,31, 34,34,46,34, 36,36,48,36],
          bassWave: 'sawtooth', cut: 700, cutAccent: 340, q: 8, decay: 0.1, gain: 0.24,
          lead: [67,70,74,79, 74,70,74,79, 70,74,77,82, 77,74,77,82],
          leadWave: 'sawtooth', leadVol: 0.057, leadDur: 0.1, leadCut: 3400,
          hats: [.05,.05,.1,.05, .05,.05,.1,.05, .05,.05,.1,.05, .05,.12,.12,.12], clap: [4, 12]
        },
        difficulty: { scale: 1.85, tolerance: 0.54, perfect: 0.150 },
        npcs: allNpcs(), npcScale: { rows: 0.72, density: 1.30 }
      },
      {
        id: 'cosmic_portal', name: 'COSMIC PORTAL', fullName: '4. Cosmic Portal',
        bpm: 150, halfTime: false,
        primary: '#22d3ee', secondary: '#f472b6', accent: '#facc15', bg: '#070515',
        floorA: [30, 210, 230], floorB: [240, 70, 170],
        musicKey: 'z4_l4', musicAlias: [],
        music: {
          bass: [35,35,47,35, 47,35,47,35, 38,38,50,38, 50,38,52,40],
          bassWave: 'sawtooth', cut: 760, cutAccent: 380, q: 8, decay: 0.09, gain: 0.25,
          lead: [71,78,83,86, 83,78,83,90, 69,76,81,85, 81,76,81,88],
          leadWave: 'sawtooth', leadVol: 0.06, leadDur: 0.09, leadCut: 3600,
          hats: [.06,.06,.11,.06, .06,.06,.11,.06, .06,.06,.11,.06, .06,.12,.12,.12], clap: [4, 12, 15]
        },
        difficulty: { scale: 1.90, tolerance: 0.53, perfect: 0.145 },
        npcs: allNpcs(), npcScale: { rows: 0.70, density: 1.33 }
      },
      {
        id: 'psytrance_boss', name: 'PSY BOSS', fullName: '5. Boss — Psitrance',
        isBoss: true, placeholderText: 'BOSS FIGHT — COMING SOON',
        bpm: 150, halfTime: false,
        primary: '#22d3ee', secondary: '#fee440', accent: '#f472b6', bg: '#05040f',
        floorA: [20, 120, 140], floorB: [110, 30, 90],
        musicKey: 'z4_l5', musicAlias: [],
        music: {
          bass: [35,35,47,35, 47,35,47,35, 38,38,50,38, 50,38,52,40],
          bassWave: 'sawtooth', cut: 760, cutAccent: 380, q: 8, decay: 0.09, gain: 0.25,
          lead: [71,78,83,86, 83,78,83,90, 69,76,81,85, 81,76,81,88],
          leadWave: 'sawtooth', leadVol: 0.06, leadDur: 0.09, leadCut: 3600,
          hats: [.06,.06,.11,.06, .06,.06,.11,.06, .06,.06,.11,.06, .06,.12,.12,.12], clap: [4, 12, 15]
        },
        difficulty: { scale: 1.90, tolerance: 0.53, perfect: 0.145 },
        npcs: {}, npcScale: { rows: 0.70, density: 1.33 }
      }
    ]
  },

  /* ============ ZONA 5 — SPECIAL EVENTS (niveles con escenario propio) ===========
     Cada nivel usa un escenario dibujado aparte (campo "renderer", ver index.html):
       renderer: 'outworld'  → portal LED, truss, láseres y humo (OUTWORLD)
       renderer: 'cyclops'   → domo geodésico con el ojo del Cíclope (Subtronics)
       renderer: 'gorilla'   → arena del Cyber-Gorila: golpes con telemetría (bossMechanic)
       renderer: 'temple'    → Mysteryland: pirámide mística, bosque encantado, banderines y fuegos artificiales
                               (cameraMonolith: 'pyramid' acerca la cámara a la pirámide en las últimas 24 filas)
       renderer: 'elrow' | 'tomorrowland' | 'edc' | 'aeden' | 'paradox' | 'holo_green' → niveles 7-12 (ver sección "ZONA 5 — MAPAS NUEVOS" dentro de STAGES_BUILDER;
                               cameraMonolith: 'festival' = cámara que se acerca al escenario, para elrow y Tomorrowland)
       renderer: 'afterlife' → festival al aire libre con monolito LED gigante; el humanoide de la
                               pantalla sale caminando, estira el brazo y vuelve a entrar (cameraMonolith)
     Los personajes y NPC son los del juego principal (npcs: ...).
     Para moverlos a otra zona, corta y pega el objeto del nivel en el levels[] de esa zona. */
  {
    id: 'special', num: 5, name: 'ZONE 5', genre: 'SPECIAL EVENTS', shortName: 'SPECIAL',
    bpmRange: [126, 150], color: '#a3ff12',
    levels: [
      {
        id: 'outworld', name: 'OUTWORLD', fullName: '1. Outworld',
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
      },
      {
        id: 'cyclops_dome', name: 'CYCLOPS DOME', fullName: '2. Cyclops Dome (Subtronics)',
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
        id: 'cyber_gorilla', name: 'CYBER-GORILLA', fullName: '3. Cyber-Gorilla Bass Arena',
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
        id: 'afterlife', name: 'AFTERLIFE', fullName: '4. Afterlife — Realm of Consciousness',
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
        id: 'mysteryland', name: 'MYSTERYLAND', fullName: '5. Mysteryland — Temple of the Mystic Forest',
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
        id: 'holo', name: 'HOLO', fullName: '6. Eric Prydz — HOLO (Pryda Arena)',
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
        id: 'elrow', name: 'ELROW', fullName: '7. elrow — Psychedelic Jungle & Carnival',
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
        id: 'tomorrowland', name: 'TOMORROWLAND', fullName: '8. Tomorrowland — Mainstage (The Book of Wisdom)',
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
        id: 'edc_kinetic', name: 'EDC KINETIC', fullName: '9. EDC Las Vegas — Kinetic Field HOLO',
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
        id: 'aeden', name: 'ÆDEN', fullName: '10. Anyma — ÆDEN (The Burning Angel)',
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
        id: 'paradox', name: 'THE PARADOX', fullName: '11. Excision — The Paradox (Mecha T-Rex)',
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
        id: 'holo_green', name: 'HOLO GREEN', fullName: '12. Eric Prydz — HOLO (Green Laser Arena)',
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
        id: 'outworld_mothership', name: 'OUTWORLD MOTHERSHIP', fullName: '13. Outworld — Mothership (Klangkuenstler)',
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
        id: 'overpass_electro', name: 'OVERPASS-2K', fullName: '14. Overpass-2K — Y2K Electro (134 BPM)',
        renderer: 'overpass', cameraMonolith: true,
        bpm: 134, halfTime: false,
        primary: '#00f5d4', secondary: '#3a86ff', accent: '#ff6b00', bg: '#040711',
        floorA: [13, 17, 24], floorB: [18, 22, 29],
        musicKey: 'z5_l14', musicAlias: ['overpass_electro'],
        music: {
          bass: [33,0,33,0, 36,0,33,0, 31,0,31,0, 36,0,38,0],
          bassWave: 'sawtooth', cut: 420, cutAccent: 200, q: 7, decay: 0.18, gain: 0.24,
          lead: [69,0,72,0, 76,0,72,0, 65,0,69,0, 72,0,69,0],
          leadWave: 'square', leadVol: 0.04, leadDur: 0.12, leadCut: 2600,
          hats: [0,0,.1,0, 0,0,.1,0, 0,0,.1,0, 0,0,.1,.06], clap: [4, 12]
        },
        difficulty: { scale: 1.0, tolerance: 0.78, perfect: 0.28 },
        npcs: {
          festivalDancers: { density: 55 }, quietNpcs: { density: 10 }, friendTrains: { everyRows: 9 }, moshPits: { everyRows: 10 }, guards: { everyRows: 8 },
          totemHolders: true, poiSpinners: true, fanDancers: true, drinkNpcs: true, cameraNpcs: true, danceCouples: true
        },
        npcScale: { rows: 1.0, density: 1.0 }
      },
      {
        id: 'overpass_breaks', name: 'OVERPASS-2K BREAKS', fullName: '15. Overpass-2K — Dystopian Breaks (142 BPM)',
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
        id: 'afterlife_original', name: 'AFTERLIFE ORIGINAL', fullName: '16. Afterlife — Original (El hombre que cae)',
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
        id: 'chained_man', name: 'CHAINED MAN', fullName: '17. Anyma — Chained Man (ÆDEN 2026)',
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
      }
    ]
  }

];

/* =====================================================================
   FINALE — TRAMO FINAL DEL NIVEL  (cámara congelada + barrera + desafío)
   ---------------------------------------------------------------------
   En los últimos metros del nivel:
     1) La cámara deja de seguir al jugador: el escenario se queda a la vista.
     2) Una BARRERA de energía cierra la última fila, justo antes de la meta.
     3) Un DESAFÍO DE RITMO abre la barrera: el suelo ilumina la casilla a la que
        hay que moverse (con una flecha y la siguiente en tenue); el jugador la pisa
        con su paso normal al beat. Cada paso fallado (casilla equivocada o sin
        moverse a tiempo) quita vibe, pero el juego sigue: basta acertar un mínimo.

   ACTIVO POR DEFECTO EN TODOS LOS NIVELES (menos jefes). Para cambiarlo, en el
   nivel (o en la zona) pon el campo  finale:

     finale: false                        → desactiva todo el tramo final en ese nivel
     finale: { steps: 10, required: 8 }   → sobrescribe solo lo que pongas
     (en la zona: zona.finale funciona igual y los niveles heredan de ella)

   CAMPOS (valores por defecto en FINALE_DEFAULTS, más abajo)
     freezeRows   largo del tramo final en metros/filas con cámara congelada (4–14)
     camSoft      suavidad del frenado de cámara (menor = frena más suave)
     barrier      true = barrera antes de la meta
     challenge    true = desafío de ritmo abre la barrera
                  false = sin desafío: la barrera (si existe) abre sola tras barrierBeats
     steps        casillas iluminadas por ronda
     required     aciertos mínimos para abrir la barrera
     cadence      beats que dura cada casilla iluminada (1 = rápido, 2 = relajado)
     lateral      probabilidad (0–1) de que la casilla sea un paso lateral (←/→)
     readyBeats   beats de cuenta atrás antes de empezar la ronda
     missVibe     vibe que se pierde por cada paso fallado
     maxRounds    rondas máximas; si no se logra, la multitud deja pasar (anti-bloqueo)
     barrierBeats beats que dura la barrera cuando challenge:false
     reward       { score, perfectScore, vibe } premios al completar el desafío
     mode         'bassWall' (por defecto) = MURO DE BAJO: olas que bajan desde el escenario;
                  'lights'   = desafío anterior de casillas iluminadas (usa steps/required/cadence/missVibe)
     wall         (solo bassWall) ajustes del muro; se pueden poner en la zona o en el nivel:
                  finale: { wall: { waves, required, directedRatio, interval:[I,II,III], gaps:[..],
                  speed:[..], pulseWarn:[..], dirs:4|8, hitVibe, maxRounds, assist, tunnel } }
                  Ver FINALE_WALL_DEFAULTS y FINALE_WALL_PRESETS (dificultad por zona).
   ===================================================================== */
const FINALE_DEFAULTS = {
  mode: 'bassWall',
  freezeRows: 8,
  camSoft: 1.4,
  barrier: true,
  challenge: true,
  steps: 8,
  required: 6,
  cadence: 2,
  lateral: 0.25,
  readyBeats: 2,
  missVibe: 3,
  maxRounds: 3,
  barrierBeats: 8,
  reward: { score: 30, perfectScore: 20, vibe: 8 }
};

/* Ajustes del modo bassWall. Los arrays son [acto I, acto II, acto III]. */
const FINALE_WALL_DEFAULTS = {
  waves: 10,            // olas por ronda (acto I ≈30%, acto III ≈30%, el resto acto II)
  required: 7,          // olas esquivadas para romper la barrera
  directedRatio: 0.5,   // proporción de olas que son pulsos dirigidos (flecha); 0 = solo muros libres
  interval: [4, 3, 2],  // beats entre olas, por acto
  gaps: [2, 2, 1],      // huecos por muro libre, por acto
  speed: [1, 1, 1],     // filas por beat de los muros, por acto
  pulseWarn: [2, 1, 1], // beats de aviso de un pulso dirigido, por acto
  dirs: 4,              // 4 = ←↑→↓, 8 = también diagonales
  hitVibe: 4,           // vibe que se pierde por golpe
  maxRounds: 2,         // 1ª ronda completa y 1 "encore" corto; después la multitud deja pasar
  encoreFactor: 0.5,    // tamaño del encore respecto a la ronda completa
  grace: 0.3,           // fracción de beat que se espera tras el beat antes de evaluar el golpe
  assist: true,         // ayuda tras 2 golpes seguidos (+1 hueco / +1 beat) y reto tras 3 limpias (más rápido)
  tunnel: true          // viñeta de "modo túnel" durante el drop (acto III)
};
const FINALE_WALL_PRESETS = {
  house:      { required: 6, interval: [4, 4, 3], gaps: [3, 2, 2], pulseWarn: [2, 2, 1], hitVibe: 3 },
  trance:     {},
  hardtechno: { interval: [3, 3, 2], gaps: [2, 1, 1], dirs: 8, hitVibe: 5 },
  psytrance:  { interval: [3, 2, 2], gaps: [2, 1, 1], speed: [1, 1, 2], dirs: 8, hitVibe: 5 },
  special:    { interval: [3, 2, 2], gaps: [2, 1, 1], dirs: 8, hitVibe: 5 }
};

/* ---------------------------------------------------------------------
   POBLACIÓN GLOBAL — se aplica a TODOS los niveles (menos los de boss)
   Estos valores SOBRESCRIBEN lo que cada nivel ponga para esos NPC.
   La dificultad ahora se controla con QUÉ NPC están activos en cada nivel
   (y con npcScale para los NPC que no aparecen en esta tabla).
   Para cambiar algo, edita solo esta tabla.
   La vía posible hacia la meta la garantiza el juego (casillas seguras).
   --------------------------------------------------------------------- */
const CROWD_POPULATION = {
  festivalDancers: { density: 85 },   // Dancing ravers: 85 %
  quietNpcs:       { density: 55 },   // Quiet on phone: 55 %
  danceCouples:    { everyRows: 5 },  // Spinning couples
  fanDancers:      { everyRows: 5 },  // Fan raver
  totemHolders:    { everyRows: 10 }, // Totem holder
  cameraNpcs:      { everyRows: 8 },  // Camera NPC
  poiSpinners:     { everyRows: 5 },  // Glowstick / LED poi
  backToBackDuos:  { everyRows: 6 },  // Back to back duo
  bucketCrews:     { everyRows: 8 },  // Bucket hat crew
  mirrorNpcs:      { everyRows: 6 }   // Mirror raver
};

/* Mezcla la tabla anterior con los NPC activos de un nivel (no activa ni desactiva ninguno). */
function applyCrowdPopulation(npcs) {
  const out = {};
  Object.keys(npcs || {}).forEach(k => {
    const spec = npcs[k], pop = CROWD_POPULATION[k];
    if (!spec) return;
    out[k] = pop ? Object.assign({}, (typeof spec === 'object' ? spec : {}), pop) : spec;
  });
  return out;
}
ZONES.forEach(z => z.levels.forEach(lv => {
  if (lv.npcs && !lv.isBoss) lv.npcs = applyCrowdPopulation(lv.npcs);
}));


function STAGES_BUILDER() {
/* =====================================================================
   ESCENARIOS (todo lo visual de los mapas vive aquí, nada en index.html)
   Registro: nombre del renderer → { drawBackground(now), drawFront?(now), onBeat?(), reset?() }
   Un nivel elige su escenario con  renderer: 'nombre'  (sin renderer = 'warehouse').

   IMPORTANTE: STAGES_BUILDER se ejecuta DENTRO del motor (index.html la evalúa en su propio ámbito),
   por eso aquí se pueden usar directamente ctx, viewW, viewH, COLS, GOAL_ROW, projectPoint, cameraRow,
   pulseScale, player, stats, audio, etc. Para agregar un escenario nuevo: escribe un registerStage('nombre', ...)
   dentro de esta función (antes del return) y pon renderer: 'nombre' en el nivel.
   ===================================================================== */
const STAGE_RENDERERS = {};
function registerStage(name, create) { STAGE_RENDERERS[name] = { create, fx: null }; }
/* LAZY: los escenarios con estado se crean la primera vez que se usan (cuando ya existen ctx, COLS, GOAL_ROW, etc.) */
function lazyModule(create) { let inst = null; return new Proxy({}, { get(_, k) { return (inst || (inst = create()))[k]; } }); }

  function renderIndustrialWarehouse(now) {
const cfg = getActiveCamParams(), W = viewW, H = viewH, beat = pulseScale;
const horizonY = H * cfg.horizonYRatio;
const Q = (c, r, z = 0) => { const p = projectPoint(c, r, cameraRow); return { x: p.x, y: p.y - z * p.scale, scale: p.scale, t: p.t }; };
const line = (a, b) => { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); };
const poly = (pts) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); };
const PAL = [stage.primary, stage.secondary || '#22d3ee', stage.accent || '#ff2bd6', '#22d3ee', '#fee440'];
const minRow = Math.max(GOAL_ROW - 2, Math.floor(cameraRow - cfg.visibleDepthRows));
const maxRow = Math.min(START_ROW + 2, Math.ceil(cameraRow + 2.2));
const WALL_L = -2.4, WALL_R = COLS + 2.4, COL_L = -2.15, COL_R = COLS + 2.15;
const EAVE_Z = 340, RIDGE_Z = 435, MEZZ_Z = 165;
const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
bgGrad.addColorStop(0, '#030407'); bgGrad.addColorStop(0.45, stage.bg || '#090b12'); bgGrad.addColorStop(1, '#06070c');
ctx.fillStyle = bgGrad; ctx.fillRect(0, 0, W, H);
const farRow = GOAL_ROW - 2.2, nearRow = maxRow + 1.5;
poly([Q(WALL_L, farRow, 0), Q(WALL_L, farRow, EAVE_Z), Q(WALL_L, nearRow, EAVE_Z), Q(WALL_L, nearRow, 0)]); ctx.fillStyle = '#0c0f16'; ctx.fill();
poly([Q(WALL_R, farRow, 0), Q(WALL_R, farRow, EAVE_Z), Q(WALL_R, nearRow, EAVE_Z), Q(WALL_R, nearRow, 0)]); ctx.fillStyle = '#0c0f16'; ctx.fill();
poly([Q(WALL_L, farRow, EAVE_Z), Q(COLS / 2, farRow, RIDGE_Z), Q(COLS / 2, nearRow, RIDGE_Z), Q(WALL_L, nearRow, EAVE_Z)]); ctx.fillStyle = '#07090e'; ctx.fill();
poly([Q(COLS / 2, farRow, RIDGE_Z), Q(WALL_R, farRow, EAVE_Z), Q(WALL_R, nearRow, EAVE_Z), Q(COLS / 2, nearRow, RIDGE_Z)]); ctx.fillStyle = '#07090e'; ctx.fill();
ctx.save(); ctx.strokeStyle = '#181e2a';
for (const frac of [0, 0.25, 0.5, 0.75, 1]) {
const cL = WALL_L + (COLS / 2 - WALL_L) * frac, cR = WALL_R - (WALL_R - COLS / 2) * frac, z = EAVE_Z + (RIDGE_Z - EAVE_Z) * frac;
ctx.lineWidth = frac === 1 ? 2.5 : 1.3; line(Q(cL, farRow, z), Q(cL, nearRow, z)); if (frac < 1) line(Q(cR, farRow, z), Q(cR, nearRow, z));
}
ctx.restore();
for (const [c0, c1] of [[WALL_L, 0], [COLS, WALL_R]]) { poly([Q(c0, farRow, 0), Q(c1, farRow, 0), Q(c1, nearRow, 0), Q(c0, nearRow, 0)]); ctx.fillStyle = '#10141c'; ctx.fill(); }
for (const cWall of [WALL_L, WALL_R]) { const dir = cWall < 0 ? 1 : -1; poly([Q(cWall, farRow, 0), Q(cWall + dir * 0.65, farRow, 0), Q(cWall + dir * 0.65, nearRow, 0), Q(cWall, nearRow, 0)]); ctx.fillStyle = 'rgba(0, 0, 0, 0.55)'; ctx.fill(); }
const baseA = stage.floorA || [30, 40, 55], baseB = stage.floorB || [20, 26, 36];
for (let r = minRow; r <= maxRow; r++) {
for (let c = 0; c < COLS; c++) {
const pTL = Q(c, r, 0), pTR = Q(c + 1, r, 0), pBR = Q(c + 1, r + 1, 0), pBL = Q(c, r + 1, 0);
if (pBL.y < horizonY - 25 || pTL.y > H + 40) continue;
const src = (r + c) % 2 === 0 ? baseA : baseB, centerWear = 1 - Math.abs(c - (COLS - 1) / 2) / (COLS * 0.65), glow = beat * (8 + centerWear * 10);
const col = src.map(v => Math.min(255, Math.max(14, (22 + (v - 22) * 0.22 + glow) | 0)));
poly([pTL, pTR, pBR, pBL]);
ctx.fillStyle = r === GOAL_ROW ? `rgba(255, 158, 0, ${0.36 + beat * 0.24})` : `rgb(${col[0]}, ${col[1]}, ${col[2]})`; ctx.fill();
ctx.strokeStyle = r === GOAL_ROW ? 'rgba(255, 158, 0, 0.9)' : 'rgba(148, 163, 184, 0.12)'; ctx.lineWidth = Math.max(0.6, pBL.scale * 1.1); ctx.stroke();
const sp = specialTiles.get(tileKey(c, r));
if (sp) { ctx.fillStyle = sp.type === 'slippery' ? 'rgba(56, 189, 248, 0.36)' : 'rgba(163, 230, 53, 0.36)'; ctx.fill(); }
}
const stepsFromStart = START_ROW - r;
if (stepsFromStart > 0 && stepsFromStart < LEVEL_STEPS && stepsFromStart % 10 === 0) {
const pL = Q(0, r + 1, 0), pR = Q(COLS, r + 1, 0);
ctx.save(); ctx.strokeStyle = stage.primary; ctx.lineWidth = Math.max(1.2, pL.scale * 2.2); ctx.setLineDash([8, 5]); line(pL, pR); ctx.setLineDash([]);
ctx.fillStyle = stage.primary; ctx.font = `900 ${Math.max(8, Math.round(11 * pL.scale))}px system-ui`; ctx.textAlign = 'left'; ctx.fillText(`▲ SECTOR ${stepsFromStart}m`, pL.x + 6 * pL.scale, pL.y - 3 * pL.scale); ctx.restore();
}
if (r % 4 === 1 && r >= GOAL_ROW) for (const cc of [-0.55, COLS + 0.55]) {
const p = Q(cc, r + 0.5, 0), w = 28 * p.scale, h = 66 * p.scale;
ctx.fillStyle = '#0b0d12'; ctx.strokeStyle = '#2b3342'; ctx.lineWidth = Math.max(1, 1.5 * p.scale); ctx.fillRect(p.x - w / 2, p.y - h, w, h); ctx.strokeRect(p.x - w / 2, p.y - h, w, h);
ctx.fillStyle = stage.primary; ctx.globalAlpha = 0.85; ctx.fillRect(p.x - w * 0.3, p.y - h * 0.74, w * 0.6, h * 0.06); ctx.globalAlpha = 1;
}
}
ctx.save(); ctx.lineJoin = 'round'; ctx.strokeStyle = stage.primary;
for (const [w, al] of [[9, 0.14], [4.5, 0.32], [1.6, 0.92]]) {
ctx.globalAlpha = al * (0.8 + beat * 0.28); ctx.lineWidth = w * 0.8;
for (const cc of [0, COLS]) { ctx.beginPath(); for (let r = minRow; r <= maxRow + 1; r++) { const p = Q(cc, r, 0); r === minRow ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); } ctx.stroke(); }
}
ctx.restore();
{
const sBack = GOAL_ROW - 2.0, sFront = GOAL_ROW, deckZ = 34;
poly([Q(0, sBack, deckZ), Q(COLS, sBack, deckZ), Q(COLS, sFront, deckZ), Q(0, sFront, deckZ)]); ctx.fillStyle = '#11151f'; ctx.fill();
poly([Q(0, sFront, 0), Q(COLS, sFront, 0), Q(COLS, sFront, deckZ), Q(0, sFront, deckZ)]); ctx.fillStyle = '#090b10'; ctx.fill();
ctx.strokeStyle = stage.primary; ctx.lineWidth = Math.max(1.2, Q(0, sFront, 0).scale * 2.2); line(Q(0, sFront, deckZ), Q(COLS, sFront, deckZ));
const scrBL = Q(0.7, sBack, deckZ + 6), scrBR = Q(COLS - 0.7, sBack, deckZ + 6), scrTL = Q(0.7, sBack, 245), scrTR = Q(COLS - 0.7, sBack, 245);
poly([scrTL, scrTR, scrBR, scrBL]); ctx.fillStyle = '#040509'; ctx.fill(); ctx.strokeStyle = '#252d3d'; ctx.lineWidth = 1.5; ctx.stroke();
const scrW = scrBR.x - scrBL.x, scrH = scrBL.y - scrTL.y;
ctx.save(); ctx.fillStyle = stage.primary;
for (let k = 0; k < 16; k++) { const barH = scrH * (0.18 + 0.72 * Math.abs(Math.sin(now * 0.0045 + k * 0.75))) * (0.65 + beat * 0.45); ctx.globalAlpha = 0.58; ctx.fillRect(scrBL.x + scrW * (k + 0.15) / 16, scrBL.y - barH, (scrW / 16) * 0.68, barH); }
ctx.restore();
for (const ac of [0.15, COLS - 0.15]) {
const topP = Q(ac, sBack + 0.3, EAVE_Z + 10), arrTop = Q(ac, sBack + 0.3, 255), arrBot = Q(ac, sBack + 0.3, 120);
ctx.strokeStyle = '#334155'; ctx.lineWidth = Math.max(1, 1.5 * topP.scale); line(topP, arrTop);
const aw = 22 * arrTop.scale, ah = arrBot.y - arrTop.y;
ctx.fillStyle = '#0a0c12'; ctx.strokeStyle = '#1e293b'; ctx.fillRect(arrTop.x - aw / 2, arrTop.y, aw, ah); ctx.strokeRect(arrTop.x - aw / 2, arrTop.y, aw, ah);
}
const djL = Q(COLS * 0.35, sBack + 0.9, deckZ), djR = Q(COLS * 0.65, sBack + 0.9, deckZ), djTL = Q(COLS * 0.35, sBack + 0.9, deckZ + 30), djTR = Q(COLS * 0.65, sBack + 0.9, deckZ + 30);
poly([djTL, djTR, djR, djL]); ctx.fillStyle = '#161b26'; ctx.fill(); ctx.strokeStyle = stage.primary; ctx.lineWidth = Math.max(1, 1.8 * djL.scale); ctx.stroke();
if (djL.scale > 0.28) { ctx.fillStyle = '#f8fafc'; ctx.font = `900 ${Math.max(8, Math.round(10.5 * djL.scale))}px system-ui`; ctx.textAlign = 'center'; ctx.fillText(`⚡ FRONT ROW • ${stage.name}`, (djTL.x + djTR.x) / 2, djTL.y - 6 * djL.scale); }
}
const bayStep = 6, firstBay = Math.floor(minRow / bayStep) * bayStep, mezzPtsL = [], mezzPtsR = [];
for (let r = firstBay; r <= maxRow + bayStep; r += bayStep) {
const pFL = Q(COL_L, r, 0), pTL = Q(COL_L, r, EAVE_Z), pFR = Q(COL_R, r, 0), pTR = Q(COL_R, r, EAVE_Z), pRidge = Q(COLS / 2, r, RIDGE_Z), sc = pFL.scale;
ctx.save();
ctx.strokeStyle = '#1c222e'; ctx.lineWidth = Math.max(1.5, 11 * sc); line(pFL, pTL); line(pFR, pTR);
ctx.strokeStyle = '#2d3648'; ctx.lineWidth = Math.max(0.8, 2.2 * sc); line(pFL, pTL); line(pFR, pTR);
const tieL = Q(COL_L, r, EAVE_Z - 26), tieR = Q(COL_R, r, EAVE_Z - 26);
ctx.strokeStyle = '#181e29'; ctx.lineWidth = Math.max(1.2, 6 * sc); line(pTL, pRidge); line(pRidge, pTR); line(tieL, tieR);
if (sc > 0.25) {
ctx.strokeStyle = '#283142'; ctx.lineWidth = Math.max(0.8, 1.6 * sc);
for (let s = 0; s < 6; s++) {
const f0 = s / 6, f1 = (s + 1) / 6, c0 = COL_L + (COL_R - COL_L) * f0, c1 = COL_L + (COL_R - COL_L) * f1;
const topZ0 = EAVE_Z + (RIDGE_Z - EAVE_Z) * (1 - Math.abs(f0 * 2 - 1)), topZ1 = EAVE_Z + (RIDGE_Z - EAVE_Z) * (1 - Math.abs(f1 * 2 - 1));
line(Q(c0, r, EAVE_Z - 26), Q(c1, r, topZ1)); line(Q(c0, r, topZ0), Q(c1, r, EAVE_Z - 26));
}
}
ctx.strokeStyle = PAL[(Math.abs(r / bayStep)) % PAL.length]; ctx.globalAlpha = 0.72 + beat * 0.28; ctx.lineWidth = Math.max(1, 2.6 * sc);
line(Q(COL_L + 0.5, r, EAVE_Z - 30), Q(COL_R - 0.5, r, EAVE_Z - 30));
ctx.restore();
mezzPtsL.push(Q(COL_L + 0.35, r, MEZZ_Z)); mezzPtsR.push(Q(COL_R - 0.35, r, MEZZ_Z));
}
ctx.save(); ctx.strokeStyle = '#2d3648'; ctx.lineWidth = 2;
for (const pts of [mezzPtsL, mezzPtsR]) { if (pts.length < 2) continue; ctx.beginPath(); pts.forEach((pt, idx) => idx ? ctx.lineTo(pt.x, pt.y) : ctx.moveTo(pt.x, pt.y)); ctx.stroke(); }
ctx.restore();
ctx.save(); ctx.globalCompositeOperation = 'lighter';
const trussRow = GOAL_ROW - 1.5;
for (let i = 0; i < 8; i++) {
const src = Q(0.6 + (i / 7) * (COLS - 1.2), trussRow, EAVE_Z - 34), sweep = Math.sin(now * 0.0008 + i * 1.15);
const dst = Q(COLS * 0.5 + sweep * (COLS * 0.68), GOAL_ROW + 3 + (i % 4) * 3.2, 0), col = PAL[i % PAL.length];
ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = 'round';
ctx.globalAlpha = 0.11 + beat * 0.08; ctx.lineWidth = 10 * src.scale + 2; line(src, dst);
ctx.globalAlpha = 0.42 + beat * 0.25; ctx.lineWidth = 1.8 * src.scale + 0.6; line(src, dst);
ctx.globalAlpha = 0.32 + beat * 0.2; ctx.beginPath(); ctx.ellipse(dst.x, dst.y, 14 * dst.scale, 5 * dst.scale, 0, 0, Math.PI * 2); ctx.fill();
}
ctx.restore();
// 6b. Luces desde el techo a lo largo de toda la nave: tiras LED, focos con haz y charcos de luz
ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
[[-1.3, 0], [1.2, 1], [COLS / 2, 2], [COLS - 1.2, 3], [COLS + 1.3, 4]].forEach(([cc, ci]) => {
const zz = cc === COLS / 2 ? RIDGE_Z - 22 : EAVE_Z - 30, col = PAL[ci % PAL.length];
for (const [lw, al] of [[7, 0.12], [2.2, 0.75]]) {
ctx.strokeStyle = col; ctx.globalAlpha = al * (0.7 + beat * 0.3); ctx.lineWidth = lw * 0.8;
ctx.beginPath(); for (let r = minRow - 2; r <= maxRow + 3; r++) { const p = Q(cc, r, zz); r === minRow - 2 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); } ctx.stroke();
}
});
for (let r = Math.floor((minRow - 2) / 3) * 3; r <= maxRow + 4; r += 3) for (const side of [-1, 1]) {
const k = Math.abs(r / 3 | 0) + (side < 0 ? 0 : 2), col = PAL[k % PAL.length];
const src = Q(side < 0 ? 0.9 : COLS - 0.9, r, EAVE_Z - 36), sw = Math.sin(now * 0.001 + r * 0.7 + side);
const aim = Q(COLS / 2 + sw * COLS * 0.38, r - 2.5, 0), wd = 26 * aim.scale + 4, sd = 3 * src.scale + 1;
ctx.fillStyle = col; ctx.globalAlpha = 0.05 + beat * 0.045;
ctx.beginPath(); ctx.moveTo(src.x - sd, src.y); ctx.lineTo(src.x + sd, src.y); ctx.lineTo(aim.x + wd, aim.y); ctx.lineTo(aim.x - wd, aim.y); ctx.closePath(); ctx.fill();
ctx.globalAlpha = 0.16 + beat * 0.1; ctx.beginPath(); ctx.ellipse(aim.x, aim.y, wd, wd * 0.32, 0, 0, Math.PI * 2); ctx.fill();
ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(src.x, src.y, Math.max(1.5, 3.2 * src.scale), 0, Math.PI * 2); ctx.fill();
}
ctx.restore();
const haze = ctx.createLinearGradient(0, horizonY - 10, 0, horizonY + H * 0.22);
haze.addColorStop(0, 'rgba(8, 10, 16, 0.72)'); haze.addColorStop(1, 'rgba(8, 10, 16, 0)');
ctx.fillStyle = haze; ctx.fillRect(0, horizonY - 10, W, H * 0.22 + 10);
}

/* ===== OUTWORLD — escenario único, inspirado en el show OUTWORLD (Klangkuenstler) =====
   Portal gigante de LED, truss suspendido, luces móviles, láseres, niebla y strobo.
   Solo dibuja el fondo/ambiente: no toca mecánicas, NPCs, sprites ni al jugador. */
const OUTWORLD = { energy: 0.42, flash: 0, lastBeat: -1, strobe: true };
try { const _sv = localStorage.getItem('outworld_strobe'); if (_sv !== null) OUTWORLD.strobe = _sv === '1'; } catch (e) {}
const OW_REDUCED_MOTION = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const OW_WHITE = [244, 249, 255], OW_ICE = [143, 208, 255], OW_RED = [255, 61, 46];
const owRgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
const owHash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

const OW_PUFF = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(205,222,245,0.95)'); gr.addColorStop(0.4, 'rgba(190,210,235,0.38)'); gr.addColorStop(1, 'rgba(190,210,235,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; })();
function renderOutworld(now) {
const cfg = getActiveCamParams(), W = viewW, H = viewH, beat = pulseScale;
const horizonY = H * cfg.horizonYRatio;
const Q = (c, r, z = 0) => { const p = projectPoint(c, r, cameraRow); return { x: p.x, y: p.y - z * p.scale, scale: p.scale, t: p.t }; };
const line = (a, b) => { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); };
const poly = (pts) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); };
const sect = currentSongSection;
const isDrop = sect === 'drop' || sect === 'drop2', isBuild = sect === 'build', isBreak = sect === 'break';
OUTWORLD.energy += ((isDrop ? 1 : isBuild ? 0.72 : isBreak ? 0.18 : 0.42) - OUTWORLD.energy) * 0.035;
const E = OUTWORLD.energy;
if (beatCount !== OUTWORLD.lastBeat) { OUTWORLD.lastBeat = beatCount; OUTWORLD.flash = isDrop ? 1 : isBuild ? 0.55 : 0.3; }
OUTWORLD.flash *= 0.86;
const FL = OUTWORLD.flash;
const LC = (isBreak || sect === 'intro') ? OW_ICE : (isBuild && beatCount % 4 === 3 ? OW_RED : OW_WHITE);
const minRow = Math.max(GOAL_ROW - 2, Math.floor(cameraRow - cfg.visibleDepthRows));
const maxRow = Math.min(START_ROW + 2, Math.ceil(cameraRow + 2.2));
const WALL_L = -2.4, WALL_R = COLS + 2.4, COL_L = -2.15, COL_R = COLS + 2.15, CEIL = 360, MID = COLS / 2;
const farRow = GOAL_ROW - 2.2, nearRow = maxRow + 1.5, sBack = GOAL_ROW - 2.0, sFront = GOAL_ROW;
const t = now;

/* ---------- 1. Fondo + resplandor del portal ---------- */
const bg = ctx.createLinearGradient(0, 0, 0, H);
bg.addColorStop(0, '#010204'); bg.addColorStop(0.42, '#04070d'); bg.addColorStop(0.72, '#070b14'); bg.addColorStop(1, '#03050a');
ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
const gp = Q(MID, sBack, 170);
{
const R = Math.max(W * 0.6, 560 * gp.scale), g = ctx.createRadialGradient(gp.x, gp.y, 0, gp.x, gp.y, R);
g.addColorStop(0, owRgba(OW_WHITE, 0.30 + 0.34 * E + 0.18 * beat)); g.addColorStop(0.35, owRgba(OW_ICE, 0.12 + 0.10 * E)); g.addColorStop(1, owRgba(OW_ICE, 0));
ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

/* ---------- 2. Muros, techo base y balcones (anfiteatro 360°) ---------- */
for (const cw of [WALL_L, WALL_R]) { poly([Q(cw, farRow, 0), Q(cw, farRow, CEIL), Q(cw, nearRow, CEIL), Q(cw, nearRow, 0)]); ctx.fillStyle = '#090c12'; ctx.fill(); }
poly([Q(WALL_L, farRow, CEIL), Q(WALL_R, farRow, CEIL), Q(WALL_R, nearRow, CEIL), Q(WALL_L, nearRow, CEIL)]); ctx.fillStyle = '#04060a'; ctx.fill();
poly([Q(WALL_L, farRow, 0), Q(WALL_R, farRow, 0), Q(WALL_R, farRow, CEIL), Q(WALL_L, farRow, CEIL)]); ctx.fillStyle = '#05070c'; ctx.fill();
ctx.save();
for (const cw of [WALL_L, WALL_R]) {
const side = cw < 0 ? 1 : -1;
ctx.strokeStyle = 'rgba(120, 150, 190, 0.10)';
for (let r = Math.floor(minRow / 2) * 2 - 2; r <= maxRow + 3; r += 2) { const a = Q(cw, r, 0); ctx.lineWidth = Math.max(0.6, 1.2 * a.scale); line(a, Q(cw, r, CEIL)); }
for (let r = Math.floor(minRow / 6) * 6 - 6; r <= maxRow + 6; r += 6) {
const wash = 0.012 + 0.04 * E * (0.5 + 0.5 * Math.sin(t * 0.002 + r * 0.9));
poly([Q(cw, r, 20), Q(cw, r + 1.3, 20), Q(cw, r + 1.3, 280), Q(cw, r, 280)]); ctx.fillStyle = owRgba(OW_WHITE, wash); ctx.fill();
}
ctx.globalCompositeOperation = 'lighter';
for (const [z, w, al, col] of [[16, 5, 0.18, OW_WHITE], [16, 1.6, 0.85, OW_WHITE], [300, 1.4, 0.55, OW_RED]]) {
ctx.strokeStyle = owRgba(col, al * (z === 300 ? (0.45 + 0.55 * (beatCount % 2 ? 1 : 0.3)) : (0.55 + 0.45 * E + 0.2 * beat)));
ctx.lineWidth = w; ctx.beginPath();
for (let r = minRow - 2; r <= maxRow + 3; r++) { const p = Q(cw, r, z); r === minRow - 2 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); }
ctx.stroke();
}
ctx.globalCompositeOperation = 'source-over';
const x0 = cw, x1 = cw + side * 1.15, zT = 92;
poly([Q(x0, farRow, zT), Q(x1, farRow, zT), Q(x1, nearRow, zT), Q(x0, nearRow, zT)]); ctx.fillStyle = '#0d1119'; ctx.fill();
poly([Q(x1, farRow, zT - 26), Q(x1, nearRow, zT - 26), Q(x1, nearRow, zT), Q(x1, farRow, zT)]); ctx.fillStyle = '#06080d'; ctx.fill();
ctx.strokeStyle = owRgba(OW_WHITE, 0.30 + 0.4 * E); ctx.lineWidth = 1.2; ctx.beginPath();
for (let r = minRow - 1; r <= maxRow + 2; r++) { const p = Q(x1, r, zT); r === minRow - 1 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); }
ctx.stroke();
for (let r = Math.max(minRow, GOAL_ROW + 1); r <= maxRow; r++) {
const h0 = owHash(r * 3 + (side > 0 ? 1 : 7)), cc = cw + side * (0.35 + 0.45 * h0), base = Q(cc, r + 0.5, zT), sc = base.scale;
const bob = Math.abs(Math.sin(t * (0.0045 + 0.0012 * h0) + r)) * (4 + 9 * E) * sc, hy = base.y - 34 * sc - bob;
ctx.fillStyle = '#03050a'; ctx.strokeStyle = owRgba(OW_ICE, 0.10 + 0.16 * E);
ctx.beginPath(); ctx.arc(base.x, hy, 5.2 * sc, 0, Math.PI * 2); ctx.fill();
ctx.beginPath(); ctx.moveTo(base.x - 7 * sc, base.y - bob); ctx.lineTo(base.x - 5 * sc, hy + 7 * sc); ctx.lineTo(base.x + 5 * sc, hy + 7 * sc); ctx.lineTo(base.x + 7 * sc, base.y - bob); ctx.closePath(); ctx.fill();
if (isDrop && (r + beatCount) % 2 === 0) { ctx.lineWidth = Math.max(1, 2 * sc); ctx.strokeStyle = '#03050a'; ctx.beginPath(); ctx.moveTo(base.x - 5 * sc, hy + 9 * sc); ctx.lineTo(base.x - 9 * sc, hy - 8 * sc); ctx.moveTo(base.x + 5 * sc, hy + 9 * sc); ctx.lineTo(base.x + 9 * sc, hy - 8 * sc); ctx.stroke(); }
}
}
ctx.restore();

/* ---------- 3. INSTALACIÓN DEL TECHO: truss suspendido, matriz LED, cortina cinética ---------- */
{
const TOP = CEIL - 10, BOT = CEIL - 38, PANEL = CEIL - 58, bay = 4;
const firstBay = Math.floor((minRow - 4) / bay) * bay, lastBay = maxRow + 8;
const chords = [-1.4, 1.25, MID, COLS - 1.25, COLS + 1.4];
ctx.save(); ctx.lineCap = 'round';
// paneles LED del cielo (matriz que ondula con la música)
for (let r = firstBay; r <= lastBay; r += bay) {
const bi = Math.round(r / bay);
[[0.15, 2.15], [2.55, 4.45], [4.85, 6.85]].forEach(([c0, c1], ci) => {
const wave = 0.5 + 0.5 * Math.sin(t * (isDrop ? 0.007 : 0.003) - bi * 1.15 + ci * 1.6);
const chase = isDrop ? ((beatCount + bi + ci) % 4 === 0 ? 1 : 0.18) : isBuild ? (0.25 + 0.75 * (((beatCount * 2 + bi) % 3) === 0 ? 1 : 0.2)) : (isBreak ? 0.18 * wave : 0.28 * wave);
const lit = Math.min(1, chase * (0.45 + 0.75 * E) + 0.45 * FL * (isDrop ? 1 : 0));
const a = Q(c0, r + 0.5, PANEL), b = Q(c1, r + 0.5, PANEL), c = Q(c1, r + bay - 0.7, PANEL), d = Q(c0, r + bay - 0.7, PANEL);
if (d.y < -50 && a.y < -50) return;
poly([a, b, c, d]); ctx.fillStyle = owRgba(OW_WHITE, 0.02 + 0.30 * lit); ctx.fill();
ctx.strokeStyle = owRgba(LC, 0.18 + 0.34 * lit); ctx.lineWidth = Math.max(0.8, 1.5 * a.scale); ctx.stroke();
if (a.scale > 0.3) { ctx.strokeStyle = owRgba(OW_WHITE, 0.10 + 0.22 * lit); ctx.lineWidth = 0.7; for (let k = 1; k < 4; k++) { const f = k / 4; line({ x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f }, { x: d.x + (c.x - d.x) * f, y: d.y + (c.y - d.y) * f }); } }
});
}
// cordones de truss (longitudinales + transversales con celosía)
ctx.strokeStyle = '#1b222d';
for (const cc of chords) for (const z of [TOP, BOT]) { const sc = Q(cc, MID, 0).scale; ctx.lineWidth = Math.max(1.2, 5 * Math.min(1, sc)); ctx.beginPath(); for (let r = minRow - 4; r <= maxRow + 8; r += 1) { const p = Q(cc, r, z); r === minRow - 4 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); } ctx.stroke(); }
for (let r = firstBay; r <= lastBay; r += bay) {
const aT = Q(COL_L - 0.2, r, TOP), bT = Q(COL_R + 0.2, r, TOP), aB = Q(COL_L - 0.2, r, BOT), bB = Q(COL_R + 0.2, r, BOT), sc = aT.scale;
ctx.strokeStyle = '#1e2633'; ctx.lineWidth = Math.max(1.4, 6 * sc); line(aT, bT); line(aB, bB);
if (sc > 0.22) {
ctx.strokeStyle = '#2d394b'; ctx.lineWidth = Math.max(0.7, 1.6 * sc); ctx.beginPath();
const n = 18;
for (let s = 0; s <= n; s++) { const cc = COL_L - 0.2 + (COL_R - COL_L + 0.4) * s / n, p = Q(cc, r, s % 2 ? TOP : BOT); s ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); }
ctx.stroke();
}
// tubos LED colgantes (cortina cinética) bajo cada truss
for (let k = 0; k < 15; k++) {
const cc = -1.6 + k * (COLS + 3.2) / 14, h = owHash(k * 13 + Math.round(r / bay) * 7);
const len = 30 + 70 * (0.5 + 0.5 * Math.sin(t * 0.0018 + k * 0.7 + r)) * (0.4 + 0.8 * E) + 24 * h;
const p0 = Q(cc, r + 0.4, BOT), p1 = Q(cc, r + 0.4, BOT - len), lit = 0.35 + 0.65 * ((((beatCount + k + Math.round(r / bay)) % 5) === 0 && isDrop) ? 1 : 0.35 * E);
ctx.strokeStyle = owRgba(LC, 0.12 + 0.22 * lit); ctx.lineWidth = Math.max(1, 5 * p0.scale); line(p0, p1);
ctx.strokeStyle = owRgba(OW_WHITE, 0.30 + 0.62 * lit); ctx.lineWidth = Math.max(0.7, 1.7 * p0.scale); line(p0, p1);
ctx.fillStyle = owRgba(OW_WHITE, 0.45 + 0.5 * lit); ctx.beginPath(); ctx.arc(p1.x, p1.y, Math.max(1, 2.4 * p0.scale), 0, Math.PI * 2); ctx.fill();
}
}
ctx.restore();
// pórticos "portal" a lo largo de la nave (encienden en cadena hacia el escenario)
ctx.save(); ctx.lineJoin = 'round';
for (let r = Math.floor((minRow - 2) / 8) * 8 + 5; r <= maxRow + 8; r += 8) {
const gi = Math.round((START_ROW - r) / 8), on = ((beatCount + gi) % 3) === 0, lit = on ? 0.45 + 0.15 * beat : 0.08 + 0.08 * E;
const bl = Q(COL_L - 0.55, r, 0), br = Q(COL_R + 0.55, r, 0), tl = Q(COL_L - 0.55, r, CEIL - 70), tr = Q(COL_R + 0.55, r, CEIL - 70), sc = bl.scale;
if (sc > 0.7) continue;
ctx.strokeStyle = '#161c26'; ctx.lineWidth = Math.max(2, 12 * sc); ctx.beginPath(); ctx.moveTo(bl.x, bl.y); ctx.lineTo(tl.x, tl.y); ctx.lineTo(tr.x, tr.y); ctx.lineTo(br.x, br.y); ctx.stroke();
ctx.globalCompositeOperation = 'lighter';
for (const [w, al] of [[8, 0.07], [1.6, 0.8]]) { ctx.strokeStyle = owRgba(on ? OW_WHITE : OW_ICE, al * lit); ctx.lineWidth = Math.max(0.8, w * sc); ctx.beginPath(); ctx.moveTo(bl.x, bl.y); ctx.lineTo(tl.x, tl.y); ctx.lineTo(tr.x, tr.y); ctx.lineTo(br.x, br.y); ctx.stroke(); }
ctx.globalCompositeOperation = 'source-over';
}
ctx.restore();
}

/* ---------- 4. Piso ---------- */
const baseA = stage.floorA || [60, 72, 92], baseB = stage.floorB || [36, 44, 60];
for (let r = minRow; r <= maxRow; r++) {
const dChase = ((START_ROW - r - beatCount) % 6 + 6) % 6;
const chaseA = (dChase === 0 ? 0.20 + 0.20 * beat : dChase === 1 ? 0.07 : 0) * (0.45 + 0.75 * E);
for (let c = 0; c < COLS; c++) {
const pTL = Q(c, r, 0), pTR = Q(c + 1, r, 0), pBR = Q(c + 1, r + 1, 0), pBL = Q(c, r + 1, 0);
if (pBL.y < horizonY - 25 || pTL.y > H + 40) continue;
const src = (r + c) % 2 === 0 ? baseA : baseB, centerWear = 1 - Math.abs(c - (COLS - 1) / 2) / (COLS * 0.65), glow = beat * (4 + centerWear * 8);
const col = src.map(v => Math.min(255, Math.max(10, (v * 0.36 + 3 + glow) | 0)));
poly([pTL, pTR, pBR, pBL]);
ctx.fillStyle = r === GOAL_ROW ? `rgba(255, 158, 0, ${0.36 + beat * 0.24})` : `rgb(${col[0]}, ${col[1]}, ${col[2]})`; ctx.fill();
if (chaseA > 0 && r !== GOAL_ROW) { ctx.fillStyle = owRgba(OW_WHITE, chaseA); ctx.fill(); }
ctx.strokeStyle = r === GOAL_ROW ? 'rgba(255, 158, 0, 0.9)' : owRgba(OW_ICE, 0.13 + (dChase === 0 ? 0.18 : 0)); ctx.lineWidth = Math.max(0.6, pBL.scale * 1.1); ctx.stroke();
const sp = specialTiles.get(tileKey(c, r));
if (sp) { ctx.fillStyle = sp.type === 'slippery' ? 'rgba(56, 189, 248, 0.36)' : 'rgba(163, 230, 53, 0.36)'; ctx.fill(); }
}
const stepsFromStart = START_ROW - r;
if (stepsFromStart > 0 && stepsFromStart < LEVEL_STEPS && stepsFromStart % 10 === 0) {
const pL = Q(0, r + 1, 0), pR = Q(COLS, r + 1, 0);
ctx.save(); ctx.strokeStyle = owRgba(OW_WHITE, 0.9); ctx.lineWidth = Math.max(1.2, pL.scale * 2.2); ctx.setLineDash([8, 5]); line(pL, pR); ctx.setLineDash([]);
ctx.fillStyle = owRgba(OW_WHITE, 0.95); ctx.font = `900 ${Math.max(8, Math.round(11 * pL.scale))}px system-ui`; ctx.textAlign = 'left'; ctx.fillText(`▲ SECTOR ${stepsFromStart}m`, pL.x + 6 * pL.scale, pL.y - 3 * pL.scale); ctx.restore();
}
}
// rieles LED del borde de pista
ctx.save(); ctx.lineJoin = 'round'; ctx.globalCompositeOperation = 'lighter';
for (const [w, al] of [[9, 0.12], [4.5, 0.28], [1.6, 0.95]]) {
ctx.strokeStyle = owRgba(OW_WHITE, al * (0.75 + beat * 0.3)); ctx.lineWidth = w * 0.8;
for (const cc of [0, COLS]) { ctx.beginPath(); for (let r = minRow; r <= maxRow + 1; r++) { const p = Q(cc, r, 0); r === minRow ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); } ctx.stroke(); }
}
ctx.restore();

/* ---------- 5. Escenario: portal gigante, piernas de reactor, cabina del DJ ---------- */
{
const PZ = 175, RC = 3.75, RZ = 150, ring = (rc, rz, n = 64) => { const pts = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; pts.push(Q(MID + rc * Math.cos(a), sBack, PZ + rz * Math.sin(a))); } return pts; };
const outer = ring(RC, RZ), inner = ring(RC - 0.55, RZ - 24), core = ring(RC - 0.85, RZ - 42);
// núcleo luminoso
poly(core); const cg = ctx.createRadialGradient(gp.x, Q(MID, sBack, PZ).y, 0, gp.x, Q(MID, sBack, PZ).y, Math.max(40, (core[0].x - gp.x) * 1.1));
cg.addColorStop(0, owRgba(OW_WHITE, 0.95)); cg.addColorStop(0.55, owRgba(OW_WHITE, 0.55 + 0.3 * E)); cg.addColorStop(1, owRgba(OW_ICE, 0.18 + 0.2 * E));
ctx.fillStyle = cg; ctx.fill();
ctx.save(); poly(core); ctx.clip();
ctx.strokeStyle = owRgba([20, 30, 50], 0.25); ctx.lineWidth = 1;
const top = Q(MID, sBack, PZ + RZ), bot = Q(MID, sBack, PZ - RZ), span = bot.y - top.y;
for (let k = 0; k < 14; k++) { const yy = top.y + ((k / 14 + t * 0.00018 * (1 + 2 * E)) % 1) * span; ctx.beginPath(); ctx.moveTo(core[0].x - 400, yy); ctx.lineTo(core[0].x + 400, yy); ctx.stroke(); }
ctx.fillStyle = owRgba([10, 16, 30], 0.12 + 0.12 * (1 - E));
for (let k = 0; k < 9; k++) { const bw = 6 + 10 * owHash(k), xx = gp.x + (owHash(k + 20) - 0.5) * (core[0].x - gp.x) * 1.6, hh = span * (0.12 + 0.5 * Math.abs(Math.sin(t * 0.004 + k * 1.3))) * (0.4 + 0.7 * E); ctx.fillRect(xx - bw / 2, bot.y - hh, bw, hh); }
ctx.restore();
// anillos de truss + LED
ctx.save(); ctx.lineJoin = 'round';
const strokeRing = (pts, w, col, al, dash) => { ctx.lineWidth = w; ctx.strokeStyle = owRgba(col, al); if (dash) { ctx.setLineDash(dash[0]); ctx.lineDashOffset = dash[1]; } poly(pts); ctx.stroke(); ctx.setLineDash([]); };
strokeRing(outer, Math.max(4, 22 * gp.scale), [22, 28, 40], 1);
strokeRing(outer, Math.max(1.5, 6 * gp.scale), [60, 72, 92], 1);
ctx.globalCompositeOperation = 'lighter';
strokeRing(inner, Math.max(4, 16 * gp.scale), OW_WHITE, 0.14 + 0.2 * E + 0.15 * beat);
strokeRing(inner, Math.max(1.2, 4 * gp.scale), OW_WHITE, 0.95);
strokeRing(outer, Math.max(1, 3 * gp.scale), LC, 0.35 + 0.5 * E, [[14, 10], -t * 0.04]);
strokeRing(core, Math.max(1, 2.4 * gp.scale), OW_ICE, 0.4 + 0.4 * E, [[3, 9], t * 0.05]);
ctx.restore();
// piernas del reactor
for (const cc of [0.3, 1.45, COLS - 1.45, COLS - 0.3]) {
const base = Q(cc, sBack + 0.2, 30), topP = Q(cc, sBack + 0.2, CEIL - 38), sc = base.scale, hw = 9 * sc;
ctx.fillStyle = '#0a0d14'; ctx.fillRect(topP.x - hw, topP.y, hw * 2, base.y - topP.y);
ctx.strokeStyle = '#2b374a'; ctx.lineWidth = Math.max(1, 1.8 * sc); ctx.strokeRect(topP.x - hw, topP.y, hw * 2, base.y - topP.y);
ctx.save(); ctx.globalCompositeOperation = 'lighter';
const seg = 9, hh = (base.y - topP.y) / seg;
for (let s = 0; s < seg; s++) { const on = (Math.floor(t * 0.01 * (1 + E) + (cc > MID ? s : seg - s)) % 4) === 0; ctx.fillStyle = owRgba(on ? OW_WHITE : OW_ICE, on ? 0.95 : 0.16 + 0.12 * E); ctx.fillRect(topP.x - hw * 0.28, topP.y + s * hh + hh * 0.12, hw * 0.56, hh * 0.76); }
ctx.fillStyle = owRgba(OW_WHITE, 0.9); ctx.beginPath(); ctx.arc(topP.x, topP.y, Math.max(2, 5 * sc), 0, Math.PI * 2); ctx.fill();
ctx.restore();
}
// cubierta de tarima (2 niveles)
const dz1 = 26, dz2 = 54;
poly([Q(0, sBack, dz1), Q(COLS, sBack, dz1), Q(COLS, sFront, dz1), Q(0, sFront, dz1)]); ctx.fillStyle = '#0b0f17'; ctx.fill();
poly([Q(0, sFront, 0), Q(COLS, sFront, 0), Q(COLS, sFront, dz1), Q(0, sFront, dz1)]); ctx.fillStyle = '#06080d'; ctx.fill();
ctx.save(); ctx.globalCompositeOperation = 'lighter';
ctx.strokeStyle = owRgba(OW_WHITE, 0.35 + 0.5 * E + 0.2 * beat); ctx.lineWidth = Math.max(1.4, Q(0, sFront, 0).scale * 3); line(Q(0, sFront, dz1), Q(COLS, sFront, dz1));
ctx.strokeStyle = owRgba(OW_WHITE, 0.2 + 0.4 * E); ctx.lineWidth = Math.max(0.8, Q(0, sFront, 0).scale * 1.6); line(Q(0, sFront, 4), Q(COLS, sFront, 4));
ctx.restore();
const b0 = 1.7, b1 = COLS - 1.7, r0 = sBack + 0.05, r1 = sBack + 1.35;
poly([Q(b0, r1, dz1), Q(b1, r1, dz1), Q(b1, r1, dz2), Q(b0, r1, dz2)]); ctx.fillStyle = '#0d121c'; ctx.fill();
poly([Q(b0, r0, dz2), Q(b1, r0, dz2), Q(b1, r1, dz2), Q(b0, r1, dz2)]); ctx.fillStyle = '#121927'; ctx.fill();
ctx.save(); ctx.globalCompositeOperation = 'lighter';
{ const a = Q(b0, r1, dz2), b = Q(b1, r1, dz2), w = (b.x - a.x); for (let k = 0; k < 18; k++) { const on = ((k + beatCount) % 3 === 0); ctx.fillStyle = owRgba(OW_WHITE, on ? 0.9 : 0.2 + 0.2 * E); ctx.fillRect(a.x + w * (k + 0.1) / 18, a.y + (Q(b0, r1, dz1).y - a.y) * 0.18, (w / 18) * 0.78, Math.max(1.5, (Q(b0, r1, dz1).y - a.y) * 0.5)); } }
ctx.restore();
// DJ + equipo
const djc = Q(MID, sBack + 0.7, dz2), ds = djc.scale;
ctx.fillStyle = '#02030a'; ctx.strokeStyle = owRgba(OW_ICE, 0.35 + 0.3 * E); ctx.lineWidth = Math.max(0.8, 1.2 * ds);
const armUp = isDrop ? Math.abs(Math.sin(t * 0.008)) : 0.2 * Math.abs(Math.sin(t * 0.004));
ctx.beginPath(); ctx.arc(djc.x, djc.y - 66 * ds, 7 * ds, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
ctx.beginPath(); ctx.moveTo(djc.x - 12 * ds, djc.y - 20 * ds); ctx.lineTo(djc.x - 9 * ds, djc.y - 56 * ds); ctx.lineTo(djc.x + 9 * ds, djc.y - 56 * ds); ctx.lineTo(djc.x + 12 * ds, djc.y - 20 * ds); ctx.closePath(); ctx.fill(); ctx.stroke();
ctx.lineWidth = Math.max(1.4, 3.2 * ds); ctx.strokeStyle = '#02030a';
ctx.beginPath(); ctx.moveTo(djc.x - 10 * ds, djc.y - 52 * ds); ctx.lineTo(djc.x - 26 * ds, djc.y - (36 + 50 * armUp) * ds); ctx.moveTo(djc.x + 10 * ds, djc.y - 52 * ds); ctx.lineTo(djc.x + 26 * ds, djc.y - (36 + 50 * (isDrop ? 1 - armUp : 0.2)) * ds); ctx.stroke();
const tl = Q(MID - 1.9, sBack + 1.05, dz2 + 24), tr2 = Q(MID + 1.9, sBack + 1.05, dz2 + 24), tbl = Q(MID - 1.9, sBack + 1.05, dz2), tbr = Q(MID + 1.9, sBack + 1.05, dz2);
poly([tl, tr2, tbr, tbl]); ctx.fillStyle = '#10151f'; ctx.fill(); ctx.strokeStyle = owRgba(OW_WHITE, 0.55 + 0.35 * E); ctx.lineWidth = Math.max(1, 1.8 * ds); ctx.stroke();
ctx.save(); ctx.globalCompositeOperation = 'lighter';
for (const sx of [-0.95, 0.95]) { const j = Q(MID + sx, sBack + 1.05, dz2 + 25); ctx.fillStyle = owRgba(OW_WHITE, 0.5 + 0.4 * beat); ctx.beginPath(); ctx.ellipse(j.x, j.y, 10 * ds, 3 * ds, 0, 0, Math.PI * 2); ctx.fill(); }
ctx.restore();
if (ds > 0.26) { ctx.fillStyle = owRgba(OW_WHITE, 0.9); ctx.font = `900 ${Math.max(8, Math.round(11 * ds))}px system-ui`; ctx.textAlign = 'center'; ctx.fillText('OUTWORLD', (tl.x + tr2.x) / 2, Q(MID, sBack, PZ + RZ + 46).y); ctx.font = `800 ${Math.max(7, Math.round(8.5 * ds))}px system-ui`; ctx.fillStyle = owRgba(LC, 0.8); ctx.fillText(`⚡ FRONT ROW • ${stage.name}`, (tl.x + tr2.x) / 2, tl.y - 5 * ds); }
// chorros de CO2 en el borde del escenario
if (isDrop && FL > 0.12) {
ctx.save(); ctx.globalCompositeOperation = 'lighter';
for (let k = 0; k < 6; k++) {
const cc = 0.6 + k * (COLS - 1.2) / 5, p = Q(cc, sFront, dz1), puffs = 6;
for (let i = 0; i < puffs; i++) {
const f = i / puffs, rise = (1 - FL) * 40 + f * 120 * FL, rad = (10 + 26 * f) * p.scale * (0.6 + FL);
const gr = ctx.createRadialGradient(p.x + (owHash(k * 9 + i) - 0.5) * 14 * p.scale, p.y - rise * p.scale, 0, p.x, p.y - rise * p.scale, rad);
gr.addColorStop(0, owRgba(OW_WHITE, 0.30 * FL * (1 - f))); gr.addColorStop(1, owRgba(OW_WHITE, 0));
ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(p.x, p.y - rise * p.scale, rad, 0, Math.PI * 2); ctx.fill();
}
}
ctx.restore();
}
}

/* ---------- 5b. Decoración de pista: pantallas, torres de sonido, barreras, pilones, banners, equipos, máquinas de humo ---------- */
{
const rA = Math.max(GOAL_ROW + 1, minRow - 1), rB = maxRow + 5;
const box = (c0, c1, r0, r1, z0, z1, cs) => {
const inner = c0 < MID ? c1 : c0;
poly([Q(inner, r0, z0), Q(inner, r1, z0), Q(inner, r1, z1), Q(inner, r0, z1)]); ctx.fillStyle = cs[0]; ctx.fill();
poly([Q(c0, r1, z0), Q(c1, r1, z0), Q(c1, r1, z1), Q(c0, r1, z1)]); ctx.fillStyle = cs[1]; ctx.fill(); ctx.strokeStyle = cs[3]; ctx.lineWidth = 1; ctx.stroke();
poly([Q(c0, r0, z1), Q(c1, r0, z1), Q(c1, r1, z1), Q(c0, r1, z1)]); ctx.fillStyle = cs[2]; ctx.fill();
};
ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
// barreras de seguridad continuas con LED
for (const side of [-1, 1]) {
const cb = side < 0 ? -0.38 : COLS + 0.38;
ctx.strokeStyle = '#2a3445';
for (let r = rA; r <= rB; r += 2) { const a = Q(cb, r, 0), b = Q(cb, r, 30); ctx.lineWidth = Math.max(1, 3.2 * a.scale); line(a, b); }
ctx.beginPath(); for (let r = rA; r <= rB; r++) { const p = Q(cb, r, 30); r === rA ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); } ctx.lineWidth = 2.4; ctx.strokeStyle = '#3c485b'; ctx.stroke();
ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.beginPath(); for (let r = rA; r <= rB; r++) { const p = Q(cb, r, 33); r === rA ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); } ctx.lineWidth = 1.5; ctx.strokeStyle = owRgba(LC, 0.35 + 0.4 * E + 0.2 * beat); ctx.stroke(); ctx.restore();
}
for (let r = rA; r <= rB; r++) for (const side of [-1, 1]) {
const wc = side < 0 ? WALL_L : WALL_R, sg = side < 0 ? 0 : 1;
// pantallas de video en los muros
if (r % 10 === 4) {
const z0 = 118, z1 = 250, rs = 4.2, ct = (Math.floor(r / 10) + sg) % 3;
poly([Q(wc, r, z0), Q(wc, r + rs, z0), Q(wc, r + rs, z1), Q(wc, r, z1)]); ctx.fillStyle = '#02040a'; ctx.fill();
ctx.save(); ctx.globalCompositeOperation = 'lighter';
if (ct === 0) { for (let k = 0; k < 14; k++) { const h = (z1 - z0) * (0.12 + 0.8 * Math.abs(Math.sin(t * 0.005 + k * 0.9 + sg))) * (0.4 + 0.7 * E), rr = r + 0.15 + k * rs / 14; poly([Q(wc, rr, z0 + 4), Q(wc, rr + 0.2, z0 + 4), Q(wc, rr + 0.2, z0 + 4 + h), Q(wc, rr, z0 + 4 + h)]); ctx.fillStyle = owRgba(OW_WHITE, 0.55 + 0.3 * E); ctx.fill(); } }
else if (ct === 1) { const sw = ((t * 0.0006 * (0.6 + E)) % 1) * rs; for (let k = 0; k < 4; k++) { const rr = r + ((sw + k * 1.05) % rs); poly([Q(wc, rr, z0), Q(wc, rr + 0.22, z0), Q(wc, rr + 0.22, z1), Q(wc, rr, z1)]); ctx.fillStyle = owRgba(OW_ICE, 0.6); ctx.fill(); } for (let k = 1; k < 6; k++) { const zz = z0 + (z1 - z0) * k / 6; ctx.strokeStyle = owRgba(OW_ICE, 0.2); ctx.lineWidth = 1; line(Q(wc, r, zz), Q(wc, r + rs, zz)); } }
else { for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++) { if (owHash(i * 7 + j * 13 + Math.floor((beatCount + i) / 2) * 3 + sg) > 0.55) { const r0 = r + i * rs / 10, za = z0 + j * (z1 - z0) / 4; poly([Q(wc, r0 + 0.04, za + 3), Q(wc, r0 + rs / 10 - 0.04, za + 3), Q(wc, r0 + rs / 10 - 0.04, za + (z1 - z0) / 4 - 3), Q(wc, r0 + 0.04, za + (z1 - z0) / 4 - 3)]); ctx.fillStyle = owRgba(owHash(i + j) > 0.9 ? OW_RED : OW_WHITE, 0.55 + 0.3 * E); ctx.fill(); } } }
ctx.strokeStyle = owRgba(OW_WHITE, 0.55 + 0.3 * E); ctx.lineWidth = 1.6; poly([Q(wc, r, z0), Q(wc, r + rs, z0), Q(wc, r + rs, z1), Q(wc, r, z1)]); ctx.stroke();
ctx.restore();
}
// uplights en la base del muro
if (r % 3 === 0) {
const b0 = Q(wc, r, 0), b1 = Q(wc, r + 0.9, 0), tp = Q(wc, r + 0.45, 170), gr = ctx.createLinearGradient(0, b0.y, 0, tp.y);
gr.addColorStop(0, owRgba(LC, 0.22 + 0.2 * E)); gr.addColorStop(1, owRgba(LC, 0));
ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(b0.x, b0.y); ctx.lineTo(b1.x, b1.y); ctx.lineTo(Q(wc, r + 0.9, 150).x, Q(wc, r + 0.9, 150).y); ctx.lineTo(Q(wc, r, 150).x, Q(wc, r, 150).y); ctx.closePath(); ctx.fill(); ctx.restore();
}
// torres de sonido (line array + subs)
if (r % 6 === 2) {
const c0 = side < 0 ? -2.0 : COLS + 1.3, c1 = c0 + 0.7, H = 150;
box(c0, c1, r, r + 0.8, 0, H, ['#080b11', '#0e131c', '#151c29', '#232d3d']);
const mc = (c0 + c1) / 2;
for (let k = 0; k < 5; k++) {
const zc = H * (k + 0.5) / 5, p = Q(mc, r + 0.8, zc), wdt = Math.abs(Q(c1, r + 0.8, 0).x - Q(c0, r + 0.8, 0).x), rad = wdt * 0.3 * (1 + 0.08 * beat * (k % 2 ? 1 : -1));
ctx.fillStyle = '#04060a'; ctx.strokeStyle = owRgba(OW_ICE, 0.25 + 0.3 * E); ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(p.x, p.y, rad, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
ctx.beginPath(); ctx.arc(p.x, p.y, rad * 0.35, 0, Math.PI * 2); ctx.strokeStyle = owRgba(OW_WHITE, 0.2 + 0.4 * beat); ctx.stroke();
}
ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = owRgba(OW_WHITE, 0.4 + 0.4 * E); ctx.lineWidth = 1.4; line(Q(side < 0 ? c0 : c1, r + 0.8, 4), Q(side < 0 ? c0 : c1, r + 0.8, H - 4)); ctx.restore();
}
// pilones LED
if (r % 4 === 1) {
const c = side < 0 ? -0.62 : COLS + 0.62, b = Q(c, r + 0.5, 0), tp = Q(c, r + 0.5, 118);
ctx.strokeStyle = '#161d29'; ctx.lineWidth = Math.max(2, 9 * b.scale); line(b, tp);
ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = Math.max(1.2, 4 * b.scale);
for (let k = 0; k < 8; k++) { const on = ((Math.floor(t * 0.009 * (0.6 + E)) + k + r) % 5) === 0; ctx.strokeStyle = owRgba(on ? OW_WHITE : OW_ICE, on ? 0.95 : 0.16 + 0.1 * E); line(Q(c, r + 0.5, 6 + k * 14), Q(c, r + 0.5, 6 + k * 14 + 10)); }
ctx.fillStyle = owRgba(LC, 0.85); ctx.beginPath(); ctx.arc(tp.x, tp.y, Math.max(2, 4.5 * b.scale), 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
// cajas de equipo / flight cases
if (r % 7 === 0 && r % 6 !== 2 && r % 6 !== 3) { const c0 = side < 0 ? -2.15 : COLS + 1.5; box(c0, c0 + 0.65, r, r + 0.9, 0, 26 + 10 * owHash(r), ['#090c12', '#10151e', '#171e2b', '#2b3647']); }
// máquinas de humo
if (r % 9 === 3) {
const c0 = side < 0 ? -1.3 : COLS + 0.7, vent = Q(c0 + 0.3, r + 0.7, 16);
box(c0, c0 + 0.6, r, r + 0.7, 0, 16, ['#07090e', '#0d1119', '#141a26', '#2b3647']);
ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = owRgba(OW_RED, 0.55 + 0.4 * (beatCount % 2)); ctx.beginPath(); ctx.arc(vent.x, vent.y + 3 * vent.scale, Math.max(1.5, 3.2 * vent.scale), 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
// banderas verticales
if (r % 10 === 7) {
const cm = side < 0 ? -1.0 : COLS + 1.0, top = CEIL - 48, bot = 200, sw = Math.sin(t * 0.0013 + r + sg) * 0.1;
poly([Q(cm - 0.42, r, top), Q(cm + 0.42, r, top), Q(cm + 0.42 + sw, r, bot), Q(cm - 0.42 + sw, r, bot)]); ctx.fillStyle = '#06080d'; ctx.fill(); ctx.strokeStyle = '#2a3445'; ctx.lineWidth = 1.2; ctx.stroke();
ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = owRgba(OW_RED, 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * 0.004 + r))); ctx.lineWidth = Math.max(1.5, 3 * Q(cm, r, 0).scale); line(Q(cm - 0.34, r, top - 4), Q(cm - 0.34 + sw, r, bot + 4)); ctx.restore();
const letters = 'OUTWORLD';
for (let i = 0; i < 8; i++) { const zz = top - 16 - i * ((top - bot - 24) / 8), p = Q(cm + sw * (i / 8), r, zz); ctx.fillStyle = owRgba(OW_WHITE, 0.75 + 0.2 * E); ctx.font = `900 ${Math.max(6, Math.round(15 * p.scale))}px system-ui`; ctx.textAlign = 'center'; ctx.fillText(letters[i], p.x + 4 * p.scale, p.y); }
}
}
ctx.restore();
}

/* ---------- 5c. Estructuras del techo: anillos reactor, barras cinéticas, retícula de diamantes, pared de video, orbes, flechas ---------- */
{
const SEG = 9, CE = CEIL - 10;
const nodeDot = (p, rad, a, col = OW_WHITE) => { ctx.fillStyle = owRgba(col, a); ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1, rad * p.scale), 0, Math.PI * 2); ctx.fill(); };
ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
for (let s = Math.floor((minRow - 6) / SEG); s <= Math.ceil((maxRow + 10) / SEG); s++) {
const rc = s * SEG + 4;
if (rc < GOAL_ROW + 5 || rc > START_ROW + 2) continue;
const ty = ((s % 6) + 6) % 6, sc0 = Q(MID, rc, 0).scale;
if (sc0 > 0.9) continue;
ctx.globalAlpha = Math.max(0, Math.min(1, (0.9 - sc0) / 0.35));
if (ty === 0) { // REACTOR: anillos concéntricos con emisores y columna de luz
const zc = 262 + 10 * Math.sin(t * 0.0012 + s);
const ring = (R, Rr, ph) => { const pts = []; for (let i = 0; i < 44; i++) { const a = ph + i / 44 * Math.PI * 2; pts.push(Q(MID + R * Math.cos(a), rc + Rr * Math.sin(a), zc)); } return pts; };
for (const [a0, b0] of [[0, 0], [Math.PI / 2, 0], [Math.PI, 0], [Math.PI * 1.5, 0]]) { const p0 = Q(MID + 3.4 * Math.cos(a0), rc + 2.7 * Math.sin(a0), zc), p1 = Q(MID + 3.4 * Math.cos(a0), rc + 2.7 * Math.sin(a0), CE); ctx.strokeStyle = '#1b2230'; ctx.lineWidth = Math.max(1, 2.4 * sc0); line(p0, p1); }
const rings = [[3.4, 2.7, 0], [2.4, 1.9, t * 0.0004], [1.4, 1.1, -t * 0.0007]];
rings.forEach(([R, Rr, ph], ri) => { const pts = ring(R, Rr, ph); ctx.strokeStyle = '#1c2432'; ctx.lineWidth = Math.max(2, 9 * sc0); poly(pts); ctx.stroke(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = owRgba(ri === 1 ? LC : OW_WHITE, 0.5 + 0.4 * E); ctx.lineWidth = Math.max(1, 2.2 * sc0); ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * (ri % 2 ? -0.03 : 0.03); poly(pts); ctx.stroke(); ctx.setLineDash([]); for (let i = 0; i < 44; i += 11) nodeDot(pts[i], 3.4, 0.6 + 0.4 * beat); ctx.restore(); });
const top = Q(MID, rc, zc), bot = Q(MID, rc, 0), cg = ctx.createLinearGradient(0, top.y, 0, bot.y);
cg.addColorStop(0, owRgba(LC, 0.28 + 0.3 * E + 0.2 * FL)); cg.addColorStop(1, owRgba(LC, 0.02));
ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = cg; const wd = 36 * sc0; ctx.beginPath(); ctx.moveTo(top.x - 6 * sc0, top.y); ctx.lineTo(top.x + 6 * sc0, top.y); ctx.lineTo(bot.x + wd, bot.y); ctx.lineTo(bot.x - wd, bot.y); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.ellipse(bot.x, bot.y, wd, wd * 0.3, 0, 0, Math.PI * 2); ctx.fillStyle = owRgba(LC, 0.18 + 0.2 * E); ctx.fill(); ctx.restore();
} else if (ty === 1) { // BARRAS CINÉTICAS (winches subiendo y bajando en ola)
for (let i = 0; i < 9; i++) {
const rr = rc - 4 + i, w = 0.5 + 0.5 * Math.sin(t * (isDrop ? 0.0038 : 0.002) + i * 0.75), z = 300 - (30 + 105 * w * (0.4 + 0.7 * E)), a = Q(0.7, rr, z), b = Q(COLS - 0.7, rr, z);
ctx.strokeStyle = '#1b2230'; ctx.lineWidth = Math.max(1, 1.6 * a.scale); line(Q(0.9, rr, CE), Q(0.9, rr, z)); line(Q(COLS - 0.9, rr, CE), Q(COLS - 0.9, rr, z));
ctx.strokeStyle = '#242d3d'; ctx.lineWidth = Math.max(2, 8 * a.scale); line(a, b);
ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = owRgba(OW_WHITE, 0.35 + 0.45 * w * (0.4 + E)); ctx.lineWidth = Math.max(1, 2.2 * a.scale); line(a, b); ctx.strokeStyle = owRgba(LC, 0.08 + 0.10 * w); ctx.lineWidth = Math.max(2, 6 * a.scale); line(a, b); nodeDot(a, 3, 0.9); nodeDot(b, 3, 0.9); ctx.restore();
}
} else if (ty === 2) { // RETÍCULA DE DIAMANTES con nodos que destellan en ola
const nd = (i, j) => { const w = Math.sin(t * 0.004 - j * 0.9 + i * 0.5); return { p: Q(0.1 + i * 1.15 + (j % 2) * 0.575, rc - 3.2 + j * 1.6, 282 - 14 * w), w }; };
ctx.strokeStyle = '#27324a'; ctx.lineWidth = Math.max(1, 2.2 * sc0);
for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const a = nd(i, j).p, b1 = nd(i, j + 1).p, b2 = nd(i + (j % 2 ? 1 : -1), j + 1).p; line(a, b1); if (i + (j % 2 ? 1 : -1) >= 0) line(a, b2); }
ctx.save(); ctx.globalCompositeOperation = 'lighter';
for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { const n = nd(i, j), on = 0.5 + 0.5 * n.w; nodeDot(n.p, 4.2, 0.25 + 0.7 * on * (0.5 + E), on > 0.8 && isDrop ? OW_RED : OW_WHITE); }
ctx.restore();
for (const cc of [0.3, COLS - 0.3]) { ctx.strokeStyle = '#1b2230'; ctx.lineWidth = Math.max(1, 1.8 * sc0); line(Q(cc, rc, CE), Q(cc, rc, 282)); }
} else if (ty === 3) { // PARED DE VIDEO suspendida (contenido que va rotando)
const z0 = 205, z1 = 335, c0 = 0.6, c1 = COLS - 0.6, mode = (Math.floor(t / 7000) + s) % 3;
for (const cc of [c0 + 0.2, c1 - 0.2]) { ctx.strokeStyle = '#1b2230'; ctx.lineWidth = Math.max(1, 2 * sc0); line(Q(cc, rc, CE + 20), Q(cc, rc, z1)); }
poly([Q(c0, rc, z0), Q(c1, rc, z0), Q(c1, rc, z1), Q(c0, rc, z1)]); ctx.fillStyle = '#02040a'; ctx.fill();
ctx.save(); ctx.globalCompositeOperation = 'lighter'; poly([Q(c0, rc, z0), Q(c1, rc, z0), Q(c1, rc, z1), Q(c0, rc, z1)]); ctx.clip();
const wA = Q(c0, rc, z0), wB = Q(c1, rc, z0), hh = Q(c0, rc, z1).y - wA.y;
if (mode === 0) { for (let k = 0; k < 22; k++) { const bw = (wB.x - wA.x) / 22, h = Math.abs(hh) * (0.1 + 0.8 * Math.abs(Math.sin(t * 0.005 + k * 0.6))) * (0.4 + 0.7 * E); ctx.fillStyle = owRgba(OW_WHITE, 0.6); ctx.fillRect(wA.x + k * bw + bw * 0.12, wA.y - h, bw * 0.76, h); } }
else if (mode === 1) { const cx = (wA.x + wB.x) / 2, cy = wA.y + hh / 2; for (let k = 0; k < 5; k++) { const rr = (((t * 0.0004 * (0.6 + E)) + k / 5) % 1) * Math.abs(wB.x - wA.x) * 0.5; ctx.strokeStyle = owRgba(OW_WHITE, 0.8 * (1 - rr / (Math.abs(wB.x - wA.x) * 0.5))); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(cx, cy, rr, rr * Math.abs(hh) / (wB.x - wA.x) * 1.0, 0, 0, Math.PI * 2); ctx.stroke(); } }
else { const cx = (wA.x + wB.x) / 2, cy = wA.y + hh / 2; ctx.fillStyle = owRgba(OW_WHITE, 0.85 - 0.45 * (Math.floor(t / 90) % 3 === 0 ? 1 : 0)); ctx.font = `900 ${Math.max(8, Math.round((wB.x - wA.x) * 0.2))}px system-ui`; ctx.textAlign = 'center'; ctx.fillText('OUTWORLD', cx, cy + (wB.x - wA.x) * 0.07); for (let k = 0; k < 10; k++) { const yy = wA.y + hh * ((k / 10 + t * 0.0002) % 1); ctx.fillStyle = owRgba(OW_ICE, 0.12); ctx.fillRect(wA.x, yy, wB.x - wA.x, 2); } }
ctx.restore();
ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = owRgba(OW_WHITE, 0.7 + 0.25 * E); ctx.lineWidth = Math.max(1.4, 3 * sc0); poly([Q(c0, rc, z0), Q(c1, rc, z0), Q(c1, rc, z1), Q(c0, rc, z1)]); ctx.stroke(); ctx.restore();
} else if (ty === 4) { // ORBES colgantes que laten
for (let i = 0; i < 11; i++) {
const h1 = owHash(s * 31 + i), h2 = owHash(s * 17 + i * 5), cc = 0.4 + h1 * (COLS - 0.8), rr = rc + (h2 - 0.5) * 7, z = 215 + 80 * owHash(i + s) + 8 * Math.sin(t * 0.002 + i), p = Q(cc, rr, z), top = Q(cc, rr, CE), on = ((beatCount + i) % 4 === 0) ? 1 : 0.35 + 0.3 * E;
ctx.strokeStyle = '#1b2230'; ctx.lineWidth = Math.max(0.8, 1.2 * p.scale); line(top, p);
const R = (3 + 3.5 * h2) * p.scale;
ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.22 * on; ctx.drawImage(OW_PUFF, p.x - R * 4, p.y - R * 4, R * 8, R * 8); ctx.globalAlpha = 1;
ctx.fillStyle = owRgba(OW_WHITE, 0.45 + 0.5 * on); ctx.beginPath(); ctx.arc(p.x, p.y, R, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
} else { // FLECHAS DE TECHO que apuntan al escenario (corren hacia la meta)
for (let k = 0; k < 5; k++) {
const rr = rc + 4 - k * 2, on = (beatCount % 5) === k, z = CE - 34, a = Q(MID - 2.3, rr + 0.9, z), ap = Q(MID, rr, z), b = Q(MID + 2.3, rr + 0.9, z);
ctx.strokeStyle = '#202a3a'; ctx.lineWidth = Math.max(2, 9 * sc0); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(ap.x, ap.y); ctx.lineTo(b.x, b.y); ctx.stroke();
ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = owRgba(on ? OW_WHITE : OW_ICE, on ? 0.98 : 0.22 + 0.15 * E); ctx.lineWidth = Math.max(1.4, (on ? 5 : 3) * sc0); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(ap.x, ap.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.restore();
for (const cc of [MID - 2.3, MID + 2.3]) { ctx.strokeStyle = '#161d29'; ctx.lineWidth = Math.max(1, 1.5 * sc0); line(Q(cc, rr + 0.9, CE), Q(cc, rr + 0.9, z)); }
}
}
ctx.globalAlpha = 1;
}
ctx.restore();
}

/* ---------- 6. Luces móviles, haces volumétricos y láseres ---------- */
ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
{
const BOT = CEIL - 38, bay = 4, firstBay = Math.floor((minRow - 4) / bay) * bay;
let bi = 0;
for (let r = firstBay; r <= maxRow + 8; r += bay) {
for (const [fc, k] of [[-0.6, 0], [MID, 1], [COLS + 0.6, 2]]) {
bi++;
const ph = bi * 0.83, src = Q(fc, r, BOT);
if (src.y > H + 30) continue;
const sweepSpd = isDrop ? 0.0026 : isBuild ? 0.0034 : 0.0009;
const amp = isDrop ? 0.85 : isBuild ? 0.45 + 0.4 * Math.abs(Math.sin(t * 0.0006)) : isBreak ? 0.25 : 0.55;
const tc = MID + Math.sin(t * sweepSpd + ph) * COLS * amp * (isDrop && (beatCount + bi) % 2 ? -1 : 1);
const tr = r - 2.5 + 5.5 * (0.5 + 0.5 * Math.sin(t * 0.0013 + ph * 1.7));
const dst = Q(tc, tr, 0), wd = 28 * dst.scale + 5, sd = 2.4 * src.scale + 0.6;
const a = 0.6 * (isBreak ? 0.05 : 0.07 + 0.11 * E) * (isDrop ? (0.65 + 0.7 * FL) : 1) * (isBuild ? (0.4 + 0.6 * ((beatCount + bi) % 2)) : 1);
const bg2 = ctx.createLinearGradient(src.x, src.y, dst.x, dst.y);
bg2.addColorStop(0, owRgba(LC, a * 2.4)); bg2.addColorStop(1, owRgba(LC, a * 0.35));
ctx.fillStyle = bg2; ctx.beginPath(); ctx.moveTo(src.x - sd, src.y); ctx.lineTo(src.x + sd, src.y); ctx.lineTo(dst.x + wd, dst.y); ctx.lineTo(dst.x - wd, dst.y); ctx.closePath(); ctx.fill();
ctx.fillStyle = owRgba(LC, a * 2.1 + 0.06); ctx.beginPath(); ctx.ellipse(dst.x, dst.y, wd, wd * 0.3, 0, 0, Math.PI * 2); ctx.fill();
ctx.fillStyle = owRgba(OW_WHITE, 0.55 + 0.4 * E); ctx.beginPath(); ctx.arc(src.x, src.y, Math.max(1.2, 3 * src.scale), 0, Math.PI * 2); ctx.fill();
}
}
}
// láseres desde las piernas y el aro del portal
if (E > 0.3) {
const emit = [Q(0.3, sBack + 0.2, CEIL - 38), Q(1.45, sBack + 0.2, CEIL - 38), Q(COLS - 1.45, sBack + 0.2, CEIL - 38), Q(COLS - 0.3, sBack + 0.2, CEIL - 38), Q(MID, sBack, 175 + 150)];
const n = isDrop ? 11 : 6, spin = t * (isDrop ? 0.0011 : 0.0004), la = (isDrop ? 0.7 : 0.35) * Math.min(1, (E - 0.25) * 1.6);
emit.forEach((src, ei) => {
for (let k = 0; k < n; k++) {
const f = k / (n - 1) - 0.5, tc = MID + f * COLS * 2.1 + Math.sin(spin + ei * 1.7) * 2.4, tr = GOAL_ROW + 4 + (k % 4) * 3.6 + 2 * Math.cos(spin * 1.3 + k), tz = 20 + ((k * 37 + ei * 11) % 150);
const dst = Q(tc, tr, tz);
ctx.strokeStyle = owRgba(LC, la * 0.16); ctx.lineWidth = Math.max(2, 5 * src.scale); line(src, dst);
ctx.strokeStyle = owRgba(OW_WHITE, la * (isDrop ? 0.55 + 0.4 * FL : 0.55)); ctx.lineWidth = Math.max(0.7, 1.3 * src.scale); line(src, dst);
}
});
}
ctx.restore();

/* ---------- 7a. HUMO: capa baja sobre el piso, chorros de las máquinas, humo del escenario y bruma de techo ---------- */
{
const sl = 0.5 + 0.5 * E + 0.25 * FL;
const puff = (x, y, rad, a) => { ctx.globalAlpha = Math.max(0, Math.min(1, a)); ctx.drawImage(OW_PUFF, x - rad, y - rad, rad * 2, rad * 2); };
ctx.save();
for (let r = Math.max(GOAL_ROW - 1, minRow); r <= maxRow + 1; r++) {
const sf = Math.max(0, 1 - (r - GOAL_ROW) / 24);
for (let k = 0; k < 3; k++) {
const h = owHash(r * 7 + k * 3.7), M = COLS + 4, cc = (((h * M + t * 0.00005 * (1 + k) * (r % 2 ? 1 : -1)) % M) + M) % M - 2;
const p = Q(cc, r + 0.5, 6 + 30 * Math.abs(Math.sin(t * 0.0006 + h * 9)));
puff(p.x, p.y, (110 + 90 * h) * p.scale * 1.4, 0.08 + 0.07 * sl + 0.12 * sf);
}
}
for (let k = 0; k < 10; k++) {
const cc = (k + 0.5) * COLS / 10 + Math.sin(t * 0.0004 + k) * 0.4, p = Q(cc, sBack + 0.9, 26 + 44 * Math.abs(Math.sin(t * 0.0008 + k * 1.3)));
puff(p.x, p.y, 130 * p.scale * (0.8 + 0.4 * owHash(k)), 0.12 + 0.10 * E + 0.08 * FL * (isDrop ? 1 : 0));
}
for (let r = Math.max(GOAL_ROW + 1, minRow - 1); r <= maxRow + 5; r++) {
if (r % 9 !== 3) continue;
for (const side of [-1, 1]) {
const c0 = (side < 0 ? -1.3 : COLS + 0.7) + 0.3;
for (let i = 0; i < 9; i++) {
const age = ((t * 0.00045 * (0.7 + E) + i / 9 + r * 0.13) % 1), cc = c0 - side * age * 3.4, rr = r + 0.35 + (owHash(i + r) - 0.5) * 1.6 * age;
const p = Q(cc, rr, 16 + age * 150);
puff(p.x, p.y, (30 + 150 * age) * p.scale, (1 - age) * (0.26 + 0.18 * sl));
}
}
}
for (let i = 0; i < 9; i++) {
const h = owHash(i * 3 + 1), M = COLS + 4, cc = (((h * M + t * 0.00003 * (1 + h)) % M) + M) % M - 2, rr = minRow + (maxRow - minRow) * owHash(i + 40), p = Q(cc, rr, 300 + 30 * h);
ctx.globalCompositeOperation = 'lighter'; puff(p.x, p.y, 170 * p.scale + 20, 0.07 + 0.07 * sl);
ctx.globalCompositeOperation = 'source-over';
}
ctx.globalAlpha = 1; ctx.restore();
}

/* ---------- 7. Niebla, polvo en suspensión y strobo ---------- */
ctx.save();
const haze = ctx.createLinearGradient(0, horizonY - 30, 0, horizonY + H * 0.26);
haze.addColorStop(0, owRgba([170, 205, 240], 0.18 + 0.10 * E)); haze.addColorStop(0.5, owRgba([60, 80, 110], 0.12)); haze.addColorStop(1, owRgba([8, 10, 16], 0));
ctx.fillStyle = haze; ctx.fillRect(0, horizonY - 30, W, H * 0.26 + 30);
ctx.globalCompositeOperation = 'lighter';
for (let i = 0; i < 6; i++) {
const px = ((owHash(i * 5) + t * (0.000012 + 0.000008 * owHash(i)) * (i % 2 ? 1 : -1)) % 1 + 1) % 1 * (W + 400) - 200, py = horizonY + H * (0.02 + 0.2 * owHash(i + 11)), rad = W * (0.35 + 0.3 * owHash(i + 3));
const fg = ctx.createRadialGradient(px, py, 0, px, py, rad); fg.addColorStop(0, owRgba(OW_ICE, 0.03 + 0.03 * E)); fg.addColorStop(1, owRgba(OW_ICE, 0));
ctx.fillStyle = fg; ctx.fillRect(px - rad, py - rad, rad * 2, rad * 2);
}
for (let i = 0; i < 46; i++) {
const x = ((owHash(i) + t * 0.00002 * (0.4 + owHash(i + 50))) % 1) * W, y = ((owHash(i + 100) - t * 0.000025 * (0.5 + owHash(i + 150)) + 4) % 1) * H * 0.82;
ctx.fillStyle = owRgba(OW_WHITE, (0.12 + 0.35 * owHash(i + 200)) * (0.35 + 0.65 * E) * (0.5 + 0.5 * Math.sin(t * 0.003 + i)));
ctx.fillRect(x, y, 1.6, 1.6);
}
ctx.restore();
if (OUTWORLD.strobe && !OW_REDUCED_MOTION && (isDrop || isBuild) && FL > 0.05) {
ctx.fillStyle = owRgba(OW_WHITE, FL * (isDrop ? 0.13 : 0.05)); ctx.fillRect(-W, -H, W * 3, H * 3);
}
}

function renderOutworldFront(now) {
const Q = (c, r, z = 0) => { const p = projectPoint(c, r, cameraRow); return { x: p.x, y: p.y - z * p.scale, scale: p.scale }; };
const E = OUTWORLD.energy;
ctx.save();
for (let i = 0; i < 16; i++) {
const h = owHash(i * 2.3 + 5), M = COLS + 4, cc = (((owHash(i + 70) * M + now * 0.00004 * (1 + h) * (i % 2 ? 1 : -1)) % M) + M) % M - 2, rr = player.visualY + (h * 11 - 6);
const p = Q(cc, rr, 4 + 14 * Math.abs(Math.sin(now * 0.0007 + i)));
const rad = (85 + 70 * h) * p.scale; ctx.globalAlpha = 0.035 + 0.03 * E; ctx.drawImage(OW_PUFF, p.x - rad, p.y - rad, rad * 2, rad * 2);
}
ctx.globalAlpha = 1; ctx.restore();
}

/* ===== SUBTRONICS STAGES — CYCLOPS DOME + CYBER-GORILLA ARENA =====
   Escenarios traídos de lvl_subtronic_gorilla.html y lvl_subtronic_eye.html (ambientación y diseño sin cambios).
   Solo dibujan fondo / efectos y la IA del Cyber-Gorila. Los personajes (jugador y NPC) los sigue dibujando
   el juego principal con sus sprites; el daño usa damagePlayer() del juego. */
const SubFX = lazyModule(function () {
  let fractalRings = [], flyingSpeakers = [], screenLasers = [], screenSplatters = [], particles3D = [];
  const newGorilla = () => ({
    // Estados: 'idle' -> 'tracking' (fija objetivo) -> 'locked' (bloquea zona) -> 'extending' (brazos salen de la pantalla) -> 'slamming' -> 'recovering'
    state: 'idle',
    beatTimer: 0,
    targetCol: 3,
    targetRow: START_ROW - 2,
    radiusCols: 1.45,        // Radio de impacto en celdas
    radiusRows: 1.45,
    armExtendProgress: 0,    // 0 = en los hombros del gorila, 1 = puños impactando en el suelo cerca del jugador
    slamImpactTimer: 0,
    chestBeatPhase: 0,
    telemetryAlpha: 0,
    scanAngle: 0,
    rageLevel: 0,
    shockRings: []           // Ondas expansivas en el suelo tras el golpe
  });
  let gorilla = newGorilla();
  let lastT = 0;
  const isDrop = () => currentSongSection === 'drop' || currentSongSection === 'drop2';

  // Misma proyección del juego principal + altura z (equivale a project3D de los prototipos)
  function project3D(col, row, z = 0) {
    const p = projectPoint(col, row, cameraRow);
    return { x: p.x, y: p.y - z * p.scale, yBase: p.y, scale: p.scale, t: p.t, dz: p.dz, halfW: p.halfW };
  }
  function poly(pts) { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); }
  function line(a, b) { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }

  // Sonidos del Cyber-Gorila (por el mismo AudioContext del juego)
  function subBeep(pitch = 1) {
    if (!audio.ctx) return;
    const t = audio.ctx.currentTime, o = audio.ctx.createOscillator(), g = audio.ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(760 * pitch, t);
    g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    o.connect(g); g.connect(audio.ctx.destination); o.start(t); o.stop(t + 0.065);
  }
  function subSlam() {
    if (!audio.ctx) return;
    const c = audio.ctx, t = c.currentTime;
    const sub = c.createOscillator(), sg = c.createGain();
    sub.type = 'sine'; sub.frequency.setValueAtTime(140, t); sub.frequency.exponentialRampToValueAtTime(24, t + 0.55);
    sg.gain.setValueAtTime(1.0, t); sg.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
    sub.connect(sg); sg.connect(c.destination); sub.start(t); sub.stop(t + 0.62);
    const gr = c.createOscillator(), gg = c.createGain();
    gr.type = 'sawtooth'; gr.frequency.setValueAtTime(95, t); gr.frequency.linearRampToValueAtTime(42, t + 0.45);
    gg.gain.setValueAtTime(0.32, t); gg.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
    gr.connect(gg); gg.connect(c.destination); gr.start(t); gr.stop(t + 0.5);
  }

  function spawnParticles3D(col, row, z, color, count = 16, popOut = false) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 0.03 + Math.random() * 0.08;
      particles3D.push({
        col: col + 0.5,
        row: row + 0.5,
        z: z + Math.random() * 14,
        vx: Math.cos(ang) * spd,
        vy: popOut ? (0.14 + Math.random() * 0.22) : (Math.sin(ang) * spd), // +vy acerca hacia la pantalla!
        vz: (Math.random() - 0.25) * 3.5,
        size: 3 + Math.random() * 4,
        color,
        life: 1.0
      });
    }
  }

  function spawnScreenSplatter(color, label = '') {
    screenSplatters.push({
      x: viewW * (0.2 + Math.random() * 0.6),
      y: viewH * (0.22 + Math.random() * 0.52),
      r: 30,
      maxR: 130 + Math.random() * 70,
      color,
      label,
      alpha: 0.95
    });
  }

  function updateGorillaOnBeat() {
    if (cameraIntro.active) return;

    gorilla.beatTimer++;

    if (gorilla.state === 'idle') {
      // Inicia secuencia de telemetría cada 4 beats (o cada 3 beats si estás cerca de la meta)
      const cooldown = (player.row - GOAL_ROW) < 18 ? 3 : 4;
      if (gorilla.beatTimer >= cooldown) {
        gorilla.state = 'tracking';
        gorilla.beatTimer = 0;
        // Predice ligeramente hacia adelante del jugador para crear tensión táctica
        gorilla.targetCol = Math.max(1, Math.min(COLS - 2, player.col + (Math.random() < 0.5 ? 0 : (player.col < 3 ? 1 : -1))));
        gorilla.targetRow = Math.max(GOAL_ROW + 1, Math.min(START_ROW, player.row - (Math.random() < 0.65 ? 1 : 0)));
        subBeep(1.0);
        showToast('🎯 GORILLA TELEMETRY: LOCKING TARGET...', '#ff9e00');
      }
    } else if (gorilla.state === 'tracking') {
      // Durante 2 beats sigue sutilmente al jugador con láseres de escaneo
      gorilla.targetCol += Math.sign(player.col - gorilla.targetCol) * (Math.random() < 0.6 ? 1 : 0);
      gorilla.targetRow += Math.sign(player.row - gorilla.targetRow) * (Math.random() < 0.6 ? 1 : 0);
      gorilla.targetCol = Math.max(1, Math.min(COLS - 2, gorilla.targetCol));
      gorilla.targetRow = Math.max(GOAL_ROW + 1, Math.min(START_ROW, gorilla.targetRow));
      subBeep(1.25);

      if (gorilla.beatTimer >= 2) {
        gorilla.state = 'locked';
        gorilla.beatTimer = 0;
        subBeep(1.65);
        showToast('⚠️ ZONE LOCKED • GET OUT OF THE RED AREA!', '#ff2a55');
      }
    } else if (gorilla.state === 'locked') {
      // 1 beat de advertencia final con brazos alzados listos para dispararse hacia la pantalla
      if (gorilla.beatTimer >= 1) {
        gorilla.state = 'slamming';
        gorilla.beatTimer = 0;
        gorilla.slamImpactTimer = 1.0;
        screenShake = 22;
        pulseScale = 1.55;
        subSlam();

        // Partículas 3D que salen hacia la cara del jugador al impactar los puños
        spawnParticles3D(gorilla.targetCol, gorilla.targetRow, 12, '#ff2a55', 32, true);
        spawnParticles3D(gorilla.targetCol, gorilla.targetRow, 20, '#a3ff12', 24, true);

        // Onda expansiva en el suelo
        gorilla.shockRings.push({
          col: gorilla.targetCol,
          row: gorilla.targetRow,
          r: 0.4,
          maxR: 3.4,
          alpha: 1.0
        });

        // Verificar si el jugador quedó dentro de la zona de impacto
        const distC = Math.abs(player.col - gorilla.targetCol);
        const distR = Math.abs(player.row - gorilla.targetRow);
        if (distC <= gorilla.radiusCols && distR <= gorilla.radiusRows) {
          // Empuja al jugador hacia atrás y aplica daño
          const pushR = Math.min(START_ROW, player.row + 2);
          if (!isCellBlockedByNpc(player.col, pushR)) player.row = pushR;
          damagePlayer('Cyber-Gorilla Seismic Slam');
        } else {
          // ¡Esquiva exitosa! Bonus de puntos y combo
          const dodgeBonus = 150 * player.combo;
          stats.score += dodgeBonus;
          showToast(`⚡ PERFECT DODGE! +${dodgeBonus} PTS`, '#a3ff12');
        }
      }
    } else if (gorilla.state === 'slamming') {
      // Mantiene los puños gigantes clavados en la pista durante 1 beat antes de retraerlos
      if (gorilla.beatTimer >= 1) {
        gorilla.state = 'recovering';
        gorilla.beatTimer = 0;
      }
    } else if (gorilla.state === 'recovering') {
      if (gorilla.beatTimer >= 1) {
        gorilla.state = 'idle';
        gorilla.beatTimer = 0;
      }
    }
  }

  function drawCyclopsArena(now) {
    const W = viewW, H = viewH, beat = pulseScale;
    const minRow = Math.max(GOAL_ROW - 2, Math.floor(cameraRow - 20));
    const maxRow = Math.min(START_ROW + 2, Math.ceil(cameraRow + 2.5));

    // Fondo cósmico oscuro con pulso púrpura/verde
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#020006');
    bg.addColorStop(0.38, isDrop() ? '#16042e' : '#090218');
    bg.addColorStop(1, '#03010a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Costillas gigantes del Domo Geodésico 3D que envuelven la pista
    ctx.save();
    for (let r = Math.floor(minRow / 4) * 4; r <= maxRow + 4; r += 4) {
      const pL = project3D(-1.8, r, 0);
      const pR = project3D(COLS + 1.8, r, 0);
      const pTop = project3D(COLS / 2, r, 360);
      const pMidL = project3D(-1.3, r, 230);
      const pMidR = project3D(COLS + 1.3, r, 230);

      ctx.strokeStyle = (Math.abs(r / 4) % 2 === 0) ? 'rgba(163, 255, 18, 0.32)' : 'rgba(181, 23, 158, 0.35)';
      ctx.lineWidth = Math.max(1, 3.2 * pL.scale);
      ctx.beginPath();
      ctx.moveTo(pL.x, pL.y);
      ctx.lineTo(pMidL.x, pMidL.y);
      ctx.lineTo(pTop.x, pTop.y);
      ctx.lineTo(pMidR.x, pMidR.y);
      ctx.lineTo(pR.x, pR.y);
      ctx.stroke();
    }
    ctx.restore();

    // Pista de baile 3D con baldosas reactivas al beat
    for (let r = minRow; r <= maxRow; r++) {
      for (let c = 0; c < COLS; c++) {
        const pTL = project3D(c, r, 0);
        const pTR = project3D(c + 1, r, 0);
        const pBR = project3D(c + 1, r + 1, 0);
        const pBL = project3D(c, r + 1, 0);

        poly([pTL, pTR, pBR, pBL]);
        const checker = (r + c) % 2 === 0;
        const energy = beat * (isDrop() ? 0.22 : 0.1);
        if (r === GOAL_ROW) {
          ctx.fillStyle = `rgba(163, 255, 18, ${0.38 + beat * 0.3})`;
        } else {
          ctx.fillStyle = checker
            ? `rgba(28, 10, 56, ${0.72 + energy})`
            : `rgba(14, 6, 30, ${0.82 + energy})`;
        }
        ctx.fill();

        ctx.strokeStyle = r === GOAL_ROW ? '#a3ff12' : 'rgba(163, 255, 18, 0.16)';
        ctx.lineWidth = Math.max(0.6, pBL.scale * 1.2);
        ctx.stroke();
      }

      // Marcadores de distancia cada 10m
      const stepsDone = START_ROW - r;
      if (stepsDone > 0 && stepsDone < LEVEL_STEPS && stepsDone % 10 === 0) {
        const pL = project3D(0, r + 1, 0), pR = project3D(COLS, r + 1, 0);
        ctx.save();
        ctx.strokeStyle = '#a3ff12';
        ctx.lineWidth = Math.max(1.2, 2.4 * pL.scale);
        ctx.setLineDash([8, 5]);
        line(pL, pR);
        ctx.setLineDash([]);
        ctx.fillStyle = '#a3ff12';
        ctx.font = `900 ${Math.max(8, Math.round(11 * pL.scale))}px system-ui`;
        ctx.textAlign = 'left';
        ctx.fillText(`👁️ ${stepsDone}m`, pL.x + 6 * pL.scale, pL.y - 4 * pL.scale);
        ctx.restore();
      }
    }

    // Rieles de neón laterales que guían hacia el escenario
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const cc of [0, COLS]) {
      ctx.strokeStyle = '#a3ff12';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      for (let r = minRow; r <= maxRow + 1; r++) {
        const p = project3D(cc, r, 0);
        r === minRow ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }
    ctx.restore();

    // ESCENARIO MONUMENTAL: EL OJO DEL CÍCLOPE (SUBTRONICS)
    const sBack = GOAL_ROW - 2.2;
    const eyeCenter = project3D(COLS * 0.5, sBack, 165);
    const sc = eyeCenter.scale;

    // Pirámide / Estructura Fractal del escenario
    const stBL = project3D(-0.8, GOAL_ROW, 0);
    const stBR = project3D(COLS + 0.8, GOAL_ROW, 0);
    const stTL = project3D(0.4, sBack, 270);
    const stTR = project3D(COLS - 0.4, sBack, 270);
    poly([stTL, stTR, stBR, stBL]);
    ctx.fillStyle = '#070212';
    ctx.fill();
    ctx.strokeStyle = '#b5179e';
    ctx.lineWidth = 2.5 * sc;
    ctx.stroke();

    // Torres de Subwoofers laterales gigantes
    for (const towerCol of [-0.5, COLS + 0.5]) {
      const bP = project3D(towerCol, GOAL_ROW - 0.5, 0);
      const tP = project3D(towerCol, GOAL_ROW - 0.5, 220);
      const tw = 42 * bP.scale;
      ctx.fillStyle = '#0b0518';
      ctx.strokeStyle = '#a3ff12';
      ctx.lineWidth = 1.8 * bP.scale;
      ctx.fillRect(bP.x - tw / 2, tP.y, tw, bP.y - tP.y);
      ctx.strokeRect(bP.x - tw / 2, tP.y, tw, bP.y - tP.y);

      for (let k = 0; k < 4; k++) {
        const cy = tP.y + ((bP.y - tP.y) * (k + 0.5)) / 4;
        ctx.beginPath();
        ctx.arc(bP.x, cy, tw * (0.32 + beat * 0.06), 0, Math.PI * 2);
        ctx.strokeStyle = k % 2 === 0 ? '#a3ff12' : '#00f5d4';
        ctx.stroke();
      }
    }

    // EL OJO GIGANTE DEL CÍCLOPE EN EL CENTRO DEL ESCENARIO
    const eyeW = 145 * sc * (1 + beat * 0.08);
    const eyeH = 74 * sc * (1 + beat * 0.12);
    ctx.save();
    ctx.translate(eyeCenter.x, eyeCenter.y);

    // Aura externa
    const rad = ctx.createRadialGradient(0, 0, eyeH * 0.1, 0, 0, eyeW * 1.15);
    rad.addColorStop(0, 'rgba(163, 255, 18, 0.9)');
    rad.addColorStop(0.5, 'rgba(181, 23, 158, 0.45)');
    rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rad;
    ctx.beginPath();
    ctx.arc(0, 0, eyeW * 1.15, 0, Math.PI * 2);
    ctx.fill();

    // Contorno almendrado del ojo
    ctx.beginPath();
    ctx.moveTo(-eyeW, 0);
    ctx.quadraticCurveTo(0, -eyeH * 1.35, eyeW, 0);
    ctx.quadraticCurveTo(0, eyeH * 1.35, -eyeW, 0);
    ctx.closePath();
    ctx.fillStyle = '#090314';
    ctx.fill();
    ctx.lineWidth = Math.max(2, 4 * sc);
    ctx.strokeStyle = '#a3ff12';
    ctx.stroke();

    // Iris verde radiactivo que sigue al jugador
    const lookX = ((player.visualX - 3) / 3) * eyeW * 0.25;
    ctx.beginPath();
    ctx.arc(lookX, 0, eyeH * 0.62, 0, Math.PI * 2);
    ctx.fillStyle = '#a3ff12';
    ctx.fill();

    // Pupila vertical reptiliana/cíclope
    ctx.beginPath();
    ctx.ellipse(lookX, 0, eyeH * (0.14 + beat * 0.06), eyeH * 0.52, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#04010a';
    ctx.fill();

    // Cabina DJ Subtronics justo debajo del ojo
    if (sc > 0.24) {
      ctx.fillStyle = '#ffffff';
      ctx.font = `900 ${Math.max(9, Math.round(12 * sc))}px system-ui`;
      ctx.textAlign = 'center';
      ctx.fillText('⚡ SUBTRONICS • CYCLOPS ARMY ⚡', 0, eyeH * 1.35);
    }
    ctx.restore();
  }

  function updateAndDrawPopOut3D(dt, now) {
    // 1. Anillos Fractales 3D que viajan desde el escenario hasta pasar POR DETRÁS de la cámara
    for (let i = fractalRings.length - 1; i >= 0; i--) {
      const fr = fractalRings[i];
      fr.row += fr.speed * (dt * 60);
      fr.rot += 0.025;
      const p = project3D(COLS * 0.5, fr.row, fr.z);
      // Cuando dz < 0, el anillo es más grande que la propia pantalla y te envuelve
      if (p.dz < -3.4) {
        fractalRings.splice(i, 1);
        continue;
      }
      const r = 135 * p.scale;
      const alpha = p.dz < 0 ? Math.max(0, 1 + p.dz / 3.4) * 0.75 : Math.min(0.65, p.t * 0.9);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(fr.rot);
      ctx.strokeStyle = fr.color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = Math.max(1.5, 4.5 * p.scale);
      ctx.shadowBlur = 16;
      ctx.shadowColor = fr.color;

      // Octágono fractal 3D
      ctx.beginPath();
      for (let s = 0; s < 8; s++) {
        const a = (Math.PI * 2 * s) / 8;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r * 0.68;
        s === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }

    // 2. Orbes Cíclope y Cubos de Sub-Bass 3D que vuelan hacia tu cara y estallan en el lente
    for (let i = flyingSpeakers.length - 1; i >= 0; i--) {
      const obj = flyingSpeakers[i];
      obj.col += obj.vCol * (dt * 60);
      obj.row += obj.vRow * (dt * 60);
      obj.z = Math.max(18, obj.z + obj.vz * (dt * 60));
      obj.rot += obj.vRot * (dt * 60);

      const p = project3D(obj.col, obj.row, obj.z);

      // Al cruzar el plano de la pantalla (dz <= -2.1), "¡CHOCA" contra el cristal!
      if (p.dz <= -2.1 && !obj.splatted) {
        obj.splatted = true;
        screenShake = Math.max(screenShake, 7);
        screenSplatters.push({
          x: Math.max(40, Math.min(viewW - 40, p.x)),
          y: Math.max(60, Math.min(viewH - 60, p.y)),
          r: 25,
          maxR: 150,
          color: obj.color,
          label: obj.kind === 'cyclops_orb' ? '👁️ BASS!' : '🔊 BOOM!',
          alpha: 0.92
        });
        flyingSpeakers.splice(i, 1);
        continue;
      }

      const size = 28 * p.scale;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(obj.rot);
      ctx.shadowBlur = 20 * Math.min(2, p.scale);
      ctx.shadowColor = obj.color;

      if (obj.kind === 'cyclops_orb') {
        // Esfera ojo 3D voladora
        ctx.beginPath();
        ctx.arc(0, 0, size, 0, Math.PI * 2);
        ctx.fillStyle = '#090214';
        ctx.fill();
        ctx.lineWidth = Math.max(2, 3.5 * p.scale);
        ctx.strokeStyle = obj.color;
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.28, size * 0.72, 0, 0, Math.PI * 2);
        ctx.fillStyle = obj.color;
        ctx.fill();
      } else {
        // Cubo wireframe 3D con perspectiva interna
        ctx.strokeStyle = obj.color;
        ctx.lineWidth = Math.max(1.8, 3 * p.scale);
        ctx.strokeRect(-size, -size, size * 2, size * 2);
        ctx.strokeRect(-size * 0.55, -size * 0.55, size * 1.1, size * 1.1);
        line({ x: -size, y: -size }, { x: -size * 0.55, y: -size * 0.55 });
        line({ x: size, y: -size }, { x: size * 0.55, y: -size * 0.55 });
        line({ x: size, y: size }, { x: size * 0.55, y: size * 0.55 });
        line({ x: -size, y: size }, { x: -size * 0.55, y: size * 0.55 });
      }
      ctx.restore();
    }

    // 3. Láseres 3D volumétricos que salen del escenario hacia el espectador
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = screenLasers.length - 1; i >= 0; i--) {
      const lz = screenLasers[i];
      lz.life -= dt * 2.4;
      if (lz.life <= 0) { screenLasers.splice(i, 1); continue; }

      const src = project3D(lz.srcCol, GOAL_ROW - 2, 240);
      ctx.strokeStyle = lz.color;
      ctx.fillStyle = lz.color;
      ctx.globalAlpha = lz.life * 0.24;
      ctx.beginPath();
      ctx.moveTo(src.x - 4, src.y);
      ctx.lineTo(src.x + 4, src.y);
      ctx.lineTo(lz.targetX + 42, lz.targetY);
      ctx.lineTo(lz.targetX - 42, lz.targetY);
      ctx.closePath();
      ctx.fill();

      ctx.globalAlpha = lz.life * 0.85;
      ctx.lineWidth = 2.5;
      line(src, { x: lz.targetX, y: lz.targetY });

      // Destello en el cristal de la pantalla
      ctx.beginPath();
      ctx.arc(lz.targetX, lz.targetY, 16 * lz.life, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 4. Partículas 3D con eje Z y acercamiento a cámara
    for (let i = particles3D.length - 1; i >= 0; i--) {
      const pt = particles3D[i];
      pt.col += pt.vx * (dt * 60);
      pt.row += pt.vy * (dt * 60);
      pt.z += pt.vz * (dt * 60);
      pt.life -= dt * 1.4;
      if (pt.life <= 0) { particles3D.splice(i, 1); continue; }

      const p = project3D(pt.col, pt.row, pt.z);
      ctx.save();
      ctx.globalAlpha = pt.life;
      ctx.fillStyle = pt.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = pt.color;
      const sz = pt.size * p.scale;
      ctx.fillRect(p.x - sz / 2, p.y - sz / 2, sz, sz);
      ctx.restore();
    }

    // 5. Ondas de impacto en el lente de la pantalla (HUD/Glass overlay)
    for (let i = screenSplatters.length - 1; i >= 0; i--) {
      const sp = screenSplatters[i];
      sp.r += (sp.maxR - sp.r) * 0.14;
      sp.alpha -= dt * 1.35;
      if (sp.alpha <= 0) { screenSplatters.splice(i, 1); continue; }

      ctx.save();
      ctx.globalAlpha = sp.alpha;
      ctx.strokeStyle = sp.color;
      ctx.lineWidth = 3.5;
      ctx.shadowBlur = 18;
      ctx.shadowColor = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.stroke();

      if (sp.label) {
        ctx.font = '900 13px system-ui';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(sp.label, sp.x, sp.y + 4);
      }
      ctx.restore();
    }
  }

  function drawArenaFloor(now) {
    const W = viewW, H = viewH, beat = pulseScale;
    const minRow = Math.max(GOAL_ROW - 2, Math.floor(cameraRow - 20));
    const maxRow = Math.min(START_ROW + 2, Math.ceil(cameraRow + 2.5));

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#020006');
    bg.addColorStop(0.38, gorilla.state === 'slamming' ? '#240414' : '#0b031d');
    bg.addColorStop(1, '#03010a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Pista de baile 3D
    for (let r = minRow; r <= maxRow; r++) {
      for (let c = 0; c < COLS; c++) {
        const pTL = project3D(c, r, 0);
        const pTR = project3D(c + 1, r, 0);
        const pBR = project3D(c + 1, r + 1, 0);
        const pBL = project3D(c, r + 1, 0);

        poly([pTL, pTR, pBR, pBL]);
        const checker = (r + c) % 2 === 0;
        const energy = beat * 0.16;
        if (r === GOAL_ROW) {
          ctx.fillStyle = `rgba(163, 255, 18, ${0.38 + beat * 0.3})`;
        } else {
          ctx.fillStyle = checker
            ? `rgba(28, 10, 56, ${0.72 + energy})`
            : `rgba(14, 6, 30, ${0.82 + energy})`;
        }
        ctx.fill();

        ctx.strokeStyle = r === GOAL_ROW ? '#a3ff12' : 'rgba(163, 255, 18, 0.16)';
        ctx.lineWidth = Math.max(0.6, pBL.scale * 1.2);
        ctx.stroke();
      }

      const stepsDone = START_ROW - r;
      if (stepsDone > 0 && stepsDone < LEVEL_STEPS && stepsDone % 10 === 0) {
        const pL = project3D(0, r + 1, 0), pR = project3D(COLS, r + 1, 0);
        ctx.save();
        ctx.strokeStyle = '#a3ff12';
        ctx.lineWidth = Math.max(1.2, 2.4 * pL.scale);
        ctx.setLineDash([8, 5]);
        line(pL, pR);
        ctx.setLineDash([]);
        ctx.fillStyle = '#a3ff12';
        ctx.font = `900 ${Math.max(8, Math.round(11 * pL.scale))}px system-ui`;
        ctx.textAlign = 'left';
        ctx.fillText(`🦍 ${stepsDone}m`, pL.x + 6 * pL.scale, pL.y - 4 * pL.scale);
        ctx.restore();
      }
    }

    // Rieles de neón laterales
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const cc of [0, COLS]) {
      ctx.strokeStyle = '#a3ff12';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      for (let r = minRow; r <= maxRow + 1; r++) {
        const p = project3D(cc, r, 0);
        r === minRow ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawCyberGorillaBody(now) {
    const sBack = GOAL_ROW - 2.6;
    const chestP = project3D(COLS * 0.5, sBack, 185);
    const sc = chestP.scale;
    const beatBounce = pulseScale * 14 * sc;
    const isAggro = gorilla.state === 'locked' || gorilla.state === 'slamming';
    const auraColor = isAggro ? '#ff2a55' : (gorilla.state === 'tracking' ? '#ff9e00' : '#a3ff12');

    ctx.save();
    ctx.translate(chestP.x, chestP.y + beatBounce);

    // Aura holográfica detrás del gorila
    const aura = ctx.createRadialGradient(0, -40 * sc, 20 * sc, 0, -40 * sc, 250 * sc);
    aura.addColorStop(0, isAggro ? 'rgba(255, 42, 85, 0.55)' : 'rgba(163, 255, 18, 0.35)');
    aura.addColorStop(0.6, 'rgba(181, 23, 158, 0.22)');
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -40 * sc, 250 * sc, 0, Math.PI * 2);
    ctx.fill();

    // Hombreras Blindadas Gigantes (Left & Right)
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.translate(dir * 135 * sc, -35 * sc);
      ctx.rotate(dir * (isAggro ? -0.18 : 0.08));
      ctx.fillStyle = '#0d061a';
      ctx.strokeStyle = auraColor;
      ctx.lineWidth = Math.max(2, 3.5 * sc);
      ctx.beginPath();
      ctx.roundRect(-55 * sc, -45 * sc, 110 * sc, 90 * sc, 18 * sc);
      ctx.fill();
      ctx.stroke();

      // Núcleos de plasma en los hombros
      ctx.beginPath();
      ctx.arc(0, 0, 22 * sc * (1 + pulseScale * 0.12), 0, Math.PI * 2);
      ctx.fillStyle = auraColor;
      ctx.fill();
      ctx.restore();
    }

    // Torso / Pectorales Blindados del Gorila
    ctx.fillStyle = '#090312';
    ctx.strokeStyle = '#b5179e';
    ctx.lineWidth = Math.max(2, 3 * sc);
    ctx.beginPath();
    ctx.moveTo(-110 * sc, -60 * sc);
    ctx.lineTo(110 * sc, -60 * sc);
    ctx.lineTo(80 * sc, 95 * sc);
    ctx.lineTo(-80 * sc, 95 * sc);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Placas pectorales cibernéticas con reactor de sub-bass central
    for (const dir of [-1, 1]) {
      ctx.fillStyle = '#140926';
      ctx.strokeStyle = auraColor;
      ctx.lineWidth = Math.max(1.5, 2.2 * sc);
      ctx.beginPath();
      ctx.roundRect(dir * 8 * sc - (dir < 0 ? 78 * sc : 0), -42 * sc, 78 * sc, 56 * sc, 10 * sc);
      ctx.fill();
      ctx.stroke();
    }

    // Reactor Sub-Bass en el pecho
    ctx.beginPath();
    ctx.arc(0, 32 * sc, 26 * sc * (1 + pulseScale * 0.15), 0, Math.PI * 2);
    ctx.fillStyle = '#05010a';
    ctx.fill();
    ctx.strokeStyle = '#00f5d4';
    ctx.lineWidth = Math.max(2, 3 * sc);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 32 * sc, 12 * sc, 0, Math.PI * 2);
    ctx.fillStyle = auraColor;
    ctx.fill();

    // Cabeza / Cráneo Mecha-Gorila
    const headY = -95 * sc - (isAggro ? 10 * sc : 0);
    // Cresta sagital de gorila
    ctx.fillStyle = '#0c0518';
    ctx.strokeStyle = auraColor;
    ctx.lineWidth = Math.max(2, 3 * sc);
    ctx.beginPath();
    ctx.arc(0, headY - 22 * sc, 34 * sc, Math.PI, 0);
    ctx.fill();
    ctx.stroke();

    // Rostro / Mandíbula mecánica
    ctx.fillStyle = '#0f071f';
    ctx.beginPath();
    ctx.roundRect(-48 * sc, headY - 28 * sc, 96 * sc, 72 * sc, 18 * sc);
    ctx.fill();
    ctx.stroke();

    // Visor Cíclope / Ojos Láser que siguen al jugador
    const lookX = ((player.visualX - 3) / 3) * 14 * sc;
    ctx.fillStyle = '#040108';
    ctx.fillRect(-36 * sc, headY - 12 * sc, 72 * sc, 16 * sc);

    ctx.fillStyle = auraColor;
    ctx.shadowBlur = 18;
    ctx.shadowColor = auraColor;
    ctx.fillRect(-30 * sc + lookX, headY - 9 * sc, 24 * sc, 10 * sc);
    ctx.fillRect(6 * sc + lookX, headY - 9 * sc, 24 * sc, 10 * sc);
    ctx.shadowBlur = 0;

    // Fauces / Rejilla vocal con dientes neón
    ctx.fillStyle = '#05010a';
    ctx.fillRect(-28 * sc, headY + 14 * sc, 56 * sc, 20 * sc);
    ctx.strokeStyle = auraColor;
    ctx.strokeRect(-28 * sc, headY + 14 * sc, 56 * sc, 20 * sc);
    for (let t = -22; t <= 22; t += 11) {
      ctx.beginPath();
      ctx.moveTo(t * sc, headY + 14 * sc);
      ctx.lineTo((t + 3) * sc, headY + 23 * sc);
      ctx.lineTo((t + 6) * sc, headY + 14 * sc);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    }

    ctx.restore();
  }

  function drawGorillaTelemetry(now) {
    if (gorilla.state === 'idle') return;

    const tc = gorilla.targetCol + 0.5;
    const tr = gorilla.targetRow + 0.5;
    const centerP = project3D(tc, tr, 0);

    const isLocked = gorilla.state === 'locked' || gorilla.state === 'slamming';
    const telColor = isLocked ? '#ff2a55' : '#ff9e00';

    // Esquinas de la zona de impacto en el suelo (3x3 celdas aprox)
    const rC = gorilla.radiusCols;
    const rR = gorilla.radiusRows;
    const p1 = project3D(tc - rC, tr - rR, 0);
    const p2 = project3D(tc + rC, tr - rR, 0);
    const p3 = project3D(tc + rC, tr + rR, 0);
    const p4 = project3D(tc - rC, tr + rR, 0);

    ctx.save();

    // Relleno de peligro pulsante en el suelo
    const flash = isLocked ? (0.28 + Math.sin(now * 0.03) * 0.14) : 0.16;
    poly([p1, p2, p3, p4]);
    ctx.fillStyle = isLocked ? `rgba(255, 42, 85, ${flash})` : `rgba(255, 158, 0, ${flash})`;
    ctx.fill();

    // Borde de telemetría con esquinas tácticas (brackets)
    ctx.strokeStyle = telColor;
    ctx.lineWidth = Math.max(1.5, 3 * centerP.scale);
    ctx.setLineDash(isLocked ? [] : [10, 6]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Diagonales internas de telemetría (X de fijación)
    ctx.globalAlpha = 0.55;
    line(p1, p3);
    line(p2, p4);
    ctx.globalAlpha = 1.0;

    // Retícula circular giratoria en el centro de impacto
    const rx = (p2.x - p1.x) * 0.45;
    const ry = (p4.y - p1.y) * 0.45;
    ctx.beginPath();
    ctx.ellipse(centerP.x, centerP.y, Math.max(12, rx), Math.max(6, ry), 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(1.2, 2.2 * centerP.scale);
    ctx.stroke();

    // Haces de telemetría láser que bajan desde los ojos del Gorila hasta las 4 esquinas de la zona
    const sBack = GOAL_ROW - 2.6;
    const leftEye = project3D(COLS * 0.5 - 0.35, sBack, 275);
    const rightEye = project3D(COLS * 0.5 + 0.35, sBack, 275);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = telColor;
    ctx.globalAlpha = isLocked ? 0.55 : 0.32;
    ctx.lineWidth = Math.max(1, 2 * centerP.scale);
    line(leftEye, p1);
    line(leftEye, p4);
    line(rightEye, p2);
    line(rightEye, p3);
    ctx.restore();

    // HUD Flotante de Telemetría sobre la zona de impacto
    const hudP = project3D(tc, tr, 48);
    const fontSize = Math.max(9, Math.round(12 * hudP.scale));
    ctx.font = `900 ${fontSize}px monospace`;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#05010d';
    const labelTxt = gorilla.state === 'tracking'
      ? `🎯 SCANNING [C${gorilla.targetCol}:R${START_ROW - gorilla.targetRow}m]`
      : gorilla.state === 'locked'
        ? '⚠️ LOCKED! EVADE NOW!'
        : '💥 IMPACT ZONE';
    const tw = ctx.measureText(labelTxt).width + 14;
    ctx.fillRect(hudP.x - tw / 2, hudP.y - fontSize - 4, tw, fontSize + 8);
    ctx.strokeStyle = telColor;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(hudP.x - tw / 2, hudP.y - fontSize - 4, tw, fontSize + 8);
    ctx.fillStyle = telColor;
    ctx.fillText(labelTxt, hudP.x, hudP.y);

    ctx.restore();
  }

  function drawGorillaArms3D(dt) {
    // Interpolación suave de extensión de brazos
    let targetExt = 0;
    if (gorilla.state === 'tracking') targetExt = 0.18;
    else if (gorilla.state === 'locked') targetExt = 0.35; // Se elevan hacia atrás antes del golpe
    else if (gorilla.state === 'slamming') targetExt = 1.0; // ¡Se extienden por completo hasta la pista!
    else if (gorilla.state === 'recovering') targetExt = 0.25;

    const speed = gorilla.state === 'slamming' ? 0.38 : 0.14;
    gorilla.armExtendProgress += (targetExt - gorilla.armExtendProgress) * speed;

    // Ondas expansivas en el suelo tras el impacto
    for (let i = gorilla.shockRings.length - 1; i >= 0; i--) {
      const sr = gorilla.shockRings[i];
      sr.r += dt * 5.2;
      sr.alpha -= dt * 1.45;
      if (sr.alpha <= 0) { gorilla.shockRings.splice(i, 1); continue; }

      const cP = project3D(sr.col + 0.5, sr.row + 0.5, 0);
      const edgeP = project3D(sr.col + 0.5 + sr.r, sr.row + 0.5, 0);
      const rx = Math.abs(edgeP.x - cP.x);
      const ry = rx * 0.42;

      ctx.save();
      ctx.globalAlpha = sr.alpha;
      ctx.strokeStyle = '#ff2a55';
      ctx.lineWidth = Math.max(2, 5 * cP.scale);
      ctx.beginPath();
      ctx.ellipse(cP.x, cP.y, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (gorilla.armExtendProgress < 0.04) return;

    const ext = gorilla.armExtendProgress;
    const sBack = GOAL_ROW - 2.6;
    const isSlam = gorilla.state === 'slamming';
    const armColor = isSlam ? '#ff2a55' : (gorilla.state === 'locked' ? '#ff9e00' : '#a3ff12');

    // Dibujamos ambos brazos (izquierdo y derecho) extendiéndose desde los hombros en el fondo hasta los puños en primer plano
    for (const side of [-1, 1]) {
      const shoulderCol = COLS * 0.5 + side * 2.1;
      const shoulderRow = sBack;
      const shoulderZ = 185;

      // Destino del puño cerca de la zona objetivo
      const fistCol = gorilla.targetCol + 0.5 + side * 0.72;
      const fistRow = gorilla.targetRow + 0.5;
      // En 'locked' el puño se levanta alto (z = 160) antes de caer en picada (z = 18) en 'slamming'
      const targetZ = gorilla.state === 'locked' ? 165 : (isSlam ? 18 : 110);

      // Posición interpolada 3D del puño
      const curCol = shoulderCol + (fistCol - shoulderCol) * ext;
      const curRow = shoulderRow + (fistRow - shoulderRow) * ext;
      const curZ = shoulderZ + (targetZ - shoulderZ) * ext;

      // Articulación intermedia (codo) arqueada hacia afuera para efecto 3D dramático
      const elbowCol = (shoulderCol + curCol) * 0.5 + side * (1.25 * ext);
      const elbowRow = (shoulderRow + curRow) * 0.5;
      const elbowZ = Math.max(shoulderZ, curZ) + 65 * ext;

      const pShoulder = project3D(shoulderCol, shoulderRow, shoulderZ);
      const pElbow = project3D(elbowCol, elbowRow, elbowZ);
      const pFist = project3D(curCol, curRow, curZ);

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Sombra del brazo proyectada en el suelo de la pista
      const pFistGround = project3D(curCol, curRow, 0);
      ctx.beginPath();
      ctx.ellipse(pFistGround.x, pFistGround.y, 38 * pFistGround.scale, 15 * pFistGround.scale, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
      ctx.fill();

      // Segmento 1: Hombro -> Codo (Blindaje oscuro + borde neón)
      ctx.strokeStyle = '#090312';
      ctx.lineWidth = Math.max(10, 34 * ((pShoulder.scale + pElbow.scale) * 0.5));
      ctx.beginPath();
      ctx.moveTo(pShoulder.x, pShoulder.y);
      ctx.lineTo(pElbow.x, pElbow.y);
      ctx.stroke();

      ctx.strokeStyle = '#b5179e';
      ctx.lineWidth = Math.max(2, 4 * pElbow.scale);
      ctx.stroke();

      // Segmento 2: Codo -> Puño (Antebrazo hidráulico gigante que crece hacia la cámara)
      const forearmW = Math.max(14, 46 * ((pElbow.scale + pFist.scale) * 0.5));
      ctx.strokeStyle = '#110624';
      ctx.lineWidth = forearmW;
      ctx.beginPath();
      ctx.moveTo(pElbow.x, pElbow.y);
      ctx.lineTo(pFist.x, pFist.y);
      ctx.stroke();

      ctx.strokeStyle = armColor;
      ctx.lineWidth = Math.max(2.5, 5 * pFist.scale);
      ctx.stroke();

      // Nodo articulado en el codo
      ctx.beginPath();
      ctx.arc(pElbow.x, pElbow.y, 20 * pElbow.scale, 0, Math.PI * 2);
      ctx.fillStyle = '#05010a';
      ctx.fill();
      ctx.strokeStyle = '#00f5d4';
      ctx.stroke();

      // PUÑO CIBERNÉTICO GIGANTE EN PRIMER PLANO 3D
      const fistRadius = 42 * pFist.scale * (isSlam ? 1.18 : 1.0);
      ctx.save();
      ctx.translate(pFist.x, pFist.y);
      ctx.shadowBlur = 24;
      ctx.shadowColor = armColor;

      // Bloque octogonal del puño mecha
      ctx.fillStyle = '#0b0418';
      ctx.strokeStyle = armColor;
      ctx.lineWidth = Math.max(2.5, 4.5 * pFist.scale);
      ctx.beginPath();
      ctx.roundRect(-fistRadius, -fistRadius * 0.85, fistRadius * 2, fistRadius * 1.7, 14 * pFist.scale);
      ctx.fill();
      ctx.stroke();

      // Nudillos emisores de plasma
      for (let k = -1.5; k <= 1.5; k += 1) {
        ctx.fillStyle = armColor;
        ctx.beginPath();
        ctx.roundRect(
          (k * 0.44 - 0.16) * fistRadius,
          -fistRadius * 0.65,
          fistRadius * 0.32,
          fistRadius * 0.55,
          4 * pFist.scale
        );
        ctx.fill();
      }

      // Núcleo de telemetría en el centro del puño
      ctx.beginPath();
      ctx.arc(0, fistRadius * 0.25, fistRadius * 0.28, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      ctx.restore();
      ctx.restore();
    }
  }

  function updateAndDrawEffects(dt) {
    // Láseres volumétricos
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = screenLasers.length - 1; i >= 0; i--) {
      const lz = screenLasers[i];
      lz.life -= dt * 2.4;
      if (lz.life <= 0) { screenLasers.splice(i, 1); continue; }
      const src = project3D(lz.srcCol, GOAL_ROW - 2, 240);
      ctx.strokeStyle = lz.color;
      ctx.globalAlpha = lz.life * 0.75;
      ctx.lineWidth = 2.2;
      line(src, { x: lz.targetX, y: lz.targetY });
    }
    ctx.restore();

    // Partículas 3D
    for (let i = particles3D.length - 1; i >= 0; i--) {
      const pt = particles3D[i];
      pt.col += pt.vx * (dt * 60);
      pt.row += pt.vy * (dt * 60);
      pt.z += pt.vz * (dt * 60);
      pt.life -= dt * 1.4;
      if (pt.life <= 0) { particles3D.splice(i, 1); continue; }
      const p = project3D(pt.col, pt.row, pt.z);
      ctx.save();
      ctx.globalAlpha = pt.life;
      ctx.fillStyle = pt.color;
      const sz = pt.size * p.scale;
      ctx.fillRect(p.x - sz / 2, p.y - sz / 2, sz, sz);
      ctx.restore();
    }

    // Ondas en pantalla
    for (let i = screenSplatters.length - 1; i >= 0; i--) {
      const sp = screenSplatters[i];
      sp.r += (sp.maxR - sp.r) * 0.14;
      sp.alpha -= dt * 1.35;
      if (sp.alpha <= 0) { screenSplatters.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = sp.alpha;
      ctx.strokeStyle = sp.color;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.stroke();
      if (sp.label) {
        ctx.font = '900 13px system-ui';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(sp.label, sp.x, sp.y + 4);
      }
      ctx.restore();
    }
  }

  function reset() {
    fractalRings = []; flyingSpeakers = []; screenLasers = []; screenSplatters = []; particles3D = [];
    gorilla = newGorilla(); lastT = 0;
  }

  // Un beat de música (solo en partida normal)
  function onBeat(kind) {
    if (kind === 'gorilla') updateGorillaOnBeat();
    if (kind === 'cyclops') {
      if (beatCount % 2 === 0 || isDrop()) {
        fractalRings.push({ row: GOAL_ROW - 1.5, z: 110, speed: isDrop() ? 0.34 : 0.22, color: beatCount % 4 === 0 ? '#a3ff12' : '#b5179e', rot: Math.random() * Math.PI });
      }
      if (isDrop() && beatCount % 2 === 1) {
        flyingSpeakers.push({ col: 1 + Math.random() * (COLS - 2), row: GOAL_ROW - 1, z: 75 + Math.random() * 60, vCol: (Math.random() - 0.5) * 0.12, vRow: 0.36 + Math.random() * 0.14, vz: -1.4, rot: 0, vRot: (Math.random() - 0.5) * 0.18, kind: Math.random() < 0.55 ? 'cyclops_orb' : 'sub_cube', color: Math.random() < 0.5 ? '#a3ff12' : '#00f5d4', splatted: false });
      }
    }
    if (beatCount % 2 === 0) {
      screenLasers.push({ srcCol: Math.random() * COLS, targetX: viewW * (0.12 + Math.random() * 0.76), targetY: viewH * (0.15 + Math.random() * 0.65), color: beatCount % 4 === 0 ? '#a3ff12' : '#00f5d4', life: 1.0 });
    }
  }

  function drawBackground(kind, now) {
    if (kind === 'cyclops') { drawCyclopsArena(now); return; }
    drawArenaFloor(now); drawCyberGorillaBody(now); drawGorillaTelemetry(now);
  }
  function drawFront(kind, now) {
    const dt = (lastT && !isPaused) ? Math.min(0.05, Math.max(0, (now - lastT) / 1000)) : 0;
    lastT = now;
    if (kind === 'cyclops') updateAndDrawPopOut3D(dt, now);
    else { drawGorillaArms3D(dt); updateAndDrawEffects(dt); }
  }
  return { reset, onBeat, drawBackground, drawFront };
});



/* ===== AFTERLIFE — ESCENARIO MONUMENTAL AL AIRE LIBRE (festival) =====
   Traído de rave_of_the_circle_afterlife_monumental_outdoor.html (ambientación y diseño sin cambios):
   cielo abierto, torres de sonido, monolito LED gigante, láseres al cielo y cámara que se acerca al escenario.
   Mecánica nueva: el humanoide de la pantalla sale caminando, estira el brazo hacia el público y vuelve a entrar. */
function getMonolithProximity() {
  if (gameMode !== 'level' || cameraIntro.active) return 0;
  const distRows = Math.max(0, player.visualY - GOAL_ROW);
  const triggerRadius = 22;
  const raw = Math.max(0, Math.min(1, 1 - distRows / triggerRadius));
  return raw * raw * (3 - 2 * raw);
}

// Cámara dinámica del nivel (se activa con stage.cameraMonolith en zones.js)
// Cámara del Temple: se acerca a la Gran Pirámide en las últimas 24 filas (valores del prototipo, sumados a tu cámara)
function getPyramidProximity() {
  if (gameMode !== 'level' || cameraIntro.active) return 0;
  const raw = Math.max(0, Math.min(1, 1 - Math.max(0, player.visualY - GOAL_ROW) / 24));
  return raw * raw * (3 - 2 * raw);
}
function getMonolithCamParams() {
  const t = aerialBlend;
  if (stage.cameraMonolith === 'pyramid') {
    const pr = getPyramidProximity();
    return {
      horizonYRatio: lerp25(CAM_STD.horizonYRatio + pr * 0.14, CAM_AERIAL.horizonYRatio, t),
      groundYRatio: lerp25(CAM_STD.groundYRatio, CAM_AERIAL.groundYRatio, t),
      nearHalfWidthRatio: lerp25(CAM_STD.nearHalfWidthRatio + pr * 0.08, CAM_AERIAL.nearHalfWidthRatio, t),
      farHalfWidthRatio: lerp25(CAM_STD.farHalfWidthRatio + pr * 0.04, CAM_AERIAL.farHalfWidthRatio, t),
      visibleDepthRows: lerp25(CAM_STD.visibleDepthRows, CAM_AERIAL.visibleDepthRows, t),
      playerOffsetFromCam: lerp25(CAM_STD.playerOffsetFromCam, CAM_AERIAL.playerOffsetFromCam, t),
      monolithProx: 0
    };
  }
  if (stage.cameraMonolith === 'festival' || stage.cameraMonolith === 'portal') {   // 'festival' (elrow/Tomorrowland): se acerca al escenario en las últimas 20 filas · 'portal' (Outworld Mothership): 16 filas, más suave
    let fp = 0;
    const PORTAL = stage.cameraMonolith === 'portal', fDist = PORTAL ? 16 : 20;
    if (gameMode === 'level' && !cameraIntro.active) { const raw = Math.max(0, Math.min(1, 1 - Math.max(0, player.visualY - GOAL_ROW) / fDist)); fp = raw * raw * (3 - 2 * raw); }
    if (PORTAL) fp *= 0.78;
    return {
      horizonYRatio: lerp25(Math.min(0.54, CAM_STD.horizonYRatio + fp * 0.14), CAM_AERIAL.horizonYRatio, t),
      groundYRatio: lerp25(Math.min(0.96, CAM_STD.groundYRatio + fp * 0.04), CAM_AERIAL.groundYRatio, t),
      nearHalfWidthRatio: lerp25(CAM_STD.nearHalfWidthRatio + fp * 0.09, CAM_AERIAL.nearHalfWidthRatio, t),
      farHalfWidthRatio: lerp25(CAM_STD.farHalfWidthRatio + fp * 0.04, CAM_AERIAL.farHalfWidthRatio, t),
      visibleDepthRows: lerp25(CAM_STD.visibleDepthRows, CAM_AERIAL.visibleDepthRows, t),
      playerOffsetFromCam: lerp25(Math.max(1.45, CAM_STD.playerOffsetFromCam - fp * 0.72), CAM_AERIAL.playerOffsetFromCam, t),
      monolithProx: 0
    };
  }
  const prox = getMonolithProximity();
  const dynHorizon = Math.min(0.68, CAM_STD.horizonYRatio + prox * 0.24);
  const dynGround = Math.min(0.98, CAM_STD.groundYRatio + prox * 0.06);
  const dynNearW = CAM_STD.nearHalfWidthRatio + prox * 0.14;
  const dynFarW = CAM_STD.farHalfWidthRatio + prox * 0.05;
  const dynOffset = Math.max(1.25, CAM_STD.playerOffsetFromCam - prox * 0.95);
  return {
    horizonYRatio: lerp25(dynHorizon, CAM_AERIAL.horizonYRatio, t),
    groundYRatio: lerp25(dynGround, CAM_AERIAL.groundYRatio, t),
    nearHalfWidthRatio: lerp25(dynNearW, CAM_AERIAL.nearHalfWidthRatio, t),
    farHalfWidthRatio: lerp25(dynFarW, CAM_AERIAL.farHalfWidthRatio, t),
    visibleDepthRows: lerp25(CAM_STD.visibleDepthRows, CAM_AERIAL.visibleDepthRows, t),
    playerOffsetFromCam: lerp25(dynOffset, CAM_AERIAL.playerOffsetFromCam, t),
    monolithProx: prox
  };
}

function drawAfterlifeMonolithVisuals(now, beat, scrBL, scrBR, scrTL, scrTR) {
  const scrW = scrBR.x - scrBL.x;
  const scrH = scrBL.y - scrTL.y;
  const cx = (scrBL.x + scrBR.x) * 0.5;
  const cy = (scrTL.y + scrBL.y) * 0.5;
  const t = now * 0.001;
  const isDrop = currentSongSection === 'drop' || currentSongSection === 'drop2';
  const isBreak = currentSongSection === 'break';

  ctx.save();
  // Recorte dentro del monolito LED gigante
  ctx.beginPath();
  ctx.moveTo(scrTL.x, scrTL.y);
  ctx.lineTo(scrTR.x, scrTR.y);
  ctx.lineTo(scrBR.x, scrBR.y);
  ctx.lineTo(scrBL.x, scrBL.y);
  ctx.closePath();
  ctx.clip();

  // 1. Fondo atmosférico profundo estilo Afterlife (eclipse + neblina azul/carmesí)
  const bg = ctx.createRadialGradient(cx, cy - scrH * 0.08, scrW * 0.04, cx, cy, scrH * 0.95);
  if (isDrop) {
    bg.addColorStop(0, `rgba(244, 63, 94, ${0.42 + beat * 0.25})`);
    bg.addColorStop(0.45, 'rgba(30, 12, 36, 0.92)');
    bg.addColorStop(1, '#020308');
  } else if (isBreak) {
    bg.addColorStop(0, `rgba(125, 211, 252, ${0.48 + beat * 0.2})`);
    bg.addColorStop(0.5, 'rgba(12, 24, 48, 0.92)');
    bg.addColorStop(1, '#020308');
  } else {
    bg.addColorStop(0, `rgba(125, 211, 252, ${0.28 + beat * 0.18})`);
    bg.addColorStop(0.55, 'rgba(10, 14, 28, 0.94)');
    bg.addColorStop(1, '#020308');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(scrTL.x, scrTL.y, scrW, scrH);

  // 2. Halo / Eclipse detrás del humanoide
  const haloR = Math.min(scrW, scrH) * (0.34 + beat * 0.045);
  const haloY = cy - scrH * 0.06;
  ctx.save();
  ctx.strokeStyle = isDrop ? '#f43f5e' : '#7dd3fc';
  ctx.shadowColor = isDrop ? '#f43f5e' : '#7dd3fc';
  ctx.shadowBlur = 18 + beat * 16;
  ctx.lineWidth = Math.max(1.5, scrW * 0.012);
  ctx.beginPath();
  ctx.arc(cx, haloY, haloR, 0, Math.PI * 2);
  ctx.stroke();

  // Anillo interior giratorio con marcas geométricas
  ctx.lineWidth = Math.max(1, scrW * 0.004);
  ctx.setLineDash([6, 8]);
  ctx.beginPath();
  ctx.arc(cx, haloY, haloR * 0.78, t * 0.6, t * 0.6 + Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // 3. Partículas ascendentes (almas / polvo estelar) dentro de la pantalla
  for (let i = 0; i < 24; i++) {
    const px = scrTL.x + ((i * 73 + Math.sin(t + i) * 18) % scrW);
    const py = scrBL.y - (((t * (28 + (i % 4) * 9) + i * 29) % scrH));
    const pr = Math.max(0.8, scrW * 0.004 * (0.6 + (i % 3) * 0.4));
    ctx.fillStyle = i % 3 === 0 ? '#f43f5e' : '#bae6fd';
    ctx.globalAlpha = 0.25 + 0.45 * Math.sin(t * 2 + i);
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 4. HUMANOIDE MONUMENTAL CENTRAL (Ícono clásico de Afterlife / Anyma)
  const figH = scrH * 0.84;
  const figBaseY = scrBL.y + scrH * 0.04;
  const breathe = Math.sin(t * 2.1) * (scrH * 0.015) - beat * (scrH * 0.018);
  const headY = figBaseY - figH * 0.78 + breathe;
  const neckY = headY + figH * 0.085;
  const shoulderY = neckY + figH * 0.045;
  const waistY = shoulderY + figH * 0.30;
  const hipY = waistY + figH * 0.10;
  const shoulderW = figH * 0.34;
  const waistW = figH * 0.15;

  // Resplandor corporal detrás de la silueta
  const bodyGlow = ctx.createRadialGradient(cx, shoulderY + figH * 0.14, figH * 0.04, cx, shoulderY + figH * 0.14, figH * 0.42);
  bodyGlow.addColorStop(0, isDrop ? 'rgba(244, 63, 94, 0.55)' : 'rgba(125, 211, 252, 0.5)');
  bodyGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = bodyGlow;
  ctx.fillRect(scrTL.x, scrTL.y, scrW, scrH);

  // [Colosal] la silueta se desvanece cuando el humanoide sale de la pantalla
  const _giantA0 = ctx.globalAlpha; ctx.globalAlpha = _giantA0 * Math.max(0, 1 - AfterlifeFX.out() * 6);
  // Silueta esculpida con luz de borde (Rim Light)
  const rimGrad = ctx.createLinearGradient(cx - shoulderW * 0.7, headY, cx + shoulderW * 0.7, figBaseY);
  rimGrad.addColorStop(0, isDrop ? '#fda4af' : '#e0f2fe');
  rimGrad.addColorStop(0.5, isDrop ? '#f43f5e' : '#38bdf8');
  rimGrad.addColorStop(1, '#090d16');

  ctx.fillStyle = '#070911';
  ctx.strokeStyle = rimGrad;
  ctx.lineWidth = Math.max(1.5, scrW * 0.008);

  // Torso y piernas monumentales
  ctx.beginPath();
  ctx.moveTo(cx - shoulderW * 0.5, shoulderY);
  ctx.quadraticCurveTo(cx, shoulderY - figH * 0.025, cx + shoulderW * 0.5, shoulderY);
  ctx.lineTo(cx + waistW * 0.55, waistY);
  ctx.lineTo(cx + waistW * 0.72, hipY);
  ctx.lineTo(cx + waistW * 0.85, figBaseY);
  ctx.lineTo(cx + waistW * 0.18, figBaseY);
  ctx.lineTo(cx, hipY + figH * 0.04);
  ctx.lineTo(cx - waistW * 0.18, figBaseY);
  ctx.lineTo(cx - waistW * 0.85, figBaseY);
  ctx.lineTo(cx - waistW * 0.72, hipY);
  ctx.lineTo(cx - waistW * 0.55, waistY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Brazos elevados en trance (gesto icónico alcanzando el cielo)
  const reachAngle = Math.sin(t * 1.4) * 0.12 + beat * 0.12;
  for (const side of [-1, 1]) {
    const sx = cx + side * shoulderW * 0.48;
    const sy = shoulderY + figH * 0.02;
    const ex = sx + side * figH * (0.16 + reachAngle * 0.3);
    const ey = sy - figH * (0.14 + reachAngle * 0.25);
    const hx = ex - side * figH * 0.05;
    const hy = ey - figH * (0.18 + beat * 0.03);

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(2.5, figH * 0.055);
    ctx.strokeStyle = '#070911';
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.lineTo(hx, hy);
    ctx.stroke();

    ctx.lineWidth = Math.max(1.2, scrW * 0.006);
    ctx.strokeStyle = rimGrad;
    ctx.stroke();

    // Destello de energía en las manos
    ctx.fillStyle = isDrop ? '#fda4af' : '#e0f2fe';
    ctx.beginPath();
    ctx.arc(hx, hy, Math.max(1.8, figH * (0.018 + beat * 0.01)), 0, Math.PI * 2);
    ctx.fill();
  }

  // Cabeza inclinada hacia arriba con ojos luminosos
  ctx.fillStyle = '#070911';
  ctx.strokeStyle = rimGrad;
  ctx.lineWidth = Math.max(1.4, scrW * 0.007);
  ctx.beginPath();
  ctx.ellipse(cx, headY, figH * 0.062, figH * 0.078, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Visor / ojos etéreos brillantes
  ctx.fillStyle = isDrop ? '#fff1f2' : '#ffffff';
  ctx.shadowColor = isDrop ? '#f43f5e' : '#7dd3fc';
  ctx.shadowBlur = 10;
  const eyeOff = figH * 0.022;
  ctx.fillRect(cx - eyeOff - figH * 0.014, headY - figH * 0.01, figH * 0.018, figH * 0.008);
  ctx.fillRect(cx + eyeOff - figH * 0.004, headY - figH * 0.01, figH * 0.018, figH * 0.008);
  ctx.shadowBlur = 0;
  ctx.globalAlpha = _giantA0;

  // 5. Haces de luz / escáner vertical sincronizados con el ritmo
  ctx.globalCompositeOperation = 'lighter';
  const scanY = scrTL.y + ((t * 0.35) % 1) * scrH;
  const scanGrad = ctx.createLinearGradient(0, scanY - 12, 0, scanY + 12);
  scanGrad.addColorStop(0, 'rgba(125, 211, 252, 0)');
  scanGrad.addColorStop(0.5, isDrop ? 'rgba(244, 63, 94, 0.35)' : 'rgba(125, 211, 252, 0.35)');
  scanGrad.addColorStop(1, 'rgba(125, 211, 252, 0)');
  ctx.fillStyle = scanGrad;
  ctx.fillRect(scrTL.x, scanY - 12, scrW, 24);

  // Haces que emanan del pecho del humanoide hacia el público
  const heartY = shoulderY + figH * 0.11;
  for (let b = -2; b <= 2; b++) {
    const spread = b * scrW * 0.18 + Math.sin(t * 1.8 + b) * scrW * 0.05;
    ctx.strokeStyle = isDrop ? 'rgba(244, 63, 94, 0.24)' : 'rgba(125, 211, 252, 0.22)';
    ctx.lineWidth = Math.max(1, scrW * 0.012 * (0.6 + beat * 0.6));
    ctx.beginPath();
    ctx.moveTo(cx, heartY);
    ctx.lineTo(cx + spread, scrBL.y);
    ctx.stroke();
  }

  const prox = getMonolithProximity();
  if (prox > 0.15) {
    ctx.save();
    ctx.globalAlpha = Math.min(0.32, (prox - 0.15) * 0.38);
    ctx.fillStyle = '#000000';
    const pitch = Math.max(3, Math.round(6 - prox * 2));
    for (let y = scrTL.y; y < scrBL.y; y += pitch) {
      ctx.fillRect(scrTL.x, y, scrW, 1);
    }
    for (let x = scrTL.x; x < scrTR.x; x += pitch) {
      ctx.fillRect(x, scrTL.y, 1, scrH);
    }
    ctx.restore();
  }

  const topFog = ctx.createLinearGradient(0, scrTL.y, 0, scrTL.y + scrH * 0.32);
  topFog.addColorStop(0, 'rgba(3, 4, 9, 0.94)');
  topFog.addColorStop(0.55, 'rgba(3, 4, 9, 0.45)');
  topFog.addColorStop(1, 'rgba(3, 4, 9, 0)');
  ctx.fillStyle = topFog;
  ctx.fillRect(scrTL.x, scrTL.y, scrW, scrH * 0.32);

  ctx.restore();
}

function renderAfterlifeArena(now) {
  const cfg = getActiveCamParams(), W = viewW, H = viewH, beat = pulseScale;
  const horizonY = H * cfg.horizonYRatio;
  const Q = (c, r, z = 0) => { const p = projectPoint(c, r, cameraRow); return { x: p.x, y: p.y - z * p.scale, scale: p.scale, t: p.t }; };
  const line = (a, b) => { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); };
  const poly = (pts) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); };

  const isDrop = currentSongSection === 'drop' || currentSongSection === 'drop2';
  const PAL = isDrop
    ? ['#f43f5e', '#7dd3fc', '#ffffff', '#fb7185', '#38bdf8']
    : ['#7dd3fc', '#bae6fd', '#f43f5e', '#a855f7', '#ffffff'];

  const minRow = Math.max(GOAL_ROW - 2, Math.floor(cameraRow - cfg.visibleDepthRows));
  const maxRow = Math.min(START_ROW + 2, Math.ceil(cameraRow + 2.2));
  const OUTER_L = -5.5, OUTER_R = COLS + 5.5;
  const SIDE_COL_L = -2.2, SIDE_COL_R = COLS + 2.2;
  const TOWER_Z = 340;
  const farRow = GOAL_ROW - 2.2, nearRow = maxRow + 1.5;

  // 1. Cielo nocturno abierto al aire libre (estrellas + aurora sutil del festival)
  const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY + H * 0.25);
  skyGrad.addColorStop(0, '#010206');
  skyGrad.addColorStop(0.55, '#050a18');
  skyGrad.addColorStop(1, isDrop ? '#18091a' : '#091529');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, W, H);

  // Estrellas titilantes en el cielo nocturno
  const t = now * 0.001;
  ctx.save();
  for (let i = 0; i < 65; i++) {
    const sx = ((i * 197.3) % W);
    const sy = ((i * 83.7) % Math.max(60, horizonY * 1.15));
    const sr = (i % 3 === 0) ? 1.5 : 0.9;
    const twinkle = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t * (1.2 + (i % 5) * 0.4) + i));
    ctx.fillStyle = i % 7 === 0 ? '#bae6fd' : '#ffffff';
    ctx.globalAlpha = twinkle;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Horizonte lejano del festival (siluetas de árboles/colinas nocturnas y torres de iluminación)
  ctx.save();
  ctx.fillStyle = '#03050b';
  ctx.beginPath();
  ctx.moveTo(0, horizonY + 18);
  for (let x = 0; x <= W + 40; x += 40) {
    const hillH = 8 + Math.sin(x * 0.012) * 7 + Math.cos(x * 0.031) * 5;
    ctx.lineTo(x, horizonY + 8 - hillH);
  }
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 2. Explanada lateral del festival (césped/tierra nocturna a ambos lados de la pista)
  for (const [c0, c1] of [[OUTER_L, 0], [COLS, OUTER_R]]) {
    poly([Q(c0, farRow, 0), Q(c1, farRow, 0), Q(c1, nearRow, 0), Q(c0, nearRow, 0)]);
    const groundGrad = ctx.createLinearGradient(0, horizonY, 0, H);
    groundGrad.addColorStop(0, '#04070e');
    groundGrad.addColorStop(1, '#080c16');
    ctx.fillStyle = groundGrad;
    ctx.fill();
  }

  // Torres de sonido / Delay Towers abiertas al aire libre (sin techo)
  const towerRows = [GOAL_ROW + 6, GOAL_ROW + 18, GOAL_ROW + 30];
  towerRows.forEach((tr, idx) => {
    for (const side of [-1, 1]) {
      const cT = side < 0 ? SIDE_COL_L : SIDE_COL_R;
      const pB = Q(cT, tr, 0);
      const pTop = Q(cT, tr, TOWER_Z);
      if (pB.scale < 0.16) continue;
      ctx.save();
      ctx.strokeStyle = '#141b2b';
      ctx.lineWidth = Math.max(1.5, 6 * pB.scale);
      line(pB, pTop);
      // Sub-columna truss
      const pB2 = Q(cT + side * 0.35, tr, 0);
      const pTop2 = Q(cT + side * 0.35, tr, TOWER_Z * 0.92);
      ctx.lineWidth = Math.max(1, 3.5 * pB.scale);
      line(pB2, pTop2);
      // Cajas Line-Array colgando en la torre
      const arrTop = Q(cT, tr, TOWER_Z * 0.78);
      const arrBot = Q(cT, tr, TOWER_Z * 0.48);
      ctx.strokeStyle = isDrop ? '#f43f5e' : '#7dd3fc';
      ctx.lineWidth = Math.max(2, 9 * pB.scale);
      line(arrTop, arrBot);
      // Baliza luminosa superior
      ctx.fillStyle = PAL[(idx + (side > 0 ? 1 : 0)) % PAL.length];
      ctx.beginPath();
      ctx.arc(pTop.x, pTop.y, Math.max(1.8, 4.5 * pB.scale * (0.8 + beat * 0.4)), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });

  // 3. Pista principal central con reflejos de las visuales gigantes
  const baseA = stage.floorA, baseB = stage.floorB;
  for (let r = minRow; r <= maxRow; r++) {
    for (let c = 0; c < COLS; c++) {
      const pTL = Q(c, r, 0), pTR = Q(c + 1, r, 0), pBR = Q(c + 1, r + 1, 0), pBL = Q(c, r + 1, 0);
      if (pBL.y < horizonY - 25 || pTL.y > H + 40) continue;
      const src = (r + c) % 2 === 0 ? baseA : baseB;
      const centerWear = 1 - Math.abs(c - (COLS - 1) / 2) / (COLS * 0.65);
      const glow = beat * (10 + centerWear * 14);
      const col = src.map((v, idx) => {
        const tint = isDrop && idx === 0 ? glow * 1.4 : (!isDrop && idx === 2 ? glow * 1.3 : glow * 0.6);
        return Math.min(255, Math.max(12, (16 + (v - 16) * 0.25 + tint) | 0));
      });
      poly([pTL, pTR, pBR, pBL]);
      ctx.fillStyle = r === GOAL_ROW
        ? `rgba(125, 211, 252, ${0.42 + beat * 0.28})`
        : `rgb(${col[0]}, ${col[1]}, ${col[2]})`;
      ctx.fill();
      ctx.strokeStyle = r === GOAL_ROW ? 'rgba(125, 211, 252, 0.95)' : 'rgba(125, 211, 252, 0.10)';
      ctx.lineWidth = Math.max(0.6, pBL.scale * 1.1);
      ctx.stroke();

      const sp = specialTiles.get(tileKey(c, r));
      if (sp) {
        ctx.fillStyle = sp.type === 'slippery' ? 'rgba(56, 189, 248, 0.36)' : 'rgba(163, 230, 53, 0.36)';
        ctx.fill();
      }
    }
    const stepsFromStart = START_ROW - r;
    if (stepsFromStart > 0 && stepsFromStart < LEVEL_STEPS && stepsFromStart % 10 === 0) {
      const pL = Q(0, r + 1, 0), pR = Q(COLS, r + 1, 0);
      ctx.save();
      ctx.strokeStyle = isDrop ? '#f43f5e' : '#7dd3fc';
      ctx.lineWidth = Math.max(1.2, pL.scale * 2.2);
      ctx.setLineDash([8, 5]);
      line(pL, pR);
      ctx.setLineDash([]);
      ctx.fillStyle = isDrop ? '#fda4af' : '#7dd3fc';
      ctx.font = `900 ${Math.max(8, Math.round(11 * pL.scale))}px system-ui`;
      ctx.textAlign = 'left';
      ctx.fillText(`▲ SECTOR ${stepsFromStart}m`, pL.x + 6 * pL.scale, pL.y - 3 * pL.scale);
      ctx.restore();
    }
  }

  // Vallas / líneas guía de luz separando el pasillo central de la multitud lateral
  ctx.save(); ctx.lineJoin = 'round'; ctx.strokeStyle = isDrop ? '#f43f5e' : '#7dd3fc';
  for (const [w, al] of [[9, 0.14], [4.5, 0.32], [1.6, 0.90]]) {
    ctx.globalAlpha = al * (0.8 + beat * 0.28); ctx.lineWidth = w * 0.8;
    for (const cc of [0, COLS]) {
      ctx.beginPath();
      for (let r = minRow; r <= maxRow + 1; r++) {
        const p = Q(cc, r, 0);
        r === minRow ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }
  }
  ctx.restore();

  // 4. Escenario Front Row al aire libre + MONOLITO GIGANTE AFTERLIFE (sin techo)
  {
    const sBack = GOAL_ROW - 2.0, sFront = GOAL_ROW, deckZ = 34;
    poly([Q(-1.6, sBack, deckZ), Q(COLS + 1.6, sBack, deckZ), Q(COLS + 1.6, sFront, deckZ), Q(-1.6, sFront, deckZ)]);
    ctx.fillStyle = '#0b0e17'; ctx.fill();
    poly([Q(-1.6, sFront, 0), Q(COLS + 1.6, sFront, 0), Q(COLS + 1.6, sFront, deckZ), Q(-1.6, sFront, deckZ)]);
    ctx.fillStyle = '#06080e'; ctx.fill();
    ctx.strokeStyle = isDrop ? '#f43f5e' : '#7dd3fc';
    ctx.lineWidth = Math.max(1.2, Q(0, sFront, 0).scale * 2.4);
    line(Q(-1.6, sFront, deckZ), Q(COLS + 1.6, sFront, deckZ));

    // Monolito LED central monumental recortado contra el cielo nocturno
    const prox = cfg.monolithProx || 0;
    const monolithTopZ = (440 + prox * 150) * 3.6;
    const scrBL = Q(0.45, sBack, deckZ + 6);
    const scrBR = Q(COLS - 0.45, sBack, deckZ + 6);
    const scrTL = Q(0.45, sBack, monolithTopZ);
    const scrTR = Q(COLS - 0.45, sBack, monolithTopZ);
    poly([scrTL, scrTR, scrBR, scrBL]);
    ctx.fillStyle = '#030408';
    ctx.fill();
    ctx.strokeStyle = isDrop ? '#f43f5e' : '#7dd3fc';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Renderizar humanoide monumental y efectos visuales Afterlife dentro del monolito
    drawAfterlifeMonolithVisuals(now, beat, scrBL, scrBR, scrTL, scrTR);

    // Alas LED laterales del escenario al aire libre
    for (const [cA, cB] of [[-1.55, 0.25], [COLS - 0.25, COLS + 1.55]]) {
      const wBL = Q(cA, sBack + 0.15, deckZ + 12);
      const wBR = Q(cB, sBack + 0.15, deckZ + 12);
      const wTL = Q(cA, sBack + 0.15, 295);
      const wTR = Q(cB, sBack + 0.15, 295);
      poly([wTL, wTR, wBR, wBL]);
      ctx.fillStyle = '#04060d';
      ctx.fill();
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.save();
      ctx.beginPath(); poly([wTL, wTR, wBR, wBL]); ctx.clip();
      const ww = wBR.x - wBL.x, wh = wBL.y - wTL.y;
      ctx.fillStyle = isDrop ? '#f43f5e' : '#7dd3fc';
      for (let k = 0; k < 5; k++) {
        const bh = wh * (0.25 + 0.65 * Math.abs(Math.sin(now * 0.004 + k + cA))) * (0.6 + beat * 0.4);
        ctx.globalAlpha = 0.45;
        ctx.fillRect(wBL.x + ww * (k + 0.15) / 5, wBL.y - bh, (ww / 5) * 0.65, bh);
      }
      ctx.restore();
    }

    // Cabina DJ minimalista iluminada frente al monolito
    const djL = Q(COLS * 0.35, sBack + 0.9, deckZ), djR = Q(COLS * 0.65, sBack + 0.9, deckZ);
    const djTL = Q(COLS * 0.35, sBack + 0.9, deckZ + 30), djTR = Q(COLS * 0.65, sBack + 0.9, deckZ + 30);
    poly([djTL, djTR, djR, djL]);
    ctx.fillStyle = '#0d111c';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(1, 1.8 * djL.scale);
    ctx.stroke();

    const djMidX = (djTL.x + djTR.x) * 0.5;
    if (djL.scale > 0.22) {
      ctx.save();
      ctx.fillStyle = '#05070d';
      ctx.strokeStyle = isDrop ? '#f43f5e' : '#7dd3fc';
      ctx.lineWidth = Math.max(1, 1.4 * djL.scale);
      ctx.beginPath();
      ctx.arc(djMidX, djTL.y - 14 * djL.scale, 4.2 * djL.scale, 0, Math.PI * 2);
      ctx.moveTo(djMidX - 10 * djL.scale, djTL.y);
      ctx.quadraticCurveTo(djMidX, djTL.y - 10 * djL.scale, djMidX + 10 * djL.scale, djTL.y);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    if (djL.scale > 0.28) {
      ctx.fillStyle = '#ffffff';
      ctx.font = `900 ${Math.max(8, Math.round(10.5 * djL.scale))}px system-ui`;
      ctx.textAlign = 'center';
      ctx.fillText(`⚡ FRONT ROW • ${stage.name}`, djMidX, djTL.y - 22 * djL.scale);
    }
  }

  // 5. MULTITUD COMPLEMENTARIA A AMBOS LADOS (Efecto festival masivo al aire libre)
  const crowdColsLeft = [-4.4, -3.55, -2.75, -1.95, -1.18, -0.48];
  const crowdColsRight = [COLS + 0.48, COLS + 1.18, COLS + 1.95, COLS + 2.75, COLS + 3.55, COLS + 4.4];
  const allSideCols = [...crowdColsLeft, ...crowdColsRight];
  const crowdStartR = Math.max(GOAL_ROW, minRow);
  const crowdEndR = Math.min(START_ROW + 1, maxRow);
  const origCW = cellW, origCH = cellH;

  for (let r = crowdStartR; r <= crowdEndR; r++) {
    for (let idx = 0; idx < allSideCols.length; idx++) {
      const cBase = allSideCols[idx];
      const jitterC = Math.sin(r * 3.7 + idx * 2.1) * 0.22;
      const jitterR = Math.cos(r * 2.3 + idx * 1.7) * 0.24;
      const cc = cBase + jitterC;
      const rr = r + jitterR;
      const p = P(cc, rr);
      if (p.dz < -1.2 || p.dz > cfg.visibleDepthRows || p.y < horizonY - 10 || p.y > H + 30) continue;

      const hash = Math.abs(Math.sin(r * 12.9898 + idx * 78.233) * 43758.5453) | 0;
      const pal = NPC_PAL25[hash % NPC_PAL25.length];
      const accent = PAL[hash % PAL.length];
      const arch = NPC_ARCH25[hash % NPC_ARCH25.length];
      const jump = Math.abs(Math.sin(t * 5.2 + hash * 0.37)) * 3.2 + beat * 3.5;
      const sway = Math.sin(t * 3.4 + hash * 0.51) * 2.0;
      const pose = (beatCount + hash) % 4;
      const sc = ((viewW / COLS) * p.scale * 0.86) / 76;

      drawProportionedHuman25D(p.x, p.y, sc, {
        archetype: arch,
        palette: Object.assign({ accent }, pal),
        bounce: jump,
        sway,
        pose
      });

      // Detalles de festival en la multitud lateral: pulseras LED / glowsticks / teléfonos grabando
      if (p.scale > 0.24 && hash % 4 === 0) {
        ctx.save();
        ctx.fillStyle = accent;
        ctx.shadowColor = accent;
        ctx.shadowBlur = 8;
        const glowY = p.y - 58 * sc - jump * sc;
        const glowX = p.x + ((hash % 2 === 0 ? 1 : -1) * 9 * sc);
        if (hash % 8 === 0) {
          // Pantalla de teléfono grabando el escenario
          ctx.fillStyle = '#e0f2fe';
          ctx.fillRect(glowX - 2.2 * sc, glowY - 3.5 * sc, 4.4 * sc, 6.5 * sc);
        } else {
          // Glowstick / pulsera neón levantada
          ctx.beginPath();
          ctx.arc(glowX, glowY, Math.max(1.4, 2.4 * sc), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }
  }
  cellW = origCW;
  cellH = origCH;

  // 6. Haces láser abiertos disparados hacia el cielo nocturno desde el escenario
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const stageTopRow = GOAL_ROW - 1.8;
  for (let i = 0; i < 12; i++) {
    const src = Q(-1.2 + (i / 11) * (COLS + 2.4), stageTopRow, 190);
    const sweep = Math.sin(now * 0.00105 + i * 0.85);
    // Algunos láseres barriendo hacia la multitud y otros apuntando alto hacia el cielo abierto
    const isSkyBeam = i % 2 === 0;
    const dst = isSkyBeam
      ? { x: W * 0.5 + sweep * (W * 0.68) + (i - 5.5) * 45, y: -40 }
      : Q(COLS * 0.5 + sweep * (COLS * 1.15), GOAL_ROW + 3 + (i % 6) * 3.8, 0);
    const col = PAL[i % PAL.length];
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = 'round';
    ctx.globalAlpha = 0.14 + beat * 0.11; ctx.lineWidth = 12 * src.scale + 2.5; line(src, dst);
    ctx.globalAlpha = 0.54 + beat * 0.30; ctx.lineWidth = 2.0 * src.scale + 0.7; line(src, dst);
    if (!isSkyBeam) {
      ctx.globalAlpha = 0.34 + beat * 0.22;
      ctx.beginPath(); ctx.ellipse(dst.x, dst.y, 15 * dst.scale, 5.5 * dst.scale, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();

  // Neblina atmosférica nocturna en el horizonte
  const haze = ctx.createLinearGradient(0, horizonY - 12, 0, horizonY + H * 0.20);
  haze.addColorStop(0, 'rgba(5, 10, 22, 0.72)');
  haze.addColorStop(1, 'rgba(5, 10, 22, 0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, horizonY - 12, W, H * 0.20 + 12);
}

/* ===== EL COLOSO DE AFTERLIFE — mecánica del humanoide de la pantalla =====
   Ciclo (en beats): sale de la pantalla caminando (4) → estira el brazo y fija una zona (2)
   → zona bloqueada (1) → golpe con la mano abierta (2) → vuelve caminando a la pantalla (4) → pausa.
   Solo se activa cuando el jugador está a ≤ 24 filas del escenario. Daño con damagePlayer() del juego. */
const AfterlifeFX = lazyModule(function () {
  const BACK_ROW = GOAL_ROW - 2.0, FRONT_ROW = GOAL_ROW - 0.35, DECK_Z = 34, BASE_Z = DECK_Z + 6;
  const RAD_C = 1.45, RAD_R = 1.45;
  const fresh = () => ({ state: 'idle', beatTimer: 0, idleBeats: 2, out: 0, walk: 0, walkAmp: 0, reach: 0,
    targetCol: 3, targetRow: GOAL_ROW + 8, side: 1, rings: [], lastT: 0, pose: null });
  let G = fresh();
  const isDrop = () => currentSongSection === 'drop' || currentSongSection === 'drop2';
  const ease = (x) => x * x * (3 - 2 * x);
  const lerp = (a, b, k) => a + (b - a) * k;

  function beep(pitch = 1) {
    if (!audio.ctx) return;
    const t = audio.ctx.currentTime, o = audio.ctx.createOscillator(), g = audio.ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(620 * pitch, t);
    g.gain.setValueAtTime(0.07, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    o.connect(g); g.connect(audio.ctx.destination); o.start(t); o.stop(t + 0.1);
  }
  function slam() {
    if (!audio.ctx) return;
    const c = audio.ctx, t = c.currentTime;
    const sub = c.createOscillator(), sg = c.createGain();
    sub.type = 'sine'; sub.frequency.setValueAtTime(110, t); sub.frequency.exponentialRampToValueAtTime(28, t + 0.7);
    sg.gain.setValueAtTime(0.9, t); sg.gain.exponentialRampToValueAtTime(0.001, t + 0.75);
    sub.connect(sg); sg.connect(c.destination); sub.start(t); sub.stop(t + 0.78);
    const sh = c.createOscillator(), shg = c.createGain();
    sh.type = 'triangle'; sh.frequency.setValueAtTime(880, t); sh.frequency.exponentialRampToValueAtTime(330, t + 0.5);
    shg.gain.setValueAtTime(0.07, t); shg.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
    sh.connect(shg); shg.connect(c.destination); sh.start(t); sh.stop(t + 0.6);
  }

  function pickTarget() {
    G.targetCol = Math.max(1, Math.min(COLS - 2, player.col + (Math.random() < 0.5 ? 0 : (player.col < 3 ? 1 : -1))));
    G.targetRow = Math.max(GOAL_ROW + 2, Math.min(START_ROW, player.row - (Math.random() < 0.65 ? 1 : 0)));
    G.side = (G.targetCol + 0.5 >= COLS / 2) ? 1 : -1;
  }

  function onBeat() {
    if (cameraIntro.active) return;
    G.beatTimer++;
    if (G.state === 'idle') {
      if (G.beatTimer >= G.idleBeats && (player.row - GOAL_ROW) <= 24) {
        G.state = 'emerging'; G.beatTimer = 0; beep(0.8);
        showToast('🌌 THE GIANT STEPS OUT OF THE SCREEN...', '#7dd3fc');
      }
    } else if (G.state === 'emerging') {
      if (G.beatTimer >= 4) {
        G.state = 'tracking'; G.beatTimer = 0; pickTarget(); beep(1.0);
        showToast('🖐️ THE GIANT REACHES OUT — WATCH THE ZONE!', '#fbbf24');
      }
    } else if (G.state === 'tracking') {
      G.targetCol += Math.sign(player.col - G.targetCol) * (Math.random() < 0.6 ? 1 : 0);
      G.targetRow += Math.sign(player.row - G.targetRow) * (Math.random() < 0.6 ? 1 : 0);
      G.targetCol = Math.max(1, Math.min(COLS - 2, G.targetCol));
      G.targetRow = Math.max(GOAL_ROW + 2, Math.min(START_ROW, G.targetRow));
      G.side = (G.targetCol + 0.5 >= COLS / 2) ? 1 : -1;
      beep(1.25);
      if (G.beatTimer >= 2) {
        G.state = 'locked'; G.beatTimer = 0; beep(1.65);
        showToast('⚠️ ZONE LOCKED • GET OUT OF THE RED AREA!', '#f43f5e');
      }
    } else if (G.state === 'locked') {
      if (G.beatTimer >= 1) {
        G.state = 'slamming'; G.beatTimer = 0;
        screenShake = 18; pulseScale = 1.5; slam();
        G.rings.push({ col: G.targetCol, row: G.targetRow, r: 0.4, alpha: 1 });
        const dC = Math.abs(player.col - G.targetCol), dR = Math.abs(player.row - G.targetRow);
        if (dC <= RAD_C && dR <= RAD_R) {
          const pushR = Math.min(START_ROW, player.row + 2);
          if (!isCellBlockedByNpc(player.col, pushR)) player.row = pushR;
          damagePlayer('Colossus Slam');
        } else {
          const bonus = 150 * player.combo;
          stats.score += bonus;
          showToast(`⚡ PERFECT DODGE! +${bonus} PTS`, '#7dd3fc');
        }
      }
    } else if (G.state === 'slamming') {
      if (G.beatTimer >= 2) { G.state = 'returning'; G.beatTimer = 0; }
    } else if (G.state === 'returning') {
      if (G.beatTimer >= 4) { G.state = 'idle'; G.beatTimer = 0; G.idleBeats = 6; }
    }
  }

  function tick(now) {
    const dt = (G.lastT && !isPaused) ? Math.min(0.05, Math.max(0, (now - G.lastT) / 1000)) : 0;
    G.lastT = now;
    const beatS = Math.max(0.2, beatIntervalMs / 1000);
    const want = (G.state === 'idle' || G.state === 'returning') ? 0 : 1;
    const prev = G.out, step = dt / (4 * beatS);
    G.out = G.out < want ? Math.min(want, G.out + step) : Math.max(want, G.out - step);
    const moving = Math.abs(G.out - prev) > 1e-6;
    G.walkAmp += ((moving ? 1 : 0) - G.walkAmp) * Math.min(1, dt * 8);
    if (moving) G.walk += (dt / beatS) * Math.PI;
    const reachT = G.state === 'tracking' ? 0.45 : G.state === 'locked' ? 0.75 : G.state === 'slamming' ? 1 : 0;
    G.reach += (reachT - G.reach) * Math.min(1, (G.state === 'slamming' ? 0.38 : 0.12) * dt * 60);
    for (let i = G.rings.length - 1; i >= 0; i--) {
      const sr = G.rings[i]; sr.r += dt * 5.2; sr.alpha -= dt * 1.45;
      if (sr.alpha <= 0) G.rings.splice(i, 1);
    }
  }

  // Marco de la figura a una fila: coincide con la figura dentro de la pantalla cuando row = BACK_ROW
  function frame(row) {
    const p = projectPoint(COLS / 2, row, cameraRow);
    const pl = projectPoint(0.45, row, cameraRow), pr = projectPoint(COLS - 0.45, row, cameraRow);
    const topZ = (440 + getMonolithProximity() * 150) * 3.6;
    const scrH = (topZ - BASE_Z) * p.scale;
    return { cx: p.x, footY: p.y - BASE_Z * p.scale + scrH * 0.04, figH: scrH * 0.84, scrH, scrW: pr.x - pl.x, s: p.scale };
  }

  function drawTelemetry(now) {
    if (G.state !== 'tracking' && G.state !== 'locked' && G.state !== 'slamming') return;
    const tc = G.targetCol + 0.5, tr = G.targetRow + 0.5;
    const locked = G.state !== 'tracking';
    const col = locked ? '#f43f5e' : '#7dd3fc';
    const q = (c, r) => projectPoint(c, r, cameraRow);
    const p1 = q(tc - RAD_C, tr - RAD_R), p2 = q(tc + RAD_C, tr - RAD_R), p3 = q(tc + RAD_C, tr + RAD_R), p4 = q(tc - RAD_C, tr + RAD_R);
    const cp = q(tc, tr);
    ctx.save();
    ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.lineTo(p4.x, p4.y); ctx.closePath();
    const fl = locked ? 0.26 + Math.sin(now * 0.03) * 0.12 : 0.14;
    ctx.fillStyle = locked ? `rgba(244, 63, 94, ${fl})` : `rgba(125, 211, 252, ${fl})`; ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.5, 3 * cp.scale); ctx.setLineDash(locked ? [] : [10, 6]); ctx.stroke(); ctx.setLineDash([]);
    ctx.globalAlpha = 0.5;
    ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p3.x, p3.y); ctx.moveTo(p2.x, p2.y); ctx.lineTo(p4.x, p4.y); ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.ellipse(cp.x, cp.y, Math.max(12, (p2.x - p1.x) * 0.45), Math.max(6, (p4.y - p1.y) * 0.45), 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(1.2, 2.2 * cp.scale); ctx.stroke();
    const fs = Math.max(9, Math.round(12 * cp.scale)), hy = cp.y - 48 * cp.scale;
    const txt = G.state === 'tracking' ? '🎯 SCANNING...' : G.state === 'locked' ? '⚠️ LOCKED! EVADE NOW!' : '💥 IMPACT ZONE';
    ctx.font = `900 ${fs}px monospace`; ctx.textAlign = 'center';
    const tw = ctx.measureText(txt).width + 14;
    ctx.fillStyle = '#05070d'; ctx.fillRect(cp.x - tw / 2, hy - fs - 4, tw, fs + 8);
    ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.strokeRect(cp.x - tw / 2, hy - fs - 4, tw, fs + 8);
    ctx.fillStyle = col; ctx.fillText(txt, cp.x, hy);
    ctx.restore();
  }

  // Figura saliendo de la pantalla (mismo diseño que el humanoide del monolito, a escala del mundo)
  function drawBody(now) {
    tick(now);
    G.pose = null;
    if (G.out < 0.012) return;
    const beat = pulseScale, t = now * 0.001, drop = isDrop();
    const row = BACK_ROW + ease(G.out) * (FRONT_ROW - BACK_ROW);
    const fr = frame(row), figH = fr.figH, cx = fr.cx;
    const alpha = Math.min(1, G.out * 6);
    const breathe = Math.sin(t * 2.1) * (fr.scrH * 0.015) - beat * (fr.scrH * 0.018);
    const sw = Math.sin(G.walk) * G.walkAmp;
    const bob = Math.abs(sw) * figH * 0.012;
    const footY = fr.footY;
    const headY = footY - figH * 0.78 + breathe - bob;
    const neckY = headY + figH * 0.085, shoulderY = neckY + figH * 0.045;
    const waistY = shoulderY + figH * 0.30, hipY = waistY + figH * 0.10;
    const shoulderW = figH * 0.34, waistW = figH * 0.15;
    const rim = ctx.createLinearGradient(cx - shoulderW * 0.7, headY, cx + shoulderW * 0.7, footY);
    rim.addColorStop(0, drop ? '#fda4af' : '#e0f2fe'); rim.addColorStop(0.5, drop ? '#f43f5e' : '#38bdf8'); rim.addColorStop(1, '#090d16');
    G.pose = { cx, headY, shoulderY, waistY, hipY, shoulderW, waistW, figH, fr, rim, alpha, row };

    ctx.save();
    ctx.globalAlpha = alpha;
    // sombra en el escenario + resplandor
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.beginPath(); ctx.ellipse(cx, footY + figH * 0.005, waistW * 1.7, waistW * 0.42, 0, 0, Math.PI * 2); ctx.fill();
    const glow = ctx.createRadialGradient(cx, shoulderY + figH * 0.14, figH * 0.04, cx, shoulderY + figH * 0.14, figH * 0.42);
    glow.addColorStop(0, drop ? 'rgba(244, 63, 94, 0.4)' : 'rgba(125, 211, 252, 0.38)'); glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow; ctx.fillRect(cx - figH * 0.5, headY - figH * 0.15, figH, figH);

    ctx.fillStyle = '#070911'; ctx.strokeStyle = rim; ctx.lineWidth = Math.max(1.5, fr.scrW * 0.008);
    const fR = { dx: sw * waistW * 0.55, up: Math.max(0, sw) * figH * 0.035 };
    const fL = { dx: -sw * waistW * 0.55, up: Math.max(0, -sw) * figH * 0.035 };
    ctx.beginPath();
    ctx.moveTo(cx - shoulderW * 0.5, shoulderY);
    ctx.quadraticCurveTo(cx, shoulderY - figH * 0.025, cx + shoulderW * 0.5, shoulderY);
    ctx.lineTo(cx + waistW * 0.55, waistY);
    ctx.lineTo(cx + waistW * 0.72, hipY);
    ctx.lineTo(cx + waistW * 0.85 + fR.dx, footY - fR.up);
    ctx.lineTo(cx + waistW * 0.18 + fR.dx * 0.6, footY - fR.up);
    ctx.lineTo(cx, hipY + figH * 0.04);
    ctx.lineTo(cx - waistW * 0.18 + fL.dx * 0.6, footY - fL.up);
    ctx.lineTo(cx - waistW * 0.85 + fL.dx, footY - fL.up);
    ctx.lineTo(cx - waistW * 0.72, hipY);
    ctx.lineTo(cx - waistW * 0.55, waistY);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // brazo libre (el que no se estira): mismo gesto elevado del monolito
    const ra = Math.sin(t * 1.4) * 0.12 + beat * 0.12, side = -G.side;
    const sx = cx + side * shoulderW * 0.48, sy = shoulderY + figH * 0.02;
    const ex = sx + side * figH * (0.16 + ra * 0.3), ey = sy - figH * (0.14 + ra * 0.25);
    const hx = ex - side * figH * 0.05, hy = ey - figH * (0.18 + beat * 0.03);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(2.5, figH * 0.055); ctx.strokeStyle = '#070911';
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.lineWidth = Math.max(1.2, fr.scrW * 0.006); ctx.strokeStyle = rim; ctx.stroke();
    ctx.fillStyle = drop ? '#fda4af' : '#e0f2fe';
    ctx.beginPath(); ctx.arc(hx, hy, Math.max(1.8, figH * (0.018 + beat * 0.01)), 0, Math.PI * 2); ctx.fill();

    // cabeza + ojos
    ctx.fillStyle = '#070911'; ctx.strokeStyle = rim; ctx.lineWidth = Math.max(1.4, fr.scrW * 0.007);
    ctx.beginPath(); ctx.ellipse(cx, headY, figH * 0.062, figH * 0.078, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = drop ? '#fff1f2' : '#ffffff'; ctx.shadowColor = drop ? '#f43f5e' : '#7dd3fc'; ctx.shadowBlur = 10;
    const eo = figH * 0.022;
    ctx.fillRect(cx - eo - figH * 0.014, headY - figH * 0.01, figH * 0.018, figH * 0.008);
    ctx.fillRect(cx + eo - figH * 0.004, headY - figH * 0.01, figH * 0.018, figH * 0.008);
    ctx.restore();

    drawTelemetry(now);
  }

  // Brazo que se estira hacia la zona marcada + mano abierta + ondas de impacto
  function drawFront(now) {
    const P0 = G.pose;
    if (P0) {
      const beat = pulseScale, t = now * 0.001, drop = isDrop(), side = G.side, figH = P0.figH;
      const k = ease(Math.max(0, Math.min(1, G.reach)));
      const sx = P0.cx + side * P0.shoulderW * 0.48, sy = P0.shoulderY + figH * 0.02;
      const ra = Math.sin(t * 1.4) * 0.12 + beat * 0.12;
      const ex0 = sx + side * figH * (0.16 + ra * 0.3), ey0 = sy - figH * (0.14 + ra * 0.25);
      const hx0 = ex0 - side * figH * 0.05, hy0 = ey0 - figH * (0.18 + beat * 0.03);
      const handZ = G.state === 'slamming' ? 14 : G.state === 'locked' ? 120 : 240;
      const tp = projectPoint(G.targetCol + 0.5, G.targetRow + 0.5, cameraRow);
      const hxT = tp.x, hyT = tp.y - handZ * tp.scale;
      const hx = lerp(hx0, hxT, k), hy = lerp(hy0, hyT, k);
      const ex = lerp(ex0, (sx + hxT) / 2 + side * figH * 0.07, k), ey = lerp(ey0, (sy + hyT) / 2 - figH * 0.07, k);
      const hs = Math.max(0.7, Math.min(3.2, tp.scale / P0.fr.s));
      const baseW = Math.max(2.5, figH * 0.055);
      ctx.save();
      ctx.globalAlpha = P0.alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if (k > 0.3) { // sombra de la mano sobre la pista
        ctx.fillStyle = `rgba(0,0,0,${0.5 * k})`;
        ctx.beginPath(); ctx.ellipse(tp.x, tp.y, figH * 0.05 * hs, figH * 0.018 * hs, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = '#070911';
      ctx.lineWidth = baseW * lerp(1, 1.15, k);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.lineWidth = baseW * lerp(1, Math.min(2.2, hs * 0.9), k);
      ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
      ctx.strokeStyle = P0.rim; ctx.lineWidth = Math.max(1.2, P0.fr.scrW * 0.006 * lerp(1, hs, k));
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
      // mano: destello al inicio, palma abierta al estirarse
      const hr = figH * lerp(0.018 + beat * 0.01, 0.05, k) * lerp(1, hs, k);
      const col = (G.state === 'locked' || G.state === 'slamming') ? '#f43f5e' : (drop ? '#fda4af' : '#e0f2fe');
      if (k > 0.25) {
        ctx.shadowColor = col; ctx.shadowBlur = 18 * k;
        ctx.fillStyle = '#070911'; ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.5, hr * 0.12);
        ctx.beginPath(); ctx.ellipse(hx, hy, hr, hr * 0.78, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.lineWidth = Math.max(1.2, hr * 0.14);
        for (let f = -2; f <= 2; f++) {
          const a = Math.PI / 2 + f * 0.32;
          ctx.beginPath(); ctx.moveTo(hx + Math.cos(a) * hr * 0.6, hy + Math.sin(a) * hr * 0.5);
          ctx.lineTo(hx + Math.cos(a) * hr * 1.5, hy + Math.sin(a) * hr * 1.1); ctx.stroke();
        }
        ctx.shadowBlur = 0;
      } else {
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(hx, hy, Math.max(1.8, hr), 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    for (const sr of G.rings) {
      const cP = projectPoint(sr.col + 0.5, sr.row + 0.5, cameraRow), eP = projectPoint(sr.col + 0.5 + sr.r, sr.row + 0.5, cameraRow);
      const rx = Math.abs(eP.x - cP.x);
      ctx.save(); ctx.globalAlpha = sr.alpha; ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = Math.max(2, 5 * cP.scale);
      ctx.beginPath(); ctx.ellipse(cP.x, cP.y, rx, rx * 0.42, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
    // Resplandor ("bloom") al acercarse al monolito
    const bloomProx = getMonolithProximity();
    if (bloomProx > 0.05) {
      const drop = isDrop();
      const bg = ctx.createRadialGradient(viewW * 0.5, viewH * 0.18, 20, viewW * 0.5, viewH * 0.65, viewH * 0.85);
      const a = (0.14 + pulseScale * 0.10) * bloomProx;
      bg.addColorStop(0, drop ? `rgba(244, 63, 94, ${a})` : `rgba(125, 211, 252, ${a})`); bg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = bg; ctx.fillRect(0, 0, viewW, viewH); ctx.restore();
    }
  }
  return { out: () => G.out, onBeat, drawBody, drawFront, reset: () => { G = fresh(); } };
});


/* ===== MYSTERYLAND — TEMPLE OF THE MYSTIC FOREST (festival al atardecer) =====
   Traído de lvl_mysteryland_temple.html (ambientación y diseño sin cambios): cielo crepuscular, Gran Pirámide
   Mística, banderines, árboles y setas gigantes, láseres y fuegos artificiales.
   Jugador y NPC son los del juego principal; el barro del bosque = casillas resbalosas/pegajosas del juego.
   La cámara se acerca a la pirámide en las últimas 24 filas (ver getMonolithCamParams). */
const TempleFX = lazyModule(function () {
  let forestDecor = [], fireworks = [], lastT = 0, lastDrop = false;
  const isDrop = () => currentSongSection === 'drop' || currentSongSection === 'drop2';
  const raverPalette = ['#f43f8e', '#22d3ee', '#fbbf24', '#10b981', '#a855f7', '#fb7185'];
  const Q = (c, r, z = 0) => { const p = projectPoint(c, r, cameraRow); return { x: p.x, y: p.y - z * p.scale, scale: p.scale, dz: p.dz }; };
  const line = (a, b) => { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); };
  const poly = (pts) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); };

  function launchFireworksBurst(count = 5) {
    const colors = ['#fbbf24', '#f43f8e', '#22d3ee', '#10b981', '#a855f7'];
    for (let i = 0; i < count; i++) {
      const fx = viewW * (0.18 + Math.random() * 0.64);
      const fy = viewH * (0.08 + Math.random() * 0.24);
      const col = colors[i % colors.length];
      for (let p = 0; p < 26; p++) {
        const ang = (Math.PI * 2 * p) / 26 + Math.random() * 0.2;
        const spd = 45 + Math.random() * 95;
        fireworks.push({
          x: fx,
          y: fy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          color: col,
          life: 1.0
        });
      }
    }
  }

  function drawMysterylandMainstage(now, Q, line, poly) {
    const isDrop = currentSongSection === 'drop' || currentSongSection === 'drop2';
    const t = now * 0.001;
    const sBack = GOAL_ROW - 2.4;
    const sFront = GOAL_ROW;
    const deckZ = 34;

    // Plataforma principal del escenario
    poly([Q(-2.2, sBack, deckZ), Q(COLS + 2.2, sBack, deckZ), Q(COLS + 2.2, sFront, deckZ), Q(-2.2, sFront, deckZ)]);
    ctx.fillStyle = '#120826';
    ctx.fill();
    poly([Q(-2.2, sFront, 0), Q(COLS + 2.2, sFront, 0), Q(COLS + 2.2, sFront, deckZ), Q(-2.2, sFront, deckZ)]);
    ctx.fillStyle = '#090414';
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    line(Q(-2.2, sFront, deckZ), Q(COLS + 2.2, sFront, deckZ));

    // GRAN PIRÁMIDE MÍSTICA DE MYSTERYLAND (Escenario Central Icónico)
    const apex = Q(COLS * 0.5, sBack - 0.5, 420 + pulseScale * 24);
    const baseL = Q(-1.8, sBack, deckZ);
    const baseR = Q(COLS + 1.8, sBack, deckZ);

    // Aura solar / mandala detrás de la pirámide
    const haloR = Math.abs(baseR.x - baseL.x) * (0.44 + pulseScale * 0.05);
    const haloGrad = ctx.createRadialGradient(apex.x, apex.y + haloR * 0.35, 10, apex.x, apex.y + haloR * 0.35, haloR * 1.25);
    haloGrad.addColorStop(0, isDrop ? 'rgba(244, 63, 142, 0.65)' : 'rgba(251, 191, 36, 0.52)');
    haloGrad.addColorStop(0.55, 'rgba(168, 85, 247, 0.25)');
    haloGrad.addColorStop(1, 'rgba(5, 3, 13, 0)');
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(apex.x, apex.y + haloR * 0.35, haloR * 1.25, 0, Math.PI * 2);
    ctx.fill();

    // Anillo geométrico giratorio estilo Mysteryland
    ctx.save();
    ctx.strokeStyle = isDrop ? '#f43f8e' : '#fbbf24';
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.arc(apex.x, apex.y + haloR * 0.28, haloR * 0.72, t * 0.4, t * 0.4 + Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Cuerpo escalonado de la Pirámide
    const pyrGrad = ctx.createLinearGradient(apex.x, apex.y, apex.x, baseL.y);
    pyrGrad.addColorStop(0, isDrop ? '#f43f8e' : '#fbbf24');
    pyrGrad.addColorStop(0.35, '#3b0764');
    pyrGrad.addColorStop(1, '#0f0722');
    poly([apex, baseR, baseL]);
    ctx.fillStyle = pyrGrad;
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Niveles / terrazas luminosas de la pirámide
    for (let step = 1; step <= 5; step++) {
      const f = step / 6;
      const lx = apex.x + (baseL.x - apex.x) * f;
      const rx = apex.x + (baseR.x - apex.x) * f;
      const sy = apex.y + (baseL.y - apex.y) * f;
      ctx.strokeStyle = (step % 2 === 0) ? '#22d3ee' : '#f43f8e';
      ctx.lineWidth = Math.max(1, 2.2 * (1 - f * 0.4));
      ctx.beginPath();
      ctx.moveTo(lx, sy);
      ctx.lineTo(rx, sy);
      ctx.stroke();
    }

    // Ojo Místico / Cristal en la cúspide de la pirámide
    const eyeY = apex.y + (baseL.y - apex.y) * 0.26;
    const eyeW = Math.abs(baseR.x - baseL.x) * 0.13;
    ctx.save();
    ctx.fillStyle = '#090414';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(apex.x - eyeW, eyeY);
    ctx.quadraticCurveTo(apex.x, eyeY - eyeW * 0.65, apex.x + eyeW, eyeY);
    ctx.quadraticCurveTo(apex.x, eyeY + eyeW * 0.65, apex.x - eyeW, eyeY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDrop ? '#f43f8e' : '#22d3ee';
    ctx.shadowColor = isDrop ? '#f43f8e' : '#22d3ee';
    ctx.shadowBlur = 14 + pulseScale * 12;
    ctx.beginPath();
    ctx.arc(apex.x, eyeY, eyeW * (0.28 + pulseScale * 0.08), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Alas laterales en forma de templos/setas luminosas
    for (const side of [-1, 1]) {
      const cA = side < 0 ? -2.4 : COLS + 0.6;
      const cB = side < 0 ? -0.6 : COLS + 2.4;
      const wBL = Q(cA, sBack + 0.2, deckZ);
      const wBR = Q(cB, sBack + 0.2, deckZ);
      const wTL = Q(cA, sBack + 0.2, 220);
      const wTR = Q(cB, sBack + 0.2, 220);
      poly([wTL, wTR, wBR, wBL]);
      ctx.fillStyle = '#160930';
      ctx.fill();
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // Cabina DJ dorada frente a la pirámide
    const djL = Q(COLS * 0.34, sBack + 1.0, deckZ);
    const djR = Q(COLS * 0.66, sBack + 1.0, deckZ);
    const djTL = Q(COLS * 0.34, sBack + 1.0, deckZ + 28);
    const djTR = Q(COLS * 0.66, sBack + 1.0, deckZ + 28);
    poly([djTL, djTR, djR, djL]);
    ctx.fillStyle = '#1e1038';
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.stroke();

    if (djTL.scale > 0.26) {
      ctx.fillStyle = '#fde68a';
      ctx.font = `900 ${Math.max(8, Math.round(11 * djTL.scale))}px Inter, system-ui`;
      ctx.textAlign = 'center';
      ctx.fillText('🔺 MYSTERYLAND MAINSTAGE • FRONT ROW 🔺', (djTL.x + djTR.x) * 0.5, djTL.y - 12 * djTL.scale);
    }
  }

  function reset() {
    forestDecor = []; fireworks = []; lastT = 0; lastDrop = false;
    const raverPalette = ['#f43f8e', '#22d3ee', '#fbbf24', '#10b981', '#a855f7', '#fb7185'];
    // Decoración lateral del Bosque Encantado (árboles gigantes y setas bioluminiscentes)
    for (let r = GOAL_ROW - 1; r <= START_ROW + 2; r += 2) {
      for (const side of [-1, 1]) {
        const baseCol = side < 0 ? -1.4 - (r % 3) * 0.65 : COLS + 1.4 + (r % 3) * 0.65;
        forestDecor.push({
          col: baseCol,
          row: r,
          side,
          type: (r + (side > 0 ? 1 : 0)) % 3 === 0 ? 'giant_mushroom' : 'mystic_tree',
          color: raverPalette[(r + (side > 0 ? 2 : 0)) % raverPalette.length],
          heightScale: 0.85 + ((r * 7) % 5) * 0.12
        });
      }
    }
  }

  function drawBackground(now) {
    const cfg = getActiveCamParams();
    const horizonY = viewH * cfg.horizonYRatio;
    const t = now * 0.001;
    const isDropNow = isDrop();
    if (isDropNow && !lastDrop && lastT) launchFireworksBurst(7);   // fuegos al entrar al drop
    lastDrop = isDropNow;
    // 1. Cielo Crepuscular Encantado (Violeta, Magenta y Estrellas)
    const sky = ctx.createLinearGradient(0, 0, 0, viewH * 0.55);
    sky.addColorStop(0, '#04020a');
    sky.addColorStop(0.5, isDropNow ? '#2a0836' : '#130729');
    sky.addColorStop(1, '#1e0b3b');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, viewW, viewH);

    // Estrellas y luciérnagas mágicas en el cielo
    for (let i = 0; i < 65; i++) {
      const sx = (i * 193.7) % viewW;
      const sy = (i * 79.3) % (viewH * 0.42);
      const alpha = 0.25 + 0.65 * Math.sin(t * 1.8 + i);
      ctx.fillStyle = i % 4 === 0 ? '#fbbf24' : (i % 3 === 0 ? '#22d3ee' : '#f5d0fe');
      ctx.globalAlpha = Math.max(0.1, alpha);
      ctx.beginPath();
      ctx.arc(sx, sy, i % 5 === 0 ? 1.8 : 1.0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Siluetas de colinas y bosque lejano
    ctx.fillStyle = '#070312';
    ctx.beginPath();
    ctx.moveTo(0, horizonY + viewH * 0.17);
    for (let x = 0; x <= viewW + 40; x += 35) {
      const h = 14 + Math.sin(x * 0.015) * 10 + Math.cos(x * 0.04) * 6;
      ctx.lineTo(x, horizonY + viewH * 0.06 - h);
    }
    ctx.lineTo(viewW, viewH);
    ctx.lineTo(0, viewH);
    ctx.closePath();
    ctx.fill();

    // 2. Suelo del Bosque Lateral y Pista Central
    const minRow = Math.max(GOAL_ROW - 2, Math.floor(cameraRow - cfg.visibleDepthRows));
    const maxRow = Math.min(START_ROW + 2, Math.ceil(cameraRow + 2.5));

    // Pradera encantada lateral
    poly([Q(-7, minRow, 0), Q(COLS + 7, minRow, 0), Q(COLS + 7, maxRow, 0), Q(-7, maxRow, 0)]);
    ctx.fillStyle = '#080514';
    ctx.fill();

    // Casillas de la pista central
    for (let r = minRow; r <= maxRow; r++) {
      for (let c = 0; c < COLS; c++) {
        const pTL = Q(c, r, 0), pTR = Q(c + 1, r, 0), pBR = Q(c + 1, r + 1, 0), pBL = Q(c, r + 1, 0);
        if (pTL.y > viewH + 40 || pBL.y < horizonY - 25) continue;

        const isAlt = (r + c) % 2 === 0;
        const beatGlow = pulseScale * 18;
        poly([pTL, pTR, pBR, pBL]);

        if (r === GOAL_ROW) {
          ctx.fillStyle = `rgba(251, 191, 36, ${0.48 + pulseScale * 0.25})`;
        } else if (specialTiles.has(tileKey(c, r))) {
          ctx.fillStyle = 'rgba(120, 53, 15, 0.72)';
        } else {
          const rCol = (isAlt ? 28 : 20) + (isDropNow ? beatGlow : beatGlow * 0.4);
          const gCol = (isAlt ? 16 : 12) + beatGlow * 0.2;
          const bCol = (isAlt ? 54 : 42) + (!isDropNow ? beatGlow : beatGlow * 0.5);
          ctx.fillStyle = `rgb(${rCol | 0}, ${gCol | 0}, ${bCol | 0})`;
        }
        ctx.fill();
        const _sp = specialTiles.get(tileKey(c, r)); // barro: resbaloso (celeste) / pegajoso (verde)
        if (_sp && r !== GOAL_ROW) { ctx.fillStyle = _sp.type === 'slippery' ? 'rgba(56, 189, 248, 0.20)' : 'rgba(163, 230, 53, 0.20)'; ctx.fill(); }
        ctx.strokeStyle = r === GOAL_ROW ? '#fbbf24' : 'rgba(244, 63, 142, 0.16)';
        ctx.lineWidth = Math.max(0.6, pBL.scale);
        ctx.stroke();

        // Marcador de distancia cada 15m
        const climbed = START_ROW - r;
        if (c === 0 && climbed > 0 && climbed < LEVEL_STEPS && climbed % 15 === 0) {
          ctx.save();
          ctx.fillStyle = '#fbbf24';
          ctx.font = `900 ${Math.max(8, Math.round(10 * pBL.scale))}px Inter, system-ui`;
          ctx.fillText(`▲ ${climbed}m`, pBL.x + 6 * pBL.scale, pBL.y - 3 * pBL.scale);
          ctx.restore();
        }
      }
    }

    // Líneas guía luminosas laterales de la pista
    ctx.save();
    ctx.strokeStyle = isDropNow ? '#f43f8e' : '#fbbf24';
    ctx.lineWidth = 2.4;
    for (const cc of [0, COLS]) {
      ctx.beginPath();
      for (let r = minRow; r <= maxRow + 1; r++) {
        const p = Q(cc, r, 0);
        r === minRow ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }
    ctx.restore();

    // 3. Escenario Principal (Gran Pirámide Mística)
    drawMysterylandMainstage(now, Q, line, poly);

    // 4. Banderines festivos cruzando sobre el público
    for (let r = GOAL_ROW + 5; r <= START_ROW - 2; r += 10) {
      const pL = Q(-1.5, r, 155);
      const pR = Q(COLS + 1.5, r, 155);
      if (pL.scale < 0.2 || pL.y > viewH) continue;
      ctx.save();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
      ctx.lineWidth = 1.2 * pL.scale;
      ctx.beginPath();
      ctx.moveTo(pL.x, pL.y);
      ctx.quadraticCurveTo((pL.x + pR.x) * 0.5, pL.y + 24 * pL.scale, pR.x, pR.y);
      ctx.stroke();

      const flagColors = ['#f43f8e', '#fbbf24', '#22d3ee', '#10b981', '#a855f7'];
      for (let f = 1; f < 10; f++) {
        const u = f / 10;
        const fx = pL.x + (pR.x - pL.x) * u;
        const fy = pL.y + 4 * u * (1 - u) * 24 * pL.scale;
        ctx.fillStyle = flagColors[f % flagColors.length];
        ctx.beginPath();
        ctx.moveTo(fx - 4 * pL.scale, fy);
        ctx.lineTo(fx + 4 * pL.scale, fy);
        ctx.lineTo(fx, fy + 10 * pL.scale);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }


    // Árboles encantados, setas gigantes y decorado lateral
    const drawList = [];
    // Árboles encantados y setas gigantes laterales
    forestDecor.forEach(dec => {
      if (dec.row < minRow || dec.row > maxRow) return;
      drawList.push({
        row: dec.row,
        draw: () => {
          const p = Q(dec.col, dec.row + 0.5, 0);
          const cw = (viewW / COLS) * p.scale;
          ctx.save();
          if (dec.type === 'giant_mushroom') {
            // Tallo bioluminiscente
            ctx.fillStyle = '#f3e8ff';
            ctx.fillRect(p.x - cw * 0.14, p.y - cw * 1.1 * dec.heightScale, cw * 0.28, cw * 1.1 * dec.heightScale);
            // Sombrero brillante
            ctx.fillStyle = dec.color;
            ctx.shadowColor = dec.color;
            ctx.shadowBlur = 14 + pulseScale * 10;
            ctx.beginPath();
            ctx.ellipse(p.x, p.y - cw * 1.1 * dec.heightScale, cw * 0.68, cw * 0.36, 0, Math.PI, 0);
            ctx.fill();
          } else {
            // Árbol místico con copa violeta/esmeralda
            ctx.fillStyle = '#1e1024';
            ctx.fillRect(p.x - cw * 0.16, p.y - cw * 1.8 * dec.heightScale, cw * 0.32, cw * 1.8 * dec.heightScale);
            ctx.fillStyle = dec.color;
            ctx.globalAlpha = 0.85;
            ctx.beginPath();
            ctx.arc(p.x, p.y - cw * 1.85 * dec.heightScale, cw * 0.78, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      });
    });


    drawList.sort((a, b) => a.row - b.row);
    drawList.forEach(item => item.draw());
  }

  function drawFront(now) {
    const dt = (lastT && !isPaused) ? Math.min(0.05, Math.max(0, (now - lastT) / 1000)) : 0;
    lastT = now;
    const t = now * 0.001;
    const isDropNow = isDrop();
    for (let i = fireworks.length - 1; i >= 0; i--) {
      const fw = fireworks[i];
      fw.x += fw.vx * dt; fw.y += fw.vy * dt; fw.vy += 65 * dt; fw.life -= dt * 0.95;
      if (fw.life <= 0) fireworks.splice(i, 1);
    }
    fireworks.forEach(fw => {
      ctx.save(); ctx.fillStyle = fw.color; ctx.shadowColor = fw.color; ctx.shadowBlur = 10;
      ctx.globalAlpha = Math.max(0, fw.life); ctx.beginPath(); ctx.arc(fw.x, fw.y, 2.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    });
    // Láseres Volumétricos y Cabezas Móviles desde la Pirámide
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const laserColors = isDropNow ? ['#f43f8e', '#fbbf24', '#22d3ee', '#a855f7'] : ['#fbbf24', '#22d3ee', '#10b981'];
    for (let i = 0; i < 10; i++) {
      const src = Q(-1.5 + (i / 9) * (COLS + 3), GOAL_ROW - 2.2, 165);
      const sweep = Math.sin(t * 1.15 + i * 0.9);
      const skyBeam = i % 2 === 0;
      const dst = skyBeam
        ? { x: viewW * 0.5 + sweep * (viewW * 0.65), y: -30 }
        : Q(COLS * 0.5 + sweep * (COLS * 1.1), GOAL_ROW + 4 + (i % 5) * 4.5, 0);
      const col = laserColors[i % laserColors.length];
      ctx.strokeStyle = col;
      ctx.lineCap = 'round';
      ctx.globalAlpha = 0.14 + pulseScale * 0.12;
      ctx.lineWidth = 12 * src.scale + 2;
      line(src, dst);
      ctx.globalAlpha = 0.58 + pulseScale * 0.32;
      ctx.lineWidth = 2.2 * src.scale + 0.8;
      line(src, dst);
    }
    ctx.restore();


  }

  function onBeat() {
    if (beatCount % 8 === 0 && (isDrop() || player.row - GOAL_ROW < 15)) launchFireworksBurst(3);
  }
  return { reset, onBeat, drawBackground, drawFront };
});


registerStage('warehouse', () => ({ drawBackground: renderIndustrialWarehouse }));
registerStage('outworld', () => ({ drawBackground: renderOutworld, drawFront: renderOutworldFront }));
['cyclops', 'gorilla'].forEach(k => registerStage(k, () => ({
  drawBackground: (now) => SubFX.drawBackground(k, now), drawFront: (now) => SubFX.drawFront(k, now),
  onBeat: () => SubFX.onBeat(k), reset: () => SubFX.reset()
})));
registerStage('afterlife', () => ({
  drawBackground: (now) => { renderAfterlifeArena(now); AfterlifeFX.drawBody(now); },
  drawFront: (now) => AfterlifeFX.drawFront(now), onBeat: () => AfterlifeFX.onBeat(), reset: () => AfterlifeFX.reset()
}));
registerStage('temple', () => ({
  drawBackground: (now) => TempleFX.drawBackground(now), drawFront: (now) => TempleFX.drawFront(now),
  onBeat: () => TempleFX.onBeat(), reset: () => TempleFX.reset()
}));

/* ===== ESCENARIO: ERIC PRYDZ — HOLO ===== */
/* ===== ERIC PRYDZ — HOLO (Pryda Arena) =====
   Traído de gemini-code-1797241099799.html. Escenario con pantalla LED gigante, láseres, pórticos y pilares 3D,
   sólidos wireframe girando (icosaedros/cubos) y partículas.
   Mecánica: el humanoide holográfico sale de la pantalla, estira el brazo, toma una foto con un teléfono 3D
   (modelo con marco, botones, módulo de 3 cámaras, pantalla con foto) y lo gira para mostrarla.
   La animación del teléfono ocurre SOLO 4 veces por nivel (SLOTS = fracción del tiempo del nivel). Sin daño al jugador. */
registerStage('holo', function () {
  const BACK_ROW = GOAL_ROW - 2.0, FRONT_ROW = GOAL_ROW - 0.15, DECK_Z = 36, SCR_TOP = 345, HUM_H = 255;
  const SLOTS = [0.18, 0.40, 0.62, 0.82];                 // 4 apariciones: a qué fracción del tiempo del nivel toca cada una
  const CY = '#00f5ff', MG = '#ff007f', BL = '#3b82f6';
  const fresh = () => ({ state: 'idle', beat: 0, gap: 0, out: 0, reach: 0, walk: 0, walkAmp: 0, yaw: Math.PI, yawV: 0, yawT: Math.PI,
    pitch: 0, show: 0, card: 0, snap: 0, fired: 0, shots: 0, tcol: 3, trow: GOAL_ROW + 8, side: 1, photo: null, rings: [], lastT: 0, pose: null });
  let G = fresh(), motes = [], off = null, oc = null;
  const PHI = (1 + Math.sqrt(5)) / 2, TAU = Math.PI * 2;
  const mesh = (v, d) => { const e = []; for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) if (Math.abs(Math.hypot(v[i][0] - v[j][0], v[i][1] - v[j][1], v[i][2] - v[j][2]) - d) < 0.01) e.push([i, j]); return { v, e }; };
  const ICO = (() => { const v = []; [-1, 1].forEach(a => [-PHI, PHI].forEach(b => v.push([0, a, b], [a, b, 0], [b, 0, a]))); return mesh(v, 2); })();
  const CUBE = (() => { const v = []; for (let i = 0; i < 8; i++) v.push([(i & 1) * 2 - 1, ((i >> 1) & 1) * 2 - 1, ((i >> 2) & 1) * 2 - 1]); return mesh(v, 2); })();
  const isDrop = () => currentSongSection === 'drop' || currentSongSection === 'drop2';
  const ease = (x) => x * x * (3 - 2 * x), lerp = (a, b, k) => a + (b - a) * k, clamp01 = (x) => Math.max(0, Math.min(1, x));
  const Q = (c, r, z = 0) => { const p = projectPoint(c, r, cameraRow); return { x: p.x, y: p.y - z * p.scale, scale: p.scale, dz: p.dz }; };
  const line = (a, b) => { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); };
  const poly = (pts) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); };
  const spec = (t, b, beat) => 0.25 + 0.5 * Math.abs(Math.sin(t * 4 + b * 0.4)) + beat * 0.18;

  /* ---------- sonido ---------- */
  function sfx(kind) {
    if (!audio.ctx) return;
    const c = audio.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    if (kind === 'snap') {
      o.type = 'sine'; o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(36, t + 0.28);
      g.gain.setValueAtTime(0.6, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.32);
      [0, 0.065].forEach(d => { const k = c.createOscillator(), kg = c.createGain(); k.type = 'triangle'; k.frequency.setValueAtTime(1450, t + d); k.frequency.exponentialRampToValueAtTime(320, t + d + 0.035);
        kg.gain.setValueAtTime(0.22, t + d); kg.gain.exponentialRampToValueAtTime(0.001, t + d + 0.04); k.connect(kg); kg.connect(c.destination); k.start(t + d); k.stop(t + d + 0.05); });
    } else {
      const up = kind === 'rise';
      o.type = 'sawtooth'; o.frequency.setValueAtTime(up ? 180 : 700, t); o.frequency.exponentialRampToValueAtTime(up ? 1400 : 220, t + 0.9);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.5); g.gain.exponentialRampToValueAtTime(0.001, t + 1.0);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 1.05);
    }
  }

  /* ---------- sólidos wireframe 3D que giran sobre la pista ---------- */
  function wire(cc, rr, zz, R, M, ry, rx, col, lw) {
    const cyw = Math.cos(ry), syw = Math.sin(ry), cxw = Math.cos(rx), sxw = Math.sin(rx), zc = viewW * 0.134;
    const P = M.v.map(([x, y, z]) => { const X = x * cyw + z * syw; let Z = -x * syw + z * cyw; const Y = y * cxw - Z * sxw; Z = y * sxw + Z * cxw; return Q(cc + X * R / zc, rr + Z * R / (zc * 0.7), zz + Y * R); });
    ctx.strokeStyle = col; ctx.lineWidth = lw; M.e.forEach(([i, j]) => line(P[i], P[j]));
    ctx.fillStyle = '#ffffff'; P.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1, 2.2 * p.scale), 0, TAU); ctx.fill(); });
  }
  // prisma 3D (cara frontal, lateral hacia la pista y tapa)
  function prism(c0, r0, w, d, h, z0, col, a) {
    const f = [Q(c0, r0 + d, z0), Q(c0 + w, r0 + d, z0), Q(c0 + w, r0 + d, z0 + h), Q(c0, r0 + d, z0 + h)];
    const sc = c0 + w / 2 < COLS / 2 ? c0 + w : c0;
    const s = [Q(sc, r0, z0), Q(sc, r0 + d, z0), Q(sc, r0 + d, z0 + h), Q(sc, r0, z0 + h)];
    const tp = [Q(c0, r0, z0 + h), Q(c0 + w, r0, z0 + h), Q(c0 + w, r0 + d, z0 + h), Q(c0, r0 + d, z0 + h)];
    ctx.fillStyle = col; ctx.globalAlpha = a * 0.5; poly(s); ctx.fill(); ctx.globalAlpha = a * 0.8; poly(f); ctx.fill(); ctx.globalAlpha = a; poly(tp); ctx.fill(); ctx.globalAlpha = 1;
  }

  /* ---------- ESCENARIO ---------- */
  function arena(now, dt) {
    const cfg = getActiveCamParams(), hz = viewH * cfg.horizonYRatio, t = now * 0.001, beat = pulseScale, drop = isDrop(), W = viewW, H = viewH;
    const bg = ctx.createRadialGradient(W * 0.5, H * 0.25, 20, W * 0.5, H * 0.5, Math.max(W, H) * 0.9);
    bg.addColorStop(0, drop ? '#1a0a3a' : '#071736'); bg.addColorStop(0.45, '#030816'); bg.addColorStop(1, '#010206');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) { ctx.globalAlpha = 0.25 + 0.5 * Math.abs(Math.sin(t * 1.4 + i)); ctx.fillStyle = i % 3 ? '#9fe8ff' : '#ff9ad0'; ctx.fillRect((i * 211.3) % W, (i * 67.7) % (H * 0.3), 1.6, 1.6); }
    ctx.globalAlpha = 1;
    const minRow = Math.max(GOAL_ROW - 2, Math.floor(cameraRow - cfg.visibleDepthRows)), maxRow = Math.min(START_ROW + 2, Math.ceil(cameraRow + 2.5));
    const WL = -2.3, WR = COLS + 2.3, CZ = 365;
    // pórticos fijos
    for (let r = Math.floor(minRow / 5) * 5; r <= maxRow + 5; r += 5) {
      const fl = Q(WL, r, 0), tl = Q(WL, r, CZ), fr = Q(WR, r, 0), tr = Q(WR, r, CZ);
      if (fl.scale < 0.14) continue;
      ctx.strokeStyle = '#0d1930'; ctx.lineWidth = Math.max(1.8, 8 * fl.scale); line(fl, tl); line(fr, tr); line(tl, tr);
      ctx.strokeStyle = r % 10 === 0 ? `rgba(255,0,127,${0.28 + beat * 0.3})` : `rgba(0,245,255,${0.28 + beat * 0.3})`; ctx.lineWidth = Math.max(1.2, 2.5 * fl.scale);
      line(Q(WL + 0.2, r, CZ - 14), Q(WR - 0.2, r, CZ - 14));
    }
    // pasillo de aros holográficos que viajan hacia la pantalla
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let rr = maxRow - ((t * 3.2) % 6); rr > minRow; rr -= 6) {
      const fade = clamp01((rr - GOAL_ROW) / 6) * clamp01((maxRow - rr) / 3 + 0.3);
      const pts = [Q(WL + 0.5, rr, 0), Q(WL + 0.5, rr, CZ - 40), Q(WR - 0.5, rr, CZ - 40), Q(WR - 0.5, rr, 0)];
      ctx.strokeStyle = drop ? MG : CY; ctx.globalAlpha = (0.22 + beat * 0.35) * fade; ctx.lineWidth = Math.max(1.5, 5 * pts[0].scale); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke();
    }
    ctx.restore();
    // suelo
    const scanRow = minRow + ((t * 7) % Math.max(1, maxRow - minRow + 1));
    for (let r = minRow; r <= maxRow; r++) for (let c = 0; c < COLS; c++) {
      const a = Q(c, r), b = Q(c + 1, r), d = Q(c + 1, r + 1), e = Q(c, r + 1);
      if (a.y > viewH + 40 || e.y < hz - 25) continue;
      poly([a, b, d, e]); const chk = (r + c) % 2 === 0, gl = beat * 20, sc = Math.max(0, 1 - Math.abs(r - scanRow) / 1.6) * 38;
      if (r === GOAL_ROW) ctx.fillStyle = `rgba(0,245,255,${0.46 + beat * 0.32})`;
      else if (specialTiles.has(tileKey(c, r))) ctx.fillStyle = 'rgba(40,70,120,0.85)';
      else { const bs = chk ? 18 : 10; ctx.fillStyle = `rgb(${bs}, ${(bs + 9 + gl * 0.65 + sc) | 0}, ${(bs + 28 + gl + sc) | 0})`; }
      ctx.fill();
      const sp = specialTiles.get(tileKey(c, r)); if (sp && r !== GOAL_ROW) { ctx.fillStyle = sp.type === 'slippery' ? 'rgba(56,189,248,0.22)' : 'rgba(163,230,53,0.2)'; ctx.fill(); }
      ctx.strokeStyle = r === GOAL_ROW ? CY : 'rgba(0,245,255,0.16)'; ctx.lineWidth = Math.max(0.6, e.scale * 1.15); ctx.stroke();
      const cl = START_ROW - r;
      if (c === 0 && cl > 0 && cl < LEVEL_STEPS && cl % 10 === 0) { ctx.fillStyle = CY; ctx.font = `900 ${Math.max(8, Math.round(11 * e.scale))}px system-ui`; ctx.textAlign = 'left'; ctx.fillText(`▲ HOLO SECTOR ${cl}m`, e.x + 6 * e.scale, e.y - 4 * e.scale); }
    }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = CY; ctx.lineWidth = 3.5;
    for (const cc of [0, COLS]) { ctx.beginPath(); for (let r = minRow; r <= maxRow + 1; r++) { const p = Q(cc, r); r === minRow ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); } ctx.stroke(); }
    ctx.restore();
    // pilares LED 3D a los lados
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let r = Math.ceil(minRow / 4) * 4; r <= maxRow; r += 4) {
      if (r < GOAL_ROW + 1) continue;
      const h = 55 + 80 * (0.5 + 0.5 * Math.sin(t * 3 + r)) + beat * 45, col = (r / 4) % 2 ? CY : (drop ? MG : BL);
      prism(-1.15, r, 0.4, 0.4, h, 0, col, 0.55); prism(COLS + 0.75, r, 0.4, 0.4, h, 0, col, 0.55);
    }
    // sólidos wireframe flotando (icosaedros) y cubos giratorios a lo largo de la pista
    wire(1.0, GOAL_ROW + 2.2, 175, 46, ICO, t * 0.9, 0.5 + Math.sin(t) * 0.2, CY, 1.3);
    wire(COLS - 1.0, GOAL_ROW + 2.2, 175, 46, ICO, -t * 0.9, 0.5 + Math.cos(t) * 0.2, MG, 1.3);
    for (let r = Math.ceil(minRow / 7) * 7; r <= maxRow; r += 7) { if (r < GOAL_ROW + 4) continue; const sd = (r / 7) % 2 ? -1 : 1; wire(sd > 0 ? -0.55 : COLS + 0.55, r, 95 + 20 * Math.sin(t * 2 + r), 20, CUBE, t * 1.3 + r, t * 0.8, sd > 0 ? CY : MG, 1.1); }
    ctx.restore();
    // escenario + pantalla LED
    const sB = GOAL_ROW - 2.0, sF = GOAL_ROW, dz = DECK_Z;
    poly([Q(-1.4, sB, dz), Q(COLS + 1.4, sB, dz), Q(COLS + 1.4, sF, dz), Q(-1.4, sF, dz)]); ctx.fillStyle = '#071024'; ctx.fill();
    poly([Q(-1.4, sF, 0), Q(COLS + 1.4, sF, 0), Q(COLS + 1.4, sF, dz), Q(-1.4, sF, dz)]); ctx.fillStyle = '#030712'; ctx.fill();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = drop ? MG : CY; ctx.lineWidth = 3; ctx.globalAlpha = 0.6 + beat * 0.4; line(Q(-1.4, sF, dz), Q(COLS + 1.4, sF, dz)); ctx.restore();
    const sBL = Q(-0.6, sB, dz + 6), sBR = Q(COLS + 0.6, sB, dz + 6), sTL = Q(-0.6, sB, SCR_TOP), sTR = Q(COLS + 0.6, sB, SCR_TOP);
    const scx = (sBL.x + sBR.x) * 0.5, scy = (sTL.y + sBL.y) * 0.5, scW = sBR.x - sBL.x, scH = sBL.y - sTL.y;
    poly([sTL, sTR, sBR, sBL]);
    const sg = ctx.createRadialGradient(scx, scy, 10, scx, scy, scW * 0.8);
    sg.addColorStop(0, drop ? `rgba(255,0,127,${0.3 + beat * 0.22})` : `rgba(0,245,255,${0.28 + beat * 0.22})`); sg.addColorStop(0.5, 'rgba(18,42,102,0.78)'); sg.addColorStop(1, 'rgba(2,6,18,0.95)');
    ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = CY; ctx.lineWidth = 3; ctx.stroke();
    ctx.save(); poly([sTL, sTR, sBR, sBL]); ctx.clip();
    ctx.strokeStyle = 'rgba(0,245,255,0.22)'; ctx.lineWidth = 1;
    for (let gx = sTL.x; gx <= sTR.x; gx += scW / 14) line({ x: gx, y: sTL.y }, { x: gx, y: sBL.y });
    for (let gy = sTL.y; gy <= sBL.y; gy += scH / 9) line({ x: sTL.x, y: gy }, { x: sTR.x, y: gy });
    const bars = 24, bw = scW / bars;
    for (let b = 0; b < bars; b++) { const bh = spec(t, b, beat) * scH * 0.34; ctx.fillStyle = b % 2 ? 'rgba(255,0,127,0.32)' : 'rgba(0,245,255,0.35)'; ctx.fillRect(sBL.x + b * bw + 1, sBL.y - bh, bw - 2, bh); }
    const sr = Math.min(scW, scH) * (0.31 + beat * 0.05); ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.6;
    for (let rg = -2; rg <= 2; rg++) { const ry = scy + rg * sr * 0.34, rx = Math.sqrt(Math.max(0, sr * sr - (rg * sr * 0.34) ** 2)); ctx.beginPath(); ctx.ellipse(scx, ry, rx, rx * 0.28, 0, 0, TAU); ctx.stroke(); }
    for (let m = 0; m < 4; m++) { const an = t * 1.1 + m * Math.PI / 4; ctx.beginPath(); ctx.ellipse(scx, scy, Math.abs(Math.cos(an)) * sr, sr, 0, 0, TAU); ctx.stroke(); }
    ctx.save(); ctx.translate(scx, scy); ctx.rotate(Math.sin(t * 0.7) * 0.45); ctx.strokeStyle = MG; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(0, 0, sr * 1.48, sr * 0.38, 0, 0, TAU); ctx.stroke(); ctx.restore();
    ctx.fillStyle = '#fff'; ctx.font = `900 ${Math.max(11, Math.round(scW * 0.078))}px system-ui`; ctx.textAlign = 'center'; ctx.shadowColor = CY; ctx.shadowBlur = 18; ctx.fillText('ERIC PRYDZ • HOLO', scx, sTL.y + scH * 0.17); ctx.shadowBlur = 0;
    ctx.restore();
    // torres LED a los lados de la pantalla + cabina del DJ en 3D + truss superior
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 6; i++) { const h = 90 + 90 * spec(t, i * 3, beat) / 1.2; prism(-1.55, sB + 0.1, 0.5, 0.5, h, dz, i % 2 ? MG : CY, 0.5); prism(COLS + 1.05, sB + 0.1, 0.5, 0.5, h, dz, i % 2 ? CY : MG, 0.5); }
    ctx.restore();
    prism(COLS * 0.34, sB + 0.5, COLS * 0.32, 0.7, 30, dz, '#0b1a38', 1);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = CY; ctx.lineWidth = 2; ctx.globalAlpha = 0.7; line(Q(COLS * 0.34, sB + 1.2, dz + 30), Q(COLS * 0.66, sB + 1.2, dz + 30));
    [0.44, 0.56].forEach(k => { const p = Q(COLS * k, sB + 0.85, dz + 30), rad = Math.max(4, 22 * p.scale); ctx.beginPath(); ctx.ellipse(p.x, p.y, rad, rad * 0.35, 0, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.ellipse(p.x, p.y, rad * 0.5 * (0.6 + beat), rad * 0.18, t * 4, 0, TAU); ctx.stroke(); });
    ctx.strokeStyle = '#1b2c52'; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.lineWidth = Math.max(2, 9 * sTL.scale); line(Q(-1, sB, SCR_TOP + 18), Q(COLS + 1, sB, SCR_TOP + 18)); line(Q(-1, sB, SCR_TOP + 40), Q(COLS + 1, sB, SCR_TOP + 40));
    ctx.restore();
    // láseres
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const lc = [CY, BL, MG, '#38bdf8'];
    for (let i = 0; i < 20; i++) {
      const src = Q(-0.5 + (i / 19) * (COLS + 1), sB, SCR_TOP - 8), sw = Math.sin(t * 1.45 + i * 0.42);
      const dst = i % 2 === 0 ? { x: W * 0.5 + sw * W * 0.72, y: -30 } : Q(COLS * 0.5 + sw * COLS * 0.95, GOAL_ROW + 3 + (i % 6) * 4, 0);
      ctx.strokeStyle = lc[i % 4]; ctx.globalAlpha = 0.16 + beat * 0.15; ctx.lineWidth = 13 * src.scale + 2.5; line(src, dst);
      ctx.globalAlpha = 0.65 + beat * 0.35; ctx.lineWidth = 2.2 * src.scale + 0.8; line(src, dst);
    }
    ctx.restore();
    // partículas holográficas
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    motes.forEach(m => { m.z += m.s * dt * 40; if (m.z > 300) m.z = 10; const p = Q(m.c + Math.sin(t + m.ph) * 0.2, m.r, m.z); if (p.scale < 0.18) return; ctx.globalAlpha = 0.25 + 0.5 * Math.abs(Math.sin(t * 2 + m.ph)); ctx.fillStyle = m.col; ctx.beginPath(); ctx.arc(p.x, p.y, m.sz * p.scale + 0.6, 0, TAU); ctx.fill(); });
    ctx.restore();
  }

  /* ---------- MODELO 3D DEL TELÉFONO ---------- */
  const PW = 0.5, PH = 1.025, PD = 0.055, PR = 0.17;
  const OUT = (() => { const o = [], N = 6; [[PW - PR, -PH + PR, -Math.PI / 2], [PW - PR, PH - PR, 0], [-PW + PR, PH - PR, Math.PI / 2], [-PW + PR, -PH + PR, Math.PI]].forEach(([cx, cy, a0]) => { for (let i = 0; i <= N; i++) { const a = a0 + (i / N) * Math.PI / 2; o.push([cx + Math.cos(a) * PR, cy + Math.sin(a) * PR]); } }); return o; })();
  function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
  function phoneT(yaw, pitch, roll) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), cr = Math.cos(roll), sr = Math.sin(roll);
    return (x, y, z) => { let X = x * cr - y * sr, Y = x * sr + y * cr, Z = z; const Y2 = Y * cp - Z * sp; Z = Y * sp + Z * cp; Y = Y2; return { x: X * cy + Z * sy, y: Y, z: -X * sy + Z * cy }; };
  }
  function lensGlass(c, x, y, r) {
    let g = c.createRadialGradient(x - r * 0.2, y - r * 0.25, r * 0.1, x, y, r); g.addColorStop(0, '#d9e2f0'); g.addColorStop(0.7, '#7d8aa0'); g.addColorStop(1, '#2a3345');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    c.fillStyle = '#04070d'; c.beginPath(); c.arc(x, y, r * 0.8, 0, TAU); c.fill();
    g = c.createRadialGradient(x - r * 0.2, y - r * 0.25, 0.5, x, y, r * 0.62); g.addColorStop(0, '#2a78b8'); g.addColorStop(0.55, '#0a2a4a'); g.addColorStop(1, '#030912');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 0.62, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(123,231,255,0.55)'; c.lineWidth = 0.9; c.beginPath(); c.arc(x, y, r * 0.4, 0, TAU); c.stroke();
    c.strokeStyle = 'rgba(255,0,127,0.55)'; c.beginPath(); c.arc(x, y, r * 0.55, 0.4, 1.5); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.8)'; c.beginPath(); c.ellipse(x - r * 0.28, y - r * 0.3, r * 0.16, r * 0.1, -0.6, 0, TAU); c.fill();
  }
  // escena de la foto (unidades locales de 100 = alto de pantalla del teléfono)
  function photoScene(c, x, y, w, h, ph, now) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    const sk = c.createLinearGradient(0, y, 0, y + h); sk.addColorStop(0, '#04122b'); sk.addColorStop(0.55, '#0b2554'); sk.addColorStop(1, '#030814'); c.fillStyle = sk; c.fillRect(x, y, w, h);
    const lx = x + w * 0.5, ly = y + h * 0.2; c.lineWidth = 1.2;
    [[0.05, CY], [0.95, CY], [0.25, MG], [0.75, MG], [0.5, BL]].forEach(([f, col]) => { c.strokeStyle = col; c.globalAlpha = 0.7; c.beginPath(); c.moveTo(lx, ly); c.lineTo(x + w * f, y + h * 0.88); c.stroke(); });
    c.globalAlpha = 1;
    c.fillStyle = 'rgba(0,245,255,0.28)'; c.fillRect(x + w * 0.08, y + h * 0.12, w * 0.84, h * 0.2); c.strokeStyle = CY; c.lineWidth = 1; c.strokeRect(x + w * 0.08, y + h * 0.12, w * 0.84, h * 0.2);
    c.fillStyle = '#fff'; c.font = '800 7px system-ui'; c.textAlign = 'center'; c.fillText('ERIC PRYDZ • HOLO', lx, y + h * 0.235);
    const hy = y + h * 0.5; c.fillStyle = 'rgba(8,22,52,0.95)'; c.beginPath(); c.moveTo(x + w * 0.3, hy); c.lineTo(x + w * 0.7, hy); c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.closePath(); c.fill();
    ph.ppl.forEach(p => { const px = x + w * p.x, py = y + h * p.y, s = w * p.s; c.fillStyle = p.col; c.beginPath(); c.arc(px, py - s * 2.2, s * 0.62, 0, TAU); c.fill(); c.fillRect(px - s * 0.7, py - s * 1.6, s * 1.4, s * 1.9);
      if (p.up) { c.strokeStyle = p.col; c.lineWidth = s * 0.45; c.beginPath(); c.moveTo(px - s * 0.7, py - s * 1.3); c.lineTo(px - s * 1.2, py - s * 3.1); c.moveTo(px + s * 0.7, py - s * 1.3); c.lineTo(px + s * 1.2, py - s * 3.1); c.stroke(); } });
    const pl = ph.player, ps = w * 0.075; c.fillStyle = CY; c.shadowColor = CY; c.shadowBlur = 6; c.beginPath(); c.arc(x + w * pl.x, y + h * pl.y - ps * 2.2, ps * 0.62, 0, TAU); c.fill(); c.fillRect(x + w * pl.x - ps * 0.7, y + h * pl.y - ps * 1.6, ps * 1.4, ps * 1.9); c.shadowBlur = 0;
    if (ph.inFrame) { c.strokeStyle = '#fff'; c.lineWidth = 1; c.strokeRect(x + w * (pl.x - 0.16), y + h * (pl.y - 0.16), w * 0.32, h * 0.2); }
    const vg = c.createRadialGradient(x + w / 2, y + h / 2, w * 0.2, x + w / 2, y + h / 2, h * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)'); c.fillStyle = vg; c.fillRect(x, y, w, h);
    c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 5; c.strokeRect(x + 2.5, y + 2.5, w - 5, h - 5);
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x, y + h - 16, w, 16); c.fillStyle = '#04122b'; c.font = '800 6.5px monospace'; c.fillText(ph.id, x + w / 2, y + h - 6);
    c.restore();
  }
  // dibuja el teléfono 3D completo. o = { photo, glow, now }. Devuelve la posición de la lente.
  function drawPhone(c, ox, oy, S, yaw, pitch, roll, o) {
    const T = phoneT(yaw, pitch, roll), P = (v) => { const f = 1 / (1 - v.z * 0.16); return { x: ox + v.x * S * f, y: oy + v.y * S * f, z: v.z }; };
    const faces = [], now = o.now, tt = now * 0.001;
    const lightK = (n) => Math.max(0, -0.35 * n.x - 0.5 * n.y + 0.78 * n.z);
    for (let i = 0; i < OUT.length; i++) {
      const a = OUT[i], b = OUT[(i + 1) % OUT.length], ex = b[0] - a[0], ey = b[1] - a[1], L = Math.hypot(ex, ey) || 1, nr = T(ey / L, -ex / L, 0);
      if (nr.z <= 0) continue;
      const pts = [P(T(a[0], a[1], PD)), P(T(b[0], b[1], PD)), P(T(b[0], b[1], -PD)), P(T(a[0], a[1], -PD))];
      faces.push({ pts, z: (pts[0].z + pts[2].z) / 2, col: `hsl(205,14%,${22 + 58 * lightK(nr)}%)`, rim: nr.z < 0.35 });
    }
    const box = (x0, x1, y0, y1, z0, z1) => {
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, cz = (z0 + z1) / 2;
      [[[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]],
       [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]]].forEach(q => {
        const fx = (q[0][0] + q[2][0]) / 2 - cx, fy = (q[0][1] + q[2][1]) / 2 - cy, fz2 = (q[0][2] + q[2][2]) / 2 - cz;
        if (T(fx, fy, fz2).z <= 0) return;
        const pts = q.map(p => P(T(p[0], p[1], p[2]))); faces.push({ pts, z: (pts[0].z + pts[2].z) / 2, col: '#6c788c', rim: false });
      });
    };
    [[-PW - 0.022, -PW, -0.68, -0.6], [-PW - 0.022, -PW, -0.5, -0.28], [-PW - 0.022, -PW, -0.22, 0], [PW, PW + 0.022, -0.35, -0.05]].forEach(b => box(b[0], b[1], b[2], b[3], -0.026, 0.026));
    const fz = T(0, 0, 1).z, frontUp = fz > 0, plateZ = frontUp ? PD : -PD;
    c.save();
    if (o.glow) { c.shadowColor = CY; c.shadowBlur = 26; c.fillStyle = 'rgba(0,245,255,0.35)'; c.beginPath(); OUT.forEach((p, i) => { const q = P(T(p[0], p[1], 0)); i ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); }); c.closePath(); c.fill(); c.shadowBlur = 0; }
    faces.sort((a, b) => a.z - b.z).forEach(f => { c.beginPath(); f.pts.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.closePath(); c.fillStyle = f.col; c.fill(); c.strokeStyle = f.rim ? 'rgba(0,245,255,0.9)' : 'rgba(10,16,28,0.6)'; c.lineWidth = 1; c.stroke(); });
    c.beginPath(); OUT.forEach((p, i) => { const q = P(T(p[0], p[1], plateZ)); i ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); }); c.closePath();
    c.fillStyle = frontUp ? '#05070c' : '#0b1226'; c.fill(); c.strokeStyle = 'rgba(190,210,235,0.8)'; c.lineWidth = Math.max(1, S * 0.012); c.stroke();
    // plano local (unidades x100) de la cara visible
    const zz = plateZ + (frontUp ? 0.001 : -0.001), O = P(T(0, 0, zz)), U = P(T(1, 0, zz)), V = P(T(0, 1, zz));
    c.save(); c.transform((U.x - O.x) / 100, (U.y - O.y) / 100, (V.x - O.x) / 100, (V.y - O.y) / 100, O.x, O.y); if (!frontUp) c.scale(-1, 1);
    rr(c, -PW * 100, -PH * 100, PW * 200, PH * 200, PR * 100); c.clip();
    if (frontUp) {
      rr(c, -47.5, -100.5, 95, 201, 14); c.clip();
      if (o.photo) photoScene(c, -47.5, -100.5, 95, 201, o.photo, now);
      else {
        const g = c.createLinearGradient(0, -100, 0, 100); g.addColorStop(0, '#02122e'); g.addColorStop(0.6, '#1b0a45'); g.addColorStop(1, '#3b0a4d'); c.fillStyle = g; c.fillRect(-48, -101, 96, 202);
        c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '800 30px system-ui'; c.fillText('9:41', 0, -45); c.font = '700 6px system-ui'; c.fillStyle = CY; c.fillText('ERIC PRYDZ • HOLO', 0, -30);
        c.strokeStyle = CY; c.lineWidth = 1.2; c.beginPath(); c.ellipse(0, 20, 26, 26, 0, 0, TAU); c.stroke(); c.beginPath(); c.ellipse(0, 20, 26, 8 + 4 * Math.sin(tt * 3), tt, 0, TAU); c.stroke();
      }
      const sh = c.createLinearGradient(-50 + yaw * 25, -100, 50 + yaw * 25, 100); sh.addColorStop(0.3, 'rgba(255,255,255,0)'); sh.addColorStop(0.45, 'rgba(255,255,255,0.18)'); sh.addColorStop(0.6, 'rgba(255,255,255,0)'); c.fillStyle = sh; c.fillRect(-48, -101, 96, 202);
      c.fillStyle = '#000'; rr(c, -13, -97, 26, 7.5, 3.75); c.fill(); c.fillStyle = '#12306b'; c.beginPath(); c.arc(8, -93.2, 2.2, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.85)'; rr(c, -14, 94, 28, 2.4, 1.2); c.fill();
    } else {
      const g = c.createLinearGradient(-50, -100, 50, 100); g.addColorStop(0, '#0e3b5c'); g.addColorStop(0.5, '#1a1450'); g.addColorStop(1, '#4a0f55'); c.fillStyle = g; c.fillRect(-52, -104, 104, 208);
      const bs = ((tt * 0.35) % 1) * 260 - 130; const sh = c.createLinearGradient(bs - 30, -100, bs + 30, 100); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(0.5, 'rgba(255,255,255,0.2)'); sh.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = sh; c.fillRect(-52, -104, 104, 208);
      c.fillStyle = 'rgba(0,0,0,0.45)'; rr(c, -44, -86, 46, 46, 12); c.fill();                       // sombra del módulo
      const pg = c.createLinearGradient(-47, -92, -3, -46); pg.addColorStop(0, '#9aa6ba'); pg.addColorStop(1, '#4a566b'); c.fillStyle = pg; rr(c, -46, -94, 46, 46, 12); c.fill();
      c.fillStyle = '#0a0f1a'; rr(c, -43, -91, 40, 40, 9.5); c.fill();                              // plato del módulo (relieve)
      lensGlass(c, -33, -80, 9.5); lensGlass(c, -33, -59, 9.5); lensGlass(c, -12, -70, 9.5);
      c.fillStyle = o.flash ? '#fff' : '#fde68a'; c.shadowColor = '#fff'; c.shadowBlur = o.flash ? 14 : 2; c.beginPath(); c.arc(-11, -86, 3, 0, TAU); c.fill(); c.shadowBlur = 0;
      c.fillStyle = '#222b3d'; c.beginPath(); c.arc(-11, -54, 2.6, 0, TAU); c.fill();
      c.strokeStyle = CY; c.lineWidth = 1.6; c.shadowColor = CY; c.shadowBlur = 8; c.beginPath(); c.arc(0, 28, 15, 0, TAU); c.stroke(); c.beginPath(); c.arc(0, 28, 9, tt * 2, tt * 2 + 4); c.stroke(); c.shadowBlur = 0;
      c.fillStyle = 'rgba(255,255,255,0.85)'; c.font = '800 7px system-ui'; c.textAlign = 'center'; c.fillText('HOLO', 0, 62); c.font = '600 4.5px system-ui'; c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillText('PRYDA PRO • 128 BPM', 0, 94);
    }
    c.restore(); c.restore();
    const lp = P(T(0.33, -0.8, -PD - 0.03)); return { lens: lp, front: frontUp };
  }

  /* ---------- humanoide: partes ---------- */
  function cap(c, a, b, ra, rb, fill, rim) {
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    const pass = (e, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(a.x + nx * (ra + e), a.y + ny * (ra + e)); c.lineTo(b.x + nx * (rb + e), b.y + ny * (rb + e)); c.lineTo(b.x - nx * (rb + e), b.y - ny * (rb + e)); c.lineTo(a.x - nx * (ra + e), a.y - ny * (ra + e)); c.closePath(); c.fill();
      c.beginPath(); c.arc(a.x, a.y, ra + e, 0, TAU); c.fill(); c.beginPath(); c.arc(b.x, b.y, rb + e, 0, TAU); c.fill(); };
    pass(1.5, rim); pass(0, fill);
    c.strokeStyle = 'rgba(160,230,255,0.22)'; c.lineWidth = Math.max(1, (ra + rb) * 0.28); c.lineCap = 'round'; c.beginPath(); c.moveTo(a.x + nx * ra * 0.35, a.y + ny * ra * 0.35); c.lineTo(b.x + nx * rb * 0.35, b.y + ny * rb * 0.35); c.stroke();
  }
  const pg = (c, pts, fill, stroke, lw) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 1.4; c.stroke(); } };

  function drawFigure(c, P, t) {
    const { M, S } = P, beat = pulseScale, rim = isDrop() ? '#ff4d9d' : CY, body = '#0a1228', plate = '#12204a', dark = '#050913';
    const sw = Math.sin(G.walk) * G.walkAmp;
    [-1, 1].forEach(sd => {                                          // piernas
      const ph = sd * sw, hip = M(sd * 0.055, 0.5), knee = M(sd * 0.06, 0.27, ph * 0.07), ank = M(sd * 0.06, 0.05 + Math.max(0, ph) * 0.035, ph * 0.12), toe = M(sd * 0.06, 0.02 + Math.max(0, ph) * 0.03, ph * 0.12 + 0.07);
      cap(c, hip, knee, 0.042 * S, 0.034 * S, body, rim); cap(c, knee, ank, 0.034 * S, 0.026 * S, body, rim);
      c.fillStyle = plate; c.strokeStyle = rim; c.lineWidth = 1.2; c.beginPath(); c.arc(knee.x, knee.y, 0.034 * S, 0, TAU); c.fill(); c.stroke();
      pg(c, [{ x: ank.x - 0.03 * S, y: ank.y - 0.02 * S }, { x: ank.x + 0.03 * S, y: ank.y - 0.02 * S }, { x: toe.x + 0.035 * S, y: toe.y + 0.01 * S }, { x: toe.x - 0.035 * S, y: toe.y + 0.01 * S }], dark, rim, 1.3);
      c.strokeStyle = MG; c.lineWidth = 1.2; c.beginPath(); c.moveTo(toe.x - 0.03 * S, toe.y); c.lineTo(toe.x + 0.03 * S, toe.y); c.stroke();
    });
    const fs = -G.side, sh0 = M(fs * 0.125, 0.79), el = M(fs * (0.19 + 0.02 * Math.sin(t * 1.4)), 0.66, 0.04), wr = M(fs * 0.22, 0.82 + beat * 0.04, 0.06);   // brazo libre
    cap(c, sh0, el, 0.034 * S, 0.028 * S, body, rim); cap(c, el, wr, 0.028 * S, 0.022 * S, plate, rim);
    c.fillStyle = '#e0f2fe'; c.beginPath(); c.arc(wr.x, wr.y - 0.015 * S, 0.02 * S, 0, TAU); c.fill();
    const sL = M(-0.125, 0.8), sR = M(0.125, 0.8), wL = M(-0.07, 0.57), wR = M(0.07, 0.57);        // torso
    const tg = c.createLinearGradient(0, sL.y, 0, wL.y); tg.addColorStop(0, plate); tg.addColorStop(1, body);
    pg(c, [sL, sR, wR, wL], tg, rim, 1.8);
    [[-1], [1]].forEach(([sd]) => pg(c, [M(sd * 0.11, 0.79), M(sd * 0.01, 0.79), M(sd * 0.015, 0.69), M(sd * 0.09, 0.69)], '#18285a', 'rgba(0,245,255,0.6)', 1.1));
    c.strokeStyle = 'rgba(0,245,255,0.45)'; c.lineWidth = 1; [0.66, 0.63, 0.6].forEach(y => { const a = M(-0.055, y), b = M(0.055, y); c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); });
    const core = M(0, 0.73), cr = 0.022 * S * (1 + beat * 0.5), cg = c.createRadialGradient(core.x, core.y, 1, core.x, core.y, cr * 2.4); cg.addColorStop(0, '#fff'); cg.addColorStop(0.35, rim); cg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = cg; c.beginPath(); c.arc(core.x, core.y, cr * 2.4, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.2; c.beginPath(); c.arc(core.x, core.y, cr, 0, TAU); c.stroke();
    pg(c, [M(-0.075, 0.57), M(0.075, 0.57), M(0.08, 0.53), M(-0.08, 0.53)], dark, MG, 1.4); const bk = M(0, 0.55); c.fillStyle = MG; c.fillRect(bk.x - 0.012 * S, bk.y - 0.012 * S, 0.024 * S, 0.024 * S);
    pg(c, [M(-0.08, 0.53), M(0.08, 0.53), M(0.07, 0.47), M(-0.07, 0.47)], plate, rim, 1.2);
    [sL, sR].forEach(s => { c.fillStyle = plate; c.strokeStyle = rim; c.lineWidth = 1.6; c.beginPath(); c.arc(s.x, s.y, 0.05 * S, 0, TAU); c.fill(); c.stroke(); c.strokeStyle = 'rgba(255,255,255,0.5)'; c.beginPath(); c.arc(s.x, s.y, 0.032 * S, 3.5, 5.5); c.stroke(); });
    const nk = M(0, 0.84), hd = M(0, 0.915, 0.01), hrx = 0.05 * S, hry = 0.062 * S;               // cuello + cabeza
    cap(c, M(0, 0.8), nk, 0.02 * S, 0.018 * S, dark, rim);
    c.fillStyle = body; c.strokeStyle = rim; c.lineWidth = 1.8; c.beginPath(); c.ellipse(hd.x, hd.y, hrx, hry, 0, 0, TAU); c.fill(); c.stroke();
    pg(c, [{ x: hd.x - 0.012 * S, y: hd.y - hry * 0.95 }, { x: hd.x, y: hd.y - hry * 1.5 }, { x: hd.x + 0.012 * S, y: hd.y - hry * 0.95 }], plate, rim, 1.2);
    const vg = c.createLinearGradient(hd.x - hrx, 0, hd.x + hrx, 0); vg.addColorStop(0, BL); vg.addColorStop(0.5, '#e6fcff'); vg.addColorStop(1, MG);
    c.fillStyle = vg; c.shadowColor = rim; c.shadowBlur = 10; rr(c, hd.x - hrx * 0.82, hd.y - hry * 0.2, hrx * 1.64, hry * 0.42, hry * 0.18); c.fill(); c.shadowBlur = 0;
    c.fillStyle = 'rgba(5,9,19,0.7)'; for (let i = 0; i < 6; i++) { const bh = hry * 0.34 * (0.3 + 0.7 * Math.abs(Math.sin(t * 6 + i * 1.3))); c.fillRect(hd.x - hrx * 0.7 + i * hrx * 0.27, hd.y + hry * 0.02 - bh / 2, hrx * 0.14, bh); }
    c.strokeStyle = rim; c.lineWidth = 1; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(hd.x - hrx * 0.3, hd.y + hry * (0.52 + i * 0.12)); c.lineTo(hd.x + hrx * 0.3, hd.y + hry * (0.52 + i * 0.12)); c.stroke(); }
    [-1, 1].forEach(sd => { c.fillStyle = plate; c.strokeStyle = rim; c.lineWidth = 1.4; c.beginPath(); c.arc(hd.x + sd * hrx * 1.02, hd.y, hry * 0.26, 0, TAU); c.fill(); c.stroke(); });
    const at = { x: hd.x + G.side * hrx * 1.1, y: hd.y - hry * 1.55 }; c.strokeStyle = rim; c.lineWidth = 1.3; c.beginPath(); c.moveTo(hd.x + G.side * hrx * 0.9, hd.y - hry * 0.7); c.lineTo(at.x, at.y); c.stroke(); c.fillStyle = Math.sin(t * 8) > 0 ? MG : '#fff'; c.beginPath(); c.arc(at.x, at.y, 2.2, 0, TAU); c.fill();
  }
  function ensureOff() {
    const cv = ctx.canvas; if (!off) { off = document.createElement('canvas'); oc = off.getContext('2d'); }
    if (off.width !== cv.width || off.height !== cv.height) { off.width = cv.width; off.height = cv.height; }
    oc.setTransform(cv.width / viewW, 0, 0, cv.height / viewH, 0, 0); oc.clearRect(0, 0, viewW, viewH);
  }

  /* ---------- lógica ---------- */
  function pickTarget() { G.tcol = Math.max(1, Math.min(COLS - 2, player.col)); G.trow = Math.max(GOAL_ROW + 2, Math.min(START_ROW, player.row - 1)); G.side = (G.tcol + 0.5 >= COLS / 2) ? 1 : -1; }
  function capture() {
    const inFrame = Math.abs(player.col - G.tcol) <= 1.65 && Math.abs(player.row - G.trow) <= 1.65, cols = [CY, BL, MG, '#a855f7', '#38bdf8'], ppl = [];
    for (let i = 0; i < 9; i++) ppl.push({ x: 0.1 + ((i * 0.37 + G.shots * 0.21) % 0.8), y: 0.6 + (i % 4) * 0.08, s: 0.03 + (i % 4) * 0.008, col: cols[i % 5], up: i % 2 === 0 });
    G.photo = { id: `IMG_${String(G.shots).padStart(4, '0')}.HOLO`, inFrame, ppl: ppl.sort((a, b) => a.y - b.y), player: { x: 0.5 + ((player.col - G.tcol) / 3.5) * 0.55, y: 0.78 } };
    return inFrame;
  }
  function onBeat() {
    if (cameraIntro.active) return;
    G.beat++;
    if (G.state === 'idle') {
      const due = G.fired < SLOTS.length && (LEVEL_SECONDS - levelTimeLeft) >= SLOTS[G.fired] * LEVEL_SECONDS;
      if (due && (player.row - GOAL_ROW) <= 19 && G.beat >= G.gap) { G.fired++; G.state = 'emerging'; G.beat = 0; pickTarget(); sfx('rise'); showToast('🤖 HOLO HUMANOID EMERGING FROM THE SCREEN!', CY); }
    } else if (G.state === 'emerging') { if (G.beat >= 4) { G.state = 'aiming'; G.beat = 0; showToast('📱 HUMANOID RAISES THE PHONE — SMILE!', CY); } }
    else if (G.state === 'aiming') {
      G.tcol += Math.sign(player.col - G.tcol) * (Math.random() < 0.6 ? 1 : 0); G.trow += Math.sign(player.row - G.trow) * (Math.random() < 0.6 ? 1 : 0);
      G.tcol = Math.max(1, Math.min(COLS - 2, G.tcol)); G.trow = Math.max(GOAL_ROW + 2, Math.min(START_ROW, G.trow)); G.side = (G.tcol + 0.5 >= COLS / 2) ? 1 : -1;
      if (G.beat >= 3) {
        G.state = 'snap'; G.beat = 0; G.shots++; G.snap = 1; screenShake = 10; pulseScale = 1.6; sfx('snap');
        G.rings.push({ col: G.tcol, row: G.trow, r: 0.25, alpha: 1 }, { col: G.tcol, row: G.trow, r: 0.05, alpha: 0.85 });
        const inF = capture(), bonus = (inF ? 500 : 200) * player.combo; stats.score += bonus; showToast(`📸 PHOTO #${G.shots} TAKEN! +${bonus}`, CY);
      }
    } else if (G.state === 'snap') { if (G.beat >= 1) { G.state = 'flipping'; G.beat = 0; G.yawT = Math.PI * 2; } }
    else if (G.state === 'flipping') { if (G.beat >= 2) { G.state = 'showing'; G.beat = 0; showToast(`🖼️ SHOWING ${G.photo ? G.photo.id : 'PHOTO'}`, MG); } }
    else if (G.state === 'showing') { if (G.beat >= 4) { G.state = 'retracting'; G.beat = 0; sfx('fall'); } }
    else if (G.state === 'retracting') { if (G.beat >= 3) { G.state = 'idle'; G.beat = 0; G.gap = 6; } }
  }
  function tick(now) {
    const dt = (G.lastT && !isPaused) ? Math.min(0.05, Math.max(0, (now - G.lastT) / 1000)) : 0; G.lastT = now;
    const bs = Math.max(0.2, beatIntervalMs / 1000), want = (G.state === 'idle' || G.state === 'retracting') ? 0 : 1, prev = G.out, step = dt / (4 * bs);
    G.out = G.out < want ? Math.min(want, G.out + step) : Math.max(want, G.out - step * 1.3);
    const moving = Math.abs(G.out - prev) > 1e-6; G.walkAmp += ((moving ? 1 : 0) - G.walkAmp) * Math.min(1, dt * 8); if (moving) G.walk += (dt / bs) * Math.PI;
    const rT = { emerging: 0.12, aiming: 1, snap: 1, flipping: 0.95, showing: 0.8 }[G.state] || 0; G.reach += (rT - G.reach) * Math.min(1, dt * 5);
    const sT = (G.state === 'flipping' || G.state === 'showing') ? 1 : 0; G.show += (sT - G.show) * Math.min(1, dt * 4); G.card += (((G.state === 'showing') ? 1 : 0) - G.card) * Math.min(1, dt * 4);
    if (G.state === 'idle' || G.out < 0.05) { G.yaw = G.yawT = Math.PI; G.yawV = 0; }
    const acc = (G.yawT - G.yaw) * 80 - G.yawV * 10; G.yawV += acc * dt; G.yaw += G.yawV * dt;
    G.pitch = 0.1 * Math.sin(now * 0.0017) - 0.2 * G.show; G.snap = Math.max(0, G.snap - dt * 3);
    for (let i = G.rings.length - 1; i >= 0; i--) { const r = G.rings[i]; r.r += dt * 6; r.alpha -= dt * 1.3; if (r.alpha <= 0) G.rings.splice(i, 1); }
    return dt;
  }

  /* ---------- dibujo (cuerpo detrás del público, brazo + teléfono delante) ---------- */
  function drawBackground(now) {
    const dt = tick(now); arena(now, dt); G.pose = null;
    if (G.out < 0.012) return;
    const t = now * 0.001, row = BACK_ROW + ease(G.out) * (FRONT_ROW - BACK_ROW), q = projectPoint(COLS / 2, row, cameraRow), S = HUM_H * q.scale;
    const cx = q.x, footY = q.y - DECK_Z * q.scale, yb = G.side * 0.28 * G.reach + Math.sin(t * 0.9) * 0.05, cb = Math.cos(yb), sb = Math.sin(yb);
    const M = (x, y, z = 0) => { const X = x * cb + z * sb, Z = -x * sb + z * cb, f = 1 / (1 - Z * 0.3); return { x: cx + X * S * f, y: footY - y * S * f, z: Z }; };
    const alpha = Math.min(1, G.out * 5); G.pose = { M, S, cx, footY, q, alpha };
    const dropC = isDrop() ? '255,0,127' : '0,245,255';
    const aura = ctx.createRadialGradient(cx, footY - 0.55 * S, 0.05 * S, cx, footY - 0.55 * S, 0.62 * S); aura.addColorStop(0, `rgba(${dropC},${0.34 * alpha})`); aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = aura; ctx.fillRect(cx - S, footY - 1.3 * S, 2 * S, 1.5 * S);
    ctx.strokeStyle = CY; ctx.globalAlpha = 0.5 * Math.min(1, G.out * 3); ctx.lineWidth = Math.max(1.5, 3 * q.scale);                     // portal en la pantalla
    ctx.beginPath(); ctx.ellipse(cx, footY - 0.5 * S, S * (0.3 + 0.15 * G.out), S * 0.56, 0, 0, TAU); ctx.stroke(); ctx.restore();
    ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ctx.ellipse(cx, footY, S * 0.1, S * 0.025, 0, 0, TAU); ctx.fill();
    ensureOff(); drawFigure(oc, G.pose, t);
    oc.globalCompositeOperation = 'source-atop';
    oc.fillStyle = 'rgba(0,245,255,0.2)'; for (let y = Math.floor(footY - S); y < footY; y += 3) oc.fillRect(cx - S * 0.5, y, S, 1);        // scanlines holográficas
    const sy = footY - S * (1 - ((t * 0.6) % 1)), sg = oc.createLinearGradient(0, sy - 12, 0, sy + 12); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(0.5, 'rgba(255,255,255,0.55)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
    oc.fillStyle = sg; oc.fillRect(cx - S * 0.5, sy - 12, S, 24);
    const tint = oc.createLinearGradient(0, footY - S, 0, footY); tint.addColorStop(0, 'rgba(0,245,255,0.22)'); tint.addColorStop(1, 'rgba(255,0,127,0.22)'); oc.fillStyle = tint; oc.fillRect(cx - S * 0.5, footY - S, S, S);
    oc.globalCompositeOperation = 'source-over';
    ctx.save(); ctx.globalAlpha = alpha * (0.88 + 0.12 * Math.sin(t * 40));
    if (G.out < 0.4 || G.state === 'snap') { const y0 = footY - S * 1.1, bh = S * 1.2 / 8; for (let i = 0; i < 8; i++) { const j = (Math.random() - 0.5) * 8 * (G.out < 0.4 ? 1 : 0.4); ctx.drawImage(off, 0, (y0 + i * bh) * off.height / viewH, off.width, bh * off.height / viewH, j, y0 + i * bh, viewW, bh); } }
    else ctx.drawImage(off, 0, 0, viewW, viewH);
    ctx.restore();
    // telemetría de la zona de la foto
    if (G.state === 'aiming' || G.state === 'snap') {
      const tc = G.tcol + 0.5, trw = G.trow + 0.5, R = 1.65, p1 = Q(tc - R, trw - R), p2 = Q(tc + R, trw - R), p3 = Q(tc + R, trw + R), p4 = Q(tc - R, trw + R), cp = Q(tc, trw);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; poly([p1, p2, p3, p4]); ctx.fillStyle = `rgba(255,0,127,${0.18 + Math.sin(now * 0.025) * 0.07})`; ctx.fill(); ctx.strokeStyle = MG; ctx.lineWidth = Math.max(1.5, 2.8 * cp.scale); ctx.stroke();
      ctx.setLineDash([10, 6]); ctx.lineDashOffset = -now * 0.03; ctx.strokeStyle = CY; ctx.beginPath(); ctx.ellipse(cp.x, cp.y, (p2.x - p1.x) * 0.5, (p4.y - p1.y) * 0.5, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
      const fz = Math.max(9, Math.round(12 * cp.scale)); ctx.font = `900 ${fz}px monospace`; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(G.state === 'snap' ? '📸 SNAP!' : '🎯 FRAME YOURSELF', cp.x, cp.y - 48 * cp.scale); ctx.restore();
    }
  }
  function drawFront(now) {
    const P0 = G.pose, t = now * 0.001;
    if (P0) {
      const { M, S, q, alpha } = P0, side = G.side, k = ease(clamp01(G.reach)), sh = M(side * 0.125, 0.79);
      const h0 = M(side * 0.2, 0.6, 0.08), tp = projectPoint(G.tcol + 0.5, G.trow + 0.5, cameraRow), hs = Math.max(0.8, Math.min(3, tp.scale / q.scale));
      const hT = { x: tp.x, y: tp.y - (G.state === 'snap' ? 150 : 210) * tp.scale }, H = { x: lerp(h0.x, hT.x, k), y: lerp(h0.y, hT.y, k) };
      const dx = H.x - sh.x, dy = H.y - sh.y, d = Math.hypot(dx, dy) || 1, Lh = Math.max(0.17 * S, d * 0.52), bend = Math.sqrt(Math.max(0, Lh * Lh - (d / 2) * (d / 2)));
      let nx = -dy / d, ny = dx / d; if (ny < 0) { nx = -nx; ny = -ny; }
      const E = { x: (sh.x + H.x) / 2 + nx * bend, y: (sh.y + H.y) / 2 + ny * bend }, rs = lerp(1, hs, k), ph = clamp01((G.reach - 0.08) * 5);
      const phS = S * 0.12 * (1 + 0.8 * k) * lerp(1, hs, k * 0.8) * (1 + 0.7 * G.show), phC = { x: H.x, y: H.y - phS * 0.35 };
      ctx.save(); ctx.globalAlpha = alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      // haz de enfoque desde la lente hacia la pista
      if (ph > 0.3 && (G.state === 'aiming' || G.state === 'snap')) {
        const lp = drawPhoneLensOnly(phC.x, phC.y, phS, G.yaw, G.pitch, Math.sin(t * 1.3) * 0.05);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; const cg = ctx.createLinearGradient(lp.x, lp.y, tp.x, tp.y); cg.addColorStop(0, G.state === 'snap' ? 'rgba(255,0,127,0.55)' : 'rgba(0,245,255,0.45)'); cg.addColorStop(1, 'rgba(0,245,255,0.02)');
        ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(lp.x - 6, lp.y); ctx.lineTo(lp.x + 6, lp.y); ctx.lineTo(tp.x + 100 * tp.scale, tp.y); ctx.lineTo(tp.x - 100 * tp.scale, tp.y); ctx.closePath(); ctx.fill(); ctx.restore();
      }
      cap(ctx, sh, E, 0.036 * S * rs, 0.03 * S * rs, '#0a1228', CY); cap(ctx, E, H, 0.03 * S * rs, 0.024 * S * rs, '#12204a', CY);
      ctx.strokeStyle = MG; ctx.lineWidth = Math.max(1.2, 0.012 * S * rs); const bm = { x: lerp(E.x, H.x, 0.55), y: lerp(E.y, H.y, 0.55) }; ctx.beginPath(); ctx.arc(bm.x, bm.y, 0.028 * S * rs, 0, TAU); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.shadowColor = CY; ctx.shadowBlur = 8; [sh, E].forEach(j => { ctx.beginPath(); ctx.arc(j.x, j.y, Math.max(2, 0.014 * S * rs), 0, TAU); ctx.fill(); }); ctx.shadowBlur = 0;
      if (ph > 0.02) {                                                  // palma + teléfono 3D + dedos
        ctx.globalAlpha = alpha * ph; ctx.fillStyle = '#0a1228'; ctx.strokeStyle = CY; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(H.x, H.y + phS * 0.55, phS * 0.4, phS * 0.5, 0, 0, TAU); ctx.fill(); ctx.stroke();
        const r = drawPhone(ctx, phC.x, phC.y, phS, G.yaw, G.pitch, Math.sin(t * 1.3) * 0.05, { photo: (G.show > 0.5 && G.photo) ? G.photo : null, glow: true, flash: G.snap > 0.2, now });
        ctx.fillStyle = '#12204a'; ctx.strokeStyle = CY; ctx.lineWidth = 1.2; [-0.3, -0.1, 0.1, 0.3].forEach((f, i) => { ctx.beginPath(); ctx.roundRect(H.x + f * phS - phS * 0.07, H.y + phS * 0.28 + (i % 2) * 2, phS * 0.14, phS * 0.36, phS * 0.07); ctx.fill(); ctx.stroke(); });
        // tarjeta holográfica con la foto que sale flotando del teléfono
        if (G.card > 0.02 && G.photo) {
          const cs = phS * 1.7 * ease(G.card), cxp = phC.x - side * phS * 1.9, cyp = phC.y - phS * 0.6 + Math.sin(t * 2) * 3, yw = Math.sin(t * 1.2) * 0.5;
          ctx.save(); ctx.globalAlpha = alpha * G.card; ctx.transform(Math.cos(yw) * cs / 100, Math.sin(yw) * 0.1 * cs / 100, 0, cs / 100, cxp, cyp); ctx.shadowColor = CY; ctx.shadowBlur = 18;
          ctx.fillStyle = '#fff'; ctx.fillRect(-50, -52, 100, 108); ctx.shadowBlur = 0; photoScene(ctx, -47.5, -49.5, 95, 100, G.photo, now); ctx.restore();
        }
      }
      ctx.restore();
    }
    for (const sr of G.rings) { const cP = projectPoint(sr.col + 0.5, sr.row + 0.5, cameraRow), eP = projectPoint(sr.col + 0.5 + sr.r, sr.row + 0.5, cameraRow), rx = Math.abs(eP.x - cP.x);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = sr.alpha; ctx.strokeStyle = CY; ctx.lineWidth = Math.max(2.5, 5.5 * cP.scale); ctx.beginPath(); ctx.ellipse(cP.x, cP.y, rx, rx * 0.42, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
    if (G.snap > 0.02) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,255,255,${0.5 * G.snap})`; ctx.fillRect(-viewW, -viewH, viewW * 3, viewH * 3); ctx.restore(); }
    const prox = getMonolithProximity();
    if (prox > 0.05) { const b = ctx.createRadialGradient(viewW * 0.5, viewH * 0.18, 20, viewW * 0.5, viewH * 0.65, viewH * 0.85), a = (0.12 + pulseScale * 0.09) * prox; b.addColorStop(0, isDrop() ? `rgba(255,0,127,${a})` : `rgba(0,245,255,${a})`); b.addColorStop(1, 'rgba(0,0,0,0)'); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = b; ctx.fillRect(0, 0, viewW, viewH); ctx.restore(); }
  }
  function drawPhoneLensOnly(ox, oy, S, yaw, pitch, roll) { const T = phoneT(yaw, pitch, roll), v = T(0.33, -0.8, -PD - 0.03), f = 1 / (1 - v.z * 0.16); return { x: ox + v.x * S * f, y: oy + v.y * S * f }; }
  function reset() {
    G = fresh(); motes = [];
    for (let i = 0; i < 60; i++) motes.push({ c: Math.random() * COLS, r: GOAL_ROW - 1 + Math.random() * 38, z: 10 + Math.random() * 290, s: 0.25 + Math.random() * 0.55, sz: 1.2 + Math.random() * 2, col: Math.random() > 0.35 ? CY : MG, ph: Math.random() * TAU });
  }
  reset();
  return { reset, onBeat, drawBackground, drawFront };
});

/* =====================================================================
   ZONA 5 — MAPAS NUEVOS (elrow, Tomorrowland, EDC, ÆDEN, Excision, HOLO Green)
   Todo el código de escenarios nuevos vive aquí. Helpers con prefijo "nx".
   Los NPC, el jugador y las colisiones los sigue manejando el juego principal;
   estos escenarios solo dibujan fondo/efectos (sin daño al jugador).
   ===================================================================== */
const nxQ = (c, r, z = 0) => { const p = projectPoint(c, r, cameraRow); return { x: p.x, y: p.y - z * p.scale, scale: p.scale, dz: p.dz }; };
const nxLine = (a, b) => { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); };
const nxPoly = (pts) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); };
const nxDrop = () => currentSongSection === 'drop' || currentSongSection === 'drop2';
const nxStrobeOn = () => !(typeof OUTWORLD !== 'undefined' && OUTWORLD && OUTWORLD.strobe === false);   // respeta el botón ⚡ Strobe del juego
const nxClamp = (x) => Math.max(0, Math.min(1, x));
const nxLerp = (a, b, k) => a + (b - a) * k;
const nxBeatPhase = (now) => nxClamp((now - lastBeatTime) / Math.max(1, beatIntervalMs));
const nxRgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
const nxHash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const nxDt = (holder, now) => { const dt = (holder.lastT && !isPaused) ? Math.min(0.05, Math.max(0, (now - holder.lastT) / 1000)) : 0; holder.lastT = now; return dt; };

/* Multitud lateral con los humanos proporcionados del motor (igual que Afterlife) */
function nxSideCrowd(now, cols, minRow, maxRow, palette, beat) {
  const t = now * 0.001, ocw = cellW, och = cellH;
  for (let r = Math.max(GOAL_ROW, minRow); r <= maxRow; r++) {
    cols.forEach((cc, idx) => {
      const p = projectPoint(cc + Math.sin(r + idx) * 0.17, r + 0.5, cameraRow);
      if (p.scale < 0.2 || p.y > viewH + 25 || p.y < 0) return;
      const h = Math.abs(Math.sin(r * 12.9898 + idx * 78.233) * 43758.5453) | 0;
      const pal = NPC_PAL25[h % NPC_PAL25.length], accent = palette[(r + idx) % palette.length];
      const sc = ((viewW / COLS) * p.scale * 0.86) / 76;
      drawProportionedHuman25D(p.x, p.y, sc, {
        archetype: NPC_ARCH25[h % NPC_ARCH25.length], palette: Object.assign({ accent }, pal),
        bounce: Math.abs(Math.sin(t * 5.4 + h * 0.37)) * 3.2 + beat * 3.5, sway: Math.sin(t * 3.4 + h * 0.51) * 2, pose: (beatCount + h) % 4
      });
    });
  }
  cellW = ocw; cellH = och;
}

/* Pista 2.5D genérica: o = { side, tile(r,c,checker), goal, goalLine, grid, rail, slip, sticky, label(m), labelCol, gridAlpha } */
function nxFloor(o) {
  const cfg = getActiveCamParams(), horizonY = viewH * cfg.horizonYRatio;
  const minRow = Math.max(GOAL_ROW - 2, Math.floor(cameraRow - cfg.visibleDepthRows));
  const maxRow = Math.min(START_ROW + 2, Math.ceil(cameraRow + 2.4));
  for (const [c0, c1] of [[-6.5, 0], [COLS, COLS + 6.5]]) {
    nxPoly([nxQ(c0, GOAL_ROW - 2), nxQ(c1, GOAL_ROW - 2), nxQ(c1, maxRow + 1), nxQ(c0, maxRow + 1)]);
    ctx.fillStyle = o.side; ctx.fill();
  }
  for (let r = minRow; r <= maxRow; r++) {
    for (let c = 0; c < COLS; c++) {
      const a = nxQ(c, r), b = nxQ(c + 1, r), d = nxQ(c + 1, r + 1), e = nxQ(c, r + 1);
      if (e.y < horizonY - 25 || a.y > viewH + 40) continue;
      nxPoly([a, b, d, e]);
      ctx.fillStyle = r === GOAL_ROW ? o.goal : o.tile(r, c, (r + c) % 2 === 0);
      ctx.fill();
      if (o.over && r !== GOAL_ROW) o.over(r, c);
      const sp = specialTiles.get(tileKey(c, r));
      if (sp && r !== GOAL_ROW) { ctx.fillStyle = sp.type === 'slippery' ? o.slip : o.sticky; ctx.fill(); }
      ctx.strokeStyle = r === GOAL_ROW ? o.goalLine : o.grid; ctx.lineWidth = Math.max(0.6, e.scale * 1.1); ctx.stroke();
    }
    const m = START_ROW - r;
    if (m > 0 && m < LEVEL_STEPS && m % 10 === 0) {
      const pL = nxQ(0, r + 1), pR = nxQ(COLS, r + 1);
      ctx.save(); ctx.strokeStyle = o.labelCol; ctx.lineWidth = Math.max(1.2, pL.scale * 2.2); ctx.setLineDash([8, 5]); nxLine(pL, pR); ctx.setLineDash([]);
      ctx.fillStyle = o.labelCol; ctx.font = `900 ${Math.max(8, Math.round(11 * pL.scale))}px system-ui`; ctx.textAlign = 'left';
      ctx.fillText(o.label(m), pL.x + 6 * pL.scale, pL.y - 3 * pL.scale); ctx.restore();
    }
  }
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = o.rail; ctx.lineWidth = 3.2;
  for (const cc of [0, COLS]) { ctx.beginPath(); for (let r = minRow; r <= maxRow + 1; r++) { const p = nxQ(cc, r); r === minRow ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); } ctx.stroke(); }
  ctx.restore();
  return { cfg, horizonY, minRow, maxRow };
}

/* Confeti en pantalla */
function nxConfetti(palette, cap) {
  const a = [];
  return {
    a,
    burst(x, y, n, spread) {
      for (let i = 0; i < n && a.length < cap * 2; i++) {
        const ang = Math.random() * Math.PI * 2, spd = 28 + Math.random() * spread;
        a.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 60, w: 5 + Math.random() * 6, h: 3 + Math.random() * 4, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 12, c: palette[Math.floor(Math.random() * palette.length)], life: 1.4 + Math.random() * 1.4 });
      }
    },
    seed(n) { a.length = 0; for (let i = 0; i < n; i++) a.push({ x: Math.random() * viewW, y: Math.random() * viewH, vx: (Math.random() - 0.5) * 40, vy: 42 + Math.random() * 80, w: 5 + Math.random() * 6, h: 3 + Math.random() * 4, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 9, c: palette[i % palette.length], life: 2 + Math.random() * 3 }); },
    update(dt, now) {
      for (let i = a.length - 1; i >= 0; i--) {
        const f = a[i]; f.x += f.vx * dt + Math.sin(now * 0.0045 + i) * 24 * dt; f.y += f.vy * dt; f.vy = Math.min(125, f.vy + 50 * dt); f.vx *= 0.985; f.rot += f.vr * dt; f.life -= dt;
        if (f.y > viewH + 20 || f.life <= 0) {
          if (a.length < cap) { f.x = Math.random() * viewW; f.y = -12; f.vy = 42 + Math.random() * 75; f.vx = (Math.random() - 0.5) * 35; f.life = 2.5; } else a.splice(i, 1);
        }
      }
    },
    draw() { a.forEach(f => { ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot); ctx.fillStyle = f.c; ctx.fillRect(-f.w * 0.5, -f.h * 0.5, f.w, f.h); ctx.restore(); }); }
  };
}

/* Fuegos artificiales en pantalla */
function nxFireworks(palette) {
  const a = [];
  return {
    a,
    launch(n) {
      for (let i = 0; i < n; i++) {
        const fx = viewW * (0.14 + Math.random() * 0.72), fy = viewH * (0.06 + Math.random() * 0.22), col = palette[(beatCount + i) % palette.length];
        for (let p = 0; p < 28; p++) { const ang = (Math.PI * 2 * p) / 28 + Math.random() * 0.2, spd = 55 + Math.random() * 115; a.push({ x: fx, y: fy, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, c: col, life: 1 }); }
      }
      if (a.length > 700) a.splice(0, a.length - 700);
    },
    update(dt) { for (let i = a.length - 1; i >= 0; i--) { const f = a[i]; f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 66 * dt; f.life -= dt * 0.95; if (f.life <= 0) a.splice(i, 1); } },
    draw() { a.forEach(f => { ctx.globalAlpha = Math.max(0, f.life); ctx.fillStyle = f.c; ctx.beginPath(); ctx.arc(f.x, f.y, 2.6, 0, 6.2832); ctx.fill(); }); ctx.globalAlpha = 1; }
  };
}

/* Abanico de láseres desde el escenario (cielo + pista) */
function nxLasers(now, palette, n, srcZ, a0, a1, speed) {
  const t = now * 0.001, beat = pulseScale;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const src = nxQ(-1.2 + (i / (n - 1)) * (COLS + 2.4), GOAL_ROW - 2.1, srcZ);
    const sw = Math.sin(t * speed + i * 0.5);
    const dst = i % 2 === 0 ? { x: viewW * 0.5 + sw * viewW * 0.72, y: -35 } : nxQ(COLS * 0.5 + sw * COLS * 1.05, GOAL_ROW + 3 + (i % 6) * 4.2, 0);
    ctx.strokeStyle = palette[i % palette.length];
    ctx.globalAlpha = a0 + beat * 0.14; ctx.lineWidth = 11 * src.scale + 2; nxLine(src, dst);
    ctx.globalAlpha = a1 + beat * 0.3; ctx.lineWidth = 1.9 * src.scale + 0.6; nxLine(src, dst);
  }
  ctx.restore();
}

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

/* =====================================================================
   SHOWS CINEMÁTICOS (ÆDEN, EXCISION, HOLO GREEN): motor de fases + partículas en pantalla.
   Aparecen 4 veces por nivel (fracción del tiempo del nivel), sin daño al jugador.
   ===================================================================== */
const NX_SLOTS = [0.2, 0.42, 0.64, 0.84];
const nxShake = (v) => { screenShake = Math.max(screenShake, v); };

function nxFx(pal) {
  const S = { embers: [], sparks: [], smoke: [], arcs: [], waves: [] };
  S.clear = () => { S.embers.length = S.sparks.length = S.smoke.length = S.arcs.length = S.waves.length = 0; };
  S.ember = (x, y, n) => { for (let i = 0; i < n && S.embers.length < 260; i++) S.embers.push({ x: x + (Math.random() - 0.5) * 160, y: y + (Math.random() - 0.5) * 60, vx: (Math.random() - 0.5) * 48, vy: -35 - Math.random() * 115, size: 1.4 + Math.random() * 2.8, life: 0.9 + Math.random() * 1.4, max: 2.3, c: Math.random() > 0.35 ? pal.ember[0] : pal.ember[1] }); };
  S.spark = (x, y, n, c) => { for (let i = 0; i < n && S.sparks.length < 320; i++) { const a = Math.random() * 6.2832, s = 85 + Math.random() * 380; S.sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 65, life: 0.28 + Math.random() * 0.45, max: 0.73, size: 1.4 + Math.random() * 3, c: c || pal.ember[0] }); } };
  S.smokeB = (x, y, n) => { for (let i = 0; i < n && S.smoke.length < 80; i++) S.smoke.push({ x: x + (Math.random() - 0.5) * 160, y: y + (Math.random() - 0.5) * 40, vx: (Math.random() - 0.5) * 85, vy: -25 - Math.random() * 60, r: 20 + Math.random() * 44, a: 0.15 + Math.random() * 0.12, life: 0.9 + Math.random() * 1.15 }); };
  S.arc = (sx, sy) => {
    const ex = sx + (Math.random() - 0.5) * viewW * 0.55, ey = sy + (Math.random() - 0.3) * viewH * 0.4, pts = [{ x: sx, y: sy }];
    for (let i = 1; i < 6; i++) { const f = i / 6; pts.push({ x: sx + (ex - sx) * f + (Math.random() - 0.5) * 40, y: sy + (ey - sy) * f + (Math.random() - 0.5) * 28 }); }
    pts.push({ x: ex, y: ey }); S.arcs.push({ pts, life: 0.14 + Math.random() * 0.12, max: 0.26 });
  };
  S.wave = (x, y) => S.waves.push({ x, y, r: 20, max: Math.max(viewW, viewH) * 1.1, a: 0.96 });
  S.update = (dt) => {
    for (let i = S.embers.length - 1; i >= 0; i--) { const e = S.embers[i]; e.x += e.vx * dt; e.y += e.vy * dt; e.life -= dt; if (e.life <= 0) S.embers.splice(i, 1); }
    for (let i = S.sparks.length - 1; i >= 0; i--) { const e = S.sparks[i]; e.x += e.vx * dt; e.y += e.vy * dt; e.vy += 430 * dt; e.life -= dt; if (e.life <= 0) S.sparks.splice(i, 1); }
    for (let i = S.smoke.length - 1; i >= 0; i--) { const e = S.smoke[i]; e.x += e.vx * dt; e.y += e.vy * dt; e.r += 28 * dt; e.life -= dt; e.a = Math.max(0, e.a - dt * 0.14); if (e.life <= 0) S.smoke.splice(i, 1); }
    for (let i = S.waves.length - 1; i >= 0; i--) { const e = S.waves[i]; e.r += 1020 * dt; e.a -= 1.05 * dt; if (e.a <= 0 || e.r >= e.max) S.waves.splice(i, 1); }
    for (let i = S.arcs.length - 1; i >= 0; i--) { S.arcs[i].life -= dt; if (S.arcs[i].life <= 0) S.arcs.splice(i, 1); }
  };
  S.draw = () => {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    S.embers.forEach(e => { ctx.fillStyle = e.c; ctx.globalAlpha = Math.max(0, e.life / e.max); ctx.beginPath(); ctx.arc(e.x, e.y, e.size, 0, 6.2832); ctx.fill(); });
    S.arcs.forEach(a => { ctx.strokeStyle = pal.arc; ctx.globalAlpha = Math.max(0, a.life / a.max); ctx.lineWidth = 2.6; ctx.beginPath(); a.pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke(); });
    ctx.restore(); ctx.globalAlpha = 1;
    S.waves.forEach(w => { ctx.strokeStyle = `rgba(${pal.wave},${Math.max(0, w.a)})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(w.x, w.y, w.r, 0, 6.2832); ctx.stroke(); });
    S.smoke.forEach(s => { const g = ctx.createRadialGradient(s.x, s.y, 2, s.x, s.y, s.r); g.addColorStop(0, `rgba(255,200,150,${s.a})`); g.addColorStop(1, 'rgba(255,140,60,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.2832); ctx.fill(); });
    S.sparks.forEach(s => { ctx.fillStyle = s.c; ctx.globalAlpha = Math.max(0, s.life / s.max); ctx.beginPath(); ctx.arc(s.x, s.y, s.size, 0, 6.2832); ctx.fill(); });
    ctx.globalAlpha = 1;
  };
  return S;
}

/* Motor de fases: cfg = { fx, phases:[[nombre,seg]], toast, toastColor, init(), enter(G,n,fx), step(G,n,p,dt,now,fx), background(G,now,fx), front(G,now,fx), flashRGB } */
function nxShow(cfg) {
  const fx = nxFx(cfg.fx), hold = { lastT: 0 };
  let G = null;
  const fresh = () => Object.assign({ phase: 'IDLE', pt: 0, dur: 0, fired: 0, dim: 0, flash: 0, strobe: 0, time: 0, bf: 0, ax: viewW / 2, ay: viewH * 0.3, as: 0.5 }, cfg.init());
  const setPhase = (n) => { G.phase = n; G.pt = 0; const d = cfg.phases.find(x => x[0] === n); G.dur = d ? d[1] : 0; cfg.enter(G, n, fx); };
  const next = () => { const i = cfg.phases.findIndex(x => x[0] === G.phase); (i < 0 || i >= cfg.phases.length - 1) ? setPhase('IDLE') : setPhase(cfg.phases[i + 1][0]); };
  function reset() { G = fresh(); fx.clear(); hold.lastT = 0; }
  function tick(now) {
    const dt = nxDt(hold, now); G.time += dt; G.bf = beatCount + nxBeatPhase(now);
    if (G.phase !== 'IDLE') { G.pt += dt; cfg.step(G, G.phase, nxClamp(G.pt / Math.max(0.01, G.dur)), dt, now, fx); if (G.pt >= G.dur) next(); }
    else cfg.step(G, 'IDLE', 0, dt, now, fx);
    G.flash = Math.max(0, G.flash - dt * 1.5); G.strobe = Math.max(0, G.strobe - dt * 2.6); fx.update(dt);
  }
  function onBeat() {
    if (G.phase === 'IDLE' && G.fired < NX_SLOTS.length && (LEVEL_SECONDS - levelTimeLeft) >= NX_SLOTS[G.fired] * LEVEL_SECONDS && (player.row - GOAL_ROW) <= 34) {
      G.fired++; setPhase(cfg.phases[0][0]); showToast(cfg.toast, cfg.toastColor);
    }
    if (G.phase === 'DROP_SHOW' || G.phase === 'LASER_SHOW') { if (beatCount % 2 === 0) G.strobe = 0.16; }
  }
  function drawBackground(now) { tick(now); cfg.background(G, now, fx); }
  function drawFront(now) {
    cfg.front && cfg.front(G, now, fx); fx.draw();
    if (nxStrobeOn() && G.strobe > 0.01) { ctx.fillStyle = `rgba(${cfg.flashRGB[0]},${Math.min(0.14, G.strobe)})`; ctx.fillRect(0, 0, viewW, viewH); }
    if (nxStrobeOn() && G.flash > 0.01) { ctx.fillStyle = `rgba(${cfg.flashRGB[1]},${Math.min(0.5, G.flash * 0.6)})`; ctx.fillRect(0, 0, viewW, viewH); }
  }
  reset();
  return { reset, onBeat, drawBackground, drawFront };
}

/* Arena base compartida por ÆDEN y EXCISION (cielo, aros de truss, pista, escenario con pantallas LED laterales) */
function nxShowArena(o, G, now) {
  const cfg = getActiveCamParams(), W = viewW, H = viewH, hz = H * cfg.horizonYRatio, t = now * 0.001, drop = o.isDrop(G);
  const bp = Math.max(0, Math.cos(G.bf * Math.PI * 2)), beat = pulseScale;
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.bgTop); g.addColorStop(0.55, o.bgBottom); g.addColorStop(1, '#050101'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const gr = Math.max(W, H) * (drop ? 0.64 : 0.46), rg = ctx.createRadialGradient(W * 0.5, hz * 0.68, 12, W * 0.5, hz * 0.68, gr);
  rg.addColorStop(0, drop ? o.glowDrop : o.glowIdle); rg.addColorStop(0.45, o.glowMid); rg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, hz + 110);
  ctx.save();
  for (let i = 0; i < 7; i++) {
    const z = (i / 7) + (t * (drop ? 0.34 : 0.15)) % (1 / 7), sc = 0.28 + Math.pow(z, 1.55) * 1.15, rw = W * 0.88 * sc, rh = H * 0.58 * sc;
    ctx.strokeStyle = o.ring(drop, bp, z); ctx.lineWidth = 1.5 + z * 2.1; ctx.strokeRect((W - rw) * 0.5, hz - rh * 0.68, rw, rh);
  }
  ctx.restore();
  const fl = nxFloor({
    side: o.side, goal: o.goal(beat), goalLine: o.accent, grid: o.grid, rail: o.rail(drop), slip: 'rgba(255,120,40,0.3)', sticky: 'rgba(255,200,60,0.28)', labelCol: o.accent, label: o.label,
    tile: (r, c, ch) => { const k = ch ? o.floorA : o.floorB, gl = beat * (drop ? 22 : 10); return `rgb(${Math.min(255, k[0] + gl) | 0},${Math.min(255, k[1] + gl * 0.4) | 0},${Math.min(255, k[2] + gl * 0.2) | 0})`; }
  });
  const sB = GOAL_ROW - 2.2, sF = GOAL_ROW, dz = 38;
  nxPoly([nxQ(-2.8, sB, dz), nxQ(COLS + 2.8, sB, dz), nxQ(COLS + 2.8, sF, dz), nxQ(-2.8, sF, dz)]); ctx.fillStyle = o.deck; ctx.fill();
  nxPoly([nxQ(-2.8, sF, 0), nxQ(COLS + 2.8, sF, 0), nxQ(COLS + 2.8, sF, dz), nxQ(-2.8, sF, dz)]); ctx.fillStyle = '#030102'; ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = o.accent; ctx.lineWidth = 3; ctx.globalAlpha = 0.7 + beat * 0.3; nxLine(nxQ(-2.8, sF, dz), nxQ(COLS + 2.8, sF, dz)); ctx.restore();
  const wBL = nxQ(-1.6, sB, dz), wBR = nxQ(COLS + 1.6, sB, dz), wT = nxQ(COLS * 0.5, sB, 330), mx = (wBL.x + wBR.x) * 0.5;
  if (o.arch) {
    ctx.beginPath(); ctx.moveTo(wBL.x, wBL.y); ctx.quadraticCurveTo(wBL.x, wT.y, mx, wT.y); ctx.quadraticCurveTo(wBR.x, wT.y, wBR.x, wBR.y); ctx.closePath(); ctx.fillStyle = 'rgba(12,3,2,0.85)'; ctx.fill();
    ctx.strokeStyle = o.ring(true, 1, 0.9); ctx.lineWidth = 2.6; ctx.globalAlpha = 0.35 + o.haloK(G) * 0.5; ctx.stroke(); ctx.globalAlpha = 1;
  } else {
    nxPoly([nxQ(-1.6, sB, dz), nxQ(COLS + 1.6, sB, dz), nxQ(COLS + 1.6, sB, 330), nxQ(-1.6, sB, 330)]); ctx.fillStyle = 'rgba(10,2,3,0.88)'; ctx.fill(); ctx.strokeStyle = o.accent; ctx.lineWidth = 2; ctx.globalAlpha = 0.5; ctx.stroke(); ctx.globalAlpha = 1;
  }
  for (const side of [-1, 1]) {
    const c0 = side < 0 ? -2.9 : COLS + 1.3, c1 = side < 0 ? -1.3 : COLS + 2.9;
    const a = nxQ(c0, sB + 0.2, dz + 14), b = nxQ(c1, sB + 0.2, dz + 14), c = nxQ(c1, sB + 0.2, 270), d = nxQ(c0, sB + 0.2, 270);
    nxPoly([d, c, b, a]); ctx.fillStyle = 'rgba(20,5,2,0.92)'; ctx.fill(); ctx.strokeStyle = drop ? o.accent : 'rgba(255,110,20,0.55)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.save(); nxPoly([d, c, b, a]); ctx.clip();
    const pw = Math.abs(b.x - a.x), ph = Math.abs(a.y - d.y), sx = Math.min(a.x, b.x);
    for (let k = 0; k < 8; k++) { const bh = (ph - 6) * (0.22 + 0.78 * Math.abs(Math.sin(t * (drop ? 10 : 5.5) + k * 0.75 + side))) * (0.65 + 0.35 * bp); ctx.fillStyle = k % 2 === 0 ? o.bar[0] : o.bar[1]; ctx.fillRect(sx + (pw / 8) * k + 1, a.y - 3 - bh, pw / 8 - 3, bh); }
    ctx.restore();
  }
  const dL = nxQ(COLS * 0.34, sB + 0.9, dz), dR = nxQ(COLS * 0.66, sB + 0.9, dz), dTL = nxQ(COLS * 0.34, sB + 0.9, dz + 28), dTR = nxQ(COLS * 0.66, sB + 0.9, dz + 28);
  nxPoly([dTL, dTR, dR, dL]); ctx.fillStyle = '#12090a'; ctx.fill(); ctx.strokeStyle = o.accent; ctx.lineWidth = 2; ctx.stroke();
  return { cfg, hz, fl };
}

/* Abanico de láseres en pantalla (idéntico al de los mockups pero con menos haces para rendimiento) */
function nxShowLasers(G, o, now, drop, charging) {
  const t = now * 0.001, hz = viewH * getActiveCamParams().horizonYRatio, W = viewW, H = viewH;
  const base = drop ? o.aDrop : (charging ? 0.22 : o.aIdle), n = drop ? o.nDrop : o.nIdle, oy = hz * 0.2;
  const sweep = Math.sin(t * (drop ? o.sweepDrop : o.sweepIdle)), bb = 0.78 + 0.34 * Math.max(0, Math.cos(G.bf * Math.PI * 2));
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const f = n > 1 ? i / (n - 1) : 0.5, ox = W * (0.06 + f * 0.88), fa = (f - 0.5) * 1.48 + sweep * 0.32 + Math.sin(t * 2 + i * 0.31) * 0.08, len = H * 1.2;
    ctx.strokeStyle = o.laserCol(i); ctx.globalAlpha = Math.min(0.85, base * bb * (0.48 + 0.52 * Math.sin(i * 1.55 + t * 4.8))); ctx.lineWidth = drop ? (i % 5 === 0 ? 2.4 : 1.2) : 1;
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + Math.sin(fa) * len, oy + Math.cos(fa) * len); ctx.stroke();
  }
  ctx.restore();
}

/* Columnas de pirotecnia en el borde del escenario */
function nxPyro(G, o, now) {
  const pulse = 0.65 + 0.35 * Math.abs(Math.sin(G.bf * Math.PI)), t = now * 0.001;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let c = 0; c < 10; c++) {
    const p = nxQ(0.15 + c * (COLS - 0.3) / 9, GOAL_ROW, 38), k = Math.max(0.4, Math.min(2.2, p.scale * 2.1)), fh = (120 + 115 * pulse) * (o.big(G) ? 1.3 : 1) * k, fw = (26 + 15 * pulse) * k;
    const gr = ctx.createLinearGradient(p.x, p.y, p.x, p.y - fh); gr.addColorStop(0, o.core); gr.addColorStop(0.35, o.mid); gr.addColorStop(0.8, o.outer); gr.addColorStop(1, 'rgba(196,24,0,0)');
    ctx.fillStyle = gr; ctx.globalAlpha = 0.82; ctx.beginPath(); ctx.moveTo(p.x - fw * 0.55, p.y);
    ctx.quadraticCurveTo(p.x - fw * 0.82, p.y - fh * 0.55, p.x + Math.sin(t * 18 + c) * 9 * k, p.y - fh); ctx.quadraticCurveTo(p.x + fw * 0.82, p.y - fh * 0.55, p.x + fw * 0.55, p.y); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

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

registerStage('elrow', () => ({ drawBackground: (now) => ElrowFX.drawBackground(now), drawFront: (now) => ElrowFX.drawFront(now), onBeat: () => ElrowFX.onBeat(), reset: () => ElrowFX.reset() }));
registerStage('tomorrowland', () => ({ drawBackground: (now) => TomorrowFX.drawBackground(now), drawFront: (now) => TomorrowFX.drawFront(now), onBeat: () => TomorrowFX.onBeat(), reset: () => TomorrowFX.reset() }));
registerStage('edc', () => ({ drawBackground: (now) => EdcFX.drawBackground(now), drawFront: (now) => EdcFX.drawFront(now), onBeat: () => EdcFX.onBeat(), reset: () => EdcFX.reset() }));
registerStage('aeden', () => ({ drawBackground: (now) => AedenFX.drawBackground(now), drawFront: (now) => AedenFX.drawFront(now), onBeat: () => AedenFX.onBeat(), reset: () => AedenFX.reset() }));
registerStage('paradox', () => ({ drawBackground: (now) => ParadoxFX.drawBackground(now), drawFront: (now) => ParadoxFX.drawFront(now), onBeat: () => ParadoxFX.onBeat(), reset: () => ParadoxFX.reset() }));
registerStage('holo_green', () => ({ drawBackground: (now) => HoloGreenFX.drawBackground(now), drawFront: (now) => HoloGreenFX.drawFront(now), onBeat: () => HoloGreenFX.onBeat(), reset: () => HoloGreenFX.reset() }));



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

registerStage('outworld_mothership', () => ({ drawBackground: (now) => OutShipFX.drawBackground(now), drawFront: (now) => OutShipFX.drawFront(now), onBeat: () => OutShipFX.onBeat(), reset: () => OutShipFX.reset() }));
registerStage('overpass', () => ({ drawBackground: (now) => OverpassFX.drawBackground(now), drawFront: (now) => OverpassFX.drawFront(now), onBeat: () => OverpassFX.onBeat(), reset: () => OverpassFX.reset() }));
registerStage('afterlife_original', () => ({ drawBackground: (now) => AfterlifeOrigFX.drawBackground(now), drawFront: (now) => AfterlifeOrigFX.drawFront(now), onBeat: () => AfterlifeOrigFX.onBeat(), reset: () => AfterlifeOrigFX.reset() }));
registerStage('chained_man', () => ({ drawBackground: (now) => ChainedManFX.drawBackground(now), drawFront: (now) => ChainedManFX.drawFront(now), onBeat: () => ChainedManFX.onBeat(), reset: () => ChainedManFX.reset() }));


/* ===== FINALE: la lógica vive aquí dentro para ver las variables del motor (player, ctx, stage...) ===== */
let finaleState = { active: false, phase: 'off', barrierUp: false, flashes: [], mode: 'lights', w: null, bonus: 0 };

function finaleResolveCfg(lv, zone) {
  if (!lv || lv.isBoss || lv.finale === false) return null;
  if (lv.finale === undefined && zone && zone.finale === false) return null;
  const zc = (zone && zone.finale && typeof zone.finale === 'object') ? zone.finale : {};
  const lc = (lv.finale && typeof lv.finale === 'object') ? lv.finale : {};
  const cfg = Object.assign({}, FINALE_DEFAULTS, zc, lc);
  cfg.reward = Object.assign({}, FINALE_DEFAULTS.reward, zc.reward || {}, lc.reward || {});
  cfg.freezeRows = Math.max(4, Math.min(14, cfg.freezeRows | 0));
  cfg.steps = Math.max(1, cfg.steps | 0);
  cfg.required = Math.max(1, Math.min(cfg.steps, cfg.required | 0));
  cfg.cadence = Math.max(1, cfg.cadence | 0);
  cfg.readyBeats = Math.max(1, cfg.readyBeats | 0);
  cfg.maxRounds = Math.max(1, cfg.maxRounds | 0);
  cfg.mode = cfg.mode === 'lights' ? 'lights' : 'bassWall';
  const wc = Object.assign({}, FINALE_WALL_DEFAULTS, (zone && FINALE_WALL_PRESETS[zone.id]) || {}, zc.wall || {}, lc.wall || {});
  const n3 = (v, def, lo, hi) => {
    const a = Array.isArray(v) ? v.slice() : (typeof v === 'number' ? [v, v, v] : def.slice());
    while (a.length < 3) a.push(a[a.length - 1]);
    return a.slice(0, 3).map(x => Math.max(lo, Math.min(hi, Math.round(+x) || lo)));
  };
  wc.waves = Math.max(4, Math.min(24, wc.waves | 0));
  wc.required = Math.max(1, Math.min(wc.waves, wc.required | 0));
  wc.directedRatio = Math.max(0, Math.min(1, +wc.directedRatio || 0));
  wc.interval = n3(wc.interval, FINALE_WALL_DEFAULTS.interval, 2, 8);
  wc.gaps = n3(wc.gaps, FINALE_WALL_DEFAULTS.gaps, 1, 4);
  wc.speed = n3(wc.speed, FINALE_WALL_DEFAULTS.speed, 1, 3);
  wc.pulseWarn = n3(wc.pulseWarn, FINALE_WALL_DEFAULTS.pulseWarn, 1, 3);
  wc.dirs = wc.dirs >= 8 ? 8 : 4;
  wc.hitVibe = Math.max(0, +wc.hitVibe || 0);
  wc.maxRounds = Math.max(1, Math.min(4, wc.maxRounds | 0));
  wc.encoreFactor = Math.max(0.3, Math.min(1, +wc.encoreFactor || 0.5));
  wc.grace = Math.max(0.1, Math.min(0.45, +wc.grace || 0.3));
  wc.assist = !!wc.assist; wc.tunnel = !!wc.tunnel;
  cfg.wall = wc;
  return cfg;
}

function finaleReset() {
  finaleState = { active: false, phase: 'off', barrierUp: false, flashes: [], mode: 'lights', w: null, bonus: 0 };
}

/* Se llama al terminar de generar el nivel (después de colocar NPC y casillas). */
function finaleSetup() {
  finaleReset();
  if (gameMode !== 'level') return;
  const cfg = finaleResolveCfg(stage, getZone());
  if (!cfg) return;
  const f = finaleState;
  f.active = true; f.cfg = cfg;
  f.endRow = GOAL_ROW + cfg.freezeRows;      // la zona del tramo final son las filas <= endRow
  f.barrierRow = GOAL_ROW + 1;                // fila de la barrera (justo antes de la meta)
  f.barrierUp = !!cfg.barrier;
  f.phase = 'armed';
  f.round = 0; f.slotIdx = 0; f.hits = 0; f.perfects = 0; f.misses = 0;
  f.slot = null; f.next = null; f.readyBeats = 0; f.wait = 0; f.openAt = 0;
  f.mode = (cfg.challenge && cfg.mode === 'bassWall') ? 'bassWall' : 'lights';
  f.w = null; f.bonus = 0;
  finalePurge();
}

/* Deja el tramo final libre de NPC, casillas especiales y coleccionables. */
function finalePurge() {
  const E = finaleState.endRow;
  const cut = (arr, pred) => { for (let i = arr.length - 1; i >= 0; i--) if (pred(arr[i])) arr.splice(i, 1); };
  if (finaleState.mode === 'bassWall') {
    /* Muro de bajo: el tramo conserva a TODOS los NPC (aportan dificultad); solo se limpian
       coleccionables y casillas especiales (un resbalón haría imposible esquivar a tiempo). */
    cut(floorCollectibles, e => e.row <= E);
    Array.from(specialTiles.keys()).forEach(k => { if (+k.split(',')[1] <= E) specialTiles.delete(k); });
    return;
  }
  [subwoofers, festivalDancers, quietNpcs, friendTrains, guards, danceCouples, fanDancers, cameraNpcs,
   totemHolders, poiSpinners, spaceSnatchers, drinkNpcs, backToBackDuos, bucketCrews, mirrorNpcs,
   singerNpcs, floorCollectibles].forEach(arr => cut(arr, e => e.row <= E));
  cut(moshPits, m => m.row - 1 <= E);
  cut(syncSquads, s => s.baseRow - 1 <= E);
  cut(friendRows, fr => Math.min(fr.row, fr.row - fr.dir * (fr.length - 1)) <= E);
  Array.from(specialTiles.keys()).forEach(k => { if (+k.split(',')[1] <= E) specialTiles.delete(k); });
}

/* --- Consultas que usa el juego --------------------------------------- */
function finaleInZone(r) { return finaleState.active && r <= finaleState.endRow; }
function finaleNpcMinRow() { return finaleState.active ? (finaleState.mode === 'bassWall' ? finaleState.barrierRow + 1 : finaleState.endRow + 1) : GOAL_ROW; }
function finaleBlocksCell(c, r) {
  const f = finaleState;
  return f.active && f.barrierUp && gameMode === 'level' && r === f.barrierRow;
}

/* Cámara: suaviza (smooth-max) para que se detenga sin corte seco al entrar al tramo final. */
function finaleCamRow(raw, off) {
  const f = finaleState;
  if (!f.active || gameMode !== 'level') return raw;
  const vy = raw - off;                                        // posición visual del jugador
  if (f.camOff === undefined && vy <= f.endRow + 3 && !cameraIntro.active && aerialBlend < 0.02) f.camOff = off;   // fija el desfase al acercarse (sin saltos)
  const o = f.camOff === undefined ? off : f.camOff;
  const k = f.cfg.camSoft, hold = f.endRow + o, d = (vy - f.endRow) * k;
  return hold + (d > 30 ? d : Math.log1p(Math.exp(d))) / k;
}

/* --- Lógica del desafío ------------------------------------------------ */
function finaleCheckEntry() {
  const f = finaleState;
  if (!f.active || f.phase !== 'armed' || player.row > f.endRow) return;
  const c = f.cfg;
  if (c.challenge) {
    f.phase = 'ready'; f.readyBeats = c.readyBeats;
    if (f.mode === 'bassWall') showToast('🔊 BASS WALL — FIND THE GAP', stage.primary);
    else showToast('🎯 FOLLOW THE LIGHTS — STEP ON THE BEAT', stage.primary);
  } else if (f.barrierUp) {
    f.phase = 'wait'; f.wait = c.barrierBeats;
    showToast('GATE LOCKED — HOLD THE GROOVE', stage.primary);
  } else {
    f.phase = 'done';
  }
}

function finalePick(fromC, fromR) {
  const f = finaleState, minR = f.barrierRow + 1, maxR = f.endRow;
  const ok = ([dc, dr]) => {
    const c = fromC + dc, r = fromR + dr;
    return c >= 0 && c < COLS && r >= minR && r <= maxR && !isCellBlockedByNpc(c, r);
  };
  const ups = [[0, -1], [0, -1], [-1, -1], [1, -1]].filter(ok);
  const lats = [[-1, 0], [1, 0]].filter(ok);
  let pool = Math.random() < f.cfg.lateral ? (lats.length ? lats : ups) : (ups.length ? ups : lats);
  if (!pool.length) pool = [[0, 1], [-1, 1], [1, 1]].filter(ok);
  if (!pool.length) return null;
  const [dc, dr] = pool[Math.floor(Math.random() * pool.length)];
  return { col: fromC + dc, row: fromR + dr };
}

function finaleLightNext() {
  const f = finaleState;
  if (f.slotIdx >= f.cfg.steps) { finaleEndRound(); return; }
  let t = null;
  const n = f.next;
  if (n && Math.abs(n.col - player.col) <= 1 && Math.abs(n.row - player.row) <= 1
      && !(n.col === player.col && n.row === player.row) && !isCellBlockedByNpc(n.col, n.row)) {
    t = { col: n.col, row: n.row };
  } else {
    t = finalePick(player.col, player.row);
  }
  if (!t) { f.slot = null; return; }
  f.slotIdx++;
  const nowT = performance.now();
  f.slot = {
    col: t.col, row: t.row, fromCol: player.col, fromRow: player.row,
    beatsLeft: f.cfg.cadence, litAt: nowT, expireAt: nowT + f.cfg.cadence * beatIntervalMs, done: false
  };
  f.next = finalePick(t.col, t.row);
}

function finaleResolve(hit, label, perfect) {
  const f = finaleState, s = f.slot;
  if (!s || s.done) return;
  s.done = true;
  const color = hit ? (perfect ? '#fee440' : '#00f5d4') : '#ff2a55';
  f.flashes.push({ col: s.col, row: s.row, color, text: label, at: performance.now() });
  if (hit) {
    f.hits++; if (perfect) f.perfects++;
    spawnParticles(s.col, s.row, color, perfect ? 12 : 8);
    audio.playSfx(true, perfect ? 1.3 : 1.1);
  } else {
    f.misses++;
    player.vibe -= f.cfg.missVibe * (1 - accFx('offBeatReduction'));
    screenShake = Math.max(screenShake, 4);
    audio.playSfx(false, 0.9);
    updateHUD();
    if (player.vibe <= 0) handlePlayerDeath('You ran out of hydration on the dancefloor!');
  }
}

function finaleEndRound() {
  const f = finaleState, c = f.cfg;
  f.slot = null; f.next = null;
  if (f.hits >= c.required) { finaleOpen('clear'); return; }
  f.round++;
  if (f.round >= c.maxRounds) { finaleOpen('mercy'); return; }
  f.slotIdx = 0; f.hits = 0; f.perfects = 0; f.misses = 0;
  f.phase = 'ready'; f.readyBeats = c.readyBeats;
  showToast(`AGAIN! NEED ${c.required}/${c.steps}`, '#ff6b00');
}

function finaleOpen(kind) {
  const f = finaleState, c = f.cfg;
  f.phase = 'done'; f.slot = null; f.next = null;
  if (f.barrierUp) { f.barrierUp = false; f.openAt = performance.now(); }
  for (let col = 0; col < COLS; col++) spawnParticles(col, f.barrierRow, stage.primary, 6);
  if (kind === 'clear') {
    const gain = Math.round(f.hits * c.reward.score + f.perfects * c.reward.perfectScore + (f.bonus || 0));
    stats.score += gain;
    player.vibe = Math.min(100, player.vibe + c.reward.vibe);
    showToast(`✔ FINALE CLEAR! +${gain}`, '#fee440');
    audio.playSfx(true, 1.5);
  } else if (kind === 'mercy') {
    showToast('THE CROWD LETS YOU THROUGH', '#00f5d4');
    audio.playSfx(true, 1.0);
  } else {
    showToast('GATE OPEN — GO!', '#00f5d4');
    audio.playSfx(true, 1.2);
  }
  screenShake = Math.max(screenShake, 8);
  updateHUD();
}

/* Se llama en cada beat (desde onBeat). */
function finaleOnBeat() {
  const f = finaleState;
  if (!f.active || gameMode !== 'level') return;
  finaleCheckEntry();
  if (f.phase === 'wait') { if (--f.wait <= 0) finaleOpen('timed'); return; }
  if (f.phase === 'ready') {
    if (--f.readyBeats <= 0) {
      if (f.mode === 'bassWall') finaleWallStart();
      else { f.phase = 'running'; f.slotIdx = 0; f.slot = null; finaleLightNext(); }
    }
    return;
  }
  if (f.phase !== 'running') return;
  if (f.mode === 'bassWall') { finaleWallBeat(); return; }
  if (player.row > f.endRow) { f.slot = null; f.next = null; return; }
  const s = f.slot;
  if (s && !s.done && --s.beatsLeft <= 0) finaleResolve(false, 'MISS');
  if (!isPlaying) return;
  if (!f.slot || f.slot.done) finaleLightNext();
}

/* Se llama después de cada movimiento válido del jugador. */
function finaleOnPlayerMove(stepsTaken, isPerfect) {
  const f = finaleState;
  if (!f.active || gameMode !== 'level') return;
  finaleCheckEntry();
  if (f.mode === 'bassWall') {
    if (f.w) { f.w.lp.col = player.col; f.w.lp.row = player.row; f.w.lastMove = { t: performance.now(), perfect: !!isPerfect }; }
    return;
  }
  if (f.phase !== 'running') return;
  const s = f.slot;
  if (!s || s.done) return;
  const visited = [{ col: player.col, row: player.row }];
  if (stepsTaken > 1 && player.trail.length) {
    const t = player.trail[player.trail.length - 1];
    visited.push({ col: t.x, row: t.y });
  }
  const hit = visited.some(v => v.col === s.col && v.row === s.row);
  if (hit) finaleResolve(true, isPerfect ? 'PERFECT' : 'GOOD', isPerfect);
  else finaleResolve(false, 'WRONG WAY');
}

/* =====================================================================
   MODO "BASS WALL" (MURO DE BAJO) — mecánica del tramo final
   ---------------------------------------------------------------------
   Olas que bajan desde el escenario hacia el jugador, una fila por beat.
   Dos tipos de ola (50/50 por defecto, ver directedRatio):
     MURO LIBRE    → fila de casillas peligrosas con 1-3 huecos; tú eliges por dónde pasar.
     PULSO DIRIGIDO→ TODO el tramo golpea menos UNA casilla pegada al jugador, marcada con
                     una flecha: hay que dar ese paso exacto (←↑→↓ y diagonales si dirs = 8).
   Tres actos: I calentar (muros libres) → II build (mezcla) → III drop (ráfaga de
   pulsos; el último pulso siempre es dirigido). Cada ola esquivada agrieta la barrera.
   Justicia: si un NPC te desplazó justo antes del golpe, ese golpe se anula (sin daño),
   pero la ola cuenta como no esquivada. Tras un golpe hay 1 beat de invulnerabilidad.
   ===================================================================== */
const WALL_DIRS4 = { L: [-1, 0], R: [1, 0], U: [0, -1], D: [0, 1] };
const WALL_DIRS8 = { L: [-1, 0], R: [1, 0], U: [0, -1], D: [0, 1], UL: [-1, -1], UR: [1, -1], DL: [-1, 1], DR: [1, 1] };
const WALL_ARROWS = { L: '←', R: '→', U: '↑', D: '↓', UL: '↖', UR: '↗', DL: '↙', DR: '↘' };
const WALL_PITCH = { L: 0.9, R: 1.3, U: 1.6, D: 0.7, UL: 1.1, UR: 1.45, DL: 0.8, DR: 1.0 };
const WALL_PHRASES = [
  ['L', 'L', 'U'], ['R', 'R', 'U'], ['L', 'R', 'L'], ['U', 'L', 'R'],
  ['R', 'L', 'R', 'U'], ['L', 'U', 'R', 'U'], ['D', 'U', 'L', 'R'], ['UL', 'UR', 'U'], ['UR', 'UL', 'U']
];

function wallShuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function wallRunsOk(types) {
  let run = 1;
  for (let i = 1; i < types.length; i++) { run = types[i] === types[i - 1] ? run + 1 : 1; if (run > 2) return false; }
  return true;
}

/* Plan de olas: acto I = muros libres, acto II = mezcla, acto III = ráfaga de pulsos (el último siempre pulso). */
function finaleWallPlan(n, ratio) {
  const a1 = Math.max(1, Math.round(n * 0.3)), a3 = Math.max(1, Math.round(n * 0.3));
  const a2 = Math.max(0, n - a1 - a3);
  const tp = ratio <= 0 ? 0 : Math.max(1, Math.min(n - 1, Math.round(n * ratio)));
  const p3 = Math.min(a3, tp), p2 = Math.min(a2, tp - p3), p1 = Math.min(Math.max(a1 - 1, 0), tp - p3 - p2);
  const mk = (cnt, p) => { const arr = []; for (let i = 0; i < cnt; i++) arr.push(i < p ? 'pulse' : 'wall'); return arr; };
  let best = null;
  for (let t = 0; t < 40; t++) {
    const s1 = ['wall'].concat(wallShuffle(mk(a1 - 1, p1)));
    const s2 = wallShuffle(mk(a2, p2));
    const s3 = wallShuffle(mk(a3, p3));
    if (p3 > 0 && s3[s3.length - 1] !== 'pulse') { const i = s3.lastIndexOf('pulse'); s3.push(s3.splice(i, 1)[0]); }
    best = [].concat(s1.map(type => ({ type, act: 0 })), s2.map(type => ({ type, act: 1 })), s3.map(type => ({ type, act: 2 })));
    if (wallRunsOk(s1.slice(-2).concat(s2))) break;
  }
  return best;
}

function finaleWallInit() {
  const f = finaleState, wc = f.cfg.wall, round = f.round | 0, enc = round > 0;
  const n = enc ? Math.max(4, Math.ceil(wc.waves * wc.encoreFactor)) : wc.waves;
  const req = enc ? Math.max(1, Math.min(n, Math.ceil(wc.required * n / wc.waves))) : wc.required;
  f.w = {
    wc, round, n, req, plan: finaleWallPlan(n, wc.directedRatio), idx: 0, beat: 0, nextAt: 0,
    walls: [], pulses: [], dodged: 0, hits: 0, forgiven: 0, chain: 0, perfects: 0, bonus: 0,
    streakHit: 0, streakClean: 0, invUntil: -1, lp: { col: player.col, row: player.row }, displacedBeat: -99,
    lastMove: { t: 0, perfect: false }, hints: [], phrase: [], gapMem: { center: null, dir: 1, side: 1 },
    act: -1, tunnelA: 0, serial: 0
  };
  f.hits = 0; f.perfects = 0; f.misses = 0; f.bonus = 0;
}

function finaleWallStart() {
  finaleWallInit();
  finaleState.phase = 'running';
}

function finaleWallLabel(f) {
  const w = f.w;
  return `WAVES ${w.dodged}/${w.req}  •  ${Math.min(w.idx, w.n)}/${w.n}`;
}

function finaleWallHaptic(pattern) {
  try {
    if (typeof navigator === 'undefined' || !navigator.vibrate) return;
    if (typeof settings !== 'undefined' && settings && settings.haptics === false) return;
    navigator.vibrate(pattern);
  } catch (e) { /* sin vibración disponible */ }
}

/* Detecta desplazamientos no voluntarios (empujones de NPC): la posición cambió sin un paso del jugador. */
function finaleWallSync() {
  const w = finaleState.w;
  if (!w) return;
  if (player.col !== w.lp.col || player.row !== w.lp.row) {
    w.displacedBeat = w.beat; w.lp.col = player.col; w.lp.row = player.row;
  }
}
function finaleWallForgiven(w) { return (w.beat - w.displacedBeat) <= 1; }

function finaleWallDodge(f, w, col, row, canPerfect) {
  w.dodged++; f.hits = w.dodged;
  w.streakClean++; w.streakHit = 0;
  const perfect = !!(canPerfect && w.lastMove.perfect && (performance.now() - w.lastMove.t) <= beatIntervalMs * 1.1);
  if (perfect) { w.perfects++; w.chain++; f.perfects = w.perfects; } else w.chain = 0;
  const mult = Math.min(3, 1 + Math.floor(w.chain / 2)), rw = f.cfg.reward;
  if (mult > 1) { w.bonus += (rw.score + (perfect ? rw.perfectScore : 0)) * (mult - 1); f.bonus = w.bonus; }
  const color = perfect ? '#fee440' : '#00f5d4';
  f.flashes.push({ col, row, color, text: perfect ? (mult > 1 ? `PERFECT x${mult}` : 'PERFECT') : 'DODGE', at: performance.now() });
  spawnParticles(col, row, color, perfect ? 12 : 8);
  audio.playSfx(true, perfect ? 1.3 : 1.1);
}

function finaleWallHit(f, w, col, row, hintCells) {
  const now = performance.now();
  if (w.beat <= w.invUntil) { w.dodged++; f.hits = w.dodged; return; }          // gracia tras un golpe: cuenta como esquivada
  if (finaleWallForgiven(w)) {                                                   // empujón de NPC: sin daño, no cuenta
    w.forgiven++;
    f.flashes.push({ col, row, color: '#7aa2ff', text: 'PUSHED!', at: now });
    return;
  }
  w.hits++; f.misses++; w.chain = 0; w.streakHit++; w.streakClean = 0; w.invUntil = w.beat + 1;
  f.flashes.push({ col, row, color: '#ff2a55', text: 'HIT', at: now });
  (hintCells || []).forEach(h => w.hints.push({ col: h.col, row: h.row, until: now + beatIntervalMs * 1.6 }));
  player.vibe -= w.wc.hitVibe * (1 - accFx('offBeatReduction'));
  screenShake = Math.max(screenShake, 6);
  audio.playSfx(false, 0.9);
  finaleWallHaptic([60, 30, 60]);
  updateHUD();
  if (player.vibe <= 0) handlePlayerDeath('You ran out of hydration on the dancefloor!');
}

function finaleWallSpawnWall(f, w, act) {
  const wc = w.wc, B = f.barrierRow;
  const helpGaps = wc.assist && w.streakHit >= 2, helpFast = wc.assist && w.streakClean >= 3;
  let speed = wc.speed[act], gapsN = wc.gaps[act];
  if (helpGaps) { gapsN++; w.streakHit = 0; }
  if (helpFast) { speed = Math.min(3, speed + 1); w.streakClean = 0; }
  gapsN = Math.max(1, Math.min(gapsN, COLS - 1));
  /* Alcanzabilidad: si ya hay un muro en camino, el jugador estará en uno de sus huecos cuando
     pase; el nuevo hueco se mide desde ahí y con los beats que separan ambos muros. */
  const prev = w.walls.filter(x => !x.resolved).sort((a, b) => a.row - b.row)[0];
  let refCol = player.col, band;
  if (prev) {
    refCol = prev.gaps.slice().sort((a, b) => Math.abs(a - player.col) - Math.abs(b - player.col))[0];
    band = Math.max(1, wc.interval[act]);
  } else {
    const dist = Math.max(1, player.row - (B + 1));
    band = Math.max(1, Math.floor(dist / (speed + 1))) + 1;
  }
  const lo = Math.max(0, refCol - band), hi = Math.min(COLS - 1, refCol + band);
  const m = w.gapMem, c0 = m.center === null ? refCol : m.center;
  const styles = act === 0 ? ['stair', 'zigzag'] : ['stair', 'zigzag', 'mirror', 'pinza'];
  const style = styles[Math.floor(Math.random() * styles.length)];
  let want;
  if (style === 'stair') { let c = c0 + m.dir; if (c < 0 || c > COLS - 1) { m.dir = -m.dir; c = c0 + m.dir; } want = [c]; }
  else if (style === 'zigzag') { m.side = -m.side; want = [m.side > 0 ? COLS - 2 : 1]; }
  else if (style === 'mirror') want = [COLS - 1 - c0];
  else want = [0, COLS - 1];
  for (let k = 0; want.length < gapsN && k < 6; k++) want.push(want[0] + (k % 2 === 0 ? 2 : -2) * (1 + (k >> 1)));
  const gaps = [];
  want.forEach(c => { const cc = Math.max(lo, Math.min(hi, c)); if (!gaps.includes(cc)) gaps.push(cc); });
  for (let d = 0; gaps.length < gapsN && d <= COLS; d++) {
    [refCol - d, refCol + d].forEach(c => { if (gaps.length < gapsN && c >= lo && c <= hi && !gaps.includes(c)) gaps.push(c); });
  }
  gaps.length = Math.min(gaps.length, gapsN);
  m.center = gaps[0];
  w.walls.push({ id: ++w.serial, row: B, speed, gaps, passed: false, resolved: false, act });
  finaleWallHaptic(25);
}

function finaleWallSpawnPulse(f, w, act) {
  const wc = w.wc, B = f.barrierRow, E = f.endRow, table = wc.dirs >= 8 ? WALL_DIRS8 : WALL_DIRS4;
  const valid = name => {
    const d = table[name]; if (!d) return false;
    const c = player.col + d[0], r = player.row + d[1];
    return c >= 0 && c < COLS && r >= B + 1 && r <= E && !isCellBlockedByNpc(c, r);
  };
  let name = null;
  for (let refill = 0; refill < 2 && !name; refill++) {
    if (!w.phrase.length) {
      const bank = WALL_PHRASES.filter(ph => ph.every(n => table[n]));
      w.phrase = bank[Math.floor(Math.random() * bank.length)].slice();
    }
    while (w.phrase.length && !name) { const nx = w.phrase.shift(); if (valid(nx)) name = nx; }
  }
  if (!name) { const opts = Object.keys(table).filter(valid); if (opts.length) name = opts[Math.floor(Math.random() * opts.length)]; }
  if (!name) return false;
  let warn = wc.pulseWarn[act];
  if (wc.assist && w.streakHit >= 2) { warn++; w.streakHit = 0; }
  const d = table[name];
  w.pulses.push({
    id: ++w.serial, name, warn, hitAt: w.beat + warn, resolved: false, act,
    from: { col: player.col, row: player.row }, hole: { col: player.col + d[0], row: player.row + d[1] }
  });
  audio.playSfx(true, WALL_PITCH[name] || 1);
  finaleWallHaptic([30, 40, 30]);
  return true;
}

function finaleWallBanner(f, w, act) {
  if (act === w.act) return;
  w.act = act;
  if (act === 1) showToast('BUILD — KEEP MOVING', stage.primary);
  else if (act === 2) showToast('DROP! FOLLOW THE ARROWS', '#ff2a55');
}

/* Se llama en cada beat mientras el desafío corre. */
function finaleWallBeat() {
  const f = finaleState, w = f.w;
  if (!w || !isPlaying) return;
  const wc = w.wc, B = f.barrierRow, E = f.endRow;
  w.beat++;
  finaleWallSync();
  w.walls.forEach(wl => { wl.row += wl.speed; });
  if (player.row <= E && w.idx < w.plan.length && w.beat >= w.nextAt) {
    const ev = w.plan[w.idx];
    let done = false;
    if (ev.type === 'pulse') {
      const approaching = w.walls.some(x => !x.resolved && x.row < player.row + 1 && (player.row - x.row) <= 4);
      if (!w.pulses.length && !approaching) {
        finaleWallBanner(f, w, ev.act);
        done = finaleWallSpawnPulse(f, w, ev.act);
        if (!done) { finaleWallSpawnWall(f, w, ev.act); done = true; }   // sin dirección válida: se convierte en muro libre
      }
    } else if (!w.pulses.length && !w.walls.some(x => x.row < B + 2)) {
      finaleWallBanner(f, w, ev.act);
      finaleWallSpawnWall(f, w, ev.act); done = true;
    }
    if (done) { w.idx++; w.nextAt = w.beat + wc.interval[ev.act]; }
  }
  setTimeout(finaleWallEval, Math.max(40, wc.grace * beatIntervalMs), f, w);
}

/* Evalúa golpes un instante después del beat (da margen al paso on-beat del jugador). */
function finaleWallEval(f, w) {
  if (finaleState !== f || f.w !== w || f.phase !== 'running' || !isPlaying) return;
  finaleWallSync();
  const E = f.endRow, inZone = player.row <= E;
  w.walls.forEach(wl => {
    if (wl.resolved) return;
    if (!inZone) { if (wl.row > E) { wl.resolved = true; w.dodged++; f.hits = w.dodged; } return; }
    if (player.row <= wl.row) {
      wl.resolved = true;
      if (wl.gaps.includes(player.col)) finaleWallDodge(f, w, player.col, player.row, true);
      else finaleWallHit(f, w, player.col, player.row, wl.gaps.map(g => ({ col: g, row: Math.min(E, Math.max(f.barrierRow + 1, wl.row)) })));
    }
  });
  w.pulses.forEach(p => {
    if (p.resolved || p.hitAt > w.beat) return;
    p.resolved = true;
    if (!inZone) { w.dodged++; f.hits = w.dodged; return; }
    const h = p.hole;
    if (player.col === h.col && player.row === h.row) finaleWallDodge(f, w, h.col, h.row, true);
    else if (isCellBlockedByNpc(h.col, h.row)) {                               // un NPC tapó el hueco: sin daño
      w.forgiven++;
      f.flashes.push({ col: h.col, row: h.row, color: '#7aa2ff', text: 'BLOCKED!', at: performance.now() });
    } else finaleWallHit(f, w, player.col, player.row, [h]);
  });
  w.walls = w.walls.filter(x => x.row <= E + 1 || (x.resolved ? false : (x.resolved = true, w.dodged++, f.hits = w.dodged, false)));
  w.pulses = w.pulses.filter(p => !p.resolved);
  if (w.idx >= w.plan.length && !w.pulses.length && w.walls.every(x => x.resolved)) finaleWallEndRound(f, w);
}

function finaleWallEndRound(f, w) {
  const c = f.cfg;
  f.slot = null; f.next = null;
  f.hits = w.dodged; f.perfects = w.perfects; f.bonus = w.bonus;
  w.walls = []; w.pulses = [];
  if (w.dodged >= w.req) { finaleOpen('clear'); return; }
  f.round++;
  if (f.round >= w.wc.maxRounds) { finaleOpen('mercy'); return; }
  f.phase = 'ready'; f.readyBeats = c.readyBeats;
  showToast('ENCORE! ONE MORE SET', '#ff6b00');
}

/* --- Dibujo del muro de bajo: pulsos, muros, pistas y túnel del drop --- */
function finaleDrawWall(now, quad, clamp01, beatP, pulse) {
  const f = finaleState, w = f.w, B = f.barrierRow, E = f.endRow;
  const RED = '#ff2a55', CY = '#00f5d4', GOLD = '#fee440';
  const segs = gaps => {
    const out = []; let s = -1;
    for (let c = 0; c <= COLS; c++) {
      const solid = c < COLS && !gaps.includes(c);
      if (solid && s < 0) s = c;
      if (!solid && s >= 0) { out.push([s, c]); s = -1; }
    }
    return out;
  };

  /* Pulsos dirigidos: el tramo entero se enrojece y la casilla segura brilla con su flecha */
  w.pulses.forEach(p => {
    if (p.resolved) return;
    const remain = (p.hitAt - w.beat) - 1 + beatP, prog = clamp01(1 - remain / Math.max(1, p.warn));
    quad(0, B + 1, COLS, E + 1);
    ctx.fillStyle = srRgba(RED, 0.07 + 0.22 * prog + 0.05 * pulse); ctx.fill();
    const h = p.hole, a = quad(h.col + 0.05, h.row + 0.05, h.col + 0.95, h.row + 0.95);
    ctx.shadowBlur = 20 * a.scale; ctx.shadowColor = CY;
    ctx.fillStyle = srRgba(CY, 0.35 + 0.25 * pulse); ctx.fill();
    ctx.strokeStyle = srRgba('#ffffff', 0.95); ctx.lineWidth = Math.max(1.5, 2.6 * a.scale); ctx.stroke();
    ctx.shadowBlur = 0;
    const c0 = P(h.col + 0.5, h.row + 0.5);
    ctx.fillStyle = srRgba(GOLD, 0.95); ctx.font = `900 ${Math.max(16, 40 * c0.scale)}px system-ui`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(WALL_ARROWS[p.name] || '•', c0.x, c0.y);
    if (player.col === p.from.col && player.row === p.from.row) {
      const pp = P(player.col + 0.5, player.row + 0.5);
      ctx.font = `900 ${Math.max(14, 30 * pp.scale)}px system-ui`;
      ctx.fillText(WALL_ARROWS[p.name] || '•', pp.x, pp.y - 70 * pp.scale);
    }
    ctx.textBaseline = 'alphabetic';
  });

  /* Muros: el sólido planea hacia su siguiente fila; la fila de destino se marca con un contorno */
  w.walls.forEach(wl => {
    const drawRow = (top0, outline) => {
      const top = Math.max(B + 1, top0), bot = Math.min(E + 1, top0 + 1);
      if (bot - top <= 0.02) return;
      segs(wl.gaps).forEach(([c0, c1]) => {
        const a = quad(c0, top, c1, bot);
        if (outline) {
          ctx.setLineDash([5, 4]); ctx.strokeStyle = srRgba(RED, 0.35); ctx.lineWidth = Math.max(1, 1.6 * a.scale); ctx.stroke(); ctx.setLineDash([]);
        } else {
          ctx.shadowBlur = 16 * a.scale; ctx.shadowColor = RED;
          ctx.fillStyle = srRgba(RED, 0.42 + 0.18 * pulse); ctx.fill();
          ctx.strokeStyle = srRgba('#ffd0d8', 0.9); ctx.lineWidth = Math.max(1.5, 2.4 * a.scale); ctx.stroke();
          ctx.shadowBlur = 0;
        }
      });
      if (!outline) wl.gaps.forEach(g => {
        const a = quad(g + 0.08, top, g + 0.92, bot);
        ctx.fillStyle = srRgba(CY, 0.14 + 0.10 * pulse); ctx.fill();
        ctx.strokeStyle = srRgba(CY, 0.8); ctx.lineWidth = Math.max(1, 1.8 * a.scale); ctx.stroke();
      });
    };
    drawRow(wl.row + wl.speed * (1 - beatP), false);
    drawRow(wl.row + wl.speed, true);
  });

  /* Pista tras un golpe: la casilla correcta parpadea */
  w.hints = w.hints.filter(h => h.until > now);
  w.hints.forEach(h => {
    const a = quad(h.col + 0.06, h.row + 0.06, h.col + 0.94, h.row + 0.94);
    ctx.fillStyle = srRgba(CY, 0.18 + 0.32 * (0.5 + 0.5 * Math.sin(now * 0.03))); ctx.fill();
    ctx.strokeStyle = srRgba('#ffffff', 0.9); ctx.lineWidth = Math.max(1.5, 2.4 * a.scale); ctx.stroke();
  });

  /* Modo túnel durante el drop: viñeta que cierra la visión */
  const target = (w.wc.tunnel && w.act === 2 && f.phase === 'running') ? 1 : 0;
  w.tunnelA += (target - w.tunnelA) * 0.06;
  if (w.tunnelA > 0.01) {
    const W = viewW, H = viewH;
    const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.25, W / 2, H / 2, Math.max(W, H) * 0.75);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${(0.55 * w.tunnelA).toFixed(3)})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
}

/* --- Dibujo: arena, barrera, casilla iluminada, siguiente y resultados --- */
function drawFinaleOverlay(now) {
  const f = finaleState;
  if (!f.active || gameMode !== 'level' || cameraIntro.active) return;
  const c = f.cfg, E = f.endRow, B = f.barrierRow;
  const clamp01 = v => Math.max(0, Math.min(1, v));
  const pulse = 0.5 + 0.5 * Math.sin(now * 0.008);
  const beatP = clamp01(1 - (now - lastBeatTime) / Math.max(1, beatIntervalMs));
  const quad = (c0, r0, c1, r1) => {
    const a = P(c0, r0), b = P(c1, r0), d = P(c1, r1), e = P(c0, r1);
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(d.x, d.y); ctx.lineTo(e.x, e.y); ctx.closePath();
    return a;
  };
  const line = (x0, y0, x1, y1) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); };
  ctx.save();
  ctx.lineCap = 'round';

  /* 1) Arena: rejilla tipo pista de baile entre la entrada y la barrera */
  const arenaA = quad(0, B + 1, COLS, E + 1);
  ctx.fillStyle = srRgba(stage.primary, 0.05 + 0.07 * beatP);
  ctx.fill();
  ctx.strokeStyle = srRgba(stage.primary, 0.16);
  ctx.lineWidth = Math.max(1, 1.4 * arenaA.scale);
  for (let cc = 1; cc < COLS; cc++) { const a = P(cc, B + 1), b = P(cc, E + 1); line(a.x, a.y, b.x, b.y); }
  for (let r = B + 2; r <= E; r++) { const a = P(0, r), b = P(COLS, r); line(a.x, a.y, b.x, b.y); }
  if (f.phase === 'armed') {
    const a = P(0, E + 1), b = P(COLS, E + 1);
    ctx.strokeStyle = srRgba(stage.primary, 0.55 + 0.35 * pulse);
    ctx.shadowBlur = 14 * a.scale; ctx.shadowColor = stage.primary;
    ctx.lineWidth = Math.max(2, 3.2 * a.scale);
    line(a.x, a.y, b.x, b.y);
    ctx.shadowBlur = 0;
    ctx.fillStyle = srRgba('#ffffff', 0.85);
    ctx.font = `900 ${Math.max(10, 13 * a.scale)}px system-ui`;
    ctx.textAlign = 'center';
    ctx.fillText('FINALE', (a.x + b.x) / 2, a.y - 6 * a.scale);
  }

  /* 2) Barrera de energía */
  const openT = f.barrierUp ? 0 : clamp01((now - f.openAt) / 650);
  if (f.barrierUp || (f.openAt && openT < 1)) {
    const prog = (f.mode === 'bassWall' && f.w) ? clamp01(f.w.dodged / Math.max(1, f.w.req)) : (c.challenge ? clamp01(f.hits / c.required) : (f.phase === 'wait' ? 1 - f.wait / c.barrierBeats : 0));
    const A = (1 - 0.55 * prog) * (1 - openT);
    const col = openT > 0 ? '#00f5d4' : '#ff2a55';
    quad(0, B, COLS, B + 1);
    ctx.fillStyle = srRgba(col, (0.14 + 0.10 * pulse) * (1 - openT));
    ctx.fill();
    const L = P(0, B + 0.5), R = P(COLS, B + 0.5);
    const hPx = 190 * L.scale * (1 - openT * openT);
    const grad = ctx.createLinearGradient(0, L.y - hPx, 0, L.y);
    grad.addColorStop(0, srRgba(col, 0));
    grad.addColorStop(0.55, srRgba(col, 0.28 * A));
    grad.addColorStop(1, srRgba(col, 0.55 * A));
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.moveTo(L.x, L.y); ctx.lineTo(R.x, R.y); ctx.lineTo(R.x, R.y - hPx); ctx.lineTo(L.x, L.y - hPx); ctx.closePath(); ctx.fill();
    ctx.shadowBlur = 12 * L.scale; ctx.shadowColor = col;
    ctx.strokeStyle = srRgba(col, 0.75 * A);
    ctx.lineWidth = Math.max(1.5, 2.6 * L.scale);
    for (let cc = 0; cc <= COLS; cc++) { const p = P(cc, B + 0.5); line(p.x, p.y, p.x, p.y - hPx); }
    for (let k = 0; k < 3; k++) {
      const y = L.y - hPx * ((now * 0.0005 + k / 3) % 1);
      ctx.strokeStyle = srRgba(col, 0.45 * A);
      line(L.x, y, R.x, y);
    }
    ctx.strokeStyle = srRgba(col, 0.95 * A); ctx.lineWidth = Math.max(2, 3.4 * L.scale);
    line(L.x, L.y - hPx, R.x, R.y - hPx);
    ctx.shadowBlur = 0;
    let label = '';
    if (f.barrierUp) {
      label = f.phase === 'running' ? `HITS ${f.hits}/${c.required}  •  STEP ${Math.min(f.slotIdx, c.steps)}/${c.steps}`
        : f.phase === 'ready' ? 'GET READY'
        : f.phase === 'wait' ? `OPENS IN ${f.wait}`
        : '🔒 LOCKED';
    }
    if (f.mode === 'bassWall' && f.w && f.barrierUp && f.phase === 'running') label = finaleWallLabel(f);
    if (label) {
      ctx.fillStyle = srRgba('#ffffff', 0.92 * (1 - openT));
      ctx.font = `900 ${Math.max(11, 15 * L.scale)}px system-ui`;
      ctx.textAlign = 'center';
      ctx.fillText(label, (L.x + R.x) / 2, L.y - hPx - 8 * L.scale);
    }
  }

  if (f.mode === 'bassWall' && f.w) finaleDrawWall(now, quad, clamp01, beatP, pulse);

  /* 3) Casilla iluminada (objetivo), siguiente tenue y flecha de dirección */
  if (f.phase === 'running' && f.slot && !f.slot.done) {
    const s = f.slot, GOLD = '#fee440';
    if (f.next) {
      const a = quad(f.next.col + 0.14, f.next.row + 0.14, f.next.col + 0.86, f.next.row + 0.86);
      ctx.fillStyle = srRgba(GOLD, 0.10); ctx.fill();
      ctx.strokeStyle = srRgba(GOLD, 0.5); ctx.lineWidth = Math.max(1, 1.6 * a.scale);
      ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]);
    }
    const p = clamp01((now - s.litAt) / Math.max(1, s.expireAt - s.litAt));
    const a = quad(s.col + 0.06, s.row + 0.06, s.col + 0.94, s.row + 0.94);
    ctx.shadowBlur = 24 * a.scale; ctx.shadowColor = GOLD;
    ctx.fillStyle = srRgba(GOLD, 0.30 + 0.18 * pulse); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = srRgba('#ffffff', 0.95); ctx.lineWidth = Math.max(1.5, 2.6 * a.scale); ctx.stroke();
    const ins = 0.06 + p * 0.36;
    quad(s.col + ins, s.row + ins, s.col + 1 - ins, s.row + 1 - ins);
    ctx.strokeStyle = srRgba(GOLD, 0.95); ctx.lineWidth = Math.max(1.5, 2.2 * a.scale); ctx.stroke();
    const o = P(s.fromCol + 0.5, s.fromRow + 0.5), q = P(s.col + 0.5, s.row + 0.5);
    const ang = Math.atan2(q.y - o.y, q.x - o.x), sz = 15 * q.scale + 3;
    ctx.beginPath();
    ctx.moveTo(q.x + Math.cos(ang) * sz, q.y + Math.sin(ang) * sz * 0.8);
    ctx.lineTo(q.x + Math.cos(ang + 2.5) * sz, q.y + Math.sin(ang + 2.5) * sz * 0.8);
    ctx.lineTo(q.x + Math.cos(ang - 2.5) * sz, q.y + Math.sin(ang - 2.5) * sz * 0.8);
    ctx.closePath();
    ctx.fillStyle = 'rgba(6,6,12,0.85)'; ctx.fill();
    ctx.strokeStyle = GOLD; ctx.lineWidth = Math.max(1.5, 2 * q.scale); ctx.stroke();
  }

  /* 4) Resultados de cada paso (aro que se expande + texto) */
  for (let i = f.flashes.length - 1; i >= 0; i--) {
    const fl = f.flashes[i], age = now - fl.at;
    if (age > 700) { f.flashes.splice(i, 1); continue; }
    const t = age / 700, q = P(fl.col + 0.5, fl.row + 0.5);
    ctx.globalAlpha = 1 - t;
    ctx.strokeStyle = fl.color; ctx.lineWidth = Math.max(1.5, 3 * q.scale);
    ctx.beginPath(); ctx.arc(q.x, q.y, (10 + 30 * t) * q.scale, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = fl.color; ctx.font = `900 ${Math.max(10, 13 * q.scale)}px system-ui`; ctx.textAlign = 'center';
    ctx.fillText(fl.text, q.x, q.y - (22 + 26 * t) * q.scale);
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}


return { STAGE_RENDERERS, getMonolithCamParams, OUTWORLD,
  finaleReset, finaleSetup, finaleOnBeat, finaleOnPlayerMove, finaleBlocksCell, finaleInZone,
  finaleNpcMinRow, finaleCamRow, drawFinaleOverlay };
}
