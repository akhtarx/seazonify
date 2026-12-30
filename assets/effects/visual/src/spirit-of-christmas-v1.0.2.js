// Spirit of Christmas Effect for Seazonify Controller
// Improvised & optimized: Layered canvas snowfall with crystalline flakes, swaying festoon garlands,
// subtle aurora & stars, galloping Santa sleigh with golden stardust trail, swinging falling gifts,
// celebratory star burst, smooth rAF sleigh-bell audio fade, and deterministic cleanup.
// Compatible with SeazonifyController.injectVisualEffect()
// Usage: SeazonifyController.injectVisualEffect(spiritOfChristmasEffect);

const spiritOfChristmasEffect = {
  name: "Spirit of Christmas",
  description: "The ultimate festive preset: gentle layered snowfall with crystal flakes, swaying holiday garlands, soft aurora, and a galloping Santa sleigh leaving golden stardust as it drops gifts.",
  type: "visual",
  author: "Md Mim Akhtar",
  icon: "🎄",
  thumbnail: "https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/effects/visual/thumbnails/spirit-of-christmas.webp",
  version: "1.0.2",
  license: "https://seazonify.com/license",
  created: "2026-01-20",
  category: "winter",
  tags: ["christmas", "winter", "snow", "snowflakes", "aurora", "holiday", "sleigh", "santa", "cozy", "magical", "garlands", "lights", "gifts"],

  css: `
    .szfy-soc-root {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 99999;
      overflow: hidden;
      contain: layout style;
    }

    /* Soft Northern Lights Aurora (no expensive blur filter) */
    .szfy-soc-aurora {
      position: absolute;
      inset: -6% -8% auto -8%;
      height: 54%;
      background:
        radial-gradient(ellipse 52% 48% at 24% 18%, rgba(46, 204, 148, 0.14) 0%, transparent 72%),
        radial-gradient(ellipse 46% 42% at 62% 14%, rgba(72, 168, 255, 0.12) 0%, transparent 70%),
        radial-gradient(ellipse 42% 38% at 86% 22%, rgba(162, 108, 245, 0.10) 0%, transparent 72%);
      opacity: 0.72;
      pointer-events: none;
      will-change: transform, opacity;
      animation: szfy-soc-aurora-drift 22s ease-in-out infinite alternate;
    }

    @keyframes szfy-soc-aurora-drift {
      0%   { transform: translate3d(-2%, 0, 0) scaleX(1.0); opacity: 0.55; }
      50%  { transform: translate3d(1.5%, 1.2%, 0) scaleX(1.06); opacity: 0.85; }
      100% { transform: translate3d(-1%, -0.6%, 0) scaleX(1.02); opacity: 0.65; }
    }

    /* High-DPI Canvas for Snow, Garlands, Stars & Stardust */
    #szfy-soc-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
      pointer-events: none;
      z-index: 1;
      transform: translateZ(0);
    }

    /* Sleigh Team Layer (isolated above canvas) */
    .szfy-soc-sleigh-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      z-index: 2;
      transform: translateZ(0);
    }

    .szfy-soc-sleigh-group {
      position: absolute;
      top: 0;
      left: 0;
      will-change: transform;
      filter: drop-shadow(0 0 10px rgba(255, 218, 128, 0.35));
      user-select: none;
      transform-origin: center center;
    }

    .szfy-soc-sleigh-svg {
      display: block;
      width: 100%;
      height: auto;
      overflow: visible;
    }

    .szfy-soc-deer-a {
      transform-box: fill-box;
      transform-origin: 50% 80%;
      animation: szfy-soc-stride-a 0.48s infinite alternate ease-in-out;
    }

    .szfy-soc-deer-b {
      transform-box: fill-box;
      transform-origin: 50% 80%;
      animation: szfy-soc-stride-b 0.48s infinite alternate ease-in-out;
    }

    .szfy-soc-cab {
      transform-box: fill-box;
      transform-origin: 50% 70%;
      animation: szfy-soc-sleigh-bob 1.5s infinite ease-in-out;
    }

    .szfy-soc-rudolph-nose {
      animation: szfy-soc-nose-pulse 1.1s infinite alternate ease-in-out;
    }

    .szfy-soc-leg-f {
      transform-box: fill-box;
      transform-origin: 20% 0%;
      animation: szfy-soc-leg-front 0.44s infinite alternate ease-in-out;
    }

    .szfy-soc-leg-b {
      transform-box: fill-box;
      transform-origin: 80% 0%;
      animation: szfy-soc-leg-back 0.44s infinite alternate ease-in-out;
    }

    .szfy-soc-deer-b .szfy-soc-leg-f,
    .szfy-soc-deer-b .szfy-soc-leg-b {
      animation-delay: -0.22s;
    }

    @keyframes szfy-soc-leg-front {
      0%   { transform: rotate(-24deg); }
      100% { transform: rotate(20deg); }
    }

    @keyframes szfy-soc-leg-back {
      0%   { transform: rotate(24deg); }
      100% { transform: rotate(-18deg); }
    }

    @keyframes szfy-soc-stride-a {
      0%   { transform: translateY(1px) rotate(2deg); }
      100% { transform: translateY(-5px) rotate(-6deg); }
    }

    @keyframes szfy-soc-stride-b {
      0%   { transform: translateY(-4px) rotate(-5deg); }
      100% { transform: translateY(2px) rotate(3deg); }
    }

    @keyframes szfy-soc-sleigh-bob {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50%      { transform: translateY(2.5px) rotate(-1.2deg); }
    }

    @keyframes szfy-soc-nose-pulse {
      0%   { opacity: 0.75; }
      100% { opacity: 1; }
    }

    /* Falling Gift (Crisp inline SVG box) */
    .szfy-soc-gift {
      position: absolute;
      top: 0;
      left: 0;
      width: 28px;
      height: 28px;
      will-change: transform;
      filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.32));
      user-select: none;
      transform-origin: center center;
    }

    @media (min-width: 768px) {
      .szfy-soc-gift { width: 34px; height: 34px; }
    }

    /* Celebration Pop Burst */
    .szfy-soc-burst {
      position: absolute;
      pointer-events: none;
    }

    .szfy-soc-burst-glow {
      position: absolute;
      width: 110px;
      height: 110px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255, 245, 196, 0.92) 0%, rgba(255, 210, 90, 0.35) 38%, transparent 72%);
      transform: translate(-50%, -50%) scale(0.4);
      animation: szfy-soc-glow-pop 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    @keyframes szfy-soc-glow-pop {
      0%   { opacity: 0; transform: translate(-50%, -50%) scale(0.4); }
      35%  { opacity: 0.95; transform: translate(-50%, -50%) scale(1.1); }
      100% { opacity: 0; transform: translate(-50%, -50%) scale(1.65); }
    }

    .szfy-soc-confetti {
      position: absolute;
      width: 7px;
      height: 7px;
      border-radius: 2px;
      opacity: 0;
      will-change: transform, opacity;
      animation: szfy-soc-burst-fly 0.95s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    @keyframes szfy-soc-burst-fly {
      0%   { transform: translate3d(0, 0, 0) rotate(0deg) scale(1); opacity: 1; }
      100% { transform: translate3d(var(--szfy-tx), var(--szfy-ty), 0) rotate(var(--szfy-rot)) scale(0.15); opacity: 0; }
    }

    @media (prefers-reduced-motion: reduce) {
      .szfy-soc-aurora,
      .szfy-soc-deer-a,
      .szfy-soc-deer-b,
      .szfy-soc-leg-f,
      .szfy-soc-leg-b,
      .szfy-soc-cab,
      .szfy-soc-rudolph-nose {
        animation: none !important;
      }
    }
    `,

  html: `
    <div class="szfy-soc-root" id="szfy-soc-root">
      <div class="szfy-soc-aurora"></div>
      <canvas id="szfy-soc-canvas"></canvas>
      <div class="szfy-soc-sleigh-layer" id="szfy-soc-sleigh-layer"></div>
    </div>
    `,

  js: `
    (function() {
      // Prevent duplicate instances if re-injected (only clean up PREVIOUS root, never the new one)
      var existingRoots = document.querySelectorAll('.szfy-soc-root');
      if (existingRoots.length > 1) {
        for (var er = 0; er < existingRoots.length - 1; er++) {
          if (existingRoots[er].parentNode) existingRoots[er].parentNode.removeChild(existingRoots[er]);
        }
      }
      var prevCleanup = window.szfySpiritCleanup;
      if (typeof prevCleanup === 'function') {
        try { prevCleanup(true); } catch (e) {}
      }

      var allRoots = document.querySelectorAll('.szfy-soc-root');
      var root = allRoots.length ? allRoots[allRoots.length - 1] : document.getElementById('szfy-soc-root');
      var canvas = root ? root.querySelector('#szfy-soc-canvas') : document.getElementById('szfy-soc-canvas');
      var sleighLayer = root ? root.querySelector('#szfy-soc-sleigh-layer') : document.getElementById('szfy-soc-sleigh-layer');
      if (!root || !canvas || !sleighLayer) return;

      var ctx = canvas.getContext('2d');
      if (!ctx) return;

      var TAU = Math.PI * 2;
      var reducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

      var width = 0, height = 0, dpr = 1;
      var lastW = 0, lastH = 0;
      var resizeTimer = null;
      var rafId = null;
      var lastTime = 0;
      var clock = 0;
      var hiddenPaused = Boolean(document.hidden);
      var destroyed = false;
      var isScrolling = false;
      var scrollTimer = null;
      var scrollFrameSkip = 0;
      var isMobile = (window.innerWidth || 1024) < 768 || Boolean(navigator.maxTouchPoints && navigator.maxTouchPoints > 0 && window.innerWidth < 1024);

      var timers = [];
      var activeRafs = [];
      var sleighTimer = null;
      var sleighActive = false;
      var sleighEl = null;

      var flakes = [];
      var stars = [];
      var stardust = [];
      var festoons = [];
      var wind = 0;
      var targetWind = 10;

      // ── Safe timer helpers (auto-pruned & cleared on teardown) ──
      function safeTimeout(fn, ms) {
        var id = setTimeout(function() {
          var idx = timers.indexOf(id);
          if (idx >= 0) timers.splice(idx, 1);
          if (!destroyed) fn();
        }, ms);
        timers.push(id);
        return id;
      }

      function trackRaf(id) {
        activeRafs.push(id);
        return id;
      }

      function untrackRaf(id) {
        var idx = activeRafs.indexOf(id);
        if (idx >= 0) activeRafs.splice(idx, 1);
      }

      function rand(min, max) { return min + Math.random() * (max - min); }
      function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

      // ── Cached radial glow sprite (eliminates per-frame createRadialGradient) ──
      var glowCache = {};
      function getGlowSprite(rgb) {
        var key = rgb[0] + ',' + rgb[1] + ',' + rgb[2];
        if (glowCache[key]) return glowCache[key];
        var size = 48;
        var off = document.createElement('canvas');
        off.width = size;
        off.height = size;
        var octx = off.getContext('2d');
        var half = size * 0.5;
        var g = octx.createRadialGradient(half, half, 0, half, half, half);
        g.addColorStop(0, 'rgba(' + key + ',1)');
        g.addColorStop(0.42, 'rgba(' + key + ',0.36)');
        g.addColorStop(1, 'rgba(' + key + ',0)');
        octx.fillStyle = g;
        octx.fillRect(0, 0, size, size);
        glowCache[key] = off;
        return off;
      }

      function drawGlow(x, y, r, rgb, alpha) {
        if (alpha <= 0.01 || r <= 0.5) return;
        var prev = ctx.globalAlpha;
        ctx.globalAlpha = prev * Math.min(1, alpha);
        ctx.drawImage(getGlowSprite(rgb), x - r, y - r, r * 2, r * 2);
        ctx.globalAlpha = prev;
      }

      // ── Audio via Web Audio API (bypasses controller HTMLMediaElement site-media detector on ALL versions!) ──
      var AUDIO_URL = 'https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/effects/visual/assets/mp3/spirit-of-christmas-asset-1768917839432.mp3';
      var audioCtx = null;
      var audioBuffer = null;
      var audioLoading = false;
      var bellSource = null;
      var bellGain = null;
      var audioUnlocked = false;

      function ensureAudioContext() {
        if (audioCtx) return audioCtx;
        try {
          var Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) return null;
          audioCtx = new Ctx();
        } catch (e) {
          audioCtx = null;
        }
        return audioCtx;
      }

      function loadBellBuffer() {
        if (audioBuffer || audioLoading || destroyed) return;
        var ctxA = ensureAudioContext();
        if (!ctxA || typeof fetch !== 'function') return;
        audioLoading = true;
        fetch(AUDIO_URL, { mode: 'cors' })
          .then(function(res) { return res.ok ? res.arrayBuffer() : null; })
          .then(function(arr) {
            if (!arr || destroyed || !audioCtx) return null;
            return audioCtx.decodeAudioData(arr);
          })
          .then(function(buf) {
            if (buf && !destroyed) audioBuffer = buf;
          })
          .catch(function() {})
          .finally(function() { audioLoading = false; });
      }

      function unlockAudio() {
        if (destroyed) return;
        audioUnlocked = true;
        safeTimeout(function() {
          var ctxA = ensureAudioContext();
          if (ctxA && ctxA.state === 'suspended' && typeof ctxA.resume === 'function') {
            try { ctxA.resume().catch(function() {}); } catch (e) {}
          }
          loadBellBuffer();
        }, 0);
      }

      function startSleighBells() {
        if (!audioUnlocked || hiddenPaused || destroyed) return;
        var ctxA = ensureAudioContext();
        if (!ctxA) return;
        if (!audioBuffer) { loadBellBuffer(); return; }
        if (ctxA.state === 'suspended' && typeof ctxA.resume === 'function') {
          try { ctxA.resume().catch(function() {}); } catch (e) {}
        }
        stopSleighBells(0);
        try {
          var src = ctxA.createBufferSource();
          src.buffer = audioBuffer;
          src.loop = true;
          var gain = ctxA.createGain();
          gain.gain.setValueAtTime(0.0001, ctxA.currentTime);
          gain.gain.linearRampToValueAtTime(0.42, ctxA.currentTime + 2.0);
          src.connect(gain);
          gain.connect(ctxA.destination);
          src.start(0);
          bellSource = src;
          bellGain = gain;
        } catch (e) {}
      }

      function stopSleighBells(fadeSec) {
        if (!bellSource) return;
        var src = bellSource;
        var gain = bellGain;
        bellSource = null;
        bellGain = null;
        try {
          if (gain && audioCtx && fadeSec > 0) {
            var nowT = audioCtx.currentTime;
            gain.gain.cancelScheduledValues(nowT);
            gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), nowT);
            gain.gain.linearRampToValueAtTime(0.0001, nowT + fadeSec);
            safeTimeout(function() {
              try { src.stop(); src.disconnect(); } catch (e) {}
            }, Math.ceil(fadeSec * 1000) + 60);
          } else {
            src.stop();
            src.disconnect();
          }
        } catch (e) {}
      }

      // ── Cached teardrop glass filament bulb sprites (classic warm Christmas palette) ──
      var bulbSpriteCache = {};
      function getBulbSprite(rgb) {
        var key = rgb[0] + ',' + rgb[1] + ',' + rgb[2];
        if (bulbSpriteCache[key]) return bulbSpriteCache[key];
        var w = 24, h = 34;
        var off = document.createElement('canvas');
        off.width = w;
        off.height = h;
        var g = off.getContext('2d');
        var cx = w * 0.5;
        // Dark-brass metallic socket cap
        g.fillStyle = '#3f3425';
        g.fillRect(cx - 4, 2, 8, 6);
        g.fillStyle = '#c8a65a';
        g.fillRect(cx - 4.5, 6, 9, 2.5);
        // Teardrop glass body
        g.beginPath();
        g.moveTo(cx - 3.6, 8.5);
        g.bezierCurveTo(cx - 7.5, 13, cx - 8.5, 22, cx, 29.5);
        g.bezierCurveTo(cx + 8.5, 22, cx + 7.5, 13, cx + 3.6, 8.5);
        g.closePath();
        var grad = g.createRadialGradient(cx - 1.5, 17, 1, cx, 19, 10.5);
        grad.addColorStop(0, 'rgba(255,255,245,0.98)');
        grad.addColorStop(0.45, 'rgba(' + key + ',0.95)');
        grad.addColorStop(0.88, 'rgba(' + key + ',0.78)');
        grad.addColorStop(1, 'rgba(' + Math.max(0, rgb[0] - 80) + ',' + Math.max(0, rgb[1] - 80) + ',' + Math.max(0, rgb[2] - 80) + ',0.85)');
        g.fillStyle = grad;
        g.fill();
        // Subtle contrast rim for light websites
        g.strokeStyle = 'rgba(40,30,15,0.28)';
        g.lineWidth = 0.8;
        g.stroke();
        // Crisp glass specular highlight
        g.beginPath();
        g.ellipse(cx - 2.6, 15.5, 1.4, 3.6, -0.25, 0, TAU);
        g.fillStyle = 'rgba(255,255,255,0.68)';
        g.fill();
        // Warm glowing filament dot inside
        g.beginPath();
        g.arc(cx, 17.5, 1.9, 0, TAU);
        g.fillStyle = '#fffdf2';
        g.fill();
        bulbSpriteCache[key] = off;
        return off;
      }

      // ── Delicate pine sprig & holly berries tucked at top corners (zero height intrusion) ──
      function drawCornerHolly(isRight) {
        var scale = width < 640 ? 0.68 : 0.92;
        ctx.save();
        if (isRight) {
          ctx.translate(width, 0);
          ctx.scale(-scale, scale);
        } else {
          ctx.scale(scale, scale);
        }
        // Subtle pine needles fanning cleanly along top corner
        var needles = [
          { x: 4, y: 2, len: 36, ang: 0.14, c: '#14532d' },
          { x: 6, y: 2, len: 30, ang: 0.34, c: '#166534' },
          { x: 4, y: 4, len: 24, ang: 0.56, c: '#15803d' },
          { x: 18, y: 2, len: 28, ang: 0.08, c: '#166534' },
          { x: 16, y: 3, len: 22, ang: 0.42, c: '#14532d' },
          { x: 2, y: 12, len: 22, ang: 1.05, c: '#14532d' },
          { x: 3, y: 16, len: 18, ang: 1.24, c: '#166534' }
        ];
        ctx.lineCap = 'round';
        for (var i = 0; i < needles.length; i++) {
          var n = needles[i];
          ctx.strokeStyle = n.c;
          ctx.lineWidth = 2.6;
          ctx.globalAlpha = 0.78;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(n.x + Math.cos(n.ang) * n.len, n.y + Math.sin(n.ang) * n.len);
          ctx.stroke();
        }
        // Tiny frost tips
        ctx.fillStyle = '#e0f2fe';
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.arc(34, 8, 1.3, 0, TAU);
        ctx.arc(24, 15, 1.1, 0, TAU);
        ctx.fill();
        // Classic 3-berry ruby holly cluster
        ctx.globalAlpha = 0.94;
        var berries = [{ x: 14, y: 9 }, { x: 19, y: 12 }, { x: 12, y: 14 }];
        for (var b = 0; b < berries.length; b++) {
          ctx.fillStyle = '#b91c1c';
          ctx.beginPath();
          ctx.arc(berries[b].x, berries[b].y, 3.1, 0, TAU);
          ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.65)';
          ctx.beginPath();
          ctx.arc(berries[b].x - 1, berries[b].y - 1, 0.9, 0, TAU);
          ctx.fill();
        }
        ctx.restore();
      }

      // ── Classic warm Christmas palette (refined, cozy, timeless) ──
      var BULB_COLORS = [
        [255, 224, 150], // warm champagne gold
        [220, 62, 62],   // classic ruby red
        [52, 199, 118],  // pine emerald
        [255, 248, 224]  // frosted warm white
      ];

      var SPARK_COLORS = [
        [255, 238, 168],
        [255, 214, 102],
        [255, 250, 230],
        [255, 168, 112]
      ];

      // ── Build Swaying Draped Garlands (top + slim left/right edges) ──
      function buildFestoons() {
        festoons.length = 0;
        var small = width < 640;

        // Top low-profile gentle catenary (hugs header nav tightly)
        var topSwags = small ? 2 : (width < 1100 ? 3 : 4);
        var sag = small ? 6 : 9;
        var perSwag = small ? 5 : 7;
        for (var s = 0; s < topSwags; s++) {
          var x0 = (width / topSwags) * s;
          var x1 = (width / topSwags) * (s + 1);
          var bulbs = [];
          for (var i = 0; i <= perSwag; i++) {
            var t = i / perSwag;
            var bx = x0 + (x1 - x0) * t;
            var by = 1 + Math.sin(t * Math.PI) * sag;
            bulbs.push({
              baseX: bx,
              baseY: by,
              x: bx,
              y: by,
              sway: Math.sin(t * Math.PI),
              color: BULB_COLORS[(s * 3 + i) % BULB_COLORS.length],
              phase: rand(0, TAU),
              speed: rand(1.4, 2.8),
              r: small ? 2.6 : 3.2,
              ox: 0, oy: 0, vx: 0, vy: 0, flare: 0
            });
          }
          festoons.push({ kind: 'top', bulbs: bulbs });
        }

        // Slim vertical edge strands (left & right)
        var edgeCount = small ? 7 : Math.max(8, Math.floor(height / 86));
        for (var side = 0; side < 2; side++) {
          var edgeX = side === 0 ? 7 : width - 7;
          var edgeBulbs = [];
          for (var j = 0; j < edgeCount; j++) {
            var et = edgeCount > 1 ? j / (edgeCount - 1) : 0;
            var ey = 28 + et * (height - 56);
            edgeBulbs.push({
              baseX: edgeX,
              baseY: ey,
              x: edgeX,
              y: ey,
              sway: Math.sin(et * Math.PI),
              color: BULB_COLORS[(j + side * 2) % BULB_COLORS.length],
              phase: rand(0, TAU),
              speed: rand(1.3, 2.6),
              r: small ? 2.2 : 2.8,
              ox: 0, oy: 0, vx: 0, vy: 0, flare: 0
            });
          }
          festoons.push({ kind: 'edge', side: side, bulbs: edgeBulbs });
        }
      }

      // ── Seed Stars & Layered Snow ──
      function seedScene() {
        stars.length = 0;
        flakes.length = 0;

        var small = width < 640;
        var scale = reducedMotion ? 0.35 : (small ? 0.55 : 1.0);

        var starCount = Math.max(14, Math.round((small ? 24 : 52) * scale));
        for (var s = 0; s < starCount; s++) {
          stars.push({
            x: rand(0, width),
            y: rand(0, height * 0.45),
            r: rand(0.6, 1.5),
            phase: rand(0, TAU),
            speed: rand(1.0, 2.6)
          });
        }

        var flakeCount = Math.max(20, Math.round((small ? 40 : 58) * scale));
        for (var i = 0; i < flakeCount; i++) {
          flakes.push(createFlake(true));
        }
      }

      function createFlake(initial) {
        var roll = Math.random();
        var layer = roll < 0.42 ? 0 : (roll < 0.76 ? 1 : 2); // 0=bg, 1=mid, 2=fg
        // Diverse winter shapes: 0=dendrite crystal, 1=hex rosette, 2=4-point diamond star, 3=frost cross, 4=soft orb
        var shapeRoll = Math.random();
        var shape = shapeRoll < 0.24 ? 0 : (shapeRoll < 0.44 ? 1 : (shapeRoll < 0.62 ? 2 : (shapeRoll < 0.76 ? 3 : 4)));
        var isOrbs = shape === 4;
        return {
          layer: layer,
          shape: shape,
          x: rand(0, width),
          y: initial ? rand(0, height) : rand(-24, -6),
          r: isOrbs
            ? (layer === 0 ? rand(1.0, 1.9) : (layer === 1 ? rand(1.9, 3.0) : rand(2.8, 4.2)))
            : (layer === 0 ? rand(2.6, 4.2) : (layer === 1 ? rand(3.8, 6.2) : rand(5.2, 8.2))),
          vy: layer === 0 ? rand(11, 20) : (layer === 1 ? rand(18, 30) : rand(25, 42)),
          drift: rand(-10, 10),
          phase: rand(0, TAU),
          wobbleFreq: rand(0.45, 1.25),
          wobbleAmp: rand(8, 22),
          rot: rand(0, TAU),
          rotSpeed: isOrbs ? 0 : rand(-0.65, 0.65),
          alpha: layer === 0 ? rand(0.30, 0.54) : (layer === 1 ? rand(0.55, 0.80) : rand(0.68, 0.92))
        };
      }

      // ── Draw diverse crisp winter snowflake patterns ──
      function drawFlakePattern(shape, x, y, r, rot, alpha) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = '#eef8ff';
        ctx.fillStyle = '#f8fcff';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (shape === 0) {
          // 6-point branched dendrite crystal
          ctx.lineWidth = 0.95;
          ctx.beginPath();
          for (var a = 0; a < 3; a++) {
            var ang = (a * Math.PI) / 3;
            var cx = Math.cos(ang) * r;
            var cy = Math.sin(ang) * r;
            ctx.moveTo(-cx, -cy);
            ctx.lineTo(cx, cy);
            var bx = cx * 0.6, by = cy * 0.6;
            var s1 = ang + 0.56, s2 = ang - 0.56, bl = r * 0.34;
            ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(s1) * bl, by + Math.sin(s1) * bl);
            ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(s2) * bl, by + Math.sin(s2) * bl);
            ctx.moveTo(-bx, -by); ctx.lineTo(-bx - Math.cos(s1) * bl, -by - Math.sin(s1) * bl);
            ctx.moveTo(-bx, -by); ctx.lineTo(-bx - Math.cos(s2) * bl, -by - Math.sin(s2) * bl);
          }
          ctx.stroke();
        } else if (shape === 1) {
          // Hexagonal ice rosette star
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          for (var p = 0; p < 12; p++) {
            var pa = (p * Math.PI) / 6;
            var pr = p % 2 === 0 ? r : r * 0.42;
            if (p === 0) ctx.moveTo(Math.cos(pa) * pr, Math.sin(pa) * pr);
            else ctx.lineTo(Math.cos(pa) * pr, Math.sin(pa) * pr);
          }
          ctx.closePath();
          ctx.globalAlpha = alpha * 0.32;
          ctx.fill();
          ctx.globalAlpha = alpha;
          ctx.stroke();
        } else if (shape === 2) {
          // Crisp 4-point celestial diamond sparkle
          var inner = r * 0.24;
          ctx.beginPath();
          ctx.moveTo(0, -r);
          ctx.quadraticCurveTo(inner, -inner, r, 0);
          ctx.quadraticCurveTo(inner, inner, 0, r);
          ctx.quadraticCurveTo(-inner, inner, -r, 0);
          ctx.quadraticCurveTo(-inner, -inner, 0, -r);
          ctx.closePath();
          ctx.fill();
        } else {
          // Slender 3-axis frost cross with diamond tips
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          for (var k = 0; k < 3; k++) {
            var ka = (k * Math.PI) / 3;
            var kx = Math.cos(ka) * r;
            var ky = Math.sin(ka) * r;
            ctx.moveTo(-kx, -ky);
            ctx.lineTo(kx, ky);
          }
          ctx.stroke();
          ctx.beginPath();
          for (var m = 0; m < 6; m++) {
            var ma = (m * Math.PI) / 3;
            ctx.moveTo(Math.cos(ma) * r + 1.1, Math.sin(ma) * r);
            ctx.arc(Math.cos(ma) * r, Math.sin(ma) * r, 1.1, 0, TAU);
          }
          ctx.fill();
        }
        ctx.restore();
      }

      // ── Spawn golden stardust behind Santa's sleigh ──
      function emitStardust(x, y, count) {
        if (reducedMotion || stardust.length > 140) return;
        for (var i = 0; i < count; i++) {
          stardust.push({
            x: x + rand(-8, 8),
            y: y + rand(-6, 6),
            vx: rand(-22, 22),
            vy: rand(-10, 26),
            r: rand(1.1, 2.6),
            life: 0,
            maxLife: rand(0.55, 1.15),
            color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)]
          });
        }
      }

      // ── Subtle falling sparkle drops on click / drag / touching garland lights ──
      function emitSparkleDrop(x, y, count, customColor) {
        if (reducedMotion || stardust.length > 160) return;
        var cap = Math.min(count, 160 - stardust.length);
        for (var i = 0; i < cap; i++) {
          stardust.push({
            x: x + rand(-8, 8),
            y: y + rand(-4, 4),
            vx: rand(-26, 26),
            vy: rand(22, 68),
            grav: rand(115, 175),
            swayPhase: rand(0, TAU),
            swayFreq: rand(2.2, 4.2),
            r: rand(1.6, 3.0),
            life: 0,
            maxLife: rand(2.4, 3.8),
            falling: true,
            color: customColor || SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)]
          });
        }
      }

      function findNearbyBulb(px, py) {
        var maxDistSq = 32 * 32;
        for (var fi = 0; fi < festoons.length; fi++) {
          var bulbs = festoons[fi].bulbs;
          for (var bi = 0; bi < bulbs.length; bi++) {
            var b = bulbs[bi];
            var dx = px - b.x;
            var dy = py - (b.y + 8);
            if (dx * dx + dy * dy <= maxDistSq) {
              return { bulb: b, strand: festoons[fi], index: bi };
            }
          }
        }
        return null;
      }

      function impulseBulbHit(hit, px, py, strength) {
        if (!hit || reducedMotion) return;
        var s = strength || 1;
        var bulbs = hit.strand.bulbs;
        var isTop = hit.strand.kind === 'top';
        var edgeDir = hit.strand.side === 0 ? 1 : -1;
        for (var offset = -2; offset <= 2; offset++) {
          var idx = hit.index + offset;
          if (idx < 0 || idx >= bulbs.length) continue;
          var b = bulbs[idx];
          var falloff = offset === 0 ? 1 : (Math.abs(offset) === 1 ? 0.55 : 0.28);
          var pushX = isTop ? clamp((b.x - px) * 3.5, -110, 110) : edgeDir * 95;
          var pushY = isTop ? 115 : clamp((b.y - py) * 2.5, -70, 70);
          b.vx += pushX * falloff * s;
          b.vy += pushY * falloff * s;
          b.flare = Math.max(b.flare || 0, falloff * s);
        }
      }

      // ── Resize (ignores mobile URL-bar height-only shifts) ──
      function resize(force) {
        var nextW = window.innerWidth || document.documentElement.clientWidth || 1024;
        var nextH = window.innerHeight || document.documentElement.clientHeight || 768;
        if (!force && lastW > 0 && nextW === lastW && Math.abs(nextH - lastH) < 120) return;
        var widthChanged = nextW !== lastW;
        width = nextW;
        height = nextH;
        lastW = nextW;
        lastH = nextH;
        dpr = width < 768 ? Math.min(window.devicePixelRatio || 1, 1.25) : Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.floor(width * dpr));
        canvas.height = Math.max(1, Math.floor(height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        buildFestoons();
        if (flakes.length === 0 || widthChanged) {
          seedScene();
        }
      }

      // ── Main Canvas Render Loop ──
      function render(now) {
        if (destroyed) return;
        if (hiddenPaused) {
          rafId = null;
          return;
        }
        if (!lastTime) lastTime = now;
        var dt = clamp((now - lastTime) / 1000, 0.001, 0.05);
        lastTime = now;

        // Halve canvas redraw rate while actively scrolling on mobile for butter-smooth scroll
        if (isMobile && isScrolling) {
          scrollFrameSkip = (scrollFrameSkip + 1) & 1;
          if (scrollFrameSkip === 1) {
            rafId = requestAnimationFrame(render);
            return;
          }
          dt = Math.min(0.05, dt * 2);
        }
        clock += dt;

        // Smooth gentle wind breeze
        if (Math.random() < 0.012) targetWind = rand(-28, 28);
        wind += (targetWind - wind) * Math.min(1, dt * 0.25);

        ctx.clearRect(0, 0, width, height);

        try {
        // 1. Twinkling sky stars
        ctx.fillStyle = '#fffdf4';
        for (var s = 0; s < stars.length; s++) {
          var st = stars[s];
          var tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(clock * st.speed + st.phase));
          ctx.globalAlpha = tw * 0.65;
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.r, 0, TAU);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        // 2. Gentle layered snowfall & crystal flakes
        for (var i = 0; i < flakes.length; i++) {
          var f = flakes[i];
          f.phase += f.wobbleFreq * dt;
          var windMul = f.layer === 0 ? 0.35 : (f.layer === 1 ? 0.65 : 0.95);
          f.x += (Math.sin(f.phase) * f.wobbleAmp + f.drift + wind * windMul) * dt;
          f.y += f.vy * dt;
          if (f.rotSpeed) f.rot += f.rotSpeed * dt;

          if (f.y > height + 22) {
            flakes[i] = createFlake(false);
            continue;
          }
          if (f.x > width + 22) f.x = -18;
          if (f.x < -22) f.x = width + 18;

          if (f.shape !== 4) {
            drawFlakePattern(f.shape, f.x, f.y, f.r, f.rot, f.alpha);
          } else {
            if (f.layer === 1) {
              drawGlow(f.x, f.y, f.r * 2.1, [255, 255, 255], f.alpha * 0.34);
            }
            ctx.globalAlpha = f.alpha;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, TAU);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;

        // 3. Swaying festoon garlands (top + left/right edges)
        for (var fi = 0; fi < festoons.length; fi++) {
          var strand = festoons[fi];
          var bulbs = strand.bulbs;
          if (bulbs.length < 2) continue;

          ctx.strokeStyle = 'rgba(220, 200, 150, 0.28)';
          ctx.lineWidth = 1.0;
          ctx.beginPath();
          for (var wi = 0; wi < bulbs.length; wi++) {
            var b = bulbs[wi];
            // Damped spring physics so touched/clicked bulbs and wire swing naturally
            if (b.ox || b.oy || b.vx || b.vy) {
              b.vx += (-140 * b.ox - 6.5 * b.vx) * dt;
              b.vy += (-140 * b.oy - 6.5 * b.vy) * dt;
              b.ox += b.vx * dt;
              b.oy += b.vy * dt;
              if (Math.abs(b.ox) < 0.05 && Math.abs(b.oy) < 0.05 && Math.abs(b.vx) < 0.2 && Math.abs(b.vy) < 0.2) {
                b.ox = 0; b.oy = 0; b.vx = 0; b.vy = 0;
              }
            }
            if (b.flare > 0) {
              b.flare = Math.max(0, b.flare - dt * 1.6);
            }
            if (strand.kind === 'top') {
              b.x = b.baseX + b.ox;
              b.y = b.baseY + (reducedMotion ? 0 : Math.sin(clock * 0.9 + b.phase * 0.2) * 2.2 * b.sway) + b.oy;
            } else {
              var dir = strand.side === 0 ? 1 : -1;
              b.x = b.baseX + (reducedMotion ? 0 : Math.sin(clock * 0.85 + b.phase * 0.2) * 2.2 * b.sway * dir) + b.ox;
              b.y = b.baseY + b.oy;
            }
            if (wi === 0) ctx.moveTo(b.x, b.y);
            else ctx.lineTo(b.x, b.y);
          }
          ctx.stroke();

          for (var bi = 0; bi < bulbs.length; bi++) {
            var bl = bulbs[bi];
            var btw = reducedMotion ? 0.85 : (0.52 + 0.48 * Math.sin(clock * bl.speed + bl.phase));
            var flare = bl.flare || 0;
            var sprite = getBulbSprite(bl.color);
            var bw = bl.r * 3.4 * (1 + flare * 0.22);
            var bh = bw * (34 / 24);
            // Soft additive-style warm halo (brightens on touch/click)
            drawGlow(bl.x, bl.y + bh * 0.52, bw * (1.55 + btw * 0.45 + flare * 0.9), bl.color, Math.min(1, 0.24 + btw * 0.24 + flare * 0.42));
            // Pre-rendered teardrop glass filament bulb sprite
            ctx.globalAlpha = Math.min(1, 0.84 + btw * 0.16 + flare * 0.16);
            ctx.drawImage(sprite, bl.x - bw * 0.5, bl.y - 1.5, bw, bh);
          }
          ctx.globalAlpha = 1;
        }

        // Subtle pine & holly sprigs tucked in top-left and top-right corners
        drawCornerHolly(false);
        drawCornerHolly(true);

        // 4. Golden stardust trail & falling click/touch sparkle drops
        for (var sd = stardust.length - 1; sd >= 0; sd--) {
          var p = stardust[sd];
          p.life += dt;
          if (p.life >= p.maxLife || p.y > height + 20) { stardust.splice(sd, 1); continue; }
          if (p.falling) {
            p.vy = Math.min(260, p.vy + (p.grav || 140) * dt);
            p.swayPhase = (p.swayPhase || 0) + (p.swayFreq || 3) * dt;
            p.x += (p.vx * 0.65 + Math.sin(p.swayPhase) * 18) * dt;
            p.y += p.vy * dt;
          } else {
            p.x += p.vx * dt;
            p.y += p.vy * dt;
          }
          var prog = clamp(p.life / Math.max(0.001, p.maxLife), 0, 1);
          var fade = p.falling ? (prog < 0.72 ? 1 : (1 - (prog - 0.72) / 0.28)) : (1 - prog);
          var pa = clamp(fade * (0.68 + 0.32 * Math.sin(clock * 16 + sd)), 0, 1);
          var pr = Math.max(0.3, p.r * (p.falling ? (1 - prog * 0.28) : (1 - prog * 0.5)));
          if (p.color && pa > 0.01) {
            drawGlow(p.x, p.y, pr * 3.0, p.color, pa * 0.45);
            ctx.globalAlpha = pa;
            ctx.fillStyle = 'rgb(' + p.color[0] + ',' + p.color[1] + ',' + p.color[2] + ')';
            if (p.falling) {
              // Crisp falling 4-point sparkle glint
              var sr = pr * 1.45;
              var si = sr * 0.28;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y - sr);
              ctx.quadraticCurveTo(p.x + si, p.y - si, p.x + sr, p.y);
              ctx.quadraticCurveTo(p.x + si, p.y + si, p.x, p.y + sr);
              ctx.quadraticCurveTo(p.x - si, p.y + si, p.x - sr, p.y);
              ctx.quadraticCurveTo(p.x - si, p.y - si, p.x, p.y - sr);
              ctx.closePath();
              ctx.fill();
            } else {
              ctx.beginPath();
              ctx.arc(p.x, p.y, pr, 0, TAU);
              ctx.fill();
            }
          }
        }
        ctx.globalAlpha = 1;
        } catch (err) {
          ctx.globalAlpha = 1;
        }
        if (!destroyed && !hiddenPaused) {
          rafId = requestAnimationFrame(render);
        }
      }

      // ── Gift Drop & Celebration Burst ──
      function celebrateGift(x, y) {
        if (destroyed) return;
        var burst = document.createElement('div');
        burst.className = 'szfy-soc-burst';
        burst.style.left = x + 'px';
        burst.style.top = y + 'px';

        var glow = document.createElement('div');
        glow.className = 'szfy-soc-burst-glow';
        burst.appendChild(glow);

        var colors = ['#ff5252', '#4ade80', '#facc15', '#ffffff', '#7dd3fc', '#f472b6'];
        var count = width < 640 ? 12 : 18;
        for (var i = 0; i < count; i++) {
          var p = document.createElement('div');
          p.className = 'szfy-soc-confetti';
          p.style.backgroundColor = colors[i % colors.length];
          var ang = (i / count) * TAU + rand(-0.2, 0.2);
          var dist = rand(46, 108);
          p.style.setProperty('--szfy-tx', (Math.cos(ang) * dist).toFixed(1) + 'px');
          p.style.setProperty('--szfy-ty', (Math.sin(ang) * dist - 12).toFixed(1) + 'px');
          p.style.setProperty('--szfy-rot', Math.round(rand(-220, 220)) + 'deg');
          burst.appendChild(p);
        }

        sleighLayer.appendChild(burst);
        safeTimeout(function() {
          if (burst.parentNode) burst.parentNode.removeChild(burst);
        }, 1050);
      }

      var GIFT_THEMES = [
        { box: '#dc2626', lid: '#b91c1c', rib: '#fde68a' },
        { box: '#15803d', lid: '#166534', rib: '#fca5a5' },
        { box: '#1d4ed8', lid: '#1e40af', rib: '#f8fafc' },
        { box: '#b45309', lid: '#92400e', rib: '#fef3c7' }
      ];

      function buildGiftSvg() {
        var t = GIFT_THEMES[Math.floor(Math.random() * GIFT_THEMES.length)];
        return '<svg viewBox="0 0 36 36" width="100%" height="100%" aria-hidden="true">' +
          '<rect x="5" y="13" width="26" height="19" rx="2.5" fill="' + t.box + '"/>' +
          '<rect x="3" y="9" width="30" height="6" rx="2" fill="' + t.lid + '"/>' +
          '<rect x="15.5" y="9" width="5" height="23" fill="' + t.rib + '"/>' +
          '<rect x="5" y="20" width="26" height="4" fill="' + t.rib + '"/>' +
          '<path d="M18 9 C13 2, 7 5, 11 9 C13 10.5, 16 9.5, 18 9 Z" fill="' + t.rib + '"/>' +
          '<path d="M18 9 C23 2, 29 5, 25 9 C23 10.5, 20 9.5, 18 9 Z" fill="' + t.rib + '"/>' +
          '<circle cx="18" cy="9" r="2.1" fill="#ffffff" opacity="0.85"/>' +
          '</svg>';
      }

      // ── Articulated SVG Santa Sleigh & Reindeer Silhouette (faces RIGHT natively) ──
      function deerPath() {
        return (
          // Body, neck, head, muzzle & tail
          '<path d="' +
          'M10 26 C12 19, 22 17, 30 19 C35 15, 39 11, 41 6 ' +
          'L46 6 C47 6, 48 8, 46 9 L42 11 C40 15, 38 20, 35 24 ' +
          'C31 27, 22 28, 13 27 L7 22 Z"/>' +
          // Front running legs (pivoted at shoulder)
          '<g class="szfy-soc-leg-f">' +
          '<path d="M31 24 L40 31 L38 33 L30 27 Z"/>' +
          '<path d="M29 24 L35 34 L32 35 L27 26 Z"/>' +
          '</g>' +
          // Back running legs (pivoted at hip)
          '<g class="szfy-soc-leg-b">' +
          '<path d="M13 25 L6 33 L4 31 L10 24 Z"/>' +
          '<path d="M12 24 L2 29 L1 27 L9 22 Z"/>' +
          '</g>' +
          // Antlers
          '<path d="M40 7 L38 1 M39 4 L35 2 M42 6 L43 0 M43 3 L47 1" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/>'
        );
      }

      function buildSleighSvg(deerCount) {
        var step = 54;
        var cabX = 16;
        var startDeerX = cabX + 108;
        var vw = startDeerX + deerCount * step + 18;
        var parts = [];
        parts.push('<svg class="szfy-soc-sleigh-svg" viewBox="0 0 ' + vw + ' 62" aria-hidden="true">');
        parts.push('<defs>' +
          '<linearGradient id="szfySocGold" x1="0%" y1="0%" x2="100%" y2="0%">' +
          '<stop offset="0%" stop-color="#fde68a"/>' +
          '<stop offset="55%" stop-color="#f59e0b"/>' +
          '<stop offset="100%" stop-color="#fef3c7"/>' +
          '</linearGradient>' +
          '</defs>');

        // Golden reins connecting Santa's hands to each reindeer harness up to Rudolph
        var reinsPath = 'M' + (cabX + 58) + ' 27 Q' + (cabX + 86) + ' 34, ' + (startDeerX + 32) + ' 25';
        for (var r = 1; r < deerCount; r++) {
          var rx = startDeerX + r * step + 32;
          reinsPath += ' Q' + (rx - 22) + ' 30, ' + rx + ' 24';
        }
        parts.push('<path d="' + reinsPath + '" fill="none" stroke="url(#szfySocGold)" stroke-width="1.35" opacity="0.86"/>');

        // Reindeer team — OUTER <g> holds fixed X/Y position, INNER <g> runs stride CSS animation
        for (var i = 0; i < deerCount; i++) {
          var dx = startDeerX + i * step;
          var cls = i % 2 === 0 ? 'szfy-soc-deer-a' : 'szfy-soc-deer-b';
          parts.push('<g transform="translate(' + dx + ',10)">');
          parts.push('<g class="' + cls + '" fill="#1b1526" color="#2e243d" stroke="rgba(253,230,138,0.45)" stroke-width="0.45">');
          parts.push(deerPath());
          if (i === deerCount - 1) {
            // Rudolph glowing red nose on the lead reindeer
            parts.push('<circle class="szfy-soc-rudolph-nose" cx="46.5" cy="7.5" r="2.6" fill="#ff3b3b" stroke="none"/>');
            parts.push('<circle class="szfy-soc-rudolph-nose" cx="46.5" cy="7.5" r="5.5" fill="#ff3b3b" opacity="0.28" stroke="none"/>');
          }
          parts.push('</g></g>');
        }

        // Sleigh, runners, gift sack, and Santa — OUTER <g> holds position, INNER <g> bobs
        parts.push('<g transform="translate(' + cabX + ',8)"><g class="szfy-soc-cab">');
        parts.push('<path d="M2 44 L66 44 C78 44, 83 36, 77 32 C74 30, 71 33, 73 35" fill="none" stroke="url(#szfySocGold)" stroke-width="2.4" stroke-linecap="round"/>');
        parts.push('<path d="M18 37 L16 44 M54 37 L56 44" stroke="url(#szfySocGold)" stroke-width="2"/>');
        parts.push('<path d="M6 25 C8 35, 14 39, 26 39 L58 39 C68 39, 73 33, 70 24 L60 25 C58 30, 50 31, 42 30 L18 28 C13 27, 10 22, 6 25 Z" fill="#7f1d1d" stroke="url(#szfySocGold)" stroke-width="1.3"/>');
        parts.push('<path d="M16 28 C13 18, 22 12, 31 15 C37 17, 36 27, 32 30 Z" fill="#3f2718" stroke="rgba(253,230,138,0.4)" stroke-width="0.8"/>');
        parts.push('<rect x="20" y="13" width="7" height="7" rx="1" fill="#eab308" transform="rotate(-14 23 16)"/>');
        parts.push('<path d="M40 31 C40 22, 46 18, 52 21 C56 23, 57 27, 56 31 Z" fill="#b91c1c"/>');
        parts.push('<circle cx="50" cy="17" r="4.4" fill="#fde6c4"/>');
        parts.push('<path d="M46 18 C47 22, 53 23, 55 18 Z" fill="#f8fafc"/>');
        parts.push('<path d="M45 15 C46 9, 52 7, 55 13 Z" fill="#b91c1c"/>');
        parts.push('<circle cx="44" cy="11" r="1.8" fill="#f8fafc"/>');
        parts.push('<rect x="45.5" y="14" width="9" height="2" rx="1" fill="#f8fafc"/>');
        parts.push('</g></g>');

        parts.push('</svg>');
        return { html: parts.join(''), viewWidth: vw };
      }

      function dropGift(startX, startY) {
        if (destroyed || hiddenPaused) return;
        var gift = document.createElement('div');
        gift.className = 'szfy-soc-gift';
        gift.innerHTML = buildGiftSvg();
        sleighLayer.appendChild(gift);

        var x = startX;
        var y = startY;
        var vy = 42;
        var vx = rand(-18, 18);
        var swayPhase = rand(0, TAU);
        var lastTs = performance.now();
        var floor = height - 48;
        var myRaf = null;

        function step(now) {
          untrackRaf(myRaf);
          if (destroyed) {
            if (gift.parentNode) gift.parentNode.removeChild(gift);
            return;
          }
          var dt = clamp((now - lastTs) / 1000, 0.001, 0.05);
          lastTs = now;
          vy = Math.min(280, vy + 240 * dt);
          x += vx * dt;
          y += vy * dt;
          swayPhase += dt * 3.8;
          var swayX = Math.sin(swayPhase) * 11;
          var tilt = Math.sin(swayPhase) * 16;

          if (y < floor) {
            gift.style.transform = 'translate3d(' + (x + swayX).toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + tilt.toFixed(1) + 'deg)';
            myRaf = trackRaf(requestAnimationFrame(step));
          } else {
            celebrateGift(x + swayX + 16, floor);
            if (gift.parentNode) gift.parentNode.removeChild(gift);
          }
        }
        myRaf = trackRaf(requestAnimationFrame(step));
      }

      // ── Santa Sleigh Flyby (device-responsive size, speed, arc, banking & stardust) ──
      function scheduleSleigh() {
        if (destroyed) return;
        if (sleighTimer) clearTimeout(sleighTimer);
        var delay = rand(9000, 18000);
        sleighTimer = safeTimeout(spawnSleigh, delay);
      }

      function spawnSleigh() {
        if (destroyed || sleighActive || hiddenPaused) {
          scheduleSleigh();
          return;
        }
        if (root.offsetWidth === 0 && root.offsetHeight === 0) {
          scheduleSleigh();
          return;
        }

        sleighActive = true;

        startSleighBells();

        // Responsive sleigh composition, scale, speed & altitude per viewport
        var small = width < 640;
        var tablet = width >= 640 && width < 1024;
        var deerCount = small ? 2 : (tablet ? 3 : 4);
        var sleighWidth = small ? 185 : (tablet ? 275 : 365);
        var speedPx = small ? rand(92, 118) : (tablet ? rand(125, 155) : rand(165, 215));
        var waveAmp = small ? 16 : (tablet ? 26 : 36);
        var arcLift = small ? 28 : (tablet ? 44 : 62);
        var minY = small ? 48 : 64;
        var maxY = Math.max(minY + 30, height * (small ? 0.22 : (tablet ? 0.28 : 0.34)));
        var baseY = rand(minY, maxY);

        var built = buildSleighSvg(deerCount);
        var sleighHeight = sleighWidth * (62 / built.viewWidth);

        var group = document.createElement('div');
        group.className = 'szfy-soc-sleigh-group';
        group.style.width = sleighWidth + 'px';
        group.innerHTML = built.html;

        // SVG natively faces RIGHT (direction = 1), flip horizontally for R->L (direction = -1)
        var direction = Math.random() < 0.5 ? 1 : -1;
        var dirScale = direction === 1 ? 1 : -1;
        var startX = direction === 1 ? -(sleighWidth + 60) : width + 60;
        var endX = direction === 1 ? width + 80 : -(sleighWidth + 80);
        var totalSpan = Math.abs(endX - startX);
        var posX = startX;

        var totalGifts = small ? 1 : (tablet ? Math.floor(rand(1, 3)) : Math.floor(rand(2, 4)));
        var drops = [];
        for (var d = 0; d < totalGifts; d++) {
          var zoneStart = width * (0.14 + (d / totalGifts) * 0.72);
          var zoneEnd = width * (0.14 + ((d + 1) / totalGifts) * 0.72);
          drops.push(rand(zoneStart, zoneEnd));
        }
        drops.sort(function(a, b) { return direction === 1 ? a - b : b - a; });

        sleighLayer.appendChild(group);
        sleighEl = group;

        var prevY = baseY;
        var lastTs = performance.now();
        var lastDust = 0;
        var isFadingOut = false;
        var myRaf = null;

        function step(now) {
          untrackRaf(myRaf);
          if (destroyed || !sleighActive || !sleighEl) return;
          var dt = clamp((now - lastTs) / 1000, 0.001, 0.05);
          lastTs = now;

          posX += direction * speedPx * dt;
          var prog = clamp(Math.abs(posX - startX) / Math.max(1, totalSpan), 0, 1);

          // Gentle parabolic climb-in / glide / climb-out arc + soft sine wave
          var arc = Math.pow((prog - 0.5) * 2, 2) * arcLift;
          var wave = Math.sin(prog * Math.PI * 2.4) * waveAmp;
          var curY = baseY + wave - (arcLift - arc) * 0.35;
          var dy = (curY - prevY) / Math.max(0.001, dt);
          prevY = curY;

          // True nose-aligned banking angle
          var bankDeg = clamp(Math.atan2(dy, speedPx) * (180 / Math.PI) * 0.55, -11, 11) * direction;
          sleighEl.style.transform =
            'translate3d(' + posX.toFixed(1) + 'px,' + curY.toFixed(1) + 'px,0) scaleX(' + dirScale + ') rotate(' + bankDeg.toFixed(2) + 'deg)';

          // Emit golden stardust behind sleigh runners
          if (now - lastDust > (small ? 60 : 40)) {
            lastDust = now;
            var trailX = direction === 1 ? posX + sleighWidth * 0.08 : posX + sleighWidth * 0.92;
            emitStardust(trailX, curY + sleighHeight * 0.72, small ? 1 : 2);
          }

          // Fade out sleigh bells smoothly as Santa exits
          if (!isFadingOut) {
            var exiting = direction === 1 ? (posX > width - sleighWidth * 0.35) : (posX < -sleighWidth * 0.65);
            if (exiting) {
              isFadingOut = true;
              stopSleighBells(1.8);
            }
          }

          // Drop gifts from Santa's sack position
          if (drops.length > 0) {
            var sackX = direction === 1 ? posX + sleighWidth * 0.16 : posX + sleighWidth * 0.84;
            var shouldDrop = direction === 1 ? (sackX >= drops[0]) : (sackX <= drops[0]);
            if (shouldDrop) {
              dropGift(sackX - 14, curY + sleighHeight * 0.55);
              drops.shift();
            }
          }

          var out = direction === 1 ? (posX > endX) : (posX < endX);
          if (out) {
            cleanupSleigh();
          } else {
            myRaf = trackRaf(requestAnimationFrame(step));
          }
        }
        myRaf = trackRaf(requestAnimationFrame(step));
      }

      function cleanupSleigh() {
        sleighActive = false;
        if (sleighEl && sleighEl.parentNode) sleighEl.parentNode.removeChild(sleighEl);
        sleighEl = null;
        scheduleSleigh();
      }

      // ── Event Handlers ──
      var lastSparkleMoveTs = 0;
      function onPointerDownSparkle(e) {
        if (!e || destroyed || hiddenPaused || reducedMotion) return;
        var px = e.clientX;
        var py = e.clientY;
        var hit = findNearbyBulb(px, py);
        if (hit) {
          impulseBulbHit(hit, px, py, 1.35);
          emitSparkleDrop(hit.bulb.x, hit.bulb.y + 10, 7, hit.bulb.color);
        } else {
          emitSparkleDrop(px, py, 5, null);
        }
      }

      function onPointerMoveSparkle(e) {
        if (!e || destroyed || hiddenPaused || reducedMotion || e.pointerType === 'touch') return;
        var nowMs = Date.now();
        var dragging = Boolean(e.buttons && e.buttons > 0);
        if (dragging) {
          if (nowMs - lastSparkleMoveTs < 48) return;
          lastSparkleMoveTs = nowMs;
          var nearHit = findNearbyBulb(e.clientX, e.clientY);
          if (nearHit) impulseBulbHit(nearHit, e.clientX, e.clientY, 0.85);
          emitSparkleDrop(e.clientX, e.clientY, 2, nearHit ? nearHit.bulb.color : null);
          return;
        }
        if (nowMs - lastSparkleMoveTs < 75) return;
        var hoveredHit = findNearbyBulb(e.clientX, e.clientY);
        if (hoveredHit) {
          lastSparkleMoveTs = nowMs;
          impulseBulbHit(hoveredHit, e.clientX, e.clientY, 0.7);
          emitSparkleDrop(hoveredHit.bulb.x, hoveredHit.bulb.y + 10, 2, hoveredHit.bulb.color);
        }
      }

      function onScroll() {
        isScrolling = true;
        if (scrollTimer) clearTimeout(scrollTimer);
        scrollTimer = setTimeout(function() {
          isScrolling = false;
          scrollTimer = null;
        }, 140);
      }

      function onResize() {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
          resizeTimer = null;
          if (!destroyed) resize(false);
        }, 140);
      }

      function onVisibilityChange() {
        hiddenPaused = Boolean(document.hidden);
        if (!hiddenPaused && !destroyed && !rafId) {
          lastTime = 0;
          rafId = requestAnimationFrame(render);
        } else if (hiddenPaused) {
          stopSleighBells(0.2);
        }
      }

      // ── Complete Deterministic Teardown ──
      function cleanup(keepNewDom) {
        destroyed = true;
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        if (resizeTimer) { clearTimeout(resizeTimer); resizeTimer = null; }
        if (scrollTimer) { clearTimeout(scrollTimer); scrollTimer = null; }
        if (sleighTimer) { clearTimeout(sleighTimer); sleighTimer = null; }
        for (var r = 0; r < activeRafs.length; r++) cancelAnimationFrame(activeRafs[r]);
        activeRafs.length = 0;
        for (var t = 0; t < timers.length; t++) clearTimeout(timers[t]);
        timers.length = 0;

        sleighActive = false;
        sleighEl = null;

        window.removeEventListener('resize', onResize);
        window.removeEventListener('scroll', onScroll);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        document.removeEventListener('pointerdown', onPointerDownSparkle);
        document.removeEventListener('pointermove', onPointerMoveSparkle);
        document.removeEventListener('pointerdown', unlockAudio);
        document.removeEventListener('click', unlockAudio);
        document.removeEventListener('touchend', unlockAudio);
        document.removeEventListener('keydown', unlockAudio);

        stopSleighBells(0);
        if (audioCtx && typeof audioCtx.close === 'function') {
          try { audioCtx.close(); } catch (e) {}
          audioCtx = null;
          audioBuffer = null;
        }
        if (window.szfySleighAudio) {
          try { window.szfySleighAudio.pause(); } catch (e) {}
          window.szfySleighAudio = null;
        }

        if (!keepNewDom && root && root.parentNode) root.parentNode.removeChild(root);
      }

      window.szfyCleanup = cleanup;
      window.szfySpiritCleanup = cleanup;

      // ── Initialize ──
      resize(true);
      scheduleSleigh();
      if (!hiddenPaused) {
        rafId = requestAnimationFrame(render);
      }
      window.addEventListener('resize', onResize, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      document.addEventListener('visibilitychange', onVisibilityChange);
      document.addEventListener('pointerdown', onPointerDownSparkle, { passive: true });
      document.addEventListener('pointermove', onPointerMoveSparkle, { passive: true });
      document.addEventListener('pointerdown', unlockAudio, { passive: true });
      document.addEventListener('click', unlockAudio, { passive: true });
      document.addEventListener('touchend', unlockAudio, { passive: true });
      document.addEventListener('keydown', unlockAudio, { passive: true });
    })();
    `
};

if (typeof window !== 'undefined' && window.SeazonifyController && typeof window.SeazonifyController.injectVisualEffect === 'function') {
  window.SeazonifyController.injectVisualEffect(spiritOfChristmasEffect);
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { visual: spiritOfChristmasEffect };
}
