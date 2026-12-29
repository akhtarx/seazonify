// ============================================================================
// Celestial New Year — Flagship Visual Effect for Seazonify Controller
// Author: Md Mim Akhtar | License: https://seazonify.com/license
// Version: 1.0.1
//
// A museum-grade, non-blocking, theme-adaptive New Year celebration engine:
//   1. Adaptive Light/Dark Theme Engine (samples host background luminance)
//   2. Layered Atmosphere: Celestial Aurora Veil + Rotating God-Rays +
//      Parallax Starfield + Breathing Depth-of-Field Bokeh
//   3. 7-Shell Pyrotechnic Physics Engine:
//      Golden Willow, Chrysanthemum, Dual-Ring Peony, Golden Palm,
//      Crossette (4-way mid-air split!), Parametric Heart Shell, Brocade Crown
//   4. Choreographed Show Sequencer (Opening Salute -> Ambient -> Mini-Finale)
//   5. Floating Wish Lanterns with flickering warm candle cores
//   6. Catenary-Draped Fairy-Light Festoons framing top corners with wind sway
//   7. Curling Serpentine Streamers, Tumbling Metallic Foil & Champagne Bubbles
//   8. Interactive Pointer Physics (velocity stardust trail + radial repulsion
//      + click/tap firework shell detonation)
//   9. Live Midnight Countdown (auto-switches to celebration + 5-shell finale!)
//  10. Sleek, dismissible Celebration Pill with instant Salute & Pause controls
// ============================================================================

