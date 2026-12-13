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
   renderer                → (opcional) escenario propio del nivel: 'outworld' | 'cyclops' | 'gorilla' | 'afterlife' | 'temple'.
                             Si no se pone, se usa el almacén industrial de siempre.
   bossMechanic            → (informativo) 'cyber_gorilla' / 'afterlife_colossus': el jefe marca una zona y golpea.
                             La mecánica la activa el renderer ('gorilla' / 'afterlife').
   cameraMonolith          → true ('afterlife') o 'pyramid' ('temple'): la cámara se acerca al escenario al llegar a la meta.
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
      }
    ]
  }

];
