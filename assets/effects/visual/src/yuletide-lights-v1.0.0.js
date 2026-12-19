// Yuletide Lights Effect for Seazonify Controller
// Single-canvas sprite-cached Christmas fairy lights: draped catenary light strings along top-corners & thin side edges,
// glowing glass filament bulbs with additive halos, soft snowfall, and touch/hover swing + flare.
// Compatible with SeazonifyController.injectVisualEffect()
// Usage: SeazonifyController.injectVisualEffect(yuletideLightsEffect);

const yuletideLightsEffect = {
  name: "Yuletide Lights",
  description: "Realistic twinkling Christmas fairy-light strings along the edges with glowing glass filament bulbs, additive light halos, soft snow, and interactive swing & flare.",
  author: "Md Mim Akhtar",
  type: "visual",
  icon: "🎄",
  thumbnail: "https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/effects/visual/thumbnails/yuletide-lights.webp",
  license: "https://seazonify.com/license",
  version: "1.0.0",
  created: "2026-12-19",
  category: "celebration",
  tags: ["christmas", "merry christmas", "holiday", "fairy lights", "lights", "festive", "glow", "snow", "smooth"],
  css: `
    .szfy-yule-root {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 9999;
      overflow: hidden;
      contain: strict;
      transform: translateZ(0);
    }
    .szfy-yule-vignette {
      position: absolute;
      inset: 0;
      background:
        radial-gradient(ellipse 85% 36% at 50% 0%, rgba(251, 191, 36, 0.10) 0%, transparent 65%),
        radial-gradient(circle at 0% 0%, rgba(251, 146, 60, 0.11) 0%, transparent 34%),
        radial-gradient(circle at 100% 0%, rgba(251, 191, 36, 0.11) 0%, transparent 34%);
      pointer-events: none;
      will-change: opacity;
      animation: szfy-yule-glow 12s ease-in-out infinite;
    }
    @keyframes szfy-yule-glow {
      0%, 100% { opacity: 0.55; }
      50% { opacity: 1; }
    }
    @media (prefers-reduced-motion: reduce) {
      .szfy-yule-vignette {
        animation: none;
        opacity: 0.7;
      }
    }
    .szfy-yule-canvas {
      display: block;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
  `,
  html: `
    <div class="szfy-yule-root" id="szfy-yule-root" aria-hidden="true">
      <div class="szfy-yule-vignette"></div>
      <canvas class="szfy-yule-canvas" id="szfy-yule-canvas"></canvas>
    </div>
  `,
  js: `
    (function () {
      const root = document.getElementById('szfy-yule-root');
      const canvas = document.getElementById('szfy-yule-canvas');
      if (!root || !canvas || !canvas.getContext) return;

      const ctx = canvas.getContext('2d', { alpha: true });
      if (!ctx) return;

      const reducedMotion = Boolean(
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      );

      // Pre-render soft radial glow halo sprite for additive bulb lighting (zero shadowBlur cost)
      function createHaloSprite(size, inner, mid, outer) {
        const c = document.createElement('canvas');
        c.width = size;
        c.height = size;
        const g = c.getContext('2d');
        const half = size / 2;
        const grad = g.createRadialGradient(half, half, 0, half, half, half);
        grad.addColorStop(0, inner);
        grad.addColorStop(0.32, mid);
        grad.addColorStop(0.7, outer);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        g.fillStyle = grad;
        g.fillRect(0, 0, size, size);
        return c;
      }

      // Pre-render realistic teardrop glass bulb + socket + glowing filament core + light-mode contrast rim
      function createBulbSprite(w, h, glassCore, glassEdge) {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const g = c.getContext('2d');
        const cx = w / 2;

        // Dark green/brass socket cap
        g.fillStyle = '#1f2937';
        g.fillRect(cx - 2.2, 0, 4.4, 4.5);
        g.fillStyle = '#fbbf24';
        g.fillRect(cx - 2.5, 4, 5, 1.5);

        // Teardrop glass bulb
        const topY = 5.5;
        const botY = h - 1.5;
        const bulbMidY = topY + (botY - topY) * 0.58;
        const rx = w * 0.36;

        g.beginPath();
        g.moveTo(cx - 2, topY);
        g.bezierCurveTo(cx - rx * 1.15, topY + 3, cx - rx, botY - 2, cx, botY);
        g.bezierCurveTo(cx + rx, botY - 2, cx + rx * 1.15, topY + 3, cx + 2, topY);
        g.closePath();

        const grad = g.createRadialGradient(cx - rx * 0.25, bulbMidY - 1.5, 0.5, cx, bulbMidY, rx * 1.25);
        grad.addColorStop(0, '#fffbeb');
        grad.addColorStop(0.35, glassCore);
        grad.addColorStop(1, glassEdge);
        g.fillStyle = grad;
        g.fill();

        // Subtle rim so bulbs stay crisp on bright white sites too
        g.strokeStyle = 'rgba(15, 23, 42, 0.20)';
        g.lineWidth = 0.7;
        g.stroke();

        // Crisp specular glass reflection
        g.fillStyle = 'rgba(255, 255, 255, 0.78)';
        g.beginPath();
        g.ellipse(cx - rx * 0.28, topY + 4.2, 1.1, 2.2, -0.25, 0, Math.PI * 2);
        g.fill();
        return c;
      }

      // Pre-render hanging Christmas ornament sprites (baubles, golden bell, candy cane)
      function createBaubleOrnamentSprite(size, mainColor, highlightColor, rimColor) {
        const c = document.createElement('canvas');
        c.width = size;
        c.height = size + 10;
        const g = c.getContext('2d');
        const cx = size / 2;
        const r = size * 0.38;
        const cy = 9 + r;

        // Thin gold hanger thread + cap
        g.strokeStyle = 'rgba(251, 191, 36, 0.85)';
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(cx, 0);
        g.lineTo(cx, cy - r - 3);
        g.stroke();

        g.fillStyle = '#fbbf24';
        g.fillRect(cx - 2.5, cy - r - 3.5, 5, 3.5);

        const grad = g.createRadialGradient(cx - r * 0.32, cy - r * 0.35, r * 0.08, cx, cy, r);
        grad.addColorStop(0, highlightColor);
        grad.addColorStop(0.45, mainColor);
        grad.addColorStop(1, rimColor);
        g.fillStyle = grad;
        g.beginPath();
        g.arc(cx, cy, r, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = 'rgba(15, 23, 42, 0.22)';
        g.lineWidth = 0.7;
        g.stroke();

        // Gold decorative band across ornament
        g.strokeStyle = 'rgba(254, 243, 199, 0.65)';
        g.lineWidth = 1.1;
        g.beginPath();
        g.moveTo(cx - r * 0.88, cy + 1);
        g.quadraticCurveTo(cx, cy + 3.5, cx + r * 0.88, cy + 1);
        g.stroke();

        return c;
      }

      function createBellOrnamentSprite(size) {
        const c = document.createElement('canvas');
        c.width = size;
        c.height = size + 10;
        const g = c.getContext('2d');
        const cx = size / 2;

        // Hanger + red ribbon bow
        g.strokeStyle = 'rgba(251, 191, 36, 0.85)';
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(cx, 0);
        g.lineTo(cx, 8);
        g.stroke();

        g.fillStyle = '#dc2626';
        g.beginPath();
        g.ellipse(cx - 3.5, 8.5, 3.5, 2, -0.3, 0, Math.PI * 2);
        g.ellipse(cx + 3.5, 8.5, 3.5, 2, 0.3, 0, Math.PI * 2);
        g.fill();

        // Golden bell body
        const grad = g.createLinearGradient(cx - 8, 10, cx + 8, 25);
        grad.addColorStop(0, '#fef3c7');
        grad.addColorStop(0.45, '#fbbf24');
        grad.addColorStop(1, '#b45309');
        g.fillStyle = grad;
        g.beginPath();
        g.moveTo(cx - 4, 10);
        g.bezierCurveTo(cx - 6, 15, cx - 8, 20, cx - 9, 23);
        g.lineTo(cx + 9, 23);
        g.bezierCurveTo(cx + 8, 20, cx + 6, 15, cx + 4, 10);
        g.closePath();
        g.fill();
        g.strokeStyle = 'rgba(120, 53, 15, 0.45)';
        g.lineWidth = 0.7;
        g.stroke();

        // Clapper
        g.fillStyle = '#92400e';
        g.beginPath();
        g.arc(cx, 24.5, 2, 0, Math.PI * 2);
        g.fill();
        return c;
      }

      function createCandyCaneSprite(size) {
        const c = document.createElement('canvas');
        c.width = size;
        c.height = size + 10;
        const g = c.getContext('2d');
        const cx = size / 2;

        g.strokeStyle = 'rgba(251, 191, 36, 0.85)';
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(cx, 0);
        g.lineTo(cx, 7);
        g.stroke();

        g.lineCap = 'round';
        // White cane base + subtle dark edge for white sites
        g.strokeStyle = 'rgba(15, 23, 42, 0.25)';
        g.lineWidth = 5.4;
        g.beginPath();
        g.moveTo(cx - 3.5, 13);
        g.arc(cx + 0.5, 12.5, 4, Math.PI, 0, false);
        g.lineTo(cx + 4.5, 27);
        g.stroke();

        g.strokeStyle = '#ffffff';
        g.lineWidth = 4.2;
        g.stroke();

        // Red candy stripes
        g.strokeStyle = '#dc2626';
        g.lineWidth = 4.2;
        g.setLineDash([2.8, 3.2]);
        g.stroke();
        g.setLineDash([]);
        return c;
      }

      // Pre-render crisp 4-point star flare
      function createStarSprite(size) {
        const c = document.createElement('canvas');
        c.width = size;
        c.height = size;
        const g = c.getContext('2d');
        const half = size / 2;
        const r = half * 0.84;
        const grad = g.createRadialGradient(half, half, 0, half, half, half);
        grad.addColorStop(0, 'rgba(255, 251, 235, 0.95)');
        grad.addColorStop(0.42, 'rgba(251, 191, 36, 0.40)');
        grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
        g.fillStyle = grad;
        g.fillRect(0, 0, size, size);
        g.fillStyle = 'rgba(255, 251, 235, 0.95)';
        g.beginPath();
        g.moveTo(half, half - r);
        g.lineTo(half + r * 0.14, half - r * 0.14);
        g.lineTo(half + r, half);
        g.lineTo(half + r * 0.14, half + r * 0.14);
        g.lineTo(half, half + r);
        g.lineTo(half - r * 0.14, half + r * 0.14);
        g.lineTo(half - r, half);
        g.lineTo(half - r * 0.14, half - r * 0.14);
        g.closePath();
        g.fill();
        return c;
      }

      // Bulb color palette: Warm Amber, Ruby Red, Emerald Green, Warm White
      const bulbColors = [
        {
          bulb: createBulbSprite(14, 19, '#fde047', '#d97706'),
          halo: createHaloSprite(68, 'rgba(255, 251, 235, 0.95)', 'rgba(251, 191, 36, 0.52)', 'rgba(245, 158, 11, 0.14)'),
        },
        {
          bulb: createBulbSprite(14, 19, '#fca5a5', '#dc2626'),
          halo: createHaloSprite(68, 'rgba(254, 242, 242, 0.90)', 'rgba(239, 68, 68, 0.48)', 'rgba(185, 28, 28, 0.12)'),
        },
        {
          bulb: createBulbSprite(14, 19, '#6ee7b7', '#059669'),
          halo: createHaloSprite(68, 'rgba(236, 253, 245, 0.88)', 'rgba(16, 185, 129, 0.45)', 'rgba(5, 150, 105, 0.12)'),
        },
        {
          bulb: createBulbSprite(14, 19, '#fef3c7', '#f59e0b'),
          halo: createHaloSprite(68, 'rgba(255, 255, 255, 0.95)', 'rgba(253, 224, 71, 0.50)', 'rgba(251, 191, 36, 0.14)'),
        },
      ];

      const snowSprite = createHaloSprite(22, 'rgba(255, 255, 255, 0.92)', 'rgba(241, 245, 249, 0.52)', 'rgba(226, 232, 240, 0.10)');
      const starSprite = createStarSprite(26);

      // Pre-render crisp 6-branch Christmas snowflake sprite (with subtle ice-blue rim for light sites)
      function createSnowflakeSprite(size) {
        const c = document.createElement('canvas');
        c.width = size;
        c.height = size;
        const g = c.getContext('2d');
        const half = size / 2;
        const arm = half * 0.76;
        g.translate(half, half);
        g.lineCap = 'round';
        for (let pass = 0; pass < 2; pass++) {
          g.strokeStyle = pass === 0 ? 'rgba(56, 189, 248, 0.35)' : 'rgba(255, 255, 255, 0.94)';
          g.lineWidth = pass === 0 ? 2.1 : 1.2;
          for (let i = 0; i < 6; i++) {
            g.save();
            g.rotate((Math.PI / 3) * i);
            g.beginPath();
            g.moveTo(0, 0);
            g.lineTo(0, -arm);
            g.moveTo(0, -arm * 0.52);
            g.lineTo(-arm * 0.25, -arm * 0.74);
            g.moveTo(0, -arm * 0.52);
            g.lineTo(arm * 0.25, -arm * 0.74);
            g.stroke();
            g.restore();
          }
        }
        return c;
      }
      const flakeSprite = createSnowflakeSprite(30);
      const ornamentSprites = [
        createBaubleOrnamentSprite(22, '#dc2626', '#fecaca', '#7f1d1d'),
        createBellOrnamentSprite(24),
        createBaubleOrnamentSprite(22, '#d97706', '#fef3c7', '#78350f'),
        createCandyCaneSprite(24),
      ];

      // Offscreen cached wire layer so catenary cords + pine needles are drawn with 1 drawImage!
      const wireCanvas = document.createElement('canvas');
      const wireCtx = wireCanvas.getContext('2d');

      let width = 0;
      let height = 0;
      let dpr = 1;
      let bulbs = [];
      let ornaments = [];
      let snow = [];
      let rafId = 0;
      let lastTime = 0;
      let pointerWind = 0;
      let targetWind = 0;
      let pointerX = -9999;
      let pointerY = -9999;
      let destroyed = false;

      function computeSnowCount(w, h) {
        if (reducedMotion) return 14;
        const cores = navigator.hardwareConcurrency || 4;
        const perfScale = cores <= 2 ? 0.65 : cores <= 4 ? 0.85 : 1;
        return Math.max(20, Math.min(58, Math.round(((w * h) / 26000) * perfScale)));
      }

      function resetSnow(target, randomY) {
        const roll = Math.random();
        const kind = roll < 0.54 ? 0 : roll < 0.80 ? 1 : 2; // 0: soft snow, 1: 6-point snowflake, 2: gold star glint
        const depth = 0.45 + Math.random() * 0.6;
        const size =
          kind === 0 ? (5 + Math.random() * 9) :
          kind === 1 ? (11 + Math.random() * 10) :
          (8 + Math.random() * 8);
        target.kind = kind;
        target.isRotated = kind !== 0;
        target.sprite = kind === 0 ? snowSprite : kind === 1 ? flakeSprite : starSprite;
        target.x = Math.random() * (width + 40) - 20;
        target.y = randomY ? Math.random() * height : -size - Math.random() * 30;
        target.size = size;
        target.depth = depth;
        target.vy = (16 + Math.random() * 24) * depth * (reducedMotion ? 0.35 : 1);
        target.vxBase = (Math.random() - 0.5) * 8 * depth;
        target.swayAmp = (6 + Math.random() * 12) * depth;
        target.swayFreq = 0.5 + Math.random() * 0.8;
        target.phase = Math.random() * Math.PI * 2;
        target.rot = Math.random() * Math.PI * 2;
        target.vRot = kind === 1 ? (Math.random() - 0.5) * 0.7 : kind === 2 ? (Math.random() - 0.5) * 1.4 : 0;
        target.alpha = kind === 2 ? (0.5 + Math.random() * 0.4) : (0.38 + Math.random() * 0.45);
        target.transient = false;
        return target;
      }

      function burstSparkles(x, y, dirX) {
        for (let s = 0; s < 3; s++) {
          if (snow.length >= 82) break;
          snow.push({
            kind: 2,
            isRotated: true,
            sprite: starSprite,
            x,
            y,
            size: 8 + Math.random() * 6,
            depth: 1.0,
            vy: 28 + Math.random() * 42,
            vxBase: dirX * (10 + Math.random() * 24) + (Math.random() - 0.5) * 20,
            swayAmp: 6,
            swayFreq: 1.4,
            phase: Math.random() * Math.PI * 2,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 4,
            alpha: 0.95,
            transient: true,
          });
        }
      }

      // Build draped catenary fairy-light garlands along top edge (minimal sag) + thin left/right edges
      function buildStringsAndWires() {
        bulbs = [];
        ornaments = [];
        wireCanvas.width = Math.round(width * dpr);
        wireCanvas.height = Math.round(height * dpr);
        wireCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        wireCtx.clearRect(0, 0, width, height);

        const isMobile = width < 520;
        wireCtx.strokeStyle = 'rgba(20, 45, 32, 0.72)';
        wireCtx.lineWidth = 1.4;
        wireCtx.lineCap = 'round';

        function addCatenarySegment(x0, y0, x1, y1, sagX, sagY, count, baseAngle) {
          // Quadratic bezier wire + pine needles cached onto wireCanvas
          const cx = (x0 + x1) * 0.5 + sagX;
          const cy = (y0 + y1) * 0.5 + sagY;

          wireCtx.beginPath();
          wireCtx.moveTo(x0, y0);
          wireCtx.quadraticCurveTo(cx, cy, x1, y1);
          wireCtx.stroke();

          // Lush evergreen pine-needle garland tufts along the cord
          const needleSteps = Math.max(8, count * 3);
          for (let n = 0; n <= needleSteps; n++) {
            const nt = n / needleSteps;
            const nmt = 1 - nt;
            const nx = nmt * nmt * x0 + 2 * nmt * nt * cx + nt * nt * x1;
            const ny = nmt * nmt * y0 + 2 * nmt * nt * cy + nt * nt * y1;
            wireCtx.strokeStyle = n % 2 === 0 ? 'rgba(6, 95, 70, 0.72)' : 'rgba(16, 130, 82, 0.62)';
            wireCtx.lineWidth = 1.05;
            for (let k = -1; k <= 1; k += 2) {
              wireCtx.beginPath();
              wireCtx.moveTo(nx, ny);
              wireCtx.lineTo(nx + k * 5.2, ny + 4.2);
              wireCtx.stroke();
            }
          }
          wireCtx.strokeStyle = 'rgba(20, 45, 32, 0.78)';
          wireCtx.lineWidth = 1.5;

          for (let i = 0; i < count; i++) {
            const t = (i + 0.5) / count;
            const mt = 1 - t;
            const px = mt * mt * x0 + 2 * mt * t * cx + t * t * x1;
            const py = mt * mt * y0 + 2 * mt * t * cy + t * t * y1;

            bulbs.push({
              x: px,
              y: py,
              colorIdx: bulbs.length % bulbColors.length,
              phase: bulbs.length * 0.75 + Math.random() * 0.6,
              freq: 1.4 + Math.random() * 1.1,
              baseAngle,
              angle: baseAngle,
              vel: 0,
              flare: 0,
              cooldown: 0,
            });
          }
        }

        function drawHollyKnot(kx, ky) {
          // Two tiny evergreen holly leaves + 3 crimson berries + miniature gold ribbon bow
          wireCtx.fillStyle = 'rgba(6, 95, 70, 0.92)';
          wireCtx.beginPath();
          wireCtx.ellipse(kx - 4, ky + 3, 4.2, 2.0, -0.45, 0, Math.PI * 2);
          wireCtx.ellipse(kx + 4, ky + 3, 4.2, 2.0, 0.45, 0, Math.PI * 2);
          wireCtx.fill();

          wireCtx.fillStyle = '#dc2626';
          wireCtx.beginPath();
          wireCtx.arc(kx - 1.8, ky + 2.5, 1.7, 0, Math.PI * 2);
          wireCtx.arc(kx + 1.8, ky + 2.5, 1.7, 0, Math.PI * 2);
          wireCtx.arc(kx, ky + 4.5, 1.7, 0, Math.PI * 2);
          wireCtx.fill();

          wireCtx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
          wireCtx.lineWidth = 1.1;
          wireCtx.beginPath();
          wireCtx.moveTo(kx, ky + 2);
          wireCtx.lineTo(kx - 3.5, ky + 7.5);
          wireCtx.moveTo(kx, ky + 2);
          wireCtx.lineTo(kx + 3.5, ky + 7.5);
          wireCtx.stroke();

          wireCtx.strokeStyle = 'rgba(20, 45, 32, 0.72)';
          wireCtx.lineWidth = 1.4;
        }

        // Top draped loops (subtle, max ~14px sag so header nav stays unobstructed)
        const topLoops = isMobile ? 3 : Math.max(4, Math.min(8, Math.round(width / 210)));
        const loopW = width / topLoops;
        const bulbsPerLoop = isMobile ? 3 : 4;
        for (let l = 0; l < topLoops; l++) {
          const x0 = l * loopW;
          const x1 = (l + 1) * loopW;
          addCatenarySegment(x0, 1, x1, 1, 0, isMobile ? 12 : 16, bulbsPerLoop, 0);
          if (l > 0) {
            drawHollyKnot(x0, 3);
            // Hang a swinging Christmas ornament (bell, bauble, or candy cane) at alternating top knots
            if (l === 1 || l === topLoops - 1 || l % 2 === 0) {
              ornaments.push({
                x: x0,
                y: 5,
                sprite: ornamentSprites[ornaments.length % ornamentSprites.length],
                angle: 0,
                vel: 0,
                cooldown: 0,
              });
            }
          }
        }

        // Thin vertical fairy-light drapes along left & right edges
        const sideLoops = isMobile ? 2 : Math.max(2, Math.min(4, Math.round(height / 260)));
        const sideLoopH = (height - 24) / sideLoops;
        const bulbsPerSideLoop = 3;
        for (let s = 0; s < sideLoops; s++) {
          const y0 = 12 + s * sideLoopH;
          const y1 = 12 + (s + 1) * sideLoopH;
          addCatenarySegment(2, y0, 2, y1, isMobile ? 10 : 14, 0, bulbsPerSideLoop, -0.18);
          addCatenarySegment(width - 2, y0, width - 2, y1, isMobile ? -10 : -14, 0, bulbsPerSideLoop, 0.18);
          drawHollyKnot(5, y0);
          drawHollyKnot(width - 5, y0);
          if (s === 0) {
            ornaments.push({
              x: 10,
              y: y0 + 5,
              sprite: ornamentSprites[0],
              angle: 0,
              vel: 0,
              cooldown: 0,
            });
            ornaments.push({
              x: width - 10,
              y: y0 + 5,
              sprite: ornamentSprites[1],
              angle: 0,
              vel: 0,
              cooldown: 0,
            });
          }
        }
      }

      function resize() {
        if (destroyed) return;
        const nextW = window.innerWidth || document.documentElement.clientWidth || 1024;
        const nextH = window.innerHeight || document.documentElement.clientHeight || 768;
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        width = nextW;
        height = nextH;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        buildStringsAndWires();

        const targetSnow = computeSnowCount(width, height);
        if (snow.length === 0) {
          for (let i = 0; i < targetSnow; i++) snow.push(resetSnow({}, true));
        } else if (snow.length < targetSnow) {
          while (snow.length < targetSnow) snow.push(resetSnow({}, true));
        } else if (snow.length > targetSnow) {
          snow.length = targetSnow;
        }
      }

      function tick(now) {
        if (destroyed) return;
        rafId = requestAnimationFrame(tick);

        if (!lastTime) lastTime = now;
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        pointerWind += (targetWind - pointerWind) * Math.min(1, dt * 3);
        ctx.clearRect(0, 0, width, height);

        const tSec = now * 0.001;

        // 1. Background snow & golden star motes
        for (let i = snow.length - 1; i >= 0; i--) {
          const p = snow[i];
          const sway = Math.sin(tSec * p.swayFreq + p.phase) * p.swayAmp;
          p.x += (p.vxBase + sway * 0.55 + pointerWind * p.depth) * dt;
          p.y += p.vy * dt;
          p.rot += p.vRot * dt;
          if (p.transient) {
            p.vy += 65 * dt;
            p.vxBase *= Math.max(0, 1 - 1.5 * dt);
          }

          if (p.y > height + p.size) {
            if (p.transient) {
              snow[i] = snow[snow.length - 1];
              snow.pop();
            } else {
              resetSnow(p, false);
            }
            continue;
          }
          if (p.x < -p.size - 20) p.x = width + p.size;
          else if (p.x > width + p.size + 20) p.x = -p.size;

          const twinkle = p.kind === 2 ? (0.55 + 0.45 * Math.sin(tSec * 2.8 + p.phase)) : 1;
          ctx.globalAlpha = p.alpha * twinkle;
          const half = p.size * 0.5;
          if (p.isRotated) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.drawImage(p.sprite, -half, -half, p.size, p.size);
            ctx.restore();
          } else {
            ctx.drawImage(p.sprite, p.x - half, p.y - half, p.size, p.size);
          }
        }

        // 2. Single drawImage for all draped wires & pine needle tufts
        ctx.globalAlpha = 1;
        ctx.drawImage(wireCanvas, 0, 0, width, height);

        // 3. Draw hanging Christmas ornaments (baubles, bells, candy canes) with swing physics
        ctx.globalAlpha = 0.96;
        for (let i = 0; i < ornaments.length; i++) {
          const o = ornaments[i];
          if (o.cooldown > 0) o.cooldown -= dt;
          if (pointerX >= 0 && o.cooldown <= 0) {
            const dx = pointerX - o.x;
            const dy = pointerY - (o.y + 16);
            if (dx * dx + dy * dy <= 784) {
              o.vel += (dx >= 0 ? -4.8 : 4.8);
              o.cooldown = 0.6;
              burstSparkles(o.x, o.y + 16, o.x < width * 0.5 ? 1 : -1);
            }
          }
          const oAcc = -18 * o.angle - 2.2 * o.vel;
          o.vel += oAcc * dt;
          o.angle += o.vel * dt;
          const ow = o.sprite.width;
          const oh = o.sprite.height;
          if (Math.abs(o.angle) > 0.004 || Math.abs(o.vel) > 0.004) {
            ctx.save();
            ctx.translate(o.x, o.y);
            ctx.rotate(o.angle);
            ctx.drawImage(o.sprite, -ow * 0.5, 0, ow, oh);
            ctx.restore();
          } else {
            ctx.drawImage(o.sprite, o.x - ow * 0.5, o.y, ow, oh);
          }
        }

        // 4. Draw bulb physical bodies + interactive swing physics
        for (let i = 0; i < bulbs.length; i++) {
          const b = bulbs[i];
          if (b.cooldown > 0) b.cooldown -= dt;
          if (b.flare > 0) b.flare = Math.max(0, b.flare - 1.6 * dt);

          if (pointerX >= 0 && b.cooldown <= 0) {
            const dx = pointerX - b.x;
            const dy = pointerY - (b.y + 8);
            if (dx * dx + dy * dy <= 784) { // 28px touch radius
              b.vel += (dx >= 0 ? -5.5 : 5.5);
              b.flare = 1;
              b.cooldown = 0.55;
              burstSparkles(b.x, b.y + 10, b.x < width * 0.5 ? 1 : -1);
            }
          }

          const acc = -22 * (b.angle - b.baseAngle) - 2.6 * b.vel;
          b.vel += acc * dt;
          b.angle += b.vel * dt;

          const wave = reducedMotion ? 0.78 : (0.42 + 0.58 * (0.5 + 0.5 * Math.sin(tSec * b.freq + b.phase)));
          const brightness = Math.min(1, wave + b.flare * 0.65);
          b._brightness = brightness;

          const palette = bulbColors[b.colorIdx];
          ctx.globalAlpha = 0.45 + 0.55 * brightness;
          if (Math.abs(b.angle) > 0.005 || Math.abs(b.vel) > 0.005) {
            ctx.save();
            ctx.translate(b.x, b.y);
            ctx.rotate(b.angle);
            ctx.drawImage(palette.bulb, -7, 0, 14, 19);
            ctx.restore();
          } else {
            ctx.drawImage(palette.bulb, b.x - 7, b.y, 14, 19);
          }
        }

        // 4. Additive light halos so bulbs genuinely LIGHT UP!
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < bulbs.length; i++) {
          const b = bulbs[i];
          const glow = b._brightness;
          if (glow <= 0.15) continue;
          const haloSize = 36 + glow * 26 + b.flare * 14;
          const half = haloSize * 0.5;
          const palette = bulbColors[b.colorIdx];
          ctx.globalAlpha = 0.28 + glow * 0.52;
          ctx.drawImage(palette.halo, b.x - half, b.y + 10 - half, haloSize, haloSize);
        }
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
      }

      function onVisibilityChange() {
        if (destroyed) return;
        if (document.hidden) {
          if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        } else if (!rafId) {
          lastTime = 0;
          rafId = requestAnimationFrame(tick);
        }
      }

      function onPointerMove(e) {
        pointerX = e.clientX;
        pointerY = e.clientY;
        if (reducedMotion || !width) return;
        targetWind = ((e.clientX / width) - 0.5) * 16;
      }

      function onPointerLeave() {
        pointerX = -9999;
        pointerY = -9999;
      }

      function onPointerUp(e) {
        if (e && e.pointerType === 'touch') {
          pointerX = -9999;
          pointerY = -9999;
        }
      }

      let resizeTimer = 0;
      function onResize() {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 120);
      }

      function destroy() {
        if (destroyed) return;
        destroyed = true;
        if (rafId) cancelAnimationFrame(rafId);
        if (resizeTimer) clearTimeout(resizeTimer);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerUp);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        if (observer) observer.disconnect();
      }

      let observer = null;
      if (typeof MutationObserver !== 'undefined' && document.body) {
        observer = new MutationObserver(function () {
          if (!document.body.contains(root)) destroy();
        });
        if (root.parentNode) observer.observe(root.parentNode, { childList: true });
        if (root.parentNode !== document.body) observer.observe(document.body, { childList: true });
      }

      resize();
      window.addEventListener('resize', onResize, { passive: true });
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave, { passive: true });
      window.addEventListener('pointerup', onPointerUp, { passive: true });
      window.addEventListener('pointercancel', onPointerUp, { passive: true });
      document.addEventListener('visibilitychange', onVisibilityChange);
      if (!document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    })();
  `,
};

// Auto-inject if SeazonifyController is available
if (typeof window !== 'undefined' && window.SeazonifyController && typeof window.SeazonifyController.injectVisualEffect === 'function') {
  window.SeazonifyController.injectVisualEffect(yuletideLightsEffect);
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = yuletideLightsEffect;
}