const celestialNewYearEffect = {
  name: "Celestial New Year",
  description: "A photorealistic, zero-clutter New Year celebration with blackbody-cooling fireworks, color-lit drifting smoke plumes, horizon flash bounce, depth-layered aerial bursts, 3D-shaded metallic foil flakes, a handheld sparkler cursor, and an engraved New Year year reveal that dissolves into falling golden sparks.",
  author: "Md Mim Akhtar",
  type: "visual",
  icon: "🎆",
  thumbnail: "https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/effects/visual/thumbnails/celestial-new-year.webp",
  license: "https://seazonify.com/license",
  version: "1.0.1",
  created: new Date().toISOString().split('T')[0],
  category: "celebration",
  tags: [
    "new year",
    "fireworks",
    "celebration",
    "champagne",
    "lanterns",
    "aurora",
    "gold",
    "countdown",
    "interactive",
    "bokeh",
    "fairy lights",
    "adaptive",
    "premium"
  ],

  // --------------------------------------------------------------------------
  // CSS — Isolated with unique .szfy-cny-* prefixes, zero host-page bleed
  // --------------------------------------------------------------------------
  css: `
    :root {
      --szfy-cny-gold: #f5cb66;
      --szfy-cny-gold-deep: #c9881c;
      --szfy-cny-rose: #f6b2be;
      --szfy-cny-ivory: #fff6dc;
      --szfy-cny-ink-dark: #ffefc4;
      --szfy-cny-ink-light: #5f3706;
    }

    /* ── Layer 0: Atmospheric Background Veil (behind host content) ── */
    .szfy-cny-bg {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 0;
      overflow: hidden;
      contain: layout style;
    }

    .szfy-cny-aurora {
      position: absolute;
      inset: -10%;
      width: 120%;
      height: 120%;
      opacity: 0.44;
      will-change: transform;
      background:
        radial-gradient(ellipse 58% 42% at 22% 18%, rgba(248, 206, 112, 0.24) 0%, transparent 74%),
        radial-gradient(ellipse 56% 40% at 78% 16%, rgba(246, 168, 186, 0.20) 0%, transparent 72%),
        radial-gradient(ellipse 64% 38% at 50% 8%, rgba(164, 186, 255, 0.17) 0%, transparent 76%),
        radial-gradient(ellipse 60% 34% at 50% 102%, rgba(245, 198, 96, 0.14) 0%, transparent 74%);
      animation: szfy-cny-aurora-drift 22s ease-in-out infinite alternate;
    }

    .szfy-cny-bg.szfy-cny-light .szfy-cny-aurora {
      opacity: 0.36;
      background:
        radial-gradient(ellipse 60% 44% at 20% 16%, rgba(226, 174, 68, 0.20) 0%, transparent 74%),
        radial-gradient(ellipse 56% 40% at 80% 14%, rgba(224, 128, 146, 0.17) 0%, transparent 72%),
        radial-gradient(ellipse 64% 38% at 50% 6%, rgba(162, 132, 224, 0.14) 0%, transparent 76%),
        radial-gradient(ellipse 60% 32% at 50% 102%, rgba(218, 160, 56, 0.13) 0%, transparent 74%);
    }

    @keyframes szfy-cny-aurora-drift {
      0%   { transform: translate3d(-2.5%, -1.5%, 0) scale(1); }
      50%  { transform: translate3d(2%, 1.2%, 0) scale(1.04); }
      100% { transform: translate3d(-1.5%, 2%, 0) scale(1.02); }
    }

    .szfy-cny-rays {
      position: absolute;
      top: 46%;
      left: 50%;
      width: 155vmax;
      height: 155vmax;
      border-radius: 50%;
      opacity: 0;
      transition: opacity 1.1s cubic-bezier(0.22, 1, 0.36, 1);
      background: repeating-conic-gradient(
        from 0deg,
        rgba(255, 220, 122, 0.028) 0deg 3.6deg,
        transparent 3.6deg 15deg
      );
      -webkit-mask-image: radial-gradient(circle, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.28) 32%, transparent 62%);
      mask-image: radial-gradient(circle, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.28) 32%, transparent 62%);
      transform: translate(-50%, -50%) rotate(0deg);
      animation: szfy-cny-rays-spin 110s linear infinite;
      animation-play-state: paused;
    }

    @media (max-width: 767px) {
      .szfy-cny-rays {
        width: 130vmax;
        height: 130vmax;
      }
    }

    .szfy-cny-bg.szfy-cny-light .szfy-cny-rays {
      background: repeating-conic-gradient(
        from 0deg,
        rgba(196, 132, 24, 0.024) 0deg 3.6deg,
        transparent 3.6deg 15deg
      );
    }

    .szfy-cny-bg.szfy-cny-rays-on .szfy-cny-rays {
      opacity: 1;
      animation-play-state: running;
      will-change: transform, opacity;
    }

    .szfy-cny-bg.szfy-cny-rays-off .szfy-cny-rays {
      opacity: 0;
      animation-play-state: paused;
      transition: opacity 1.2s ease;
    }

    @keyframes szfy-cny-rays-spin {
      from { transform: translate(-50%, -50%) rotate(0deg); }
      to   { transform: translate(-50%, -50%) rotate(360deg); }
    }

    /* ── Layer 1: High-DPI Interactive Canvas ── */
    #szfy-cny-canvas-bg,
    #szfy-cny-canvas-fg {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      display: block;
    }

    #szfy-cny-canvas-bg {
      z-index: 1;
    }

    #szfy-cny-canvas-fg {
      z-index: 999990;
    }

    /* ── Layer 2: Engraved Cinematic Year Reveal (no box, no border, dissolves into sparks) ── */
    .szfy-cny-pill {
      position: fixed;
      inset: 0;
      z-index: 999993;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      opacity: 0;
      transition: opacity 1.1s cubic-bezier(0.22, 1, 0.36, 1);
      contain: layout style;
    }

    .szfy-cny-pill.szfy-cny-visible {
      opacity: 1;
    }

    .szfy-cny-pill.szfy-cny-dissolve {
      opacity: 0;
      transform: scale(1.04);
      transition: opacity 1.2s ease, transform 1.2s ease;
    }

    .szfy-cny-year {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: clamp(4.2rem, 15vw, 11rem);
      font-weight: 400;
      line-height: 0.92;
      letter-spacing: 0.14em;
      padding-left: 0.14em;
      color: transparent;
      background: linear-gradient(120deg, rgba(255, 248, 224, 0.92) 0%, #f5cb66 36%, #fffdf4 50%, #d4942a 66%, rgba(255, 232, 178, 0.88) 100%);
      background-size: 220% auto;
      -webkit-background-clip: text;
      background-clip: text;
      filter: drop-shadow(0 6px 28px rgba(248, 198, 92, 0.42));
      animation: szfy-cny-shimmer 3.2s ease-in-out forwards;
    }

    .szfy-cny-pill.szfy-cny-light .szfy-cny-year {
      background: linear-gradient(120deg, #8a5610 0%, #c88a1e 38%, #f0c258 50%, #9b5e10 66%, #744408 100%);
      background-size: 220% auto;
      -webkit-background-clip: text;
      background-clip: text;
      filter: drop-shadow(0 4px 18px rgba(138, 86, 16, 0.24));
    }

    .szfy-cny-sub {
      margin-top: 12px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, sans-serif;
      font-size: clamp(0.68rem, 1.4vw, 0.88rem);
      font-weight: 500;
      letter-spacing: 0.46em;
      padding-left: 0.46em;
      text-transform: uppercase;
      color: rgba(255, 238, 196, 0.84);
      text-shadow: 0 2px 16px rgba(0, 0, 0, 0.45);
    }

    .szfy-cny-pill.szfy-cny-light .szfy-cny-sub {
      color: rgba(112, 68, 12, 0.78);
      text-shadow: 0 1px 10px rgba(255, 255, 255, 0.65);
    }

    /* Horizon bounce flash (subtle outdoor reflection on bottom edge) */
    .szfy-cny-horizon {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      height: 22vh;
      pointer-events: none;
      z-index: 999989;
      opacity: 0;
      transition: opacity 0.18s ease-out;
      background: radial-gradient(ellipse 70% 100% at 50% 100%, rgba(255, 210, 118, 0.28) 0%, transparent 72%);
    }

    @keyframes szfy-cny-shimmer {
      0%   { background-position: 140% center; }
      100% { background-position: -20% center; }
    }

    /* ── Reduced Motion Accessibility ── */
    @media (prefers-reduced-motion: reduce) {
      .szfy-cny-aurora,
      .szfy-cny-rays,
      .szfy-cny-year {
        animation: none;
      }
      .szfy-cny-pill,
      .szfy-cny-horizon {
        transition: none;
      }
    }
  `,

  // --------------------------------------------------------------------------
  // HTML — Zero chrome, pure atmosphere + engraved intro reveal
  // --------------------------------------------------------------------------
  html: `
    <div id="szfy-cny-bg" class="szfy-cny-bg" aria-hidden="true">
      <div class="szfy-cny-aurora"></div>
      <div class="szfy-cny-rays"></div>
    </div>
    <div id="szfy-cny-horizon" class="szfy-cny-horizon" aria-hidden="true"></div>
    <canvas id="szfy-cny-canvas-bg" aria-hidden="true"></canvas>
    <canvas id="szfy-cny-canvas-fg" aria-hidden="true"></canvas>
    <div id="szfy-cny-pill" class="szfy-cny-pill szfy-cny-dark" aria-hidden="true">
      <div id="szfy-cny-year" class="szfy-cny-year"></div>
      <div id="szfy-cny-greeting" class="szfy-cny-sub">Happy New Year</div>
    </div>
  `,

  // --------------------------------------------------------------------------
  // JS — Full Physics, Pyrotechnics, Atmosphere & Interaction Engine
  // --------------------------------------------------------------------------
  js: `
    (function () {
      'use strict';

      // Clean up any previous instance before mounting
      if (typeof window.szfyCleanup === 'function') {
        try { window.szfyCleanup(); } catch (e) {}
      }

      // ── DOM References ──
      var bgWrap = document.getElementById('szfy-cny-bg');
      var horizonEl = document.getElementById('szfy-cny-horizon');
      var canvasBg = document.getElementById('szfy-cny-canvas-bg');
      var canvasFg = document.getElementById('szfy-cny-canvas-fg');
      var pill = document.getElementById('szfy-cny-pill');
      var greetingEl = document.getElementById('szfy-cny-greeting');
      var yearEl = document.getElementById('szfy-cny-year');
      var countdownEl = document.getElementById('szfy-cny-countdown');
      var saluteBtn = document.getElementById('szfy-cny-salute');
      var pauseBtn = document.getElementById('szfy-cny-pause');
      var pauseIco = document.getElementById('szfy-cny-pause-ico');
      var closeBtn = document.getElementById('szfy-cny-close');

      if (!canvasBg || !canvasFg) return;
      var ctxBg = canvasBg.getContext('2d');
      var ctxFg = canvasFg.getContext('2d');
      if (!ctxBg || !ctxFg) return;

      // ── Capability & Preference Detection ──
      var prefersReduced = Boolean(
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      );
      var caps = (window.SeazonifyController && typeof window.SeazonifyController.getCapabilities === 'function')
        ? window.SeazonifyController.getCapabilities()
        : {
            isMobile: (window.innerWidth || 1024) < 768,
            reducedMotion: prefersReduced,
            saveData: false,
            lowPower: false
          };

      // ── Math & Random Helpers ──
      var TAU = Math.PI * 2;
      function rand(min, max) { return min + Math.random() * (max - min); }
      function randInt(min, max) { return Math.floor(rand(min, max + 1)); }
      function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
      function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
      function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
      function easeOutQuad(t) { return 1 - Math.pow(1 - t, 2); }
      function rgba(c, a) {
        return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + clamp(a, 0, 1).toFixed(3) + ')';
      }

      // ── Host Website Luminance Detection ──
      function parseCssRgb(str) {
        if (!str || typeof str !== 'string') return null;
        var m = str.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/i);
        if (!m) return null;
        var alpha = m[4] === undefined ? 1 : parseFloat(m[4]);
        if (alpha < 0.22) return null;
        return [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)];
      }

      function detectIsLightTheme() {
        try {
          var candidates = [document.body, document.documentElement];
          for (var i = 0; i < candidates.length; i++) {
            var el = candidates[i];
            if (!el) continue;
            var rgb = parseCssRgb(window.getComputedStyle(el).backgroundColor);
            if (rgb) {
              var lum = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
              return lum > 0.54;
            }
          }
        } catch (e) {}
        // Transparent root renders white in browsers unless OS dark mode is active
        return !(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
      }

      var isLight = detectIsLightTheme();
      var glowBlend = isLight ? 'source-over' : 'lighter';

      function syncThemeClasses() {
        if (bgWrap) {
          bgWrap.classList.toggle('szfy-cny-light', isLight);
        }
        if (pill) {
          pill.classList.toggle('szfy-cny-light', isLight);
          pill.classList.toggle('szfy-cny-dark', !isLight);
        }
      }
      syncThemeClasses();

      // ── Calibrated Palettes (Rich Editorial Light vs Optical Luminous Dark) ──
      var SHELL_PALETTES = isLight
        ? [
            // Royal Gold & Bronze
            { name: 'Royal Gold', colors: [[194, 128, 16], [228, 168, 42], [156, 92, 14]] },
            // Rose Quartz & Champagne
            { name: 'Rose Quartz', colors: [[202, 72, 108], [234, 126, 146], [198, 134, 24]] },
            // Imperial Amethyst
            { name: 'Amethyst', colors: [[118, 76, 198], [174, 118, 224], [218, 158, 36]] },
            // Sunset Copper
            { name: 'Copper', colors: [[212, 98, 52], [236, 152, 74], [182, 116, 20]] },
            // Midnight Sapphire & Gold
            { name: 'Sapphire', colors: [[42, 96, 196], [96, 144, 228], [208, 148, 32]] },
            // Emerald Velvet
            { name: 'Emerald', colors: [[22, 138, 108], [62, 178, 142], [216, 162, 44]] }
          ]
        : [
            // Liquid Champagne Gold
            { name: 'Champagne', colors: [[255, 248, 214], [252, 212, 104], [240, 168, 48]] },
            // Rose Gold Bloom
            { name: 'Rose Gold', colors: [[255, 212, 210], [255, 128, 158], [255, 232, 176]] },
            // Celestial Sapphire
            { name: 'Sapphire', colors: [[214, 230, 255], [134, 176, 255], [255, 238, 184]] },
            // Aurora Lavender
            { name: 'Lavender', colors: [[244, 206, 255], [192, 138, 255], [255, 226, 156]] },
            // Coral Starlight
            { name: 'Coral', colors: [[255, 224, 196], [255, 154, 114], [255, 236, 168]] },
            // Northern Mint
            { name: 'Mint', colors: [[216, 255, 242], [116, 236, 206], [255, 236, 176]] }
          ];

      var LANTERN_COLORS = isLight
        ? [[224, 148, 42], [212, 112, 58], [198, 136, 36]]
        : [[255, 198, 108], [255, 164, 88], [255, 222, 146]];

      var GOLD_ACCENT = isLight ? [188, 124, 18] : [252, 216, 120];
      var STAR_WHITE = isLight ? [174, 114, 20] : [255, 250, 236];

      var SHELL_TYPES = [
        'willow',
        'chrysanthemum',
        'peony',
        'palm',
        'crossette',
        'heart',
        'brocade'
      ];

      // ── Target Year & Live Countdown Engine ──
      var nowObj = new Date();
      var currentYear = nowObj.getFullYear();
      var targetYear = nowObj.getMonth() === 11 ? currentYear + 1 : currentYear;
      var midnightMs = new Date(targetYear, 0, 1, 0, 0, 0, 0).getTime();
      var midnightTriggered = false;

      if (yearEl) yearEl.textContent = String(targetYear);

      function pad2(n) { return n < 10 ? '0' + n : String(n); }

      function updateCountdown() {
        if (!pill || !countdownEl || destroyed) return;
        var diff = midnightMs - Date.now();
        if (diff > 0 && diff <= 31 * 86400000) {
          var days = Math.floor(diff / 86400000);
          var hrs = Math.floor((diff % 86400000) / 3600000);
          var mins = Math.floor((diff % 3600000) / 60000);
          var secs = Math.floor((diff % 60000) / 1000);
          var text = days > 0
            ? (days + 'd ' + pad2(hrs) + ':' + pad2(mins) + ':' + pad2(secs))
            : (pad2(hrs) + ':' + pad2(mins) + ':' + pad2(secs));
          countdownEl.textContent = text;
          pill.classList.add('szfy-cny-has-cd');
          if (greetingEl) greetingEl.textContent = 'Countdown to';
        } else {
          pill.classList.remove('szfy-cny-has-cd');
          if (greetingEl) greetingEl.textContent = 'Happy New Year';
          if (diff <= 0 && !midnightTriggered && nowObj.getMonth() === 11) {
            midnightTriggered = true;
            pill.classList.add('szfy-cny-visible');
            launchFinaleSalute();
          }
        }
      }

      // ── Simulation State ──
      var width = 0;
      var height = 0;
      var dpr = 1;
      var destroyed = false;
      var hiddenPaused = Boolean(document.hidden);
      var userPaused = false;
      var rafId = null;
      var resizeRaf = null;
      var lastTime = 0;
      var clock = 0;
      var wind = 0;

      // Active timers for deterministic cleanup (auto-pruned when fired so long tabs never leak memory)
      var timers = [];
      function safeTimeout(fn, ms) {
        if (destroyed) return null;
        var id = setTimeout(function () {
          var idx = timers.indexOf(id);
          if (idx !== -1) timers.splice(idx, 1);
          if (!destroyed) fn();
        }, ms);
        timers.push(id);
        return id;
      }
      var sequencerTimer = null;
      var countdownTimer = null;
      var showPhase = 'opening';
      var showStep = 0;

      // Pointer state for repulsion & silky stardust ribbon
      var pointer = {
        x: -9999,
        y: -9999,
        vx: 0,
        vy: 0,
        active: false,
        lastMoveAt: 0
      };

      // Particle pools
      var stars = [];
      var bokeh = [];
      var lanterns = [];
      var festoons = [];
      var bubbles = [];
      var confetti = [];
      var streamers = [];
      var rockets = [];
      var sparks = [];
      var subShells = [];
      var glitters = [];
      var flashes = [];
      var shockwaves = [];
      var smokePuffs = [];
      var trailPoints = [];

      // ── Device-Adaptive Budgets ──
      function getBudgets() {
        var small = width < 640;
        var tablet = width >= 640 && width < 1024;
        var scale = caps.reducedMotion ? 0.30 : (caps.lowPower ? 0.60 : 1.0);
        return {
          stars: Math.max(18, Math.round((small ? 36 : (tablet ? 60 : 88)) * scale)),
          bokeh: Math.max(4, Math.round((small ? 6 : (tablet ? 9 : 13)) * scale)),
          lanterns: Math.max(2, Math.round((small ? 3 : (tablet ? 5 : 7)) * scale)),
          bubbles: Math.max(2, Math.round((small ? 3 : (tablet ? 11 : 16)) * scale)),
          confetti: Math.max(2, Math.round((small ? 3 : (tablet ? 12 : 16)) * scale)),
          streamers: Math.max(1, Math.round((small ? 1 : (tablet ? 3 : 4)) * scale)),
          bulbs: small ? 8 : (tablet ? 11 : 14),
          maxSparks: small ? 240 : (caps.lowPower ? 420 : 950),
          maxGlitters: small ? 96 : 280,
          maxRockets: small ? 2 : 5
        };
      }

      // ── Builders & Factories ──
      function createStar() {
        return {
          x: rand(0, width),
          y: rand(0, height * 0.85),
          r: rand(0.6, 1.9),
          depth: rand(0.25, 1),
          phase: rand(0, TAU),
          speed: rand(1.1, 3.2),
          color: Math.random() < 0.35 ? pick(pick(SHELL_PALETTES).colors) : STAR_WHITE,
          isCross: Math.random() < 0.24
        };
      }

      function createBokeh() {
        var pal = pick(SHELL_PALETTES);
        return {
          x: rand(0, width),
          y: rand(0, height),
          r: rand(width < 640 ? 36 : 56, width < 640 ? 96 : 165),
          vx: rand(-5, 5),
          vy: rand(-9, -2),
          phase: rand(0, TAU),
          speed: rand(0.35, 0.85),
          alpha: rand(isLight ? 0.04 : 0.055, isLight ? 0.088 : 0.125),
          color: pick(pal.colors)
        };
      }

      function createLantern(randomY) {
        var size = rand(width < 640 ? 12 : 16, width < 640 ? 20 : 28);
        return {
          x: rand(width * 0.06, width * 0.94),
          y: randomY ? rand(height * 0.08, height * 0.92) : height + rand(30, 120),
          w: size,
          h: size * rand(1.22, 1.38),
          vy: rand(10, 22),
          swayAmp: rand(8, 22),
          swayFreq: rand(0.45, 0.95),
          phase: rand(0, TAU),
          flickerPhase: rand(0, TAU),
          flickerSpeed: rand(4.5, 8.2),
          alpha: rand(isLight ? 0.38 : 0.42, isLight ? 0.68 : 0.78),
          color: pick(LANTERN_COLORS)
        };
      }

      function buildFestoons() {
        festoons.length = 0;
        var b = getBudgets();
        var span = width < 640 ? width * 0.46 : Math.min(520, width * 0.36);
        var sagPrimary = width < 640 ? 12 : 18;
        var sagSecondary = width < 640 ? 20 : 28;

        // Upper-left & upper-right double catenary drapes (low profile, hugs top edge cleanly)
        [0, 1].forEach(function (side) {
          [sagPrimary, sagSecondary].forEach(function (sag, layerIdx) {
            var bulbs = [];
            var count = layerIdx === 0 ? b.bulbs : Math.max(6, Math.floor(b.bulbs * 0.78));
            for (var i = 0; i <= count; i++) {
              var t = i / count;
              var x = side === 0 ? t * span : width - t * span;
              var arch = 4 * t * (1 - t);
              var y = (1 - t) * (sag * 0.32) + arch * sag * 0.68 + 1;
              var pal = pick(SHELL_PALETTES);
              bulbs.push({
                x: x,
                baseX: x,
                baseY: y,
                y: y,
                phase: rand(0, TAU),
                speed: rand(1.6, 3.6),
                r: (i % 2 === 0 ? rand(2.2, 3.2) : rand(1.4, 2.2)) * (layerIdx === 0 ? 1 : 0.85),
                color: i % 3 === 0 ? GOLD_ACCENT : pick(pal.colors),
                swayFactor: arch,
                isDrop: layerIdx === 0 && i > 0 && i < count && i % 3 === 0,
                dropLen: rand(7, 12)
              });
            }
            festoons.push({ side: side, layer: layerIdx, bulbs: bulbs });
          });
        });

        // Subtle ultra-slim vertical edge strands along left & right edges (minimal inward offset)
        var edgeCount = width < 640 ? 9 : 14;
        var edgeTop = width < 640 ? 34 : 52;
        var edgeBottom = height * (width < 640 ? 0.62 : 0.72);
        var edgeInset = width < 640 ? 5 : 8;
        [0, 1].forEach(function (side) {
          var bulbs = [];
          for (var e = 0; e <= edgeCount; e++) {
            var et = e / edgeCount;
            var y = edgeTop + et * (edgeBottom - edgeTop);
            // Very gentle wave (max 4–6px inward — strictly minimal bump)
            var wave = Math.sin(et * Math.PI * 2) * (width < 640 ? 2 : 3.5);
            var x = side === 0 ? (edgeInset + Math.abs(wave)) : (width - edgeInset - Math.abs(wave));
            var pal = pick(SHELL_PALETTES);
            bulbs.push({
              x: x,
              baseX: x,
              baseY: y,
              y: y,
              phase: rand(0, TAU),
              speed: rand(1.6, 3.6),
              r: e % 2 === 0 ? rand(2.2, 3.2) : rand(1.4, 2.2),
              color: e % 3 === 0 ? GOLD_ACCENT : pick(pal.colors),
              swayFactor: 4 * et * (1 - et),
              isDrop: false,
              dropLen: 0
            });
          }
          festoons.push({ side: side, layer: 2, bulbs: bulbs });
        });
      }

      function createBubble(randomY) {
        var r = rand(1.4, 5.0);
        return {
          x: rand(0, width),
          y: randomY ? rand(0, height) : height + rand(12, 80),
          r: r,
          vy: rand(22, 64) * (0.62 + r / 6.2),
          amp: rand(6, 20),
          freq: rand(0.75, 1.85),
          phase: rand(0, TAU),
          alpha: rand(isLight ? 0.22 : 0.22, isLight ? 0.50 : 0.58),
          isFizz: r < 2.1
        };
      }

      function createConfetti(randomY) {
        var pal = pick(SHELL_PALETTES);
        var roll = Math.random();
        return {
          x: rand(0, width),
          y: randomY ? rand(0, height) : rand(-60, -10),
          len: rand(7, 15),
          thick: rand(2.0, 3.9),
          vx: rand(-14, 14),
          vy: rand(24, 56),
          rot: rand(0, TAU),
          rotSpeed: rand(-2.8, 2.8),
          flip: rand(0, TAU),
          flipSpeed: rand(2.2, 5.2),
          phase: rand(0, TAU),
          color: pick(pal.colors),
          alpha: rand(isLight ? 0.66 : 0.62, 0.96),
          kind: roll < 0.24 ? 'star' : (roll < 0.58 ? 'ribbon' : 'diamond')
        };
      }

      function createStreamer(randomY) {
        var pal = pick(SHELL_PALETTES);
        return {
          x: rand(0, width),
          y: randomY ? rand(0, height) : rand(-140, -40),
          length: rand(44, 78),
          segments: 10,
          amp: rand(4, 9),
          freq: rand(2.2, 3.8),
          vy: rand(28, 52),
          vx: rand(-12, 12),
          phase: rand(0, TAU),
          color: pick(pal.colors),
          width: rand(2.2, 3.6),
          alpha: rand(isLight ? 0.55 : 0.52, 0.85)
        };
      }

      function seedAll() {
        var b = getBudgets();
        stars.length = 0;
        bokeh.length = 0;
        lanterns.length = 0;
        bubbles.length = 0;
        confetti.length = 0;
        streamers.length = 0;

        for (var s = 0; s < b.stars; s++) stars.push(createStar());
        for (var bk = 0; bk < b.bokeh; bk++) bokeh.push(createBokeh());
        for (var l = 0; l < b.lanterns; l++) lanterns.push(createLantern(true));
        for (var u = 0; u < b.bubbles; u++) bubbles.push(createBubble(true));
        for (var c = 0; c < b.confetti; c++) confetti.push(createConfetti(true));
        for (var st = 0; st < b.streamers; st++) streamers.push(createStreamer(true));
        buildFestoons();
      }

      var lastResizeW = 0;
      var lastResizeH = 0;
      var resizeTimer = null;
      var isScrolling = false;
      var scrollTimer = null;
      var scrollFrameSkip = 0;

      function resize(force) {
        var nextW = window.innerWidth || document.documentElement.clientWidth || 1024;
        var nextH = window.innerHeight || document.documentElement.clientHeight || 768;
        // Ignore tiny mobile URL-bar height shifts while scrolling so canvases aren't reallocated mid-gesture
        if (!force && lastResizeW > 0 && nextW === lastResizeW && Math.abs(nextH - lastResizeH) < 120) {
          return;
        }
        width = nextW;
        height = nextH;
        lastResizeW = nextW;
        lastResizeH = nextH;
        var isSmallViewport = width < 768 || caps.isMobile;
        dpr = isSmallViewport ? Math.min(window.devicePixelRatio || 1, 1.25) : Math.min(window.devicePixelRatio || 1, 2);

        canvasBg.width = Math.max(1, Math.floor(width * dpr));
        canvasBg.height = Math.max(1, Math.floor(height * dpr));
        ctxBg.setTransform(dpr, 0, 0, dpr, 0, 0);

        canvasFg.width = Math.max(1, Math.floor(width * dpr));
        canvasFg.height = Math.max(1, Math.floor(height * dpr));
        ctxFg.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (stars.length === 0) {
          seedAll();
        } else {
          buildFestoons();
          var b = getBudgets();
          while (bubbles.length < b.bubbles) bubbles.push(createBubble(true));
          if (bubbles.length > b.bubbles) bubbles.length = b.bubbles;
          while (confetti.length < b.confetti) confetti.push(createConfetti(true));
          if (confetti.length > b.confetti) confetti.length = b.confetti;
          while (lanterns.length < b.lanterns) lanterns.push(createLantern(true));
          if (lanterns.length > b.lanterns) lanterns.length = b.lanterns;
        }
      }

      // ── Drawing Primitives ──
      function drawFourPointStar(ctx, x, y, s, color, alpha) {
        if (alpha <= 0.01 || s <= 0.1) return;
        ctx.save();
        ctx.translate(x, y);
        ctx.fillStyle = rgba(color, alpha);
        ctx.beginPath();
        var outer = s * 1.95;
        ctx.moveTo(0, -outer);
        ctx.quadraticCurveTo(0, 0, outer, 0);
        ctx.quadraticCurveTo(0, 0, 0, outer);
        ctx.quadraticCurveTo(0, 0, -outer, 0);
        ctx.quadraticCurveTo(0, 0, 0, -outer);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      var glowSpriteCache = {};
      function getGlowSprite(color) {
        var key = color[0] + ',' + color[1] + ',' + color[2];
        var cached = glowSpriteCache[key];
        if (cached) return cached;
        var size = 64;
        var off = document.createElement('canvas');
        off.width = size;
        off.height = size;
        var octx = off.getContext('2d');
        var half = size * 0.5;
        var g = octx.createRadialGradient(half, half, 0, half, half, half);
        g.addColorStop(0, rgba(color, 1));
        g.addColorStop(0.45, rgba(color, 0.38));
        g.addColorStop(1, rgba(color, 0));
        octx.fillStyle = g;
        octx.fillRect(0, 0, size, size);
        glowSpriteCache[key] = off;
        return off;
      }

      function drawSoftGlow(ctx, x, y, r, color, alpha) {
        if (alpha <= 0.01 || r <= 0.5) return;
        var sprite = getGlowSprite(color);
        var prevAlpha = ctx.globalAlpha;
        ctx.globalAlpha = prevAlpha * Math.min(1, alpha);
        ctx.drawImage(sprite, x - r, y - r, r * 2, r * 2);
        ctx.globalAlpha = prevAlpha;
      }

      function pushSpark(opts) {
        var b = getBudgets();
        if (sparks.length >= b.maxSparks) sparks.shift();
        sparks.push({
          x: opts.x,
          y: opts.y,
          px: opts.x,
          py: opts.y,
          vx: opts.vx,
          vy: opts.vy,
          size: opts.size || 1.8,
          life: 0,
          maxLife: opts.maxLife || 1.2,
          drag: opts.drag || 0.964,
          grav: opts.grav || 105,
          color: opts.color || GOLD_ACCENT,
          trail: [{ x: opts.x, y: opts.y }],
          trailLen: opts.trailLen || 6,
          glitter: Boolean(opts.glitter),
          glitterSpawned: false,
          strobe: Boolean(opts.strobe),
          hotHead: opts.hotHead !== false
        });
      }

      function pushGlitter(x, y, vx, vy, size, maxLife, color) {
        var b = getBudgets();
        if (glitters.length >= b.maxGlitters) glitters.shift();
        glitters.push({
          x: x,
          y: y,
          vx: vx,
          vy: vy,
          size: size,
          life: 0,
          maxLife: maxLife,
          color: color
        });
      }

      // ── Photorealistic Web Audio Firework Engine (Outdoor Reverb + Stereo Pan + Crackle Grains) ──
      var audioCtx = null;
      var noiseBuf = null;
      var crackleBuf = null;
      var reverbNode = null;
      var masterBus = null;
      var audioUnlocked = false;
      var MASTER_GAIN = 0.5;

      function canPlaySound() {
        if (destroyed || hiddenPaused || userPaused || caps.reducedMotion) return false;
        return Boolean(audioCtx && audioCtx.state === 'running' && masterBus);
      }

      function ensureAudio() {
        if (audioCtx || destroyed) return;
        try {
          var AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          audioCtx = new AC();
          var sr = audioCtx.sampleRate;

          // 1. Pink-ish weighted explosion noise buffer (warmer, less hissy than white noise)
          var nLen = Math.floor(sr * 1.4);
          noiseBuf = audioCtx.createBuffer(1, nLen, sr);
          var nd = noiseBuf.getChannelData(0);
          var b0 = 0, b1 = 0, b2 = 0;
          for (var i = 0; i < nLen; i++) {
            var w = Math.random() * 2 - 1;
            b0 = 0.997 * b0 + w * 0.05;
            b1 = 0.985 * b1 + w * 0.08;
            b2 = 0.950 * b2 + w * 0.14;
            nd[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + w * 0.25) * 2.2));
          }

          // 2. Crisp short spark crackle buffer
          var cLen = Math.floor(sr * 0.06);
          crackleBuf = audioCtx.createBuffer(1, cLen, sr);
          var cd = crackleBuf.getChannelData(0);
          for (var j = 0; j < cLen; j++) {
            cd[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / cLen, 2.4);
          }

          // 3. Synthetic outdoor night-sky impulse response reverb (1.65s decaying tail)
          var rLen = Math.floor(sr * 1.65);
          var ir = audioCtx.createBuffer(2, rLen, sr);
          for (var ch = 0; ch < 2; ch++) {
            var rd = ir.getChannelData(ch);
            var lp = 0;
            for (var r = 0; r < rLen; r++) {
              var env = Math.pow(1 - r / rLen, 2.8);
              var s = (Math.random() * 2 - 1) * env;
              lp = lp * 0.72 + s * 0.28; // warm distant air absorption
              rd[r] = lp;
            }
          }
          reverbNode = audioCtx.createConvolver();
          reverbNode.buffer = ir;

          // Master bus with gentle limiter-like gain + dry/wet outdoor air mix
          masterBus = audioCtx.createGain();
          masterBus.gain.value = MASTER_GAIN;

          var wetGain = audioCtx.createGain();
          wetGain.gain.value = 0.34;
          var dryGain = audioCtx.createGain();
          dryGain.gain.value = 0.85;

          masterBus.connect(dryGain);
          dryGain.connect(audioCtx.destination);
          masterBus.connect(reverbNode);
          reverbNode.connect(wetGain);
          wetGain.connect(audioCtx.destination);
        } catch (e) {
          audioCtx = null;
          masterBus = null;
        }
      }

      function unlockAudio(onReady) {
        ensureAudio();
        if (!audioCtx) return;
        if (audioCtx.state === 'running') {
          audioUnlocked = true;
          if (typeof onReady === 'function') onReady();
          return;
        }
        if (audioCtx.state === 'suspended') {
          audioCtx.resume().then(function () {
            audioUnlocked = true;
            if (typeof onReady === 'function') onReady();
          }).catch(function () {});
        }
      }

      function createPanner(normX) {
        try {
          if (audioCtx.createStereoPanner) {
            var p = audioCtx.createStereoPanner();
            p.pan.value = Math.max(-0.8, Math.min(0.8, ((typeof normX === 'number' ? normX : 0.5) - 0.5) * 1.4));
            p.connect(masterBus);
            return p;
          }
        } catch (e) {}
        return masterBus;
      }

      function playCrackPop(dest, delay, freq, vol) {
        if (!canPlaySound() || !crackleBuf) return;
        try {
          var t0 = audioCtx.currentTime + delay;
          var src = audioCtx.createBufferSource();
          src.buffer = crackleBuf;
          src.playbackRate.value = 0.75 + Math.random() * 0.65;
          var flt = audioCtx.createBiquadFilter();
          flt.type = 'highpass';
          flt.frequency.value = freq || 1400;
          var g = audioCtx.createGain();
          g.gain.setValueAtTime(vol, t0);
          src.connect(flt);
          flt.connect(g);
          g.connect(dest);
          src.start(t0);
        } catch (e) {}
      }

      function playLaunchWhoosh() {
        if (!canPlaySound() || !noiseBuf) return;
        try {
          var t0 = audioCtx.currentTime;
          var src = audioCtx.createBufferSource();
          src.buffer = noiseBuf;
          var flt = audioCtx.createBiquadFilter();
          flt.type = 'bandpass';
          flt.frequency.setValueAtTime(320 + Math.random() * 140, t0);
          flt.frequency.exponentialRampToValueAtTime(1150 + Math.random() * 320, t0 + 0.52);
          flt.Q.value = 2.4;
          var g = audioCtx.createGain();
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.linearRampToValueAtTime(0.11, t0 + 0.12);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.56);
          src.connect(flt);
          flt.connect(g);
          g.connect(masterBus);
          src.start(t0);
          src.stop(t0 + 0.58);
        } catch (e) {}
      }

      function playBurstSound(kind, panX) {
        if (!canPlaySound() || !noiseBuf) return;
        try {
          var t0 = audioCtx.currentTime;
          var dest = createPanner(panX);
          var dist = 0.8 + Math.random() * 0.35;

          // Helper for filtered noise envelope
          var playEnv = function (target, startOff, dur, fType, fStart, fEnd, q, peak) {
            var s = audioCtx.createBufferSource();
            s.buffer = noiseBuf;
            var fl = audioCtx.createBiquadFilter();
            fl.type = fType;
            fl.Q.value = q;
            fl.frequency.setValueAtTime(fStart, t0 + startOff);
            if (fEnd && fEnd !== fStart) fl.frequency.exponentialRampToValueAtTime(Math.max(40, fEnd), t0 + startOff + dur);
            var g = audioCtx.createGain();
            g.gain.setValueAtTime(0.0001, t0 + startOff);
            g.gain.linearRampToValueAtTime(peak, t0 + startOff + 0.01);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + startOff + dur);
            s.connect(fl); fl.connect(g); g.connect(target);
            s.start(t0 + startOff);
            s.stop(t0 + startOff + dur + 0.03);
          };

          if (kind === 'willow' || kind === 'palm') {
            // Deep rolling distant cannon boom + long cascading soft shimmer rain
            playEnv(dest, 0, 1.05, 'lowpass', 260 * dist, 55, 0.8, 0.95);
            playEnv(dest, 0.08, 1.15, 'bandpass', 2400, 900, 0.9, 0.22);
            for (var wp = 0; wp < 10; wp++) {
              playCrackPop(dest, 0.24 + wp * 0.095 + Math.random() * 0.06, 2600 + Math.random() * 1800, 0.06 + Math.random() * 0.07);
            }
          } else if (kind === 'crossette') {
            // Lighter center pop + distinct stereo-hopping 4-way split echoes
            playEnv(dest, 0, 0.22, 'bandpass', 1100 * dist, 380, 1.2, 0.58);
            var hopPans = [0.15, 0.38, 0.62, 0.85];
            for (var cp = 0; cp < 4; cp++) {
              var hopDest = createPanner(hopPans[cp]);
              var hopDelay = 0.42 + cp * 0.11 + Math.random() * 0.03;
              playEnv(hopDest, hopDelay, 0.16, 'bandpass', 1400 + cp * 180, 420, 1.5, 0.44);
              playCrackPop(hopDest, hopDelay + 0.02, 2100 + cp * 220, 0.28);
            }
          } else if (kind === 'brocade') {
            // Heavy finale mortar + dense rapid-fire crackling barrage
            playEnv(dest, 0, 0.20, 'bandpass', 1200 * dist, 500, 0.7, 0.92);
            playEnv(dest, 0, 0.95, 'lowpass', 520 * dist, 75, 0.9, 1.0);
            for (var bp = 0; bp < 22; bp++) {
              playCrackPop(dest, 0.10 + Math.random() * 0.95, 1100 + Math.random() * 3200, 0.10 + Math.random() * 0.18);
            }
          } else if (kind === 'heart') {
            // Soft velvety air-bloom swell + whispery delicate sparkle dust
            playEnv(dest, 0, 0.55, 'lowpass', 640, 180, 1.1, 0.48);
            playEnv(dest, 0.04, 0.72, 'highpass', 3200, 1800, 0.7, 0.14);
            for (var hp = 0; hp < 7; hp++) {
              playCrackPop(dest, 0.12 + hp * 0.08, 3400 + Math.random() * 1400, 0.05 + Math.random() * 0.06);
            }
          } else {
            // Chrysanthemum / Peony: crisp tight festival pop-snap + tight radial crackle
            playEnv(dest, 0, 0.16, 'bandpass', 1050 * dist, 420, 0.9, 0.78);
            playEnv(dest, 0, 0.62, 'lowpass', 420 * dist, 95, 0.8, 0.76);
            for (var gp = 0; gp < 9; gp++) {
              playCrackPop(dest, 0.09 + Math.random() * 0.55, 1450 + Math.random() * 2100, 0.08 + Math.random() * 0.12);
            }
          }
        } catch (e) {}
      }

      // ── 7-Shell Pyrotechnic Detonation Engine ──
      function detonateShell(x, y, type, palette, power) {
        if (destroyed || caps.reducedMotion) return;
        var pal = palette || pick(SHELL_PALETTES);
        var kind = type || pick(SHELL_TYPES);
        var p = power || 1;
        var mobileScale = width < 640 ? 0.68 : 1;
        var effP = p * mobileScale;
        playBurstSound(kind, x / Math.max(1, width));

        // Luminous core flash + shockwave ring + color-lit horizon bounce + smoke plume
        flashes.push({
          x: x,
          y: y,
          r: 88 * effP,
          life: 0,
          maxLife: 0.38,
          color: pal.colors[0]
        });
        if (horizonEl && !isLight) {
          horizonEl.style.background = 'radial-gradient(ellipse 72% 100% at ' + Math.round((x / Math.max(1, width)) * 100) + '% 100%, ' + rgba(pal.colors[0], 0.34) + ' 0%, transparent 72%)';
          horizonEl.style.opacity = '1';
          safeTimeout(function () { if (horizonEl && !destroyed) horizonEl.style.opacity = '0'; }, 240);
        }
        // Soft atmospheric smoke plume (no hard shockwave circle ring)
        if (!isLight && smokePuffs.length < 18) {
          smokePuffs.push({
            x: x,
            y: y,
            r: 22 * effP,
            maxR: 92 * effP,
            life: 0,
            maxLife: 2.2,
            color: pal.colors[1]
          });
        }

        if (kind === 'willow') {
          var wCount = Math.round(rand(135, 195) * effP);
          for (var w = 0; w < wCount; w++) {
            var wa = Math.random() * TAU;
            var ws = (Math.pow(Math.random(), 0.6) * 205 + 24) * p;
            pushSpark({
              x: x, y: y,
              vx: Math.cos(wa) * ws,
              vy: Math.sin(wa) * ws - 16,
              size: rand(1.1, 2.2),
              maxLife: rand(1.45, 2.35),
              drag: 0.962,
              grav: 148,
              trailLen: 9,
              color: Math.random() > 0.35 ? GOLD_ACCENT : (Math.random() > 0.5 ? STAR_WHITE : pal.colors[0]),
              glitter: Math.random() < 0.22
            });
          }
        } else if (kind === 'chrysanthemum') {
          var cCount = Math.round(rand(145, 210) * effP);
          for (var c = 0; c < cCount; c++) {
            var ca = Math.random() * TAU;
            var cs = (Math.pow(Math.random(), 0.52) * 225 + 32) * p;
            pushSpark({
              x: x, y: y,
              vx: Math.cos(ca) * cs,
              vy: Math.sin(ca) * cs,
              size: rand(1.1, 2.3),
              maxLife: rand(1.05, 1.65),
              drag: 0.958,
              grav: 88,
              trailLen: 7,
              color: Math.random() > 0.38 ? pal.colors[0] : (Math.random() > 0.5 ? STAR_WHITE : pal.colors[1]),
              strobe: Math.random() < 0.22
            });
          }
        } else if (kind === 'peony') {
          var outerN = Math.round(rand(78, 98) * effP);
          var innerN = Math.round(rand(52, 72) * effP);
          for (var o = 0; o < outerN; o++) {
            var oa = (TAU * o) / outerN + rand(-0.04, 0.04);
            var os = rand(188, 212) * p;
            pushSpark({
              x: x, y: y,
              vx: Math.cos(oa) * os,
              vy: Math.sin(oa) * os,
              size: rand(1.3, 2.4),
              maxLife: rand(1.05, 1.48),
              drag: 0.956,
              grav: 82,
              trailLen: 6,
              color: Math.random() > 0.25 ? pal.colors[0] : STAR_WHITE,
              glitter: Math.random() < 0.20
            });
          }
          for (var n = 0; n < innerN; n++) {
            var na = Math.random() * TAU;
            var ns = (Math.random() * 118 + 18) * p;
            pushSpark({
              x: x, y: y,
              vx: Math.cos(na) * ns,
              vy: Math.sin(na) * ns,
              size: rand(1.4, 2.6),
              maxLife: rand(0.90, 1.32),
              drag: 0.954,
              grav: 78,
              trailLen: 5,
              color: Math.random() > 0.4 ? pal.colors[2] : STAR_WHITE,
              strobe: Math.random() < 0.35
            });
          }
        } else if (kind === 'palm') {
          var fronds = randInt(7, 10);
          for (var f = 0; f < fronds; f++) {
            var fa = (TAU * f) / fronds + rand(-0.18, 0.18);
            for (var k = 0; k < 10; k++) {
              var fs = (75 + k * 21) * p;
              pushSpark({
                x: x, y: y,
                vx: Math.cos(fa) * fs + rand(-14, 14),
                vy: Math.sin(fa) * fs - 26 + rand(-12, 12),
                size: Math.max(1.2, 2.9 - k * 0.16),
                maxLife: rand(1.35, 1.95),
                drag: 0.958,
                grav: 162,
                trailLen: 8,
                color: k < 3 ? STAR_WHITE : GOLD_ACCENT,
                glitter: k > 4
              });
            }
          }
        } else if (kind === 'crossette') {
          // 5–6 heavy comets that split mid-flight into dense secondary bursts!
          var arms = width < 640 ? 4 : 6;
          for (var ar = 0; ar < arms; ar++) {
            var aa = (TAU * ar) / arms + rand(-0.22, 0.22);
            var as = rand(125, 170) * p;
            subShells.push({
              x: x, y: y,
              vx: Math.cos(aa) * as,
              vy: Math.sin(aa) * as - 25,
              life: 0,
              maxLife: rand(0.46, 0.68),
              color: pal.colors[ar % pal.colors.length],
              trail: []
            });
          }
        } else if (kind === 'heart') {
          // Dense parametric heart celebration shell
          var hCount = Math.round(rand(88, 120) * effP);
          for (var hi = 0; hi < hCount; hi++) {
            var ht = (TAU * hi) / hCount;
            var hx = 16 * Math.pow(Math.sin(ht), 3);
            var hy = -(13 * Math.cos(ht) - 5 * Math.cos(2 * ht) - 2 * Math.cos(3 * ht) - Math.cos(4 * ht));
            var hScale = rand(8.2, 9.6) * p;
            pushSpark({
              x: x, y: y,
              vx: hx * hScale,
              vy: hy * hScale,
              size: rand(1.4, 2.4),
              maxLife: rand(1.15, 1.65),
              drag: 0.958,
              grav: 44,
              trailLen: 6,
              color: Math.random() > 0.35 ? (isLight ? [206, 62, 102] : [255, 148, 178]) : (Math.random() > 0.5 ? STAR_WHITE : pal.colors[0]),
              glitter: Math.random() < 0.22
            });
          }
        } else {
          // Champagne Brocade Crown — lush crackling gold & ivory sphere
          var bCount = Math.round(rand(150, 215) * effP);
          for (var bi = 0; bi < bCount; bi++) {
            var ba = Math.random() * TAU;
            var bs = (Math.pow(Math.random(), 0.55) * 235 + 22) * p;
            pushSpark({
              x: x, y: y,
              vx: Math.cos(ba) * bs,
              vy: Math.sin(ba) * bs - 14,
              size: rand(1.1, 2.3),
              maxLife: rand(1.25, 1.95),
              drag: 0.96,
              grav: 122,
              trailLen: 8,
              color: Math.random() > 0.42 ? GOLD_ACCENT : (Math.random() > 0.45 ? STAR_WHITE : pal.colors[0]),
              glitter: Math.random() < 0.28,
              strobe: Math.random() < 0.25
            });
          }
        }

        if (flashes.length > 8) flashes.splice(0, flashes.length - 8);
      }

      // ── Rocket Launcher ──
      function launchRocket(xFrac, forcedType, forcedPalette, targetYFrac) {
        if (destroyed || hiddenPaused || userPaused || caps.reducedMotion) return;
        var b = getBudgets();
        if (rockets.length >= b.maxRockets) return;

        var pal = forcedPalette || pick(SHELL_PALETTES);
        var x = typeof xFrac === 'number'
          ? width * clamp(xFrac, 0.06, 0.94)
          : (Math.random() < 0.5 ? rand(width * 0.08, width * 0.40) : rand(width * 0.60, width * 0.92));
        var tY = typeof targetYFrac === 'number'
          ? height * clamp(targetYFrac, 0.12, 0.46)
          : rand(height * 0.14, height * 0.40);

        rockets.push({
          x: x,
          y: height + 14,
          vx: (width * 0.5 - x) * rand(0.04, 0.13) + rand(-18, 18),
          vy: -rand(height * 0.78, height * 1.05),
          targetY: tY,
          type: forcedType || pick(SHELL_TYPES),
          palette: pal,
          color: pal.colors[0],
          trail: []
        });
        playLaunchWhoosh();
      }

      function launchFinaleSalute() {
        if (destroyed || caps.reducedMotion) return;
        var spots = [0.18, 0.34, 0.50, 0.66, 0.82];
        var types = ['willow', 'peony', 'brocade', 'heart', 'chrysanthemum'];
        for (var i = 0; i < spots.length; i++) {
          (function (idx) {
            timers.push(setTimeout(function () {
              if (!destroyed) {
                launchRocket(spots[idx], types[idx], SHELL_PALETTES[idx % SHELL_PALETTES.length], idx === 2 ? 0.20 : 0.28);
              }
            }, idx * 240));
          })(i);
        }
      }

      function scheduleNextShowBeat() {
        if (destroyed) return;
        var delay;
        if (showPhase === 'opening') {
          delay = 1400;
          showPhase = 'ambient';
        } else {
          showStep++;
          // Every 7 beats, fire a cheerful mini-finale duet or trio!
          if (showStep % 7 === 0) {
            launchRocket(rand(0.18, 0.36), 'peony');
            timers.push(setTimeout(function () { if (!destroyed) launchRocket(rand(0.64, 0.82), 'willow'); }, 280));
            if (width >= 768) {
              timers.push(setTimeout(function () { if (!destroyed) launchRocket(0.50, 'heart'); }, 580));
            }
            delay = rand(2800, 4200);
          } else {
            launchRocket();
            if (Math.random() < 0.38) {
              timers.push(setTimeout(function () { if (!destroyed) launchRocket(); }, rand(260, 560)));
            }
            delay = width < 640 ? rand(2400, 3900) : rand(1650, 3000);
          }
        }
        sequencerTimer = setTimeout(scheduleNextShowBeat, delay);
      }

      // ── Layer 0/1 Background Frame (Stars, Bokeh, Lanterns) ──
      function renderBackground(dt) {
        ctxBg.clearRect(0, 0, width, height);

        // Parallax starfield
        for (var s = 0; s < stars.length; s++) {
          var st = stars[s];
          var tw = 0.35 + 0.65 * Math.sin(clock * st.speed + st.phase);
          var sx = st.x + (pointer.active ? (pointer.x - width * 0.5) * -0.01 * st.depth : 0);
          var sy = st.y + (pointer.active ? (pointer.y - height * 0.5) * -0.01 * st.depth : 0);
          var sa = tw * (isLight ? 0.58 : 0.72) * st.depth;
          if (st.isCross) {
            drawFourPointStar(ctxBg, sx, sy, st.r * (0.85 + tw * 0.35), st.color, sa);
          } else {
            ctxBg.fillStyle = rgba(st.color, sa);
            ctxBg.beginPath();
            ctxBg.arc(sx, sy, st.r, 0, TAU);
            ctxBg.fill();
          }
        }

        // Breathing depth-of-field bokeh
        ctxBg.save();
        ctxBg.globalCompositeOperation = glowBlend;
        for (var bk = 0; bk < bokeh.length; bk++) {
          var bo = bokeh[bk];
          bo.x += (bo.vx + wind * 0.12) * dt;
          bo.y += bo.vy * dt;
          if (bo.y < -bo.r) { bo.y = height + bo.r; bo.x = rand(0, width); }
          if (bo.x < -bo.r) bo.x = width + bo.r;
          if (bo.x > width + bo.r) bo.x = -bo.r;
          var breath = 0.72 + 0.28 * Math.sin(clock * bo.speed + bo.phase);
          drawSoftGlow(ctxBg, bo.x, bo.y, bo.r, bo.color, bo.alpha * breath);
        }
        ctxBg.restore();

        // Floating wish lanterns with warm flickering candle cores
        for (var l = 0; l < lanterns.length; l++) {
          var ln = lanterns[l];
          ln.y -= ln.vy * dt;
          ln.phase += ln.swayFreq * dt;
          ln.x += (Math.sin(ln.phase) * ln.swayAmp + wind * 0.45) * dt;
          if (ln.y < -ln.h - 30) {
            lanterns[l] = createLantern(false);
            continue;
          }
          var flicker = 0.84 + 0.16 * Math.sin(clock * ln.flickerSpeed + ln.flickerPhase);
          var fadeTop = ln.y < height * 0.18 ? clamp(ln.y / (height * 0.18), 0, 1) : 1;
          var la = ln.alpha * fadeTop * flicker;

          // Warm atmospheric halo
          drawSoftGlow(ctxBg, ln.x, ln.y, ln.w * 2.1, ln.color, la * (isLight ? 0.18 : 0.28));

          // Paper lantern silhouette
          ctxBg.save();
          ctxBg.translate(ln.x, ln.y);
          ctxBg.rotate(Math.sin(ln.phase * 0.7) * 0.08);
          var lg = ctxBg.createLinearGradient(0, -ln.h * 0.5, 0, ln.h * 0.5);
          lg.addColorStop(0, rgba(ln.color, la * 0.36));
          lg.addColorStop(0.55, rgba(ln.color, la * 0.72));
          lg.addColorStop(1, rgba([255, 244, 200], la * 0.92));
          ctxBg.fillStyle = lg;
          ctxBg.beginPath();
          ctxBg.moveTo(-ln.w * 0.38, -ln.h * 0.5);
          ctxBg.quadraticCurveTo(-ln.w * 0.56, 0, -ln.w * 0.30, ln.h * 0.5);
          ctxBg.lineTo(ln.w * 0.30, ln.h * 0.5);
          ctxBg.quadraticCurveTo(ln.w * 0.56, 0, ln.w * 0.38, -ln.h * 0.5);
          ctxBg.closePath();
          ctxBg.fill();

          // Candle flame glow at base
          drawSoftGlow(ctxBg, 0, ln.h * 0.34, ln.w * 0.38, [255, 250, 224], la * 0.95);
          ctxBg.restore();
        }
      }

      // ── Foreground Interactive & Pyrotechnic Frame ──
      function renderForeground(dt) {
        ctxFg.clearRect(0, 0, width, height);

        // 1. Draped Catenary Fairy-Light Festoons (with gentle wind sway)
        for (var f = 0; f < festoons.length; f++) {
          var strand = festoons[f];
          var bulbs = strand.bulbs;
          if (bulbs.length < 2) continue;

          ctxFg.strokeStyle = isLight ? 'rgba(142, 92, 16, 0.38)' : 'rgba(248, 214, 132, 0.26)';
          ctxFg.lineWidth = strand.layer === 1 ? 0.85 : 1.15;
          ctxFg.beginPath();
          for (var wi = 0; wi < bulbs.length; wi++) {
            var wb = bulbs[wi];
            if (strand.layer === 2) {
              // Gentle horizontal wind sway for vertical edge strands
              var dir = strand.side === 0 ? 1 : -1;
              wb.x = wb.baseX + Math.sin(clock * 0.9 + wb.phase * 0.25) * 3.0 * wb.swayFactor * dir;
              wb.y = wb.baseY;
            } else {
              // Gentle vertical wind sway for horizontal header strands
              wb.x = wb.baseX;
              wb.y = wb.baseY + Math.sin(clock * 0.85 + wb.phase * 0.25) * 3.5 * wb.swayFactor;
            }
            if (wi === 0) ctxFg.moveTo(wb.x, wb.y);
            else ctxFg.lineTo(wb.x, wb.y);
          }
          ctxFg.stroke();

          ctxFg.save();
          ctxFg.globalCompositeOperation = glowBlend;
          for (var bi = 0; bi < bulbs.length; bi++) {
            var bl = bulbs[bi];
            var tw = 0.45 + 0.55 * Math.sin(clock * bl.speed + bl.phase);
            // Tiny golden socket cap
            ctxFg.fillStyle = isLight ? 'rgba(130, 84, 14, 0.55)' : 'rgba(224, 186, 98, 0.58)';
            ctxFg.fillRect(bl.x - 1.2, bl.y - 1.4, 2.4, 2.8);
            // Optional delicate teardrop pendant hanging slightly below
            if (bl.isDrop) {
              var dropY = bl.y + bl.dropLen;
              ctxFg.strokeStyle = isLight ? 'rgba(148, 96, 18, 0.36)' : 'rgba(248, 214, 132, 0.36)';
              ctxFg.lineWidth = 0.85;
              ctxFg.beginPath();
              ctxFg.moveTo(bl.x, bl.y + 1.2);
              ctxFg.lineTo(bl.x, dropY - 2.2);
              ctxFg.stroke();
              drawSoftGlow(ctxFg, bl.x, dropY, bl.r * (4.2 + tw * 1.8), bl.color, (isLight ? 0.38 : 0.68) * (0.65 + tw * 0.35));
              drawFourPointStar(ctxFg, bl.x, dropY, bl.r * (0.95 + tw * 0.45), bl.color, 0.68 + tw * 0.32);
            } else {
              drawSoftGlow(ctxFg, bl.x, bl.y + 1.5, bl.r * (3.6 + tw * 1.5), bl.color, (isLight ? 0.34 : 0.62) * (0.62 + tw * 0.38));
              drawFourPointStar(ctxFg, bl.x, bl.y + 1.5, bl.r * (0.82 + tw * 0.4), bl.color, 0.58 + tw * 0.42);
            }
          }
          ctxFg.restore();
        }

        // 2. Effervescent Champagne Bubbles (with subtle pointer repulsion)
        for (var u = 0; u < bubbles.length; u++) {
          var b = bubbles[u];
          b.y -= b.vy * dt;
          b.phase += b.freq * dt;
          b.x += (Math.sin(b.phase) * b.amp * 0.32 + wind * 0.42) * dt;

          if (pointer.active) {
            var bdx = b.x - pointer.x;
            var bdy = b.y - pointer.y;
            var bdist = Math.hypot(bdx, bdy);
            if (bdist < 95 && bdist > 1) {
              var bpush = (1 - bdist / 95) * 120 * dt;
              b.x += (bdx / bdist) * bpush;
              b.y += (bdy / bdist) * bpush;
            }
          }

          if (b.y < -16) { bubbles[u] = createBubble(false); continue; }
          var bfade = b.y < height * 0.14 ? clamp(b.y / (height * 0.14), 0, 1) : 1;
          var ba = b.alpha * bfade;

          if (b.isFizz) {
            ctxFg.fillStyle = rgba(GOLD_ACCENT, ba * 0.92);
            ctxFg.beginPath();
            ctxFg.arc(b.x, b.y, b.r, 0, TAU);
            ctxFg.fill();
          } else {
            ctxFg.strokeStyle = rgba(GOLD_ACCENT, ba * 0.85);
            ctxFg.lineWidth = 0.9;
            ctxFg.beginPath();
            ctxFg.arc(b.x, b.y, b.r, 0, TAU);
            ctxFg.stroke();
            ctxFg.fillStyle = rgba(STAR_WHITE, Math.min(0.92, ba * 1.35));
            ctxFg.beginPath();
            ctxFg.arc(b.x - b.r * 0.32, b.y - b.r * 0.32, Math.max(0.6, b.r * 0.25), 0, TAU);
            ctxFg.fill();
          }
        }

        // 3. Curling Serpentine Streamers
        for (var sm = 0; sm < streamers.length; sm++) {
          var sr = streamers[sm];
          sr.y += sr.vy * dt;
          sr.phase += sr.freq * dt;
          sr.x += (sr.vx + wind * 0.55 + Math.sin(sr.phase * 0.5) * 12) * dt;
          if (sr.y > height + sr.length + 20) {
            streamers[sm] = createStreamer(false);
            continue;
          }
          ctxFg.save();
          ctxFg.strokeStyle = rgba(sr.color, sr.alpha);
          ctxFg.lineWidth = sr.width;
          ctxFg.lineCap = 'round';
          ctxFg.beginPath();
          for (var seg = 0; seg <= sr.segments; seg++) {
            var st = seg / sr.segments;
            var px = sr.x + Math.sin(st * TAU + sr.phase) * sr.amp;
            var py = sr.y + st * sr.length;
            if (seg === 0) ctxFg.moveTo(px, py);
            else ctxFg.lineTo(px, py);
          }
          ctxFg.stroke();
          ctxFg.restore();
        }

        // 4. Tumbling Metallic Confetti & Diamond Stars (with pointer repulsion)
        for (var c = 0; c < confetti.length; c++) {
          var cf = confetti[c];
          cf.y += cf.vy * dt;
          cf.phase += dt * 1.35;
          cf.x += (cf.vx + wind * 0.65 + Math.sin(cf.phase) * 18) * dt;
          cf.rot += cf.rotSpeed * dt;
          cf.flip += cf.flipSpeed * dt;

          if (pointer.active) {
            var cdx = cf.x - pointer.x;
            var cdy = cf.y - pointer.y;
            var cdist = Math.hypot(cdx, cdy);
            if (cdist < 110 && cdist > 1) {
              var cpush = (1 - cdist / 110) * 155 * dt;
              cf.x += (cdx / cdist) * cpush;
              cf.y += (cdy / cdist) * cpush;
              cf.rotSpeed += rand(-0.6, 0.6) * dt;
            }
          }

          if (cf.y > height + 28 || cf.x < -40 || cf.x > width + 40) {
            confetti[c] = createConfetti(false);
            continue;
          }
          var sheen = 0.52 + 0.48 * Math.abs(Math.cos(cf.flip));
          var ca = cf.alpha * sheen;

          if (cf.kind === 'star') {
            drawFourPointStar(ctxFg, cf.x, cf.y, cf.thick * 1.28, cf.color, ca);
          } else {
            var sy = Math.max(0.18, Math.abs(Math.sin(cf.flip)));
            ctxFg.save();
            ctxFg.translate(cf.x, cf.y);
            ctxFg.rotate(cf.rot);
            ctxFg.scale(1, sy);
            ctxFg.fillStyle = rgba(cf.color, ca);
            if (cf.kind === 'diamond') {
              ctxFg.beginPath();
              ctxFg.moveTo(0, -cf.len * 0.48);
              ctxFg.lineTo(cf.thick * 0.9, 0);
              ctxFg.lineTo(0, cf.len * 0.48);
              ctxFg.lineTo(-cf.thick * 0.9, 0);
              ctxFg.closePath();
              ctxFg.fill();
            } else {
              ctxFg.beginPath();
              ctxFg.moveTo(-cf.len * 0.5, -cf.thick * 0.5);
              ctxFg.quadraticCurveTo(0, -cf.thick * 1.25, cf.len * 0.5, -cf.thick * 0.3);
              ctxFg.lineTo(cf.len * 0.4, cf.thick * 0.55);
              ctxFg.quadraticCurveTo(0, cf.thick * 0.05, -cf.len * 0.45, cf.thick * 0.55);
              ctxFg.closePath();
              ctxFg.fill();
            }
            ctxFg.restore();
          }
        }

        // 5. Pyrotechnics & Optical Bloom Layer
        ctxFg.save();
        ctxFg.globalCompositeOperation = glowBlend;

        // Ambient colored glow smoke puffs
        for (var spf = smokePuffs.length - 1; spf >= 0; spf--) {
          var smk = smokePuffs[spf];
          smk.life += dt;
          if (smk.life >= smk.maxLife) { smokePuffs.splice(spf, 1); continue; }
          var smt = smk.life / smk.maxLife;
          smk.r = 22 + (smk.maxR - 22) * easeOutQuad(smt);
          drawSoftGlow(ctxFg, smk.x, smk.y, smk.r, smk.color, (1 - smt) * 0.085);
        }

        // Rising rockets
        for (var rk = rockets.length - 1; rk >= 0; rk--) {
          var rkt = rockets[rk];
          rkt.trail.push({ x: rkt.x, y: rkt.y });
          if (rkt.trail.length > 15) rkt.trail.shift();
          rkt.x += rkt.vx * dt;
          rkt.y += rkt.vy * dt;
          rkt.vy += 170 * dt;

          for (var tr = 1; tr < rkt.trail.length; tr++) {
            var ta = (tr / rkt.trail.length) * (isLight ? 0.85 : 0.90);
            ctxFg.strokeStyle = rgba(rkt.color, ta);
            ctxFg.lineWidth = (tr / rkt.trail.length) * 2.8;
            ctxFg.beginPath();
            ctxFg.moveTo(rkt.trail[tr - 1].x, rkt.trail[tr - 1].y);
            ctxFg.lineTo(rkt.trail[tr].x, rkt.trail[tr].y);
            ctxFg.stroke();
          }
          drawSoftGlow(ctxFg, rkt.x, rkt.y, 10, STAR_WHITE, isLight ? 0.45 : 0.85);

          if (rkt.y <= rkt.targetY || rkt.vy >= -22) {
            detonateShell(rkt.x, rkt.y, rkt.type, rkt.palette, 1);
            rockets.splice(rk, 1);
          }
        }

        // Crossette sub-shells (mid-air 4-way splits!)
        for (var ss = subShells.length - 1; ss >= 0; ss--) {
          var sub = subShells[ss];
          sub.life += dt;
          sub.trail.push({ x: sub.x, y: sub.y });
          if (sub.trail.length > 8) sub.trail.shift();
          sub.x += sub.vx * dt;
          sub.y += sub.vy * dt;
          sub.vy += 135 * dt;

          for (var str = 1; str < sub.trail.length; str++) {
            ctxFg.strokeStyle = rgba(sub.color, (str / sub.trail.length) * 0.85);
            ctxFg.lineWidth = 2.2 * (str / sub.trail.length);
            ctxFg.beginPath();
            ctxFg.moveTo(sub.trail[str - 1].x, sub.trail[str - 1].y);
            ctxFg.lineTo(sub.trail[str].x, sub.trail[str].y);
            ctxFg.stroke();
          }

          if (sub.life >= sub.maxLife) {
            for (var q = 0; q < 4; q++) {
              var qa = (TAU * q) / 4 + rand(-0.25, 0.25);
              var qs = rand(75, 115);
              pushSpark({
                x: sub.x, y: sub.y,
                vx: Math.cos(qa) * qs,
                vy: Math.sin(qa) * qs,
                size: 2.0,
                maxLife: rand(0.65, 0.95),
                drag: 0.96,
                grav: 110,
                color: sub.color,
                glitter: true
              });
            }
            flashes.push({ x: sub.x, y: sub.y, r: 28, life: 0, maxLife: 0.22, color: sub.color });
            subShells.splice(ss, 1);
          }
        }

        // Core flashes
        for (var fl = flashes.length - 1; fl >= 0; fl--) {
          var fs = flashes[fl];
          fs.life += dt;
          if (fs.life >= fs.maxLife) { flashes.splice(fl, 1); continue; }
          var ft = fs.life / fs.maxLife;
          drawSoftGlow(ctxFg, fs.x, fs.y, fs.r * (0.4 + 0.6 * ft), fs.color, (1 - ft) * (isLight ? 0.36 : 0.72));
        }

        // Shockwave halo rings
        for (var sw = shockwaves.length - 1; sw >= 0; sw--) {
          var sh = shockwaves[sw];
          sh.life += dt;
          if (sh.life >= sh.maxLife) { shockwaves.splice(sw, 1); continue; }
          var sht = sh.life / sh.maxLife;
          sh.r = 6 + (sh.maxR - 6) * easeOutCubic(sht);
          ctxFg.strokeStyle = rgba(sh.color, (1 - sht) * (isLight ? 0.44 : 0.62));
          ctxFg.lineWidth = Math.max(0.6, 1.8 * (1 - sht));
          ctxFg.beginPath();
          ctxFg.arc(sh.x, sh.y, sh.r, 0, TAU);
          ctxFg.stroke();
        }

        // Main pyrotechnic sparks — multi-point silky curved trails + incandescent white-hot heads
        for (var sp = sparks.length - 1; sp >= 0; sp--) {
          var p = sparks[sp];
          p.life += dt;
          if (p.life >= p.maxLife) { sparks.splice(sp, 1); continue; }
          p.px = p.x;
          p.py = p.y;
          p.vx *= p.drag;
          p.vy = p.vy * p.drag + p.grav * dt;
          p.x += (p.vx + wind * 0.35) * dt;
          p.y += p.vy * dt;

          p.trail.push({ x: p.x, y: p.y });
          if (p.trail.length > p.trailLen) p.trail.shift();

          var pt = p.life / p.maxLife;
          var strobeMul = p.strobe ? (0.28 + 0.72 * Math.abs(Math.sin(clock * 32 + sp))) : 1;
          var pa = (1 - pt) * (isLight ? 0.92 : 1) * strobeMul;

          // Multi-segment tapering curved trail (single fast path on mobile, silky segments on desktop)
          var tLen = p.trail.length;
          if (tLen > 1) {
            ctxFg.lineCap = 'round';
            if (width < 768) {
              ctxFg.strokeStyle = rgba(p.color, pa * 0.78);
              ctxFg.lineWidth = Math.max(0.75, p.size * 0.85 * (1 - pt * 0.42));
              ctxFg.beginPath();
              ctxFg.moveTo(p.trail[0].x, p.trail[0].y);
              if (tLen > 2) {
                var midIdx = tLen >> 1;
                ctxFg.lineTo(p.trail[midIdx].x, p.trail[midIdx].y);
              }
              ctxFg.lineTo(p.trail[tLen - 1].x, p.trail[tLen - 1].y);
              ctxFg.stroke();
            } else {
              for (var ti = 1; ti < tLen; ti++) {
                var tf = ti / tLen;
                ctxFg.strokeStyle = rgba(p.color, pa * tf * 0.85);
                ctxFg.lineWidth = Math.max(0.55, p.size * tf * (1 - pt * 0.42));
                ctxFg.beginPath();
                ctxFg.moveTo(p.trail[ti - 1].x, p.trail[ti - 1].y);
                ctxFg.lineTo(p.trail[ti].x, p.trail[ti].y);
                ctxFg.stroke();
              }
            }
          }

          // Incandescent white-hot burning spark head
          if (p.hotHead && pt < 0.78) {
            ctxFg.fillStyle = rgba(STAR_WHITE, pa * (1 - pt * 0.65));
            ctxFg.beginPath();
            ctxFg.arc(p.x, p.y, Math.max(0.65, p.size * 0.68 * (1 - pt * 0.4)), 0, TAU);
            ctxFg.fill();
          }

          if (p.glitter && !p.glitterSpawned && pt > 0.46) {
            p.glitterSpawned = true;
            pushGlitter(
              p.x, p.y,
              p.vx * 0.22 + rand(-18, 18),
              p.vy * 0.22 + rand(8, 28),
              rand(1.4, 2.7),
              rand(0.32, 0.64),
              p.color
            );
          }
        }

        // Twinkling secondary glitter stars
        for (var g = glitters.length - 1; g >= 0; g--) {
          var gt = glitters[g];
          gt.life += dt;
          if (gt.life >= gt.maxLife) { glitters.splice(g, 1); continue; }
          gt.x += gt.vx * dt;
          gt.y += gt.vy * dt;
          var gProg = gt.life / gt.maxLife;
          var gStrobe = 0.28 + 0.72 * Math.abs(Math.sin(gProg * Math.PI * 3.5));
          drawFourPointStar(ctxFg, gt.x, gt.y, gt.size * (1 - gProg * 0.35), gt.color, (1 - gProg) * gStrobe);
        }

        // Velocity-responsive cursor stardust ribbon
        for (var tp = trailPoints.length - 1; tp >= 0; tp--) {
          var trp = trailPoints[tp];
          trp.life += dt;
          if (trp.life >= trp.maxLife) { trailPoints.splice(tp, 1); continue; }
          var tpt = trp.life / trp.maxLife;
          drawFourPointStar(ctxFg, trp.x, trp.y, trp.size * (1 - tpt * 0.65), trp.color, (1 - tpt) * 0.78);
        }

        ctxFg.restore();
      }

      // ── Main Animation Loop (Delta-Clamped) ──
      function frame(now) {
        if (destroyed) return;
        if (hiddenPaused || userPaused) {
          rafId = null;
          return;
        }
        if (!lastTime) lastTime = now;
        var dt = clamp((now - lastTime) / 1000, 0.001, 0.05);
        lastTime = now;
        clock += dt;

        // Smooth organic wind field
        wind = Math.sin(clock * 0.28) * 14 + Math.sin(clock * 0.71) * 6;

        // Deactivate pointer repulsion after idle
        if (pointer.active && Date.now() - pointer.lastMoveAt > 1200) {
          pointer.active = false;
        }

        // During active touch scrolling, pause background canvas redraw and halve foreground rate for silky scroll
        if (caps.isMobile && isScrolling) {
          scrollFrameSkip = (scrollFrameSkip + 1) & 1;
          if (scrollFrameSkip === 0) {
            renderForeground(dt * 2);
          }
          rafId = requestAnimationFrame(frame);
          return;
        }

        renderBackground(dt);
        renderForeground(dt);

        rafId = requestAnimationFrame(frame);
      }

      function ensureRunning() {
        if (!destroyed && !hiddenPaused && !userPaused && !rafId) {
          lastTime = 0;
          rafId = requestAnimationFrame(frame);
        }
      }

      // ── Event Handlers ──
      function isInsideControllerUi(target) {
        return Boolean(target && target.closest && target.closest('.szfy-modal, .szfy-overlay, #seazonify-ui-host, #szfy-cny-pill'));
      }

      function onPointerDown(e) {
        if (!e || destroyed || hiddenPaused || userPaused) return;
        if (isInsideControllerUi(e.target)) { unlockAudio(); return; }
        var kind = pick(SHELL_TYPES);
        var pal = pick(SHELL_PALETTES);
        var px = e.clientX;
        var py = e.clientY;
        var alreadyRunning = Boolean(audioCtx && audioCtx.state === 'running');
        detonateShell(px, py, kind, pal, 0.96);
        if (!alreadyRunning) {
          unlockAudio(function () { playBurstSound(kind, px / Math.max(1, width)); });
        }
      }

      var lastTrailTs = 0;
      function onPointerMove(e) {
        if (!e || destroyed || hiddenPaused || userPaused || e.pointerType === 'touch') return;
        pointer.vx = e.clientX - pointer.x;
        pointer.vy = e.clientY - pointer.y;
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
        pointer.lastMoveAt = Date.now();

        if (caps.reducedMotion) return;
        var nowMs = Date.now();
        if (nowMs - lastTrailTs < 34) return;
        lastTrailTs = nowMs;
        if (trailPoints.length > 48) trailPoints.shift();
        var pal = pick(SHELL_PALETTES);
        trailPoints.push({
          x: e.clientX + rand(-3, 3),
          y: e.clientY + rand(-3, 3),
          size: rand(1.1, 2.2),
          life: 0,
          maxLife: rand(0.32, 0.56),
          color: pick(pal.colors)
        });
      }

      function onScroll() {
        isScrolling = true;
        if (scrollTimer) clearTimeout(scrollTimer);
        scrollTimer = setTimeout(function () {
          isScrolling = false;
          scrollTimer = null;
        }, 140);
      }

      function onResize() {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
          resizeTimer = null;
          if (resizeRaf) return;
          resizeRaf = requestAnimationFrame(function () {
            resizeRaf = null;
            if (!destroyed) resize(false);
          });
        }, 140);
      }

      function onVisibilityChange() {
        hiddenPaused = Boolean(document.hidden);
        if (!hiddenPaused) {
          ensureRunning();
          updateCountdown();
        }
      }

      function hidePill() {
        if (pill) pill.classList.remove('szfy-cny-visible');
      }

      function togglePause() {
        userPaused = !userPaused;
        if (pauseBtn) {
          pauseBtn.setAttribute('aria-label', userPaused ? 'Resume celebration' : 'Pause celebration');
          pauseBtn.setAttribute('title', userPaused ? 'Resume' : 'Pause');
        }
        if (pauseIco) {
          pauseIco.innerHTML = userPaused
            ? '<polygon points="6,4 20,12 6,20"/>'
            : '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>';
        }
        if (bgWrap) {
          bgWrap.style.opacity = userPaused ? '0.4' : '1';
        }
        if (!userPaused) ensureRunning();
      }

      if (saluteBtn) {
        saluteBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          if (userPaused) togglePause();
          launchFinaleSalute();
        });
      }
      if (pauseBtn) {
        pauseBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          togglePause();
        });
      }
      if (closeBtn) {
        closeBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          hidePill();
        });
      }

      // ── Initialize & Kick Off Show ──
      resize(true);
      updateCountdown();
      countdownTimer = setInterval(function () {
        if (!document.hidden && !destroyed) updateCountdown();
      }, 1000);

      window.addEventListener('resize', onResize, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      document.addEventListener('visibilitychange', onVisibilityChange);
      document.addEventListener('pointerdown', onPointerDown, { passive: true });
      document.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('click', unlockAudio, { passive: true });
      document.addEventListener('touchend', unlockAudio, { passive: true });
      document.addEventListener('keydown', unlockAudio, { passive: true });
      unlockAudio();

      var greetingRepeatTimer = null;
      var GREETING_INTERVAL_MS = 180000;
      var GREETING_KEY = 'szfy_cny_last_shown_' + (location.pathname || '/');

      function readLastGreetingAt() {
        try {
          var v = parseInt(sessionStorage.getItem(GREETING_KEY) || '0', 10);
          return Number.isFinite(v) && v > 0 ? v : 0;
        } catch (e) {
          return 0;
        }
      }

      function writeLastGreetingAt(ts) {
        try { sessionStorage.setItem(GREETING_KEY, String(ts)); } catch (e) {}
      }

      function scheduleGreetingRepeat(delayMs) {
        if (destroyed) return;
        if (greetingRepeatTimer) { clearTimeout(greetingRepeatTimer); greetingRepeatTimer = null; }
        greetingRepeatTimer = setTimeout(function () {
          greetingRepeatTimer = null;
          triggerGreetingReveal();
          scheduleGreetingRepeat(GREETING_INTERVAL_MS);
        }, Math.max(280, delayMs));
      }

      function triggerGreetingReveal() {
        if (!pill || destroyed || hiddenPaused || userPaused) return;
        writeLastGreetingAt(Date.now());
        // Reset animation cleanly so the engraved reveal + center rays replay smoothly
        pill.classList.remove('szfy-cny-dissolve', 'szfy-cny-visible');
        if (bgWrap) bgWrap.classList.remove('szfy-cny-rays-off', 'szfy-cny-rays-on');
        if (bgWrap && !bgWrap.querySelector('.szfy-cny-rays')) {
          var newRays = document.createElement('div');
          newRays.className = 'szfy-cny-rays';
          bgWrap.insertBefore(newRays, bgWrap.firstChild ? bgWrap.firstChild.nextSibling : null);
        }
        // Force reflow so transition & shimmer sweep replay cleanly
        void pill.offsetWidth;
        pill.classList.add('szfy-cny-visible');
        if (bgWrap) bgWrap.classList.add('szfy-cny-rays-on');

        // Dissolve engraved year reveal AND rotating center rays together after 4.2s (~5s total presence)
        safeTimeout(function () {
          if (destroyed) return;
          pill.classList.add('szfy-cny-dissolve');
          if (bgWrap) {
            bgWrap.classList.remove('szfy-cny-rays-on');
            bgWrap.classList.add('szfy-cny-rays-off');
          }
          if (!caps.reducedMotion) {
            var cx = width * 0.5;
            var cy = height * 0.48;
            for (var ds = 0; ds < (width < 640 ? 28 : 52); ds++) {
              pushSpark({
                x: cx + rand(-width * 0.22, width * 0.22),
                y: cy + rand(-36, 36),
                vx: rand(-48, 48),
                vy: rand(-22, 65),
                size: rand(1.4, 2.8),
                maxLife: rand(1.1, 1.9),
                drag: 0.96,
                grav: 118,
                color: ds % 3 === 0 ? STAR_WHITE : GOLD_ACCENT,
                glitter: ds % 2 === 0
              });
            }
          }
        }, 4200);
        safeTimeout(function () {
          if (destroyed) return;
          pill.classList.remove('szfy-cny-visible', 'szfy-cny-dissolve');
        }, 5500);
      }

      if (pill) {
        var lastShownAt = readLastGreetingAt();
        var elapsedSinceShown = lastShownAt > 0 ? (Date.now() - lastShownAt) : GREETING_INTERVAL_MS;
        if (elapsedSinceShown >= GREETING_INTERVAL_MS) {
          safeTimeout(triggerGreetingReveal, 280);
          scheduleGreetingRepeat(GREETING_INTERVAL_MS);
        } else {
          // Already shown recently on this page — wait the remaining cooldown instead of replaying on refresh
          scheduleGreetingRepeat(GREETING_INTERVAL_MS - elapsedSinceShown);
        }
      }

      if (!hiddenPaused && !caps.reducedMotion) {
        rafId = requestAnimationFrame(frame);
        // Grand Opening Triple Salute
        timers.push(setTimeout(function () { if (!destroyed) launchRocket(0.22, 'willow'); }, 150));
        timers.push(setTimeout(function () { if (!destroyed) launchRocket(0.78, 'peony'); }, 440));
        timers.push(setTimeout(function () { if (!destroyed) launchRocket(0.50, 'brocade', null, 0.22); }, 780));
        scheduleNextShowBeat();
      } else if (!hiddenPaused) {
        rafId = requestAnimationFrame(frame);
      }

      // ── Complete Deterministic Teardown ──
      window.szfyCleanup = function () {
        destroyed = true;
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        if (resizeRaf) { cancelAnimationFrame(resizeRaf); resizeRaf = null; }
        if (resizeTimer) { clearTimeout(resizeTimer); resizeTimer = null; }
        if (scrollTimer) { clearTimeout(scrollTimer); scrollTimer = null; }
        if (sequencerTimer) { clearTimeout(sequencerTimer); sequencerTimer = null; }
        if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
        if (greetingRepeatTimer) { clearTimeout(greetingRepeatTimer); greetingRepeatTimer = null; }
        for (var t = 0; t < timers.length; t++) clearTimeout(timers[t]);
        timers.length = 0;

        window.removeEventListener('resize', onResize);
        window.removeEventListener('scroll', onScroll);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        document.removeEventListener('pointerdown', onPointerDown);
        document.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('click', unlockAudio);
        document.removeEventListener('touchend', unlockAudio);
        document.removeEventListener('keydown', unlockAudio);

        if (audioCtx && typeof audioCtx.close === 'function') {
          try { audioCtx.close(); } catch (e) {}
          audioCtx = null;
          noiseBuf = null;
        }

        if (bgWrap && bgWrap.parentNode) bgWrap.parentNode.removeChild(bgWrap);
        if (horizonEl && horizonEl.parentNode) horizonEl.parentNode.removeChild(horizonEl);
        if (canvasBg && canvasBg.parentNode) canvasBg.parentNode.removeChild(canvasBg);
        if (canvasFg && canvasFg.parentNode) canvasFg.parentNode.removeChild(canvasFg);
        if (pill && pill.parentNode) pill.parentNode.removeChild(pill);
      };
    })();
  `
};

// Auto-inject if SeazonifyController is available
if (
  typeof window !== 'undefined' &&
  window.SeazonifyController &&
  typeof window.SeazonifyController.injectVisualEffect === 'function'
) {
  window.SeazonifyController.injectVisualEffect(celestialNewYearEffect);
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = celestialNewYearEffect;
}
