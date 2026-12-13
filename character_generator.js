/**
 * RAVE OF THE CIRCLE — Character & Wardrobe Generator + 2.5D Layered Renderer
 * Aesthetic: Y2K × Rave × Berghain × Techno × Japan × Berlin
 * Supports: 8 directions (N, NE, E, SE, S, SW, W, NW), 2.5D perspective, NPCs & Player wardrobe
 */

(function (global) {
  'use strict';

  const DIRS_8 = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

  // Vector & 2.5D projection metadata for each of the 8 directions
  // dx/dy: screen-space movement/facing vector
  // depthY: -1 = away from camera (North/back), +1 = toward camera (South/front)
  // sideX:  -1 = left, 0 = center, +1 = right
  // showBack: true when facing away from camera (N, NE, NW)
  const DIR_8_VECTORS = {
    N:  { index: 0, angleDeg: -90,  dx:  0,     dy: -1,    depthY: -1.0,  sideX:  0,     showBack: true  },
    NE: { index: 1, angleDeg: -45,  dx:  0.707, dy: -0.707, depthY: -0.72, sideX:  0.85,  showBack: true  },
    E:  { index: 2, angleDeg:   0,  dx:  1,     dy:  0,    depthY:  0.0,  sideX:  1.0,   showBack: false },
    SE: { index: 3, angleDeg:  45,  dx:  0.707, dy:  0.707, depthY:  0.75, sideX:  0.85,  showBack: false },
    S:  { index: 4, angleDeg:  90,  dx:  0,     dy:  1,    depthY:  1.0,  sideX:  0,     showBack: false },
    SW: { index: 5, angleDeg: 135,  dx: -0.707, dy:  0.707, depthY:  0.75, sideX: -0.85,  showBack: false },
    W:  { index: 6, angleDeg: 180,  dx: -1,     dy:  0,    depthY:  0.0,  sideX: -1.0,   showBack: false },
    NW: { index: 7, angleDeg: -135, dx: -0.707, dy: -0.707, depthY: -0.72, sideX: -0.85,  showBack: true  }
  };

  function normalizeDirection8(input, fallback = 'S') {
    if (typeof input === 'string') {
      const up = input.trim().toUpperCase();
      if (DIR_8_VECTORS[up]) return up;
      // Alias support
      const aliases = {
        UP: 'N', DOWN: 'S', LEFT: 'W', RIGHT: 'E',
        FRONT: 'S', BACK: 'N',
        TOP_LEFT: 'NW', TOP_RIGHT: 'NE', BOTTOM_LEFT: 'SW', BOTTOM_RIGHT: 'SE'
      };
      if (aliases[up]) return aliases[up];
    }
    if (typeof input === 'number' && Number.isFinite(input)) {
      if (input === 1) return 'E';
      if (input === -1) return 'W';
      // Treat as angle in degrees (-180..180 or 0..360)
      let deg = ((input + 90) % 360 + 360) % 360;
      const idx = Math.round(deg / 45) % 8;
      return DIRS_8[idx];
    }
    return DIR_8_VECTORS[fallback] ? fallback : 'S';
  }

  function directionFromVector(vx, vy, fallback = 'S') {
    if ((!vx && !vy) || (Math.abs(vx) < 1e-4 && Math.abs(vy) < 1e-4)) {
      return normalizeDirection8(fallback, 'S');
    }
    const deg = (Math.atan2(vy, vx) * 180) / Math.PI;
    const shifted = ((deg + 90) % 360 + 360) % 360;
    const idx = Math.round(shifted / 45) % 8;
    return DIRS_8[idx];
  }

  // ============================================================================
  // 1. DETERMINISTIC PRNG & HELPERS
  // ============================================================================
  function createRNG(seed) {
    let s = (typeof seed === 'number' ? seed : hashString(String(seed || Date.now()))) >>> 0;
    return function next() {
      s += 0x6D2B79F5;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashString(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function pick(rng, arr) {
    return arr[Math.floor(rng() * arr.length)];
  }

  function weightedPick(rng, entries) {
    let total = 0;
    for (let i = 0; i < entries.length; i++) total += entries[i].w;
    if (total <= 0) return entries[0].id;
    let r = rng() * total;
    for (let i = 0; i < entries.length; i++) {
      r -= entries[i].w;
      if (r <= 0) return entries[i].id;
    }
    return entries[entries.length - 1].id;
  }

  function hexToRgba(hex, alpha) {
    if (!hex || hex[0] !== '#') return hex || `rgba(255,255,255,${alpha})`;
    let c = hex.slice(1);
    if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    const num = parseInt(c, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r},${g},${b},${alpha})`;
  }

  function shadeHex(hex, amt) {
    if (!hex || hex[0] !== '#') return hex;
    let c = hex.slice(1);
    if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    const num = parseInt(c, 16);
    const r = Math.min(255, Math.max(0, ((num >> 16) & 255) + amt));
    const g = Math.min(255, Math.max(0, ((num >> 8) & 255) + amt));
    const b = Math.min(255, Math.max(0, (num & 255) + amt));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  // ============================================================================
  // 2. BODY PROPORTIONS (HEGEMONIC + DIVERSE) & SKIN/HAIR PALETTES
  // ============================================================================
  const BODY_RIGS = {
    hegemonic_masc: {
      id: 'hegemonic_masc',
      gender: 'masc',
      heightScale: 1.04,
      headScale: 0.96,
      shoulderW: 1.24,
      chestW: 1.18,
      waistW: 0.88,
      hipW: 0.92,
      armW: 1.14,
      legW: 1.06,
      torsoLen: 1.03,
      legLen: 1.04,
      bustContour: 0.0
    },
    hegemonic_fem: {
      id: 'hegemonic_fem',
      gender: 'fem',
      heightScale: 0.98,
      headScale: 0.98,
      shoulderW: 0.92,
      chestW: 0.98,
      waistW: 0.74,
      hipW: 1.12,
      armW: 0.86,
      legW: 0.96,
      torsoLen: 0.97,
      legLen: 1.03,
      bustContour: 1.0
    },
    runway_slim: {
      id: 'runway_slim',
      gender: 'andro',
      heightScale: 1.08,
      headScale: 0.93,
      shoulderW: 0.96,
      chestW: 0.90,
      waistW: 0.76,
      hipW: 0.92,
      armW: 0.82,
      legW: 0.86,
      torsoLen: 1.02,
      legLen: 1.10,
      bustContour: 0.35
    },
    stocky_power: {
      id: 'stocky_power',
      gender: 'masc',
      heightScale: 0.98,
      headScale: 1.02,
      shoulderW: 1.32,
      chestW: 1.30,
      waistW: 1.22,
      hipW: 1.14,
      armW: 1.28,
      legW: 1.22,
      torsoLen: 1.02,
      legLen: 0.94,
      bustContour: 0.15
    },
    curvy_soft: {
      id: 'curvy_soft',
      gender: 'fem',
      heightScale: 0.96,
      headScale: 1.01,
      shoulderW: 1.02,
      chestW: 1.16,
      waistW: 0.98,
      hipW: 1.32,
      armW: 1.06,
      legW: 1.20,
      torsoLen: 0.98,
      legLen: 0.96,
      bustContour: 1.25
    },
    petite_compact: {
      id: 'petite_compact',
      gender: 'fem',
      heightScale: 0.89,
      headScale: 1.05,
      shoulderW: 0.88,
      chestW: 0.90,
      waistW: 0.78,
      hipW: 0.98,
      armW: 0.84,
      legW: 0.90,
      torsoLen: 0.93,
      legLen: 0.91,
      bustContour: 0.75
    },
    lanky_tall: {
      id: 'lanky_tall',
      gender: 'masc',
      heightScale: 1.10,
      headScale: 0.94,
      shoulderW: 1.04,
      chestW: 0.98,
      waistW: 0.86,
      hipW: 0.90,
      armW: 0.88,
      legW: 0.90,
      torsoLen: 1.05,
      legLen: 1.12,
      bustContour: 0.0
    }
  };

  const SKIN_TONES = [
    '#F6D7C3', '#EBC1A8', '#DFA989', '#C98A68',
    '#A86B4C', '#844E35', '#5E3524', '#F1D0C5'
  ];

  const HAIR_COLORS = [
    '#0E0E12', '#1C1B22', '#2E231D', '#5A3A28',
    '#D8D6DF', '#E8E2C8', '#23D5AB', '#FF2A85',
    '#38BDF8', '#A855F7', '#B91C1C'
  ];

  const HAIR_STYLES = {
    masc: ['buzz_fade', 'berlin_mullet', 'tokyo_spiky', 'undercut_slick', 'shaved_clean', 'curtain_y2k'],
    fem: ['hime_cut', 'cyber_twin_buns', 'sleek_bob', 'long_layers', 'high_ponytail', 'buzz_bleached'],
    andro: ['berlin_mullet', 'sleek_bob', 'curtain_y2k', 'buzz_bleached', 'tokyo_spiky', 'shaved_clean']
  };

  // ============================================================================
  // 3. COLOR PALETTES (BERLIN / TOKYO / Y2K RAVE)
  // ============================================================================
  const AESTHETIC_PALETTES = {
    berghain_mono: {
      primary: '#111216',
      secondary: '#1F2229',
      accent: '#E11D48',
      trim: '#94A3B8',
      metal: '#CBD5E1',
      lens: '#090A0D'
    },
    berlin_industrial: {
      primary: '#16181D',
      secondary: '#2B303A',
      accent: '#F59E0B',
      trim: '#64748B',
      metal: '#E2E8F0',
      lens: '#1E293B'
    },
    tokyo_cyber: {
      primary: '#141722',
      secondary: '#E2E8F0',
      accent: '#00F0FF',
      trim: '#38BDF8',
      metal: '#F8FAFC',
      lens: '#06B6D4'
    },
    harajuku_acid: {
      primary: '#18181B',
      secondary: '#27272A',
      accent: '#A3E635',
      trim: '#F472B6',
      metal: '#E4E4E7',
      lens: '#84CC16'
    },
    y2k_chrome_pink: {
      primary: '#1E1B24',
      secondary: '#CBD5E1',
      accent: '#FF2A85',
      trim: '#F472B6',
      metal: '#F1F5F9',
      lens: '#EC4899'
    },
    rave_ultraviolet: {
      primary: '#13111C',
      secondary: '#251E3E',
      accent: '#A855F7',
      trim: '#22D3EE',
      metal: '#DDD6FE',
      lens: '#8B5CF6'
    }
  };

  // ============================================================================
  // 4. WARDROBE CATALOG (TOPS, BOTTOMS, HATS, SHOES, SHADES, ACCESSORIES)
  // ============================================================================
  const WARDROBE_CATALOG = {
    tops: [
      'berghain_mesh',
      'tech_harness_crop',
      'y2k_baby_tee',
      'tokyo_oversized_hoodie',
      'cyber_tactical_vest',
      'ribbed_tank',
      'asym_cutout_top',
      'vinyl_corset'
    ],
    bottoms: [
      'wide_cargo_straps',
      'y2k_baggy_denim',
      'vinyl_rave_pants',
      'cyber_mini_pleats',
      'tech_shorts_leggings',
      'berlin_leather_pants',
      'asym_layered_skirt'
    ],
    shoes: [
      'platform_combat_boots',
      'y2k_chunky_sneakers',
      'cyber_tabi_boots',
      'tech_runners',
      'knee_high_buckles'
    ],
    hats: [
      'none',
      'berlin_beanie',
      'y2k_bucket_hat',
      'cyber_visor_cap',
      'tech_headband_phones',
      'fur_rave_hood'
    ],
    shades: [
      'none',
      'berlin_speed_shades',
      'y2k_wraparound',
      'tinted_rimless_pink_cyan',
      'cyber_mono_visor',
      'goggles_forehead'
    ],
    accessories: [
      'none',
      'crossbody_chest_rig',
      'chain_belt_wallet',
      'fingerless_gloves_armwarmers',
      'choker_padlock',
      'led_glow_cuffs',
      'leg_warmers_flared'
    ]
  };

  // ============================================================================
  // 5. ZONE & ARCHETYPE COHERENCE RULES
  // ============================================================================
  const ZONE_PROFILES = {
    berghain: {
      palettes: [
        { id: 'berghain_mono', w: 50 },
        { id: 'berlin_industrial', w: 35 },
        { id: 'rave_ultraviolet', w: 15 }
      ],
      tops: [
        { id: 'berghain_mesh', w: 32 },
        { id: 'tech_harness_crop', w: 24 },
        { id: 'ribbed_tank', w: 18 },
        { id: 'vinyl_corset', w: 14 },
        { id: 'cyber_tactical_vest', w: 12 }
      ],
      bottoms: [
        { id: 'berlin_leather_pants', w: 34 },
        { id: 'vinyl_rave_pants', w: 28 },
        { id: 'tech_shorts_leggings', w: 20 },
        { id: 'wide_cargo_straps', w: 18 }
      ],
      shoes: [
        { id: 'platform_combat_boots', w: 50 },
        { id: 'knee_high_buckles', w: 25 },
        { id: 'cyber_tabi_boots', w: 15 },
        { id: 'tech_runners', w: 10 }
      ],
      hats: [
        { id: 'none', w: 55 },
        { id: 'berlin_beanie', w: 30 },
        { id: 'tech_headband_phones', w: 15 }
      ],
      shades: [
        { id: 'berlin_speed_shades', w: 48 },
        { id: 'y2k_wraparound', w: 22 },
        { id: 'none', w: 20 },
        { id: 'cyber_mono_visor', w: 10 }
      ],
      accessories: [
        { id: 'choker_padlock', w: 28 },
        { id: 'chain_belt_wallet', w: 25 },
        { id: 'crossbody_chest_rig', w: 22 },
        { id: 'fingerless_gloves_armwarmers', w: 15 },
        { id: 'none', w: 10 }
      ]
    },

    tokyo: {
      palettes: [
        { id: 'tokyo_cyber', w: 40 },
        { id: 'harajuku_acid', w: 35 },
        { id: 'y2k_chrome_pink', w: 25 }
      ],
      tops: [
        { id: 'tokyo_oversized_hoodie', w: 26 },
        { id: 'asym_cutout_top', w: 24 },
        { id: 'cyber_tactical_vest', w: 22 },
        { id: 'y2k_baby_tee', w: 18 },
        { id: 'tech_harness_crop', w: 10 }
      ],
      bottoms: [
        { id: 'wide_cargo_straps', w: 34 },
        { id: 'asym_layered_skirt', w: 22 },
        { id: 'cyber_mini_pleats', w: 20 },
        { id: 'y2k_baggy_denim', w: 14 },
        { id: 'tech_shorts_leggings', w: 10 }
      ],
      shoes: [
        { id: 'y2k_chunky_sneakers', w: 42 },
        { id: 'cyber_tabi_boots', w: 28 },
        { id: 'platform_combat_boots', w: 18 },
        { id: 'tech_runners', w: 12 }
      ],
      hats: [
        { id: 'y2k_bucket_hat', w: 28 },
        { id: 'cyber_visor_cap', w: 24 },
        { id: 'tech_headband_phones', w: 20 },
        { id: 'none', w: 18 },
        { id: 'fur_rave_hood', w: 10 }
      ],
      shades: [
        { id: 'y2k_wraparound', w: 32 },
        { id: 'tinted_rimless_pink_cyan', w: 28 },
        { id: 'cyber_mono_visor', w: 18 },
        { id: 'goggles_forehead', w: 12 },
        { id: 'none', w: 10 }
      ],
      accessories: [
        { id: 'leg_warmers_flared', w: 30 },
        { id: 'fingerless_gloves_armwarmers', w: 24 },
        { id: 'crossbody_chest_rig', w: 20 },
        { id: 'led_glow_cuffs', w: 16 },
        { id: 'chain_belt_wallet', w: 10 }
      ]
    },

    y2k_rave: {
      palettes: [
        { id: 'y2k_chrome_pink', w: 38 },
        { id: 'rave_ultraviolet', w: 34 },
        { id: 'harajuku_acid', w: 28 }
      ],
      tops: [
        { id: 'y2k_baby_tee', w: 28 },
        { id: 'asym_cutout_top', w: 24 },
        { id: 'ribbed_tank', w: 20 },
        { id: 'tech_harness_crop', w: 16 },
        { id: 'tokyo_oversized_hoodie', w: 12 }
      ],
      bottoms: [
        { id: 'y2k_baggy_denim', w: 32 },
        { id: 'vinyl_rave_pants', w: 24 },
        { id: 'cyber_mini_pleats', w: 22 },
        { id: 'wide_cargo_straps', w: 22 }
      ],
      shoes: [
        { id: 'y2k_chunky_sneakers', w: 45 },
        { id: 'platform_combat_boots', w: 30 },
        { id: 'knee_high_buckles', w: 15 },
        { id: 'tech_runners', w: 10 }
      ],
      hats: [
        { id: 'y2k_bucket_hat', w: 30 },
        { id: 'fur_rave_hood', w: 22 },
        { id: 'none', w: 24 },
        { id: 'cyber_visor_cap', w: 14 },
        { id: 'berlin_beanie', w: 10 }
      ],
      shades: [
        { id: 'tinted_rimless_pink_cyan', w: 38 },
        { id: 'y2k_wraparound', w: 34 },
        { id: 'berlin_speed_shades', w: 16 },
        { id: 'none', w: 12 }
      ],
      accessories: [
        { id: 'led_glow_cuffs', w: 30 },
        { id: 'leg_warmers_flared', w: 24 },
        { id: 'chain_belt_wallet', w: 22 },
        { id: 'choker_padlock', w: 14 },
        { id: 'fingerless_gloves_armwarmers', w: 10 }
      ]
    }
  };

  const ARCHETYPE_OVERRIDES = {
    berghain_mesh: {
      zone: 'berghain',
      forced: { tops: 'berghain_mesh', shades: 'berlin_speed_shades', shoes: 'platform_combat_boots' }
    },
    cyber_harness: {
      zone: 'tokyo',
      forced: { tops: 'tech_harness_crop', accessories: 'crossbody_chest_rig' }
    },
    wasteland_goggles: {
      zone: 'berlin_industrial',
      forced: { shades: 'goggles_forehead', bottoms: 'wide_cargo_straps', shoes: 'platform_combat_boots' }
    },
    visor_phone: {
      zone: 'y2k_rave',
      forced: { shades: 'cyber_mono_visor', accessories: 'led_glow_cuffs' }
    },
    guard: {
      zone: 'berghain',
      rigPool: ['hegemonic_masc', 'stocky_power'],
      forced: {
        tops: 'cyber_tactical_vest',
        bottoms: 'wide_cargo_straps',
        shoes: 'platform_combat_boots',
        shades: 'berlin_speed_shades',
        accessories: 'crossbody_chest_rig'
      }
    }
  };

  // ============================================================================
  // 6. CHARACTER GENERATOR API (FOR NPCS & PLAYER)
  // ============================================================================
  function generateCharacterSpec(options = {}) {
    const seed = options.seed !== undefined ? options.seed : Math.floor(Math.random() * 1e9);
    const rng = createRNG(seed);

    const archetypeKey = options.archetype || null;
    const archRule = archetypeKey && ARCHETYPE_OVERRIDES[archetypeKey] ? ARCHETYPE_OVERRIDES[archetypeKey] : null;

    let zoneKey = options.zone || (archRule && archRule.zone) || pick(rng, ['berghain', 'tokyo', 'y2k_rave']);
    if (!ZONE_PROFILES[zoneKey]) zoneKey = 'berghain';
    const zoneRule = ZONE_PROFILES[zoneKey];

    let rigKey = options.bodyRig || null;
    if (!rigKey || !BODY_RIGS[rigKey]) {
      let pool = Object.keys(BODY_RIGS);
      if (archRule && archRule.rigPool) {
        pool = archRule.rigPool;
      } else if (options.gender) {
        pool = pool.filter(k => BODY_RIGS[k].gender === options.gender || BODY_RIGS[k].gender === 'andro');
      }
      rigKey = pick(rng, pool);
    }
    const rig = { ...BODY_RIGS[rigKey] };

    rig.heightScale *= 0.97 + rng() * 0.06;
    rig.shoulderW *= 0.96 + rng() * 0.08;
    rig.hipW *= 0.96 + rng() * 0.08;

    const paletteKey = options.palette || weightedPick(rng, zoneRule.palettes);
    const basePal = AESTHETIC_PALETTES[paletteKey] || AESTHETIC_PALETTES.berghain_mono;
    const palette = {
      ...basePal,
      ...(options.colors || {})
    };

    const forced = { ...(archRule ? archRule.forced : {}), ...(options.wardrobe || {}) };
    const wardrobe = {
      tops: forced.tops || weightedPick(rng, zoneRule.tops),
      bottoms: forced.bottoms || weightedPick(rng, zoneRule.bottoms),
      shoes: forced.shoes || weightedPick(rng, zoneRule.shoes),
      hats: forced.hats || weightedPick(rng, zoneRule.hats),
      shades: forced.shades || weightedPick(rng, zoneRule.shades),
      accessories: forced.accessories || weightedPick(rng, zoneRule.accessories)
    };

    if (!forced.bottoms && rig.gender === 'masc' && (wardrobe.bottoms === 'cyber_mini_pleats' || wardrobe.bottoms === 'asym_layered_skirt')) {
      if (rng() < 0.72) wardrobe.bottoms = 'wide_cargo_straps';
    }

    const skinColor = options.skinColor || pick(rng, SKIN_TONES);
    const hairColor = options.hairColor || pick(rng, HAIR_COLORS);
    const hairStyle = options.hairStyle || pick(rng, HAIR_STYLES[rig.gender] || HAIR_STYLES.andro);

    const details = {
      fabricSheen: wardrobe.tops === 'vinyl_corset' || wardrobe.bottoms === 'vinyl_rave_pants' || wardrobe.bottoms === 'berlin_leather_pants',
      hasGraphicPrint: wardrobe.tops === 'y2k_baby_tee' || wardrobe.tops === 'tokyo_oversized_hoodie',
      graphicSymbol: pick(rng, ['08', 'Y2K', '東京', '909', 'VOID', 'BPM']),
      strapCount: 2 + Math.floor(rng() * 3),
      glowPulseOffset: rng() * Math.PI * 2
    };

    return {
      seed,
      zone: zoneKey,
      archetype: archetypeKey,
      gender: rig.gender,
      rig,
      skinColor,
      hairColor,
      hairStyle,
      palette,
      wardrobe,
      details
    };
  }

  function equipWardrobeSlot(spec, slot, itemId) {
    if (!WARDROBE_CATALOG[slot] || !WARDROBE_CATALOG[slot].includes(itemId)) return spec;
    return {
      ...spec,
      wardrobe: {
        ...spec.wardrobe,
        [slot]: itemId
      }
    };
  }

  // ============================================================================
  // 7. PROCEDURAL TEXTURES & MICRO-DETAIL HELPERS
  // ============================================================================
  function drawMeshPattern(ctx, x, y, w, h, lineColor, spacing) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 0.8;
    const step = spacing || 4;
    for (let dx = -h; dx < w + h; dx += step) {
      ctx.beginPath();
      ctx.moveTo(x + dx, y);
      ctx.lineTo(x + dx + h, y + h);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x + dx + h, y);
      ctx.lineTo(x + dx, y + h);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawVinylHighlight(ctx, x, y, w, h, alpha) {
    ctx.save();
    const grad = ctx.createLinearGradient(x, y, x + w, y + h * 0.6);
    grad.addColorStop(0, `rgba(255,255,255,${alpha || 0.24})`);
    grad.addColorStop(0.45, 'rgba(255,255,255,0.03)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }

  function drawStitching(ctx, x1, y1, x2, y2, color) {
    ctx.save();
    ctx.strokeStyle = color || 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 0.9;
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function drawBuckle(ctx, cx, cy, w, h, metalColor) {
    ctx.save();
    ctx.strokeStyle = metalColor || '#CBD5E1';
    ctx.lineWidth = 1.3;
    ctx.strokeRect(cx - w * 0.5, cy - h * 0.5, w, h);
    ctx.beginPath();
    ctx.moveTo(cx, cy - h * 0.5);
    ctx.lineTo(cx, cy + h * 0.5);
    ctx.stroke();
    ctx.restore();
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  // ============================================================================
  // 8. 2.5D LAYERED HUMAN + WARDROBE RENDERER (8 DIRECTIONS + PERSPECTIVE)
  // ============================================================================
  /**
   * Renders a character in 2.5D perspective across 8 directions ('N','NE','E','SE','S','SW','W','NW').
   * @param {CanvasRenderingContext2D} ctx
   * @param {Object} spec - Output from generateCharacterSpec()
   * @param {Object} state - {
   *   x, y, scale,
   *   direction / facing: 'N'|'NE'|'E'|'SE'|'S'|'SW'|'W'|'NW' (or angle/legacy 1/-1),
   *   perspectivePitch: 0..1 (2.5D camera tilt, default 0.55),
   *   time, walkPhase, danceEnergy, isMoving
   * }
   */
  function drawStyledHuman25D(ctx, spec, state = {}) {
    const x = state.x || 0;
    const y = state.y || 0;
    const baseScale = (state.scale || 1) * spec.rig.heightScale;

    const rawDir = state.direction !== undefined ? state.direction : state.facing;
    const dirKey = normalizeDirection8(rawDir, 'S');
    const dirInfo = DIR_8_VECTORS[dirKey];

    const pitch = state.perspectivePitch !== undefined
      ? Math.max(0.15, Math.min(1.0, state.perspectivePitch))
      : 0.55;

    const time = state.time || 0;
    const walkPhase = state.walkPhase || 0;
    const danceEnergy = state.danceEnergy !== undefined ? state.danceEnergy : 0.35;
    const isMoving = Boolean(state.isMoving);

    const rig = spec.rig;
    const pal = spec.palette;
    const w = spec.wardrobe;

    // 8-directional foreshortening & lateral offset
    const sideX = dirInfo.sideX;
    const depthY = dirInfo.depthY;
    const isBack = dirInfo.showBack;
    const profileFactor = Math.abs(sideX); // 0 for N/S, 0.85 for diagonals, 1 for E/W
    const widthForeshorten = 1.0 - profileFactor * 0.28; // narrower silhouette in side view
    const turnOffsetX = sideX * 2.8;
    const turnOffsetY = -depthY * 1.4 * pitch;

    // Groove & stride kinematics
    const beat = Math.sin(time * 7.2 + spec.details.glowPulseOffset);
    const bounceY = isMoving
      ? Math.abs(Math.sin(walkPhase)) * 3.5
      : Math.max(0, beat) * 2.4 * danceEnergy;

    // Stride projects along movement vector in 2.5D (horizontal + foreshortened vertical)
    const strideMag = isMoving ? Math.sin(walkPhase) * 6.5 : Math.sin(time * 3.6) * 1.4 * danceEnergy;
    const strideX = strideMag * (dirInfo.dx !== 0 ? dirInfo.dx : sideX * 0.65);
    const strideY = strideMag * (dirInfo.dy !== 0 ? dirInfo.dy * 0.42 * pitch : 0);

    const armSwing = isMoving ? -Math.sin(walkPhase) * 7.5 : Math.cos(time * 7.2) * 3.2 * danceEnergy;
    const hipSway = Math.sin(isMoving ? walkPhase : time * 3.6) * (rig.gender === 'fem' ? 2.0 : 1.0) * (1 - profileFactor * 0.4);

    // Base anatomical dimensions
    const legH = 26 * rig.legLen * (1 - depthY * 0.05 * pitch);
    const torsoH = 24 * rig.torsoLen;
    const headR = 8.2 * rig.headScale;

    const shoulderHalf = 11.5 * rig.shoulderW * widthForeshorten;
    const chestHalf = 10.2 * rig.chestW * widthForeshorten;
    const waistHalf = 7.8 * rig.waistW * widthForeshorten;
    const hipHalf = 9.8 * rig.hipW * widthForeshorten;
    const legThick = 4.6 * rig.legW;
    const armThick = 3.6 * rig.armW;

    const footY = 0;
    const hipY = -legH - bounceY;
    const waistY = hipY - torsoH * 0.42;
    const chestY = hipY - torsoH * 0.78;
    const shoulderY = hipY - torsoH;
    const neckY = shoulderY - 3.5;
    const headCenterY = neckY - headR * 0.85;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(baseScale, baseScale);

    // --------------------------------------------------------------------------
    // LAYER 0: Ground Contact Shadow & Direction Indicator Ring
    // --------------------------------------------------------------------------
    ctx.save();
    const shadowRadiusX = Math.max(8, hipHalf * 1.35 * (1 + profileFactor * 0.25));
    const shadowRadiusY = Math.max(3.2, (3.2 + pitch * 3.4));
    ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.beginPath();
    ctx.ellipse(0, 2, shadowRadiusX, shadowRadiusY, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = hexToRgba(pal.accent, 0.25 + 0.15 * Math.max(0, beat));
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 2, shadowRadiusX * 1.12, shadowRadiusY * 1.18, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Subtle 8-dir facing tick on ground ring
    const tickX = dirInfo.dx * shadowRadiusX * 1.12;
    const tickY = 2 + dirInfo.dy * shadowRadiusY * 1.18 * pitch;
    ctx.fillStyle = pal.accent;
    ctx.beginPath();
    ctx.arc(tickX, tickY, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // --------------------------------------------------------------------------
    // LAYER 1: Back Hair Cascade (for long hair in front/side; back-view is drawn on head layer)
    // --------------------------------------------------------------------------
    if (!isBack && (spec.hairStyle === 'long_layers' || spec.hairStyle === 'hime_cut')) {
      ctx.save();
      ctx.fillStyle = spec.hairColor;
      roundRectPath(
        ctx,
        -headR * 1.08 + turnOffsetX * 0.3,
        headCenterY - headR * 0.4,
        headR * 2.16,
        torsoH * 0.72,
        5
      );
      ctx.fill();
      ctx.restore();
    }

    // --------------------------------------------------------------------------
    // LAYER 2: Legs, Bottoms, Leg Warmers & Shoes
    // --------------------------------------------------------------------------
    const spreadX = hipHalf * (0.34 + 0.22 * (1 - profileFactor * 0.55));
    const spreadY = depthY * 1.6 * pitch;

    const leftHipX = -spreadX + hipSway * 0.5 + turnOffsetX * 0.4;
    const rightHipX = spreadX + hipSway * 0.5 + turnOffsetX * 0.4;

    const leftFootX = -spreadX - strideX + turnOffsetX * 0.35;
    const rightFootX = spreadX + strideX + turnOffsetX * 0.35;

    const leftFootY = footY - spreadY - strideY - (isMoving ? Math.max(0, -Math.cos(walkPhase)) * 3 : 0);
    const rightFootY = footY + spreadY + strideY - (isMoving ? Math.max(0, Math.cos(walkPhase)) * 3 : 0);

    // Depth-sort legs so the closer leg in 2.5D renders in front
    const legA = {
      id: 'L',
      hx: leftHipX,
      hy: hipY - spreadY * 0.5,
      fx: leftFootX,
      fy: leftFootY,
      side: -1,
      depth: -spreadY
    };
    const legB = {
      id: 'R',
      hx: rightHipX,
      hy: hipY + spreadY * 0.5,
      fx: rightFootX,
      fy: rightFootY,
      side: 1,
      depth: spreadY
    };
    const orderedLegs = legA.depth <= legB.depth ? [legA, legB] : [legB, legA];

    drawLegsAndBottoms(ctx, {
      orderedLegs,
      hipY,
      hipHalf, waistHalf, waistY, legThick, legH,
      pal, skinColor: spec.skinColor,
      bottomType: w.bottoms,
      accessoryType: w.accessories,
      shoeType: w.shoes,
      dirInfo, pitch, turnOffsetX,
      time, strideMag
    });

    // --------------------------------------------------------------------------
    // LAYER 3: Far Arm (2.5D depth ordering)
    // --------------------------------------------------------------------------
    const farSide = sideX >= 0 ? -1 : 1;
    const nearSide = -farSide;

    drawArm(ctx, {
      side: farSide,
      shoulderX: farSide * shoulderHalf + turnOffsetX * 0.5,
      shoulderY: shoulderY + 2 - farSide * depthY * 1.2 * pitch,
      swing: -armSwing,
      armThick,
      torsoH,
      skinColor: spec.skinColor,
      pal,
      topType: w.tops,
      accessoryType: w.accessories,
      dirInfo,
      beat
    });

    // --------------------------------------------------------------------------
    // LAYER 4: Torso & Tops + Chest/Back Accessories
    // --------------------------------------------------------------------------
    drawTorsoAndTop(ctx, {
      shoulderHalf, chestHalf, waistHalf, hipHalf,
      shoulderY, chestY, waistY, hipY, torsoH,
      hipSway, turnOffsetX, turnOffsetY,
      rig, pal,
      skinColor: spec.skinColor,
      topType: w.tops,
      accessoryType: w.accessories,
      details: spec.details,
      dirInfo, isBack, pitch,
      beat
    });

    // --------------------------------------------------------------------------
    // LAYER 5: Near Arm
    // --------------------------------------------------------------------------
    drawArm(ctx, {
      side: nearSide,
      shoulderX: nearSide * shoulderHalf + turnOffsetX * 0.5,
      shoulderY: shoulderY + 2 - nearSide * depthY * 1.2 * pitch,
      swing: armSwing,
      armThick,
      torsoH,
      skinColor: spec.skinColor,
      pal,
      topType: w.tops,
      accessoryType: w.accessories,
      dirInfo,
      beat
    });

    // --------------------------------------------------------------------------
    // LAYER 6: Neck, Head, Hair, Shades & Hats
    // --------------------------------------------------------------------------
    drawHeadAndHeadgear(ctx, {
      headCenterY, neckY, shoulderY, headR,
      dirInfo, turnOffsetX, turnOffsetY, pitch,
      skinColor: spec.skinColor,
      hairColor: spec.hairColor,
      hairStyle: spec.hairStyle,
      pal,
      shadesType: w.shades,
      hatType: w.hats,
      accessoryType: w.accessories,
      beat
    });

    ctx.restore();
  }

  // ============================================================================
  // 9. SUB-RENDERERS FOR BODY PARTS & GARMENTS (8-DIRECTION AWARE)
  // ============================================================================
  function drawLegsAndBottoms(ctx, p) {
    const {
      orderedLegs, hipY,
      hipHalf, waistHalf, waistY, legThick,
      pal, skinColor, bottomType, accessoryType, shoeType,
      dirInfo, pitch, turnOffsetX, time, strideMag
    } = p;

    let widthMult = 1.0;
    if (bottomType === 'wide_cargo_straps' || bottomType === 'y2k_baggy_denim') widthMult = 1.68;
    else if (bottomType === 'vinyl_rave_pants') widthMult = 1.42;
    else if (bottomType === 'berlin_leather_pants') widthMult = 1.12;
    else if (bottomType === 'cyber_mini_pleats' || bottomType === 'asym_layered_skirt') widthMult = 0.92;

    const isShortOrSkirt = (
      bottomType === 'cyber_mini_pleats' ||
      bottomType === 'asym_layered_skirt' ||
      bottomType === 'tech_shorts_leggings'
    );

    orderedLegs.forEach(leg => {
      const kneeX = (leg.hx + leg.fx) * 0.5 + leg.side * 1.1;
      const kneeY = (leg.hy + leg.fy) * 0.5;
      const topW = legThick * (isShortOrSkirt ? 0.94 : widthMult);
      const botW = legThick * (isShortOrSkirt ? 0.76 : widthMult * 1.14);

      ctx.save();
      if (bottomType === 'cyber_mini_pleats' || bottomType === 'asym_layered_skirt') {
        ctx.fillStyle = skinColor;
      } else if (bottomType === 'tech_shorts_leggings') {
        ctx.fillStyle = shadeHex(pal.primary, 12);
      } else if (bottomType === 'y2k_baggy_denim') {
        ctx.fillStyle = '#253248';
      } else {
        ctx.fillStyle = pal.primary;
      }

      ctx.beginPath();
      ctx.moveTo(leg.hx - topW * 0.5, leg.hy);
      ctx.lineTo(leg.hx + topW * 0.5, leg.hy);
      ctx.lineTo(kneeX + botW * 0.48, kneeY);
      ctx.lineTo(leg.fx + botW * 0.52, leg.fy - 4);
      ctx.lineTo(leg.fx - botW * 0.52, leg.fy - 4);
      ctx.lineTo(kneeX - botW * 0.48, kneeY);
      ctx.closePath();
      ctx.fill();

      if (bottomType === 'vinyl_rave_pants' || bottomType === 'berlin_leather_pants') {
        drawVinylHighlight(ctx, leg.hx - topW * 0.4, leg.hy + 2, topW * 0.8, (leg.fy - leg.hy) * 0.85, 0.25);
      }

      if (bottomType === 'wide_cargo_straps') {
        const pktX = kneeX + leg.side * (botW * 0.22) - 3;
        ctx.fillStyle = pal.secondary;
        ctx.fillRect(pktX, kneeY - 6, 6, 7);
        drawStitching(ctx, pktX, kneeY - 4, pktX + 6, kneeY - 4, pal.trim);

        const sway = Math.sin(time * 5 + leg.side) * 2.5 - strideMag * 0.25;
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(pktX + 3, kneeY + 1);
        ctx.quadraticCurveTo(pktX + 3 + sway, kneeY + 7, pktX + 2 + sway * 1.3, kneeY + 12);
        ctx.stroke();
      }

      if (bottomType === 'y2k_baggy_denim') {
        drawStitching(ctx, leg.hx, leg.hy + 2, leg.fx, leg.fy - 5, '#93C5FD');
      }

      if (accessoryType === 'leg_warmers_flared') {
        ctx.fillStyle = pal.secondary;
        ctx.beginPath();
        ctx.moveTo(kneeX - botW * 0.45, kneeY + 1);
        ctx.lineTo(kneeX + botW * 0.45, kneeY + 1);
        ctx.lineTo(leg.fx + botW * 0.72, leg.fy - 2);
        ctx.lineTo(leg.fx - botW * 0.72, leg.fy - 2);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      ctx.restore();

      drawShoe(ctx, leg.fx, leg.fy, botW, leg.side, shoeType, pal, dirInfo, pitch);
    });

    // Pelvis / Skirt / Shorts overlay
    ctx.save();
    ctx.translate(turnOffsetX * 0.4, 0);
    if (bottomType === 'cyber_mini_pleats') {
      ctx.fillStyle = pal.secondary;
      ctx.beginPath();
      ctx.moveTo(-waistHalf, waistY + 2);
      ctx.lineTo(waistHalf, waistY + 2);
      ctx.lineTo(hipHalf * 1.32, hipY + 7);
      ctx.lineTo(-hipHalf * 1.32, hipY + 7);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 1;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(i * (waistHalf * 0.35), waistY + 3);
        ctx.lineTo(i * (hipHalf * 0.48), hipY + 7);
        ctx.stroke();
      }
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-hipHalf * 1.32, hipY + 7);
      ctx.lineTo(hipHalf * 1.32, hipY + 7);
      ctx.stroke();
    } else if (bottomType === 'asym_layered_skirt') {
      ctx.fillStyle = pal.primary;
      ctx.beginPath();
      ctx.moveTo(-waistHalf, waistY + 2);
      ctx.lineTo(waistHalf, waistY + 2);
      ctx.lineTo(hipHalf * 1.28, hipY + 11);
      ctx.lineTo(-hipHalf * 1.18, hipY + 5);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    } else if (bottomType === 'tech_shorts_leggings') {
      ctx.fillStyle = pal.secondary;
      roundRectPath(ctx, -hipHalf * 1.08, waistY + 1, hipHalf * 2.16, (hipY - waistY) + 7, 3);
      ctx.fill();
    } else {
      ctx.fillStyle = bottomType === 'y2k_baggy_denim' ? '#253248' : pal.primary;
      roundRectPath(ctx, -hipHalf * 1.02, waistY + 1, hipHalf * 2.04, (hipY - waistY) + 4, 3);
      ctx.fill();
    }

    ctx.fillStyle = '#09090B';
    ctx.fillRect(-waistHalf * 1.04, waistY + 1, waistHalf * 2.08, 2.8);
    drawBuckle(ctx, dirInfo.sideX * waistHalf * 0.35, waistY + 2.4, 4.2, 3.2, pal.metal);

    if (accessoryType === 'chain_belt_wallet') {
      ctx.strokeStyle = pal.metal;
      ctx.lineWidth = 1.1;
      ctx.setLineDash([1.5, 1.2]);
      ctx.beginPath();
      ctx.moveTo(-waistHalf * 0.7, waistY + 3);
      ctx.quadraticCurveTo(-waistHalf * 0.2, hipY + 5, hipHalf * 0.75, waistY + 3);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  function drawShoe(ctx, fx, fy, legW, side, shoeType, pal, dirInfo, pitch) {
    ctx.save();
    const shoeW = Math.max(7.5, legW * 1.22);
    const shoeH = shoeType === 'platform_combat_boots' || shoeType === 'knee_high_buckles' ? 6.5 : 4.8;
    const toeShiftX = dirInfo.dx * 2.2;
    const toeShiftY = dirInfo.dy * 1.6 * pitch;
    const x0 = fx - shoeW * 0.45 + side * 0.6 + toeShiftX * 0.4;
    const y0 = fy - shoeH + 1 + toeShiftY * 0.3;

    if (shoeType === 'knee_high_buckles' || shoeType === 'platform_combat_boots') {
      const shaftH = shoeType === 'knee_high_buckles' ? 12 : 7;
      ctx.fillStyle = pal.primary;
      ctx.fillRect(fx - legW * 0.52, y0 - shaftH + 2, legW * 1.04, shaftH);
      drawBuckle(ctx, fx, y0 - shaftH * 0.5, legW * 0.8, 2.2, pal.metal);
    }

    ctx.fillStyle = shoeType === 'y2k_chunky_sneakers' ? pal.secondary : pal.primary;
    roundRectPath(ctx, x0, y0, shoeW, shoeH, 2.2);
    ctx.fill();

    ctx.fillStyle = shoeType === 'y2k_chunky_sneakers' ? '#F8FAFC' : '#09090B';
    ctx.fillRect(x0 - 0.5, fy - 1.8 + toeShiftY * 0.3, shoeW + 1, 2.6);

    ctx.fillStyle = pal.accent;
    if (shoeType === 'cyber_tabi_boots') {
      ctx.fillRect(x0 + shoeW * 0.72, y0 + 1, 1.5, shoeH - 1);
    } else {
      ctx.fillRect(x0 + 1.5, y0 + shoeH * 0.45, shoeW * 0.45, 1.3);
    }
    ctx.restore();
  }

  function drawTorsoAndTop(ctx, p) {
    const {
      shoulderHalf, chestHalf, waistHalf, hipHalf,
      shoulderY, chestY, waistY, hipY, torsoH,
      hipSway, turnOffsetX, turnOffsetY,
      rig, pal, skinColor, topType, accessoryType, details,
      dirInfo, isBack, pitch, beat
    } = p;

    ctx.save();
    ctx.translate(turnOffsetX * 0.55, turnOffsetY * 0.45);

    // 1. Base Skin Torso
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.moveTo(-shoulderHalf * 0.92, shoulderY + 1);
    ctx.lineTo(shoulderHalf * 0.92, shoulderY + 1);
    ctx.lineTo(chestHalf * 0.95, chestY);
    ctx.lineTo(waistHalf * 0.95 + hipSway * 0.3, waistY);
    ctx.lineTo(hipHalf * 0.96 + hipSway * 0.5, hipY + 2);
    ctx.lineTo(-hipHalf * 0.96 + hipSway * 0.5, hipY + 2);
    ctx.lineTo(-waistHalf * 0.95 + hipSway * 0.3, waistY);
    ctx.lineTo(-chestHalf * 0.95, chestY);
    ctx.closePath();
    ctx.fill();

    // Front bust/pec shading when facing front/diagonals
    if (!isBack && rig.bustContour > 0.2) {
      const shift = dirInfo.sideX * chestHalf * 0.22;
      ctx.fillStyle = 'rgba(0,0,0,0.12)';
      ctx.beginPath();
      ctx.ellipse(-chestHalf * 0.34 + shift, chestY + 2, chestHalf * 0.30, 3.2 * rig.bustContour, 0, 0, Math.PI * 2);
      ctx.ellipse(chestHalf * 0.34 + shift, chestY + 2, chestHalf * 0.30, 3.2 * rig.bustContour, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Garment Layer
    const isCrop = topType === 'tech_harness_crop' || topType === 'y2k_baby_tee' || topType === 'asym_cutout_top';
    const hemY = isCrop ? waistY - 1.5 : hipY + 2.5;
    const widthBoost = topType === 'tokyo_oversized_hoodie' ? 1.24 : (topType === 'cyber_tactical_vest' ? 1.12 : 1.0);

    if (topType === 'berghain_mesh') {
      ctx.fillStyle = 'rgba(12, 13, 18, 0.52)';
      ctx.beginPath();
      ctx.moveTo(-shoulderHalf, shoulderY);
      ctx.lineTo(shoulderHalf, shoulderY);
      ctx.lineTo(waistHalf + hipSway * 0.3, waistY);
      ctx.lineTo(hipHalf + hipSway * 0.5, hipY + 2);
      ctx.lineTo(-hipHalf + hipSway * 0.5, hipY + 2);
      ctx.lineTo(-waistHalf + hipSway * 0.3, waistY);
      ctx.closePath();
      ctx.fill();
      drawMeshPattern(ctx, -shoulderHalf, shoulderY, shoulderHalf * 2, torsoH + 2, 'rgba(15,15,20,0.75)', 3.6);
    } else {
      ctx.fillStyle = topType === 'y2k_baby_tee' ? pal.secondary : pal.primary;
      ctx.beginPath();
      ctx.moveTo(-shoulderHalf * widthBoost, shoulderY);
      ctx.lineTo(shoulderHalf * widthBoost, shoulderY);
      ctx.lineTo(chestHalf * widthBoost, chestY);
      ctx.lineTo(waistHalf * widthBoost + hipSway * 0.3, Math.min(waistY, hemY));
      if (!isCrop) {
        ctx.lineTo(hipHalf * widthBoost + hipSway * 0.5, hemY);
        ctx.lineTo(-hipHalf * widthBoost + hipSway * 0.5, hemY);
      }
      ctx.lineTo(-waistHalf * widthBoost + hipSway * 0.3, Math.min(waistY, hemY));
      ctx.lineTo(-chestHalf * widthBoost, chestY);
      ctx.closePath();
      ctx.fill();
    }

    // 3. Garment Details & Perspective Shading
    if (topType === 'tech_harness_crop') {
      ctx.strokeStyle = '#09090B';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-shoulderHalf * 0.65, shoulderY + 1);
      ctx.lineTo(waistHalf * 0.75, waistY - 2);
      ctx.moveTo(shoulderHalf * 0.65, shoulderY + 1);
      ctx.lineTo(-waistHalf * 0.75, waistY - 2);
      ctx.stroke();

      ctx.strokeStyle = pal.metal;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(dirInfo.sideX * 2, chestY + 2, 2.8, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (topType === 'vinyl_corset') {
      drawVinylHighlight(ctx, -chestHalf * 0.85, shoulderY + 2, chestHalf * 1.7, torsoH * 0.85, 0.3);
      drawStitching(ctx, -chestHalf * 0.45, shoulderY + 3, -waistHalf * 0.45, hipY, pal.trim);
      drawStitching(ctx, chestHalf * 0.45, shoulderY + 3, waistHalf * 0.45, hipY, pal.trim);
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 1;
      for (let ly = shoulderY + 5; ly < hipY - 2; ly += 3.5) {
        ctx.beginPath();
        ctx.moveTo(-2, ly);
        ctx.lineTo(2, ly + 1.5);
        ctx.stroke();
      }
    }

    if (topType === 'cyber_tactical_vest') {
      const zipX = dirInfo.sideX * chestHalf * 0.35;
      ctx.strokeStyle = pal.metal;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(zipX, shoulderY + 2);
      ctx.lineTo(zipX, hipY + 2);
      ctx.stroke();

      ctx.fillStyle = pal.secondary;
      ctx.fillRect(-chestHalf * 0.82, chestY + 2, chestHalf * 0.55, 6);
      ctx.fillRect(chestHalf * 0.27, chestY + 2, chestHalf * 0.55, 6);

      ctx.fillStyle = pal.accent;
      ctx.fillRect(-chestHalf * 0.82, chestY + 1, chestHalf * 0.55, 1.3);
      ctx.fillRect(chestHalf * 0.27, chestY + 1, chestHalf * 0.55, 1.3);
    }

    if (topType === 'tokyo_oversized_hoodie') {
      ctx.fillStyle = shadeHex(pal.primary, -10);
      ctx.beginPath();
      ctx.ellipse(0, shoulderY + 2, shoulderHalf * 0.65, 3.8 * (0.6 + 0.4 * pitch), 0, 0, Math.PI * 2);
      ctx.fill();

      if (!isBack) {
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-3, shoulderY + 4);
        ctx.lineTo(-3.5, chestY + 6);
        ctx.moveTo(3, shoulderY + 4);
        ctx.lineTo(3.5, chestY + 6);
        ctx.stroke();
      }
    }

    if (topType === 'asym_cutout_top' && !isBack) {
      ctx.fillStyle = skinColor;
      ctx.beginPath();
      ctx.ellipse(chestHalf * 0.25 + dirInfo.sideX * 2, shoulderY + 5, 4.2, 2.1, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    if (details.hasGraphicPrint && !isBack) {
      ctx.save();
      ctx.fillStyle = pal.accent;
      ctx.font = 'bold 5.2px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(details.graphicSymbol, dirInfo.sideX * 2.5, chestY + 4.5);
      ctx.restore();
    }

    if (accessoryType === 'crossbody_chest_rig') {
      ctx.strokeStyle = pal.secondary;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-shoulderHalf * 0.72, shoulderY + 1);
      ctx.lineTo(hipHalf * 0.75, waistY + 2);
      ctx.stroke();

      ctx.fillStyle = '#0B0C10';
      roundRectPath(ctx, -4.5 + dirInfo.sideX * 2.5, chestY + 1, 9, 6.5, 1.5);
      ctx.fill();
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    if (accessoryType === 'led_glow_cuffs') {
      ctx.strokeStyle = hexToRgba(pal.accent, 0.5 + 0.4 * Math.max(0, beat));
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-waistHalf * 0.9, hemY);
      ctx.lineTo(waistHalf * 0.9, hemY);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawArm(ctx, p) {
    const {
      side, shoulderX, shoulderY, swing, armThick, torsoH,
      skinColor, pal, topType, accessoryType, dirInfo, beat
    } = p;

    const elbowX = shoulderX + side * 2.0 + swing * 0.42 + dirInfo.dx * 1.2;
    const elbowY = shoulderY + torsoH * 0.46 + dirInfo.dy * 1.1;
    const handX = elbowX + side * 1.1 + swing * 0.62 + dirInfo.dx * 1.5;
    const handY = elbowY + torsoH * 0.44 + dirInfo.dy * 1.2;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.strokeStyle = skinColor;
    ctx.lineWidth = armThick;
    ctx.beginPath();
    ctx.moveTo(shoulderX, shoulderY);
    ctx.lineTo(elbowX, elbowY);
    ctx.lineTo(handX, handY);
    ctx.stroke();

    if (topType === 'tokyo_oversized_hoodie') {
      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = armThick * 1.48;
      ctx.beginPath();
      ctx.moveTo(shoulderX, shoulderY);
      ctx.lineTo(elbowX, elbowY);
      ctx.lineTo(handX, handY - 1);
      ctx.stroke();
    } else if (topType === 'berghain_mesh') {
      ctx.strokeStyle = 'rgba(15, 16, 22, 0.62)';
      ctx.lineWidth = armThick * 1.06;
      ctx.beginPath();
      ctx.moveTo(shoulderX, shoulderY);
      ctx.lineTo(elbowX, elbowY);
      ctx.lineTo(handX, handY - 2);
      ctx.stroke();
    } else if (topType === 'y2k_baby_tee' || topType === 'cyber_tactical_vest') {
      ctx.strokeStyle = topType === 'y2k_baby_tee' ? pal.secondary : pal.primary;
      ctx.lineWidth = armThick * 1.22;
      ctx.beginPath();
      ctx.moveTo(shoulderX, shoulderY);
      ctx.lineTo((shoulderX + elbowX) * 0.5, (shoulderY + elbowY) * 0.5);
      ctx.stroke();
    }

    if (accessoryType === 'fingerless_gloves_armwarmers') {
      ctx.strokeStyle = pal.secondary;
      ctx.lineWidth = armThick * 1.15;
      ctx.beginPath();
      ctx.moveTo(elbowX, elbowY + 1);
      ctx.lineTo(handX, handY - 1);
      ctx.stroke();

      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(elbowX - armThick * 0.5, elbowY + 1);
      ctx.lineTo(elbowX + armThick * 0.5, elbowY + 1);
      ctx.stroke();
    }

    if (accessoryType === 'led_glow_cuffs') {
      ctx.strokeStyle = hexToRgba(pal.accent, 0.65 + 0.35 * Math.max(0, beat));
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(handX - armThick * 0.55, handY - 3);
      ctx.lineTo(handX + armThick * 0.55, handY - 3);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawHeadAndHeadgear(ctx, p) {
    const {
      headCenterY, neckY, shoulderY, headR,
      dirInfo, turnOffsetX, turnOffsetY, pitch,
      skinColor, hairColor, hairStyle, pal, shadesType, hatType, accessoryType, beat
    } = p;

    const hx = turnOffsetX * 0.65;
    const hy = headCenterY + turnOffsetY * 0.55;
    const isBack = dirInfo.showBack;

    ctx.save();

    // 1. Neck
    ctx.fillStyle = shadeHex(skinColor, -14);
    ctx.fillRect(hx - headR * 0.36, neckY + turnOffsetY * 0.5 - 1, headR * 0.72, (shoulderY - neckY) + 3);

    if (accessoryType === 'choker_padlock') {
      ctx.fillStyle = '#09090B';
      ctx.fillRect(hx - headR * 0.42, neckY + turnOffsetY * 0.5 + 0.5, headR * 0.84, 2.2);
      if (!isBack) {
        ctx.fillStyle = pal.metal;
        ctx.fillRect(hx + dirInfo.sideX * 1.5 - 1.5, neckY + turnOffsetY * 0.5 + 2.2, 3, 3.2);
      }
    }

    // 2. Head Base
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.ellipse(hx, hy, headR * 0.88, headR, 0, 0, Math.PI * 2);
    ctx.fill();

    // 3. Hair
    drawHair8Dir(ctx, hx, hy, headR, hairColor, hairStyle, dirInfo);

    // 4. Eyes & Shades (only visible when not facing back)
    const eyeXOffset = dirInfo.sideX * (headR * 0.34);
    const eyeY = hy + headR * 0.06 - dirInfo.depthY * 0.8 * pitch;

    if (!isBack) {
      if (shadesType === 'none' || shadesType === 'goggles_forehead' || shadesType === 'tinted_rimless_pink_cyan') {
        ctx.fillStyle = '#111827';
        ctx.beginPath();
        ctx.arc(hx - headR * 0.28 + eyeXOffset, eyeY, 1.15, 0, Math.PI * 2);
        ctx.arc(hx + headR * 0.28 + eyeXOffset, eyeY, 1.15, 0, Math.PI * 2);
        ctx.fill();
      }
      drawShades(ctx, hx + eyeXOffset, eyeY, headR, shadesType, pal, beat);
    } else if (shadesType === 'goggles_forehead') {
      // Goggles strap visible from behind
      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(hx - headR * 0.88, hy - headR * 0.45);
      ctx.lineTo(hx + headR * 0.88, hy - headR * 0.45);
      ctx.stroke();
    }

    // 6. Hats / Headgear
    drawHat(ctx, hx, hy, headR, hatType, pal, dirInfo, pitch);

    ctx.restore();
  }

  function drawHair8Dir(ctx, cx, cy, r, hairColor, style, dirInfo) {
    if (style === 'shaved_clean') return;
    ctx.save();
    ctx.fillStyle = hairColor;

    if (dirInfo.showBack) {
      // Back-of-head crown cap tailored per hairstyle so short cuts show the nape and long cuts cascade cleanly
      const isShortFade = (style === 'buzz_fade' || style === 'buzz_bleached' || style === 'undercut_slick');
      const capBottomY = isShortFade ? cy + r * 0.42 : cy + r * 0.72;

      // Full dome matching head ellipse (rx = 0.92r, ry = 1.02r) down to nape
      ctx.beginPath();
      ctx.ellipse(cx, cy - r * 0.03, r * 0.92, r * 1.02, 0, Math.PI * 0.85, Math.PI * 2.15);
      ctx.lineTo(cx + r * 0.74, capBottomY);
      ctx.quadraticCurveTo(cx, capBottomY + r * 0.14, cx - r * 0.74, capBottomY);
      ctx.closePath();
      ctx.fill();

      // Nape taper shadow for buzz/undercut
      if (isShortFade) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.62, capBottomY - r * 0.12);
        ctx.lineTo(cx + r * 0.62, capBottomY - r * 0.12);
        ctx.lineTo(cx + r * 0.50, capBottomY + r * 0.05);
        ctx.lineTo(cx - r * 0.50, capBottomY + r * 0.05);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = hairColor;
      }

      // Style-specific silhouettes from behind (N, NE, NW)
      if (style === 'cyber_twin_buns') {
        ctx.beginPath();
        ctx.arc(cx - r * 0.85, cy - r * 0.82, r * 0.44, 0, Math.PI * 2);
        ctx.arc(cx + r * 0.85, cy - r * 0.82, r * 0.44, 0, Math.PI * 2);
        ctx.fill();
      } else if (style === 'tokyo_spiky') {
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.95, cy - r * 0.2);
        ctx.lineTo(cx - r * 1.12, cy - r * 0.92);
        ctx.lineTo(cx - r * 0.45, cy - r * 0.68);
        ctx.lineTo(cx, cy - r * 1.28);
        ctx.lineTo(cx + r * 0.45, cy - r * 0.68);
        ctx.lineTo(cx + r * 1.12, cy - r * 0.92);
        ctx.lineTo(cx + r * 0.95, cy - r * 0.2);
        ctx.closePath();
        ctx.fill();
      } else if (style === 'high_ponytail') {
        const tailShiftX = -dirInfo.sideX * r * 0.35;
        ctx.beginPath();
        ctx.ellipse(cx + tailShiftX, cy + r * 0.38, r * 0.36, r * 0.92, -dirInfo.sideX * 0.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (style === 'berlin_mullet') {
        roundRectPath(ctx, cx - r * 0.68, cy + r * 0.45, r * 1.36, r * 0.95, 3);
        ctx.fill();
      } else if (style === 'hime_cut' || style === 'sleek_bob') {
        roundRectPath(ctx, cx - r * 0.96, cy - r * 0.1, r * 1.92, r * 1.15, 3);
        ctx.fill();
      } else if (style === 'long_layers') {
        roundRectPath(ctx, cx - r * 0.98, cy - r * 0.05, r * 1.96, r * 1.75, 5);
        ctx.fill();
      }

      ctx.restore();
      return;
    }

    if (style === 'buzz_fade' || style === 'buzz_bleached') {
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.12, r * 0.90, Math.PI * 1.05, Math.PI * 1.95);
      ctx.fill();
    } else if (style === 'cyber_twin_buns') {
      ctx.beginPath();
      ctx.arc(cx - r * 0.85, cy - r * 0.85, r * 0.44, 0, Math.PI * 2);
      ctx.arc(cx + r * 0.85, cy - r * 0.85, r * 0.44, 0, Math.PI * 2);
      ctx.arc(cx, cy - r * 0.25, r * 0.92, Math.PI, Math.PI * 2);
      ctx.fill();
    } else if (style === 'tokyo_spiky') {
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.95, cy - r * 0.1);
      ctx.lineTo(cx - r * 1.1, cy - r * 0.9);
      ctx.lineTo(cx - r * 0.45, cy - r * 0.65);
      ctx.lineTo(cx, cy - r * 1.25);
      ctx.lineTo(cx + r * 0.45, cy - r * 0.65);
      ctx.lineTo(cx + r * 1.1, cy - r * 0.9);
      ctx.lineTo(cx + r * 0.95, cy - r * 0.1);
      ctx.closePath();
      ctx.fill();
    } else if (style === 'hime_cut' || style === 'sleek_bob') {
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.15, r * 0.96, Math.PI, Math.PI * 2);
      ctx.lineTo(cx + r * 0.98, cy + r * 0.85);
      ctx.lineTo(cx + r * 0.68, cy + r * 0.85);
      ctx.lineTo(cx + r * 0.68, cy - r * 0.2);
      ctx.lineTo(cx - r * 0.68, cy - r * 0.2);
      ctx.lineTo(cx - r * 0.68, cy + r * 0.85);
      ctx.lineTo(cx - r * 0.98, cy + r * 0.85);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.18, r * 0.94, Math.PI * 0.95, Math.PI * 2.05);
      ctx.lineTo(cx + r * 0.45, cy - r * 0.05);
      ctx.lineTo(cx, cy - r * 0.35);
      ctx.lineTo(cx - r * 0.45, cy - r * 0.05);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawShades(ctx, ex, ey, r, shadesType, pal, beat) {
    if (!shadesType || shadesType === 'none') return;
    ctx.save();

    if (shadesType === 'berlin_speed_shades') {
      ctx.fillStyle = '#07080B';
      ctx.beginPath();
      ctx.moveTo(ex - r * 0.88, ey - 2.2);
      ctx.lineTo(ex + r * 0.88, ey - 2.2);
      ctx.lineTo(ex + r * 0.72, ey + 2.0);
      ctx.lineTo(ex + 1.2, ey + 1.2);
      ctx.lineTo(ex - 1.2, ey + 1.2);
      ctx.lineTo(ex - r * 0.72, ey + 2.0);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(ex - r * 0.55, ey - 1.4);
      ctx.lineTo(ex - r * 0.35, ey + 1.1);
      ctx.stroke();
    } else if (shadesType === 'y2k_wraparound') {
      const grad = ctx.createLinearGradient(ex - r, ey, ex + r, ey);
      grad.addColorStop(0, pal.accent);
      grad.addColorStop(0.5, '#F8FAFC');
      grad.addColorStop(1, pal.trim);
      ctx.fillStyle = grad;
      roundRectPath(ctx, ex - r * 0.92, ey - 2.8, r * 1.84, 5.2, 2.4);
      ctx.fill();
      ctx.strokeStyle = pal.metal;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    } else if (shadesType === 'tinted_rimless_pink_cyan') {
      ctx.fillStyle = hexToRgba(pal.lens, 0.58);
      roundRectPath(ctx, ex - r * 0.78, ey - 2.2, r * 0.68, 4.2, 1.2);
      ctx.fill();
      roundRectPath(ctx, ex + r * 0.10, ey - 2.2, r * 0.68, 4.2, 1.2);
      ctx.fill();
      ctx.strokeStyle = pal.metal;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(ex - r * 0.10, ey - 0.5);
      ctx.lineTo(ex + r * 0.10, ey - 0.5);
      ctx.stroke();
    } else if (shadesType === 'cyber_mono_visor') {
      ctx.fillStyle = hexToRgba(pal.accent, 0.85);
      roundRectPath(ctx, ex - r * 0.95, ey - 2.5, r * 1.9, 4.8, 1.5);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      const scanX = ex + Math.sin(beat * 2) * (r * 0.55);
      ctx.fillRect(scanX - 1.2, ey - 0.8, 2.4, 1.6);
    } else if (shadesType === 'goggles_forehead') {
      const gy = ey - r * 0.68;
      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ex - r * 0.9, gy);
      ctx.lineTo(ex + r * 0.9, gy);
      ctx.stroke();

      ctx.fillStyle = pal.accent;
      ctx.strokeStyle = pal.metal;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(ex - r * 0.36, gy, 2.6, 0, Math.PI * 2);
      ctx.arc(ex + r * 0.36, gy, 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawHat(ctx, cx, cy, r, hatType, pal, dirInfo, pitch) {
    if (!hatType || hatType === 'none') return;
    ctx.save();
    const brimRy = Math.max(1.4, 2.6 * pitch);

    if (hatType === 'berlin_beanie') {
      ctx.fillStyle = pal.primary;
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.42, r * 0.96, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = shadeHex(pal.primary, 14);
      roundRectPath(ctx, cx - r * 0.98, cy - r * 0.62, r * 1.96, 3.8, 1.5);
      ctx.fill();
      ctx.fillStyle = pal.accent;
      ctx.fillRect(cx + dirInfo.sideX * r * 0.45, cy - r * 0.52, 2.2, 2.2);
    } else if (hatType === 'y2k_bucket_hat') {
      ctx.fillStyle = pal.secondary;
      roundRectPath(ctx, cx - r * 0.85, cy - r * 1.05, r * 1.7, r * 0.65, 3);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + dirInfo.dx * 1.2, cy - r * 0.45 + dirInfo.dy * 0.8 * pitch, r * 1.38, brimRy, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 1;
      ctx.stroke();
    } else if (hatType === 'cyber_visor_cap') {
      ctx.fillStyle = pal.primary;
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.45, r * 0.94, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = hexToRgba(pal.accent, 0.72);
      ctx.beginPath();
      ctx.ellipse(cx + dirInfo.dx * 1.8, cy - r * 0.45 + dirInfo.dy * 0.8 * pitch, r * 1.28, brimRy, 0, 0, Math.PI);
      ctx.fill();
    } else if (hatType === 'tech_headband_phones') {
      ctx.strokeStyle = pal.metal;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.15, r * 1.05, Math.PI, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = pal.primary;
      roundRectPath(ctx, cx - r * 1.18, cy - r * 0.32, 3.4, 6.2, 1.4);
      ctx.fill();
      roundRectPath(ctx, cx + r * 1.18 - 3.4, cy - r * 0.32, 3.4, 6.2, 1.4);
      ctx.fill();

      ctx.fillStyle = pal.accent;
      ctx.fillRect(cx - r * 1.12, cy - r * 0.15, 1.6, 3);
      ctx.fillRect(cx + r * 1.12 - 1.6, cy - r * 0.15, 1.6, 3);
    } else if (hatType === 'fur_rave_hood') {
      ctx.strokeStyle = pal.secondary;
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.05, r * 1.08, Math.PI * 0.75, Math.PI * 2.25);
      ctx.stroke();
    }

    ctx.restore();
  }

  // ============================================================================
  // 10. PUBLIC EXPORT
  // ============================================================================
  const RaveCharacterSystem = {
    DIRS_8,
    DIR_8_VECTORS,
    BODY_RIGS,
    WARDROBE_CATALOG,
    AESTHETIC_PALETTES,
    ZONE_PROFILES,
    ARCHETYPE_OVERRIDES,
    normalizeDirection8,
    directionFromVector,
    generateCharacterSpec,
    equipWardrobeSlot,
    drawStyledHuman25D
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = RaveCharacterSystem;
  } else {
    global.RaveCharacterSystem = RaveCharacterSystem;
  }
})(typeof window !== 'undefined' ? window : this);
