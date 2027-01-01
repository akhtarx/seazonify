// Hyperspace Odyssey — National Science Fiction Day Effect for Seazonify Controller
// Museum-grade, ultra-light sci-fi experience:
//  - Depth-layered warp starfield + subtle living constellation links
//  - Interactive ringed exoplanet with a continuously orbiting moon (tap to pulse!)
//  - Periodic wormhole portal that opens, launches a UFO / starship / satellite, and folds shut
//  - Shooting comets & twin meteors
//  - Desktop cursor star-map tether + holographic tap ripples + stardust bursts
//  - Lightspeed micro-jumps with procedural Web Audio API sci-fi tones
//  - Dynamic host-site font inheritance (fonts only, contrast-safe palette)
//  - Meaningful rotating greeting card with sci-fi decode reveal + spark dissolve
//  - Interactive ripples, micro-meteor launches, warp shockwave & telemetry pings
//  - Light/dark contrast detection, prefers-reduced-motion, visibilitychange pause, szfyCleanup()

const hyperspaceOdysseyEffect = {
  name: "Hyperspace Odyssey",
  description: "Celebrate National Science Fiction Day (January 2) with a warp starfield, living constellations, an exoplanet with an orbiting moon, a wormhole portal launching UFOs, starships & satellites, shooting comets, interactive star-map cursor tethers, and an inspiring greeting reveal.",
  type: "visual",
  author: "Md Mim Akhtar",
  icon: "🚀",
  thumbnail: "https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/effects/visual/thumbnails/hyperspace-odyssey.webp",
  version: "1.0.0",
  license: "https://seazonify.com/license",
  created: "2027-01-01",
  category: "holiday",
  tags: ["science fiction", "sci-fi", "space", "stars", "ufo", "rocket", "satellite", "planet", "wormhole", "hyperspace", "futuristic", "holiday", "national science fiction day"],

  css: `
    .szfy-scifi-root {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 99998;
      overflow: hidden;
      contain: layout style;
    }

    .szfy-scifi-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      display: block;
    }

    .szfy-scifi-corner {
      position: fixed;
      width: 24px;
      height: 24px;
      pointer-events: none;
      opacity: 0.46;
    }

    .szfy-scifi-corner svg { display: block; width: 100%; height: 100%; }
    .szfy-scifi-tl { top: 10px; left: 10px; }
    .szfy-scifi-bl { bottom: 10px; left: 10px; transform: scaleY(-1); }
    .szfy-scifi-br { bottom: 10px; right: 10px; transform: scale(-1, -1); }

    .szfy-scifi-planet {
      position: fixed;
      top: 16%;
      right: 6%;
      width: 74px;
      height: 58px;
      pointer-events: none;
      opacity: 0;
      transform-origin: center center;
      transition: opacity 1.4s ease, top 0.4s ease, left 0.4s ease, right 0.4s ease, bottom 0.4s ease;
      animation: szfyPlanetFloat 10s ease-in-out infinite;
    }

    .szfy-scifi-planet.is-visible {
      opacity: 0.72;
    }

    .szfy-scifi-planet.is-pulsing {
      animation: szfyPlanetPulse 0.72s ease-out, szfyPlanetFloat 10s ease-in-out infinite;
    }

    .szfy-scifi-planet svg { display: block; width: 100%; height: 100%; overflow: visible; }

    .szfy-scifi-moon-orbit {
      transform-origin: 48px 36px;
      animation: szfyMoonOrbit 14s linear infinite;
    }

    @keyframes szfyMoonOrbit {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    @keyframes szfyPlanetFloat {
      0%, 100% { transform: translateY(0) rotate(-2deg); }
      50% { transform: translateY(-5px) rotate(2deg); }
    }

    @keyframes szfyPlanetPulse {
      0% { transform: scale(1); filter: brightness(1); }
      40% { transform: scale(1.16); filter: brightness(1.38); }
      100% { transform: scale(1); filter: brightness(1); }
    }

    .szfy-scifi-greeting {
      position: fixed;
      left: 50%;
      top: clamp(11%, 14vh, 16%);
      width: max-content;
      max-width: min(calc(100vw - 24px), 760px);
      transform: translate(-50%, -10px) scale(0.95);
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.65s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
      z-index: 99999;
      box-sizing: border-box;
    }

    .szfy-scifi-greeting.is-visible {
      opacity: 1;
      transform: translate(-50%, 0) scale(1);
    }

    .szfy-scifi-badge {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      width: 100%;
      min-width: min(calc(100vw - 28px), 380px);
      max-width: 100%;
      box-sizing: border-box;
      padding: clamp(12px, 1.8vw, 18px) clamp(20px, 3.2vw, 40px);
      border-radius: 16px;
      background: rgba(7, 11, 24, 0.92);
      border: 1px solid rgba(56, 189, 248, 0.58);
      box-shadow: 0 14px 40px rgba(2, 6, 23, 0.45), inset 0 0 24px rgba(139, 92, 246, 0.18);
      overflow: hidden;
      font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    }

    .szfy-scifi-kicker {
      font-size: clamp(9px, 1vw, 11px);
      font-weight: 700;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #a78bfa;
      margin-bottom: 5px;
      white-space: nowrap;
      line-height: 1.3;
    }

    .szfy-scifi-title {
      font-size: clamp(18px, 2.8vw, 28px);
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #e0f2fe;
      text-shadow: 0 0 14px rgba(56, 189, 248, 0.45);
      white-space: nowrap;
      line-height: 1.18;
    }

    .szfy-scifi-sub {
      margin-top: 6px;
      font-size: clamp(11px, 1.2vw, 13.5px);
      font-weight: 500;
      color: #cbd5e1;
      letter-spacing: 0.02em;
      white-space: nowrap;
      line-height: 1.4;
    }

    .szfy-scifi-scanline {
      position: absolute;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.92), rgba(167, 139, 250, 0.92), transparent);
      animation: szfyScifiScan 2.2s linear infinite;
    }

    @keyframes szfyScifiScan {
      0% { top: -4px; opacity: 0; }
      15% { opacity: 0.95; }
      85% { opacity: 0.95; }
      100% { top: 100%; opacity: 0; }
    }

    @media (max-width: 640px) {
      .szfy-scifi-corner { width: 16px; height: 16px; opacity: 0.34; }
      .szfy-scifi-planet { width: 52px; height: 40px; }
      .szfy-scifi-greeting { top: 13%; max-width: calc(100vw - 20px); }
      .szfy-scifi-badge {
        min-width: 0;
        padding: 11px 18px;
        border-radius: 13px;
      }
      .szfy-scifi-kicker {
        font-size: 9px;
        letter-spacing: 0.14em;
        white-space: normal;
        text-wrap: balance;
      }
      .szfy-scifi-title { font-size: clamp(16px, 5vw, 21px); }
      .szfy-scifi-sub {
        font-size: 11px;
        white-space: normal;
        text-wrap: balance;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .szfy-scifi-scanline, .szfy-scifi-moon-orbit, .szfy-scifi-planet { animation: none; }
      .szfy-scifi-scanline { display: none; }
    }
  `,

  html: `
    <div class="szfy-scifi-root" id="szfy-scifi-root" aria-hidden="true">
      <canvas class="szfy-scifi-canvas" id="szfy-scifi-canvas"></canvas>

      <div class="szfy-scifi-corner szfy-scifi-tl">
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 22V6C2 3.8 3.8 2 6 2H22" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="6" cy="6" r="1.5" fill="#8b5cf6"/>
        </svg>
      </div>
      <div class="szfy-scifi-corner szfy-scifi-bl">
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 22V6C2 3.8 3.8 2 6 2H22" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="6" cy="6" r="1.5" fill="#8b5cf6"/>
        </svg>
      </div>
      <div class="szfy-scifi-corner szfy-scifi-br">
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 22V6C2 3.8 3.8 2 6 2H22" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="6" cy="6" r="1.5" fill="#8b5cf6"/>
        </svg>
      </div>

      <div class="szfy-scifi-planet" id="szfy-scifi-planet">
        <svg viewBox="0 0 96 72" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="szfyPlanetBody" x1="28" y1="14" x2="66" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="52%" stop-color="#6366f1"/>
              <stop offset="100%" stop-color="#1e1b4b"/>
            </linearGradient>
            <linearGradient id="szfyPlanetRing" x1="8" y1="42" x2="88" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#a78bfa" stop-opacity="0.22"/>
              <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.96"/>
              <stop offset="100%" stop-color="#a78bfa" stop-opacity="0.22"/>
            </linearGradient>
          </defs>
          <ellipse cx="48" cy="36" rx="40" ry="11" transform="rotate(-14 48 36)" stroke="url(#szfyPlanetRing)" stroke-width="3.2" stroke-opacity="0.55"/>
          <circle cx="48" cy="36" r="20" fill="url(#szfyPlanetBody)"/>
          <path d="M31 31C39 27 52 27 65 32" stroke="#bae6fd" stroke-opacity="0.38" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M30 40C39 36 53 36 66 40" stroke="#c4b5fd" stroke-opacity="0.28" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M9 44C20 49 69 40 87 28" stroke="url(#szfyPlanetRing)" stroke-width="3.4" stroke-linecap="round"/>
          <g class="szfy-scifi-moon-orbit">
            <circle cx="80" cy="36" r="4.2" fill="#e2e8f0"/>
            <circle cx="81.2" cy="35" r="1.2" fill="#94a3b8"/>
          </g>
          <circle cx="17" cy="16" r="1.5" fill="#a78bfa"/>
        </svg>
      </div>

      <div class="szfy-scifi-greeting" id="szfy-scifi-greeting">
        <div class="szfy-scifi-badge">
          <span class="szfy-scifi-scanline"></span>
          <span class="szfy-scifi-kicker" id="szfy-scifi-kicker">NATIONAL SCIENCE FICTION DAY</span>
          <span class="szfy-scifi-title" id="szfy-scifi-title">Happy Sci-Fi Day</span>
          <span class="szfy-scifi-sub" id="szfy-scifi-sub">Where imagination builds tomorrow.</span>
        </div>
      </div>
    </div>
  `,

  js: `
    (function () {
      if (typeof window === 'undefined' || typeof document === 'undefined') return;
      if (typeof window.szfyCleanup === 'function') {
        try { window.szfyCleanup(); } catch (e) {}
      }

      var root = document.getElementById('szfy-scifi-root');
      var canvas = document.getElementById('szfy-scifi-canvas');
      var greetingEl = document.getElementById('szfy-scifi-greeting');
      var badgeEl = greetingEl ? greetingEl.querySelector('.szfy-scifi-badge') : null;
      var kickerEl = document.getElementById('szfy-scifi-kicker');
      var titleEl = document.getElementById('szfy-scifi-title');
      var subEl = document.getElementById('szfy-scifi-sub');
      var planetEl = document.getElementById('szfy-scifi-planet');
      if (!root || !canvas) return;

      var ctx = canvas.getContext('2d');
      if (!ctx) return;

      var TAGLINES = [
        'Where imagination builds tomorrow.',
        "Today's fiction is tomorrow's reality.",
        'Honoring Isaac Asimov & every dreamer of the stars.',
        'Explore new worlds. Imagine what comes next.',
        'Every great invention began as a wild story.',
        'Dare to look beyond the horizon.',
        'Curiosity is the fastest engine in the universe.',
        'Dream in galaxies. Build in the present.',
        'The future belongs to those who imagine it first.',
        'Somewhere out there, something incredible awaits.',
        'Keep wondering. Keep building. Keep exploring.',
        'From starlight dreams to real-world breakthroughs.',
        'Question the impossible until it becomes inevitable.',
        'Celebrating the storytellers who mapped the stars.',
        'One small spark of wonder can change the world.',
        'Adventure begins where the known map ends.'
      ];
      var lastTaglineIdx = -1;
      function pickRandomTagline() {
        if (TAGLINES.length <= 1) return TAGLINES[0] || '';
        var idx = Math.floor(Math.random() * TAGLINES.length);
        if (idx === lastTaglineIdx) {
          idx = (idx + 1 + Math.floor(Math.random() * (TAGLINES.length - 1))) % TAGLINES.length;
        }
        lastTaglineIdx = idx;
        return TAGLINES[idx];
      }

      var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var isMobile = window.innerWidth <= 768;
      var dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
      var W = window.innerWidth;
      var H = window.innerHeight;
      var cx = W * 0.5;
      var cy = H * 0.45;
      var active = true;
      var paused = document.hidden;
      var rafId = null;
      var lastTs = performance.now();
      var timers = [];
      var pointer = { x: -999, y: -999, active: false };

      if (kickerEl) {
        kickerEl.textContent = 'JANUARY 2 • ' + new Date().getFullYear() + ' • SCIENCE FICTION DAY';
      }

      // Copy host website fonts only (never colors/theme, to guarantee contrast)
      var FALLBACK_FONT = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
      function cleanFontFamily(raw) {
        if (!raw || typeof raw !== 'string') return '';
        var trimmed = raw.trim();
        if (!trimmed) return '';
        var lower = trimmed.toLowerCase();
        if (lower === 'inherit' || lower === 'initial' || lower === 'unset' || lower === 'revert') return '';
        return trimmed;
      }
      function detectHostFonts() {
        try {
          var bodyFont = cleanFontFamily(window.getComputedStyle(document.body).fontFamily);
          if (!bodyFont && document.documentElement) {
            bodyFont = cleanFontFamily(window.getComputedStyle(document.documentElement).fontFamily);
          }
          var headingFont = '';
          var headingEl = document.querySelector('h1, h2, h3, [role="heading"]');
          if (headingEl) {
            headingFont = cleanFontFamily(window.getComputedStyle(headingEl).fontFamily);
          }
          if (badgeEl && bodyFont) {
            badgeEl.style.fontFamily = bodyFont + ', ' + FALLBACK_FONT;
          }
          if (titleEl && (headingFont || bodyFont)) {
            titleEl.style.fontFamily = (headingFont || bodyFont) + ', ' + FALLBACK_FONT;
          }
        } catch (e) {}
      }
      detectHostFonts();

      // Adaptive light/dark theme contrast
      var isLightBg = false;
      function detectThemeContrast() {
        try {
          var bg = window.getComputedStyle(document.body).backgroundColor || '';
          var m = bg.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/);
          if (m) {
            var a = m[4] !== undefined ? parseFloat(m[4]) : 1;
            if (a > 0.25) {
              var lum = (0.299 * +m[1] + 0.587 * +m[2] + 0.114 * +m[3]) / 255;
              isLightBg = lum > 0.6;
            }
          }
        } catch (e) {}
      }
      detectThemeContrast();

      function resize() {
        isMobile = window.innerWidth <= 768;
        dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
        W = window.innerWidth;
        H = window.innerHeight;
        cx = W * 0.5;
        cy = H * 0.45;
        canvas.width = Math.max(1, Math.floor(W * dpr));
        canvas.height = Math.max(1, Math.floor(H * dpr));
        canvas.style.width = W + 'px';
        canvas.style.height = H + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      resize();

      // Procedural Web Audio API (gesture-safe, never pauses host media)
      var audioCtx = null;
      function getAudioCtx() {
        if (audioCtx) {
          if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
          return audioCtx;
        }
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        try { audioCtx = new AC(); } catch (e) { return null; }
        return audioCtx;
      }

      function playUiPing(high) {
        var ac = getAudioCtx();
        if (!ac || ac.state !== 'running') return;
        try {
          var now = ac.currentTime;
          var osc = ac.createOscillator();
          var gain = ac.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(high ? 780 : 580, now);
          osc.frequency.exponentialRampToValueAtTime(high ? 1380 : 1040, now + 0.14);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.03, now + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
          osc.connect(gain);
          gain.connect(ac.destination);
          osc.start(now);
          osc.stop(now + 0.24);
        } catch (e) {}
      }

      function playPortalHum() {
        var ac = getAudioCtx();
        if (!ac || ac.state !== 'running') return;
        try {
          var now = ac.currentTime;
          [146.83, 220].forEach(function (f, i) {
            var osc = ac.createOscillator();
            var gain = ac.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(f, now);
            osc.frequency.exponentialRampToValueAtTime(f * (i === 0 ? 1.35 : 0.9), now + 1.8);
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(0.018, now + 0.45);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.0);
            osc.connect(gain);
            gain.connect(ac.destination);
            osc.start(now);
            osc.stop(now + 2.05);
          });
        } catch (e) {}
      }

      function playWarpWhoosh() {
        var ac = getAudioCtx();
        if (!ac || ac.state !== 'running') return;
        try {
          var now = ac.currentTime;
          var osc = ac.createOscillator();
          var gain = ac.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(105, now);
          osc.frequency.exponentialRampToValueAtTime(330, now + 0.7);
          osc.frequency.exponentialRampToValueAtTime(92, now + 1.45);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.026, now + 0.35);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
          osc.connect(gain);
          gain.connect(ac.destination);
          osc.start(now);
          osc.stop(now + 1.55);
        } catch (e) {}
      }

      function playGreetingChime() {
        var ac = getAudioCtx();
        if (!ac || ac.state !== 'running') return;
        try {
          var now = ac.currentTime;
          [392, 493.88, 587.33, 783.99].forEach(function (freq, i) {
            var osc = ac.createOscillator();
            var gain = ac.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + i * 0.075);
            gain.gain.setValueAtTime(0.0001, now + i * 0.075);
            gain.gain.linearRampToValueAtTime(0.022, now + i * 0.075 + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.075 + 0.9);
            osc.connect(gain);
            gain.connect(ac.destination);
            osc.start(now + i * 0.075);
            osc.stop(now + i * 0.075 + 0.95);
          });
        } catch (e) {}
      }

      // Depth-layered starfield
      var STAR_COUNT = reducedMotion ? 20 : (isMobile ? 34 : 66);
      var stars = [];
      function spawnStar(initial) {
        var angle = Math.random() * Math.PI * 2;
        var dist = initial ? Math.random() * Math.max(W, H) * 0.65 : Math.random() * 42 + 6;
        var colorPick = Math.random();
        return {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          vx: Math.cos(angle),
          vy: Math.sin(angle),
          prevX: Math.cos(angle) * dist,
          prevY: Math.sin(angle) * dist,
          size: Math.random() * 1.45 + 0.65,
          speed: Math.random() * 0.42 + 0.22,
          tint: colorPick < 0.5 ? 'cyan' : (colorPick < 0.82 ? 'violet' : 'white')
        };
      }
      for (var i = 0; i < STAR_COUNT; i++) stars.push(spawnStar(true));

      // Lightspeed micro-jump + shockwave ring
      var warpBoost = 0;
      var warpTarget = 0;
      var warpRing = null;
      var nextWarpAt = performance.now() + 26000;

      // Occasional deep-space telemetry beacon ping
      var beacon = null;
      var nextBeaconAt = performance.now() + 9000;

      // Wormhole portal that opens, launches a craft, and closes cleanly
      var portal = null;
      var craft = null;
      var craftKinds = ['ufo', 'ship', 'satellite'];
      var craftIdx = 0;
      var nextPortalAt = performance.now() + 6500;

      function openPortalAndLaunch() {
        var fromLeft = Math.random() < 0.55;
        var py = H * (0.18 + Math.random() * 0.24);
        var px = fromLeft ? Math.max(58, W * 0.12) : Math.min(W - 58, W * 0.88);
        var kind = craftKinds[craftIdx % craftKinds.length];
        craftIdx++;
        portal = {
          x: px,
          y: py,
          age: 0,
          duration: 3.4,
          rot: 0,
          launched: false,
          dir: fromLeft ? 1 : -1,
          kind: kind
        };
        playPortalHum();
      }

      function spawnCraftFromPortal(p) {
        craft = {
          kind: p.kind,
          x: p.x,
          y: p.y,
          baseY: p.y,
          vx: p.dir * (p.kind === 'ufo' ? (isMobile ? 44 : 62) : (p.kind === 'satellite' ? (isMobile ? 38 : 54) : (isMobile ? 68 : 96))),
          dir: p.dir,
          phase: Math.random() * Math.PI * 2,
          trail: []
        };
        spawnBurst(p.x, p.y, isMobile ? 8 : 14);
      }

      // Comets (occasional twin meteor pair)
      var comets = [];
      var nextCometAt = performance.now() + 13000;
      function launchComet(offsetX, offsetY) {
        var fromLeft = Math.random() < 0.6;
        comets.push({
          x: (fromLeft ? -30 : W + 30) + (offsetX || 0),
          y: H * (0.06 + Math.random() * 0.2) + (offsetY || 0),
          vx: (fromLeft ? 1 : -1) * (isMobile ? 210 : 300),
          vy: 56 + Math.random() * 38,
          trail: []
        });
      }

      function launchMicroMeteorToward(tx, ty) {
        if (reducedMotion || comets.length >= 4) return;
        var fromLeft = tx >= W * 0.5;
        var startX = fromLeft ? tx - 190 : tx + 190;
        var startY = Math.max(-24, ty - 110);
        var dx = tx - startX;
        var dy = ty - startY;
        var len = Math.max(1, Math.hypot(dx, dy));
        var speed = isMobile ? 340 : 460;
        comets.push({
          x: startX,
          y: startY,
          vx: (dx / len) * speed,
          vy: (dy / len) * speed,
          trail: []
        });
      }

      // Ripples & stardust sparks
      var ripples = [];
      var sparks = [];
      var lastDragTs = 0;

      function spawnBurst(x, y, count) {
        for (var k = 0; k < count; k++) {
          var ang = (Math.PI * 2 * k) / count + Math.random() * 0.45;
          var sp = 28 + Math.random() * 52;
          sparks.push({
            x: x,
            y: y,
            vx: Math.cos(ang) * sp,
            vy: Math.sin(ang) * sp,
            size: Math.random() * 1.7 + 0.9,
            life: 1,
            color: k % 3 === 0 ? '#fde68a' : (k % 2 === 0 ? '#38bdf8' : '#a78bfa')
          });
        }
      }

      function addRipple(x, y) {
        if (ripples.length > 8) ripples.shift();
        ripples.push({ x: x, y: y, r: 4, life: 1 });
        spawnBurst(x, y, isMobile ? 6 : 10);
      }

      function spawnGreetingDissolve() {
        var rect = greetingEl ? greetingEl.getBoundingClientRect() : null;
        var baseX = rect ? rect.left + rect.width * 0.5 : cx;
        var baseY = rect ? rect.top + rect.height * 0.5 : H * 0.16;
        var wSpan = rect ? rect.width * 0.48 : 115;
        var count = isMobile ? 16 : 30;
        for (var i = 0; i < count; i++) {
          sparks.push({
            x: baseX + (Math.random() - 0.5) * wSpan * 2,
            y: baseY + (Math.random() - 0.5) * 32,
            vx: (Math.random() - 0.5) * 28,
            vy: 14 + Math.random() * 34,
            size: Math.random() * 1.8 + 0.9,
            life: 1,
            color: Math.random() < 0.55 ? '#38bdf8' : '#a78bfa'
          });
        }
      }

      // Planet visits briefly in rotating edge positions instead of sitting over one corner forever
      var PLANET_SPOTS = [
        { top: '16%', right: '5%', left: 'auto', bottom: 'auto' },
        { top: '20%', left: '5%', right: 'auto', bottom: 'auto' },
        { bottom: '18%', right: '6%', top: 'auto', left: 'auto' },
        { bottom: '20%', left: '6%', top: 'auto', right: 'auto' }
      ];
      var planetSpotIdx = 0;
      var planetVisible = false;
      function showPlanetVisit() {
        if (!planetEl || !active || paused) return;
        var spot = PLANET_SPOTS[planetSpotIdx % PLANET_SPOTS.length];
        planetSpotIdx++;
        planetEl.style.top = spot.top;
        planetEl.style.right = spot.right;
        planetEl.style.left = spot.left;
        planetEl.style.bottom = spot.bottom;
        planetVisible = true;
        planetEl.classList.add('is-visible');
        timers.push(setTimeout(function () {
          if (!active) return;
          planetVisible = false;
          planetEl.classList.remove('is-visible');
        }, 14000));
      }
      timers.push(setTimeout(showPlanetVisit, 3200));
      var planetInterval = setInterval(showPlanetVisit, 34000);

      // Greeting cooldown via sessionStorage + sci-fi decode reveal
      var TITLE_TEXT = 'Happy Sci-Fi Day';
      var SCRAMBLE_CHARS = '01XZ#*/+<>';
      var scrambleTimer = null;
      function runTitleDecode() {
        if (!titleEl) return;
        if (scrambleTimer) { clearInterval(scrambleTimer); scrambleTimer = null; }
        if (reducedMotion) {
          titleEl.textContent = TITLE_TEXT;
          return;
        }
        var frame = 0;
        var totalFrames = 14;
        scrambleTimer = setInterval(function () {
          if (!active) { clearInterval(scrambleTimer); scrambleTimer = null; return; }
          frame++;
          var settledCount = Math.floor((frame / totalFrames) * TITLE_TEXT.length);
          var out = '';
          for (var i = 0; i < TITLE_TEXT.length; i++) {
            var ch = TITLE_TEXT.charAt(i);
            if (ch === ' ' || ch === '-' || i < settledCount) {
              out += ch;
            } else {
              out += SCRAMBLE_CHARS.charAt(Math.floor(Math.random() * SCRAMBLE_CHARS.length));
            }
          }
          titleEl.textContent = out;
          if (frame >= totalFrames) {
            titleEl.textContent = TITLE_TEXT;
            clearInterval(scrambleTimer);
            scrambleTimer = null;
          }
        }, 38);
      }

      var GREETING_KEY = 'szfy_scifi_greeting_shown_' + (window.location.pathname || '/');
      var GREETING_COOLDOWN_MS = 180000;
      function maybeShowGreeting(force) {
        if (!greetingEl) return;
        try {
          var last = parseInt(sessionStorage.getItem(GREETING_KEY) || '0', 10);
          if (!force && last && Date.now() - last < GREETING_COOLDOWN_MS) return;
          sessionStorage.setItem(GREETING_KEY, String(Date.now()));
        } catch (e) {}
        detectHostFonts();
        if (subEl) {
          subEl.textContent = pickRandomTagline();
        }
        greetingEl.classList.add('is-visible');
        runTitleDecode();
        playGreetingChime();
        timers.push(setTimeout(function () {
          if (!active) return;
          spawnGreetingDissolve();
          greetingEl.classList.remove('is-visible');
        }, 5400));
      }

      timers.push(setTimeout(function () { maybeShowGreeting(false); }, 1600));
      var greetingInterval = setInterval(function () {
        if (!paused && active) maybeShowGreeting(false);
      }, GREETING_COOLDOWN_MS + 1000);

      // Events
      function onResize() { resize(); }
      function onVisibility() {
        paused = document.hidden;
        if (!paused && active) {
          lastTs = performance.now();
          if (!rafId) rafId = requestAnimationFrame(loop);
        }
      }
      function onPointerDown(e) {
        getAudioCtx();
        var hitPlanet = false;
        if (planetEl && planetVisible) {
          var pr = planetEl.getBoundingClientRect();
          if (e.clientX >= pr.left - 8 && e.clientX <= pr.right + 8 && e.clientY >= pr.top - 8 && e.clientY <= pr.bottom + 8) {
            hitPlanet = true;
            planetEl.classList.remove('is-pulsing');
            void planetEl.offsetWidth;
            planetEl.classList.add('is-pulsing');
            spawnBurst(pr.left + pr.width * 0.5, pr.top + pr.height * 0.5, isMobile ? 10 : 16);
          }
        }
        addRipple(e.clientX, e.clientY);
        if (!hitPlanet && Math.random() < 0.55) {
          launchMicroMeteorToward(e.clientX, e.clientY);
        }
        playUiPing(hitPlanet);
      }
      function onPointerMove(e) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
        if (reducedMotion || isMobile) return;
        var now = performance.now();
        if (now - lastDragTs < 55) return;
        lastDragTs = now;
        if (sparks.length < 70) {
          sparks.push({
            x: e.clientX,
            y: e.clientY,
            vx: (Math.random() - 0.5) * 14,
            vy: (Math.random() - 0.5) * 14,
            size: Math.random() * 1.3 + 0.7,
            life: 0.7,
            color: Math.random() < 0.5 ? '#38bdf8' : '#a78bfa'
          });
        }
      }
      function onPointerLeave() { pointer.active = false; }

      window.addEventListener('resize', onResize, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('mouseleave', onPointerLeave, { passive: true });

      function getStarColor(tint, alpha) {
        if (isLightBg) {
          if (tint === 'cyan') return 'rgba(2,132,199,' + alpha + ')';
          if (tint === 'violet') return 'rgba(109,40,217,' + alpha + ')';
          return 'rgba(30,41,59,' + (alpha * 0.75) + ')';
        }
        if (tint === 'cyan') return 'rgba(56,189,248,' + alpha + ')';
        if (tint === 'violet') return 'rgba(167,139,250,' + alpha + ')';
        return 'rgba(226,232,240,' + alpha + ')';
      }

      function drawPortal(p, dt) {
        p.age += dt;
        p.rot += dt * 3.1;
        var t = p.age / p.duration;
        var openScale = t < 0.22 ? (t / 0.22) : (t > 0.78 ? Math.max(0, (1 - t) / 0.22) : 1);
        var rx = 18 * openScale;
        var ry = 34 * openScale;
        if (rx < 1) return;

        ctx.save();
        ctx.translate(p.x, p.y);
        // Outer spinning ring
        ctx.strokeStyle = isLightBg ? 'rgba(109,40,217,' + (0.65 * openScale) + ')' : 'rgba(167,139,250,' + (0.8 * openScale) + ')';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Inner cyan swirl
        ctx.strokeStyle = isLightBg ? 'rgba(2,132,199,' + (0.75 * openScale) + ')' : 'rgba(56,189,248,' + (0.9 * openScale) + ')';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx * 0.68, ry * 0.68, 0, p.rot, p.rot + Math.PI * 1.45);
        ctx.stroke();

        // Core
        ctx.fillStyle = isLightBg ? 'rgba(14,165,233,' + (0.28 * openScale) + ')' : 'rgba(56,189,248,' + (0.32 * openScale) + ')';
        ctx.beginPath();
        ctx.ellipse(0, 0, rx * 0.52, ry * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      function drawUfo(c, ts) {
        var bob = Math.sin(ts * 0.004 + c.phase) * 5;
        ctx.save();
        ctx.translate(c.x, c.y + bob);
        var beam = ctx.createLinearGradient(0, 4, 0, 36);
        beam.addColorStop(0, isLightBg ? 'rgba(2,132,199,0.28)' : 'rgba(56,189,248,0.32)');
        beam.addColorStop(1, 'rgba(56,189,248,0)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(-7, 4); ctx.lineTo(7, 4); ctx.lineTo(18, 36); ctx.lineTo(-18, 36); ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(125,211,252,0.88)';
        ctx.beginPath(); ctx.arc(0, -2, 8, Math.PI, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = isLightBg ? '#1e293b' : '#cbd5e1';
        ctx.beginPath(); ctx.ellipse(0, 1, 18, 5.2, 0, 0, Math.PI * 2); ctx.fill();
        for (var l = -1; l <= 1; l++) {
          ctx.fillStyle = Math.sin(ts * 0.009 + l * 1.6) > 0 ? '#38bdf8' : '#a78bfa';
          ctx.beginPath(); ctx.arc(l * 8, 1.4, 1.6, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }

      function drawShip(c) {
        if (c.trail.length > 1) {
          ctx.beginPath();
          for (var i = 0; i < c.trail.length; i++) {
            var pt = c.trail[i];
            if (i === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.strokeStyle = isLightBg ? 'rgba(2,132,199,0.45)' : 'rgba(56,189,248,0.58)';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.scale(c.dir, 1);
        ctx.fillStyle = isLightBg ? '#4338ca' : '#8b5cf6';
        ctx.beginPath(); ctx.moveTo(-4, -3); ctx.lineTo(-14, -9); ctx.lineTo(-11, -1); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-4, 3); ctx.lineTo(-14, 9); ctx.lineTo(-11, 1); ctx.closePath(); ctx.fill();
        ctx.fillStyle = isLightBg ? '#0f172a' : '#e2e8f0';
        ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(2, -4.5); ctx.lineTo(-12, -3.2); ctx.lineTo(-12, 3.2); ctx.lineTo(2, 4.5); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.ellipse(5, 0, 4, 1.8, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      function drawSatellite(c, ts) {
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(Math.sin(ts * 0.0014 + c.phase) * 0.14);
        // Solar panels
        ctx.fillStyle = isLightBg ? '#0284c7' : '#38bdf8';
        ctx.fillRect(-20, -4, 12, 8);
        ctx.fillRect(8, -4, 12, 8);
        ctx.strokeStyle = isLightBg ? '#0f172a' : '#e0f2fe';
        ctx.lineWidth = 0.8;
        ctx.strokeRect(-20, -4, 12, 8);
        ctx.strokeRect(8, -4, 12, 8);
        // Body
        ctx.fillStyle = isLightBg ? '#1e293b' : '#cbd5e1';
        ctx.fillRect(-6, -5.5, 12, 11);
        // Blinking telemetry beacon
        if (Math.sin(ts * 0.01) > 0) {
          ctx.fillStyle = '#fb7185';
          ctx.beginPath(); ctx.arc(0, -8, 1.8, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }

      function loop(ts) {
        if (!active) return;
        if (paused) { rafId = null; return; }

        var dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
        lastTs = ts;

        ctx.clearRect(0, 0, W, H);

        // Periodic lightspeed micro-jump + expanding warp shockwave ring
        if (!reducedMotion && ts >= nextWarpAt) {
          warpTarget = 1;
          warpRing = { r: 10, life: 1 };
          playWarpWhoosh();
          timers.push(setTimeout(function () { warpTarget = 0; }, 1600));
          nextWarpAt = ts + 48000 + Math.random() * 18000;
        }
        warpBoost += (warpTarget - warpBoost) * Math.min(1, dt * 3.5);
        if (warpRing) {
          warpRing.r += dt * (isMobile ? 280 : 420);
          warpRing.life -= dt * 0.85;
          if (warpRing.life <= 0) {
            warpRing = null;
          } else {
            ctx.beginPath();
            ctx.arc(cx, cy, warpRing.r, 0, Math.PI * 2);
            ctx.strokeStyle = isLightBg
              ? 'rgba(2,132,199,' + (warpRing.life * 0.34) + ')'
              : 'rgba(56,189,248,' + (warpRing.life * 0.42) + ')';
            ctx.lineWidth = 1.8;
            ctx.stroke();
          }
        }

        // Occasional deep-space telemetry beacon ping
        if (!reducedMotion && !beacon && ts >= nextBeaconAt) {
          beacon = {
            x: W * (0.14 + Math.random() * 0.72),
            y: H * (0.16 + Math.random() * 0.58),
            r: 2,
            life: 1
          };
          nextBeaconAt = ts + 16000 + Math.random() * 12000;
        }
        if (beacon) {
          beacon.r += dt * 44;
          beacon.life -= dt * 0.65;
          if (beacon.life <= 0) {
            beacon = null;
          } else {
            ctx.beginPath();
            ctx.arc(beacon.x, beacon.y, beacon.r, 0, Math.PI * 2);
            ctx.strokeStyle = isLightBg
              ? 'rgba(109,40,217,' + (beacon.life * 0.45) + ')'
              : 'rgba(167,139,250,' + (beacon.life * 0.52) + ')';
            ctx.lineWidth = 1.1;
            ctx.stroke();
            ctx.fillStyle = isLightBg
              ? 'rgba(2,132,199,' + (beacon.life * 0.85) + ')'
              : 'rgba(56,189,248,' + (beacon.life * 0.9) + ')';
            ctx.beginPath();
            ctx.arc(beacon.x, beacon.y, 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Stars
        var baseMult = reducedMotion ? 8 : (50 + warpBoost * 340);
        var maxR = Math.max(W, H) * 0.78;
        var screenPts = [];
        for (var i = 0; i < stars.length; i++) {
          var s = stars[i];
          s.prevX = s.x;
          s.prevY = s.y;
          var step = s.speed * baseMult * dt;
          s.x += s.vx * step;
          s.y += s.vy * step;

          var sx = cx + s.x;
          var sy = cy + s.y;
          var px = cx + s.prevX;
          var py = cy + s.prevY;
          var dist = Math.hypot(s.x, s.y);

          if (dist > maxR || sx < -20 || sx > W + 20 || sy < -20 || sy > H + 20) {
            stars[i] = spawnStar(false);
            continue;
          }

          if (!reducedMotion && warpBoost < 0.12 && screenPts.length < 36) {
            screenPts.push({ x: sx, y: sy });
          }

          var alpha = Math.min(0.88, (dist / maxR) * 0.9 + 0.15);
          var strokeColor = getStarColor(s.tint, alpha);

          if (warpBoost > 0.08 && !reducedMotion) {
            ctx.beginPath();
            ctx.moveTo(px - s.vx * warpBoost * 18, py - s.vy * warpBoost * 18);
            ctx.lineTo(sx, sy);
            ctx.strokeStyle = strokeColor;
            ctx.lineWidth = s.size * (0.9 + warpBoost * 0.5);
            ctx.stroke();
          } else {
            ctx.fillStyle = strokeColor;
            ctx.beginPath();
            ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Subtle constellation lines + desktop cursor star-map tether
        if (!reducedMotion && warpBoost < 0.12) {
          var maxLink = isMobile ? 74 : 96;
          var links = 0;
          ctx.lineWidth = 0.7;
          for (var a = 0; a < screenPts.length && links < 18; a++) {
            var pa = screenPts[a];
            if (!isMobile && pointer.active) {
              var pd = Math.hypot(pa.x - pointer.x, pa.y - pointer.y);
              if (pd < 115) {
                ctx.strokeStyle = isLightBg
                  ? 'rgba(2,132,199,' + ((1 - pd / 115) * 0.35) + ')'
                  : 'rgba(56,189,248,' + ((1 - pd / 115) * 0.42) + ')';
                ctx.beginPath(); ctx.moveTo(pointer.x, pointer.y); ctx.lineTo(pa.x, pa.y); ctx.stroke();
              }
            }
            for (var b = a + 1; b < screenPts.length && links < 18; b++) {
              var pb = screenPts[b];
              var d = Math.hypot(pa.x - pb.x, pa.y - pb.y);
              if (d < maxLink) {
                ctx.strokeStyle = isLightBg
                  ? 'rgba(109,40,217,' + ((1 - d / maxLink) * 0.14) + ')'
                  : 'rgba(167,139,250,' + ((1 - d / maxLink) * 0.18) + ')';
                ctx.beginPath(); ctx.moveTo(pa.x, pa.y); ctx.lineTo(pb.x, pb.y); ctx.stroke();
                links++;
              }
            }
          }
        }

        // Wormhole portal & flyby craft
        if (!reducedMotion && !portal && !craft && ts >= nextPortalAt) {
          openPortalAndLaunch();
          nextPortalAt = ts + 28000 + Math.random() * 14000;
        }
        if (portal) {
          drawPortal(portal, dt);
          if (!portal.launched && portal.age >= 0.9) {
            portal.launched = true;
            spawnCraftFromPortal(portal);
          }
          if (portal.age >= portal.duration) {
            spawnBurst(portal.x, portal.y, isMobile ? 6 : 10);
            portal = null;
          }
        }
        if (craft) {
          craft.x += craft.vx * dt;
          if (craft.kind === 'ufo') {
            drawUfo(craft, ts);
          } else if (craft.kind === 'satellite') {
            craft.y = craft.baseY + Math.sin(ts * 0.002 + craft.phase) * 5;
            drawSatellite(craft, ts);
          } else {
            craft.y = craft.baseY + Math.sin(ts * 0.002 + craft.phase) * 6;
            craft.trail.push({ x: craft.x - craft.dir * 12, y: craft.y });
            if (craft.trail.length > 22) craft.trail.shift();
            drawShip(craft);
          }
          if (craft.x < -100 || craft.x > W + 100) craft = null;
        }

        // Comets (occasional twin pair)
        if (!reducedMotion && comets.length === 0 && ts >= nextCometAt) {
          launchComet(0, 0);
          if (Math.random() < 0.35) launchComet(-34, -18);
          nextCometAt = ts + 22000 + Math.random() * 14000;
        }
        for (var ci = comets.length - 1; ci >= 0; ci--) {
          var cm = comets[ci];
          cm.x += cm.vx * dt;
          cm.y += cm.vy * dt;
          cm.trail.push({ x: cm.x, y: cm.y });
          if (cm.trail.length > 16) cm.trail.shift();
          for (var ct = 1; ct < cm.trail.length; ct++) {
            var frac = ct / cm.trail.length;
            ctx.strokeStyle = isLightBg
              ? 'rgba(2,132,199,' + (frac * 0.65) + ')'
              : 'rgba(186,230,253,' + (frac * 0.78) + ')';
            ctx.lineWidth = frac * 2.4;
            ctx.beginPath(); ctx.moveTo(cm.trail[ct - 1].x, cm.trail[ct - 1].y); ctx.lineTo(cm.trail[ct].x, cm.trail[ct].y); ctx.stroke();
          }
          ctx.fillStyle = '#e0f2fe';
          ctx.beginPath(); ctx.arc(cm.x, cm.y, 2.2, 0, Math.PI * 2); ctx.fill();
          if (cm.x < -100 || cm.x > W + 100 || cm.y > H + 100) comets.splice(ci, 1);
        }

        // Interactive ripples
        for (var r = ripples.length - 1; r >= 0; r--) {
          var rp = ripples[r];
          rp.r += dt * 112;
          rp.life -= dt * 1.4;
          if (rp.life <= 0) { ripples.splice(r, 1); continue; }
          ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          ctx.strokeStyle = isLightBg
            ? 'rgba(2,132,199,' + (rp.life * 0.58) + ')'
            : 'rgba(56,189,248,' + (rp.life * 0.65) + ')';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        // Sparks
        for (var j = sparks.length - 1; j >= 0; j--) {
          var sp = sparks[j];
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          sp.life -= dt * 1.05;
          if (sp.life <= 0) { sparks.splice(j, 1); continue; }
          ctx.globalAlpha = Math.max(0, sp.life);
          ctx.fillStyle = isLightBg && sp.color === '#38bdf8' ? '#0284c7' : sp.color;
          ctx.beginPath(); ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;

        rafId = requestAnimationFrame(loop);
      }

      rafId = requestAnimationFrame(loop);

      window.szfyCleanup = function () {
        active = false;
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        clearInterval(greetingInterval);
        clearInterval(planetInterval);
        if (scrambleTimer) { clearInterval(scrambleTimer); scrambleTimer = null; }
        for (var t = 0; t < timers.length; t++) clearTimeout(timers[t]);
        timers = [];
        window.removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', onVisibility);
        window.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('mouseleave', onPointerLeave);
        if (audioCtx && typeof audioCtx.close === 'function') {
          try { audioCtx.close(); } catch (e) {}
          audioCtx = null;
        }
        if (root && root.parentNode) root.parentNode.removeChild(root);
        try { delete window.szfyCleanup; } catch (e) { window.szfyCleanup = undefined; }
      };
    })();
  `
};

if (typeof window !== 'undefined' && window.SeazonifyController && typeof window.SeazonifyController.injectVisualEffect === 'function') {
  window.SeazonifyController.injectVisualEffect(hyperspaceOdysseyEffect);
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = hyperspaceOdysseyEffect;
}
