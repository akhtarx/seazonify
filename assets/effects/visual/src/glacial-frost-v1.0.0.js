// Glacial Frost Effect for Seazonify Controller
// Single-canvas sprite-cached winter effect: depth-layered ice crystals, bokeh snow, and subtle window-edge frost
// Compatible with SeazonifyController.injectVisualEffect()
// Usage: SeazonifyController.injectVisualEffect(glacialFrostEffect);

const glacialFrostEffect = {
  name: "Glacial Frost",
  description: "Crisp geometric ice crystals, soft bokeh snow-orbs, and a delicate icy edge vignette. Sprite-cached on a single canvas for smooth 60fps across all devices.",
  author: "Md Mim Akhtar",
  type: "visual",
  icon: "🧊",
  thumbnail: "https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/effects/visual/thumbnails/glacial-frost.webp",
  license: "https://seazonify.com/license",
  version: "1.0.0",
  created: "2026-12-19",
  category: "winter",
  tags: ["winter", "frost", "ice", "crystal", "snow", "bokeh", "minimal", "smooth"],
  css: `
    .szfy-glacial-root {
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
    .szfy-glacial-vignette {
      position: absolute;
      inset: 0;
      background:
        radial-gradient(ellipse 85% 55% at 50% 0%, rgba(224, 242, 254, 0.17) 0%, transparent 65%),
        radial-gradient(circle at 0% 0%, rgba(186, 230, 253, 0.19) 0%, transparent 38%),
        radial-gradient(circle at 100% 0%, rgba(186, 230, 253, 0.17) 0%, transparent 38%),
        radial-gradient(ellipse 90% 40% at 50% 100%, rgba(240, 249, 255, 0.13) 0%, transparent 60%);
      pointer-events: none;
      will-change: opacity;
      animation: szfy-glacial-breathe 16s ease-in-out infinite;
    }
    @keyframes szfy-glacial-breathe {
      0%, 100% { opacity: 0.45; }
      50% { opacity: 1; }
    }
    @media (prefers-reduced-motion: reduce) {
      .szfy-glacial-vignette {
        animation: none;
        opacity: 0.65;
      }
    }
    .szfy-glacial-canvas {
      display: block;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
  `,
  html: `
    <div class="szfy-glacial-root" id="szfy-glacial-root" aria-hidden="true">
      <div class="szfy-glacial-vignette"></div>
      <canvas class="szfy-glacial-canvas" id="szfy-glacial-canvas"></canvas>
    </div>
  `,
  js: `
    (function () {
      const root = document.getElementById('szfy-glacial-root');
      const canvas = document.getElementById('szfy-glacial-canvas');
      if (!root || !canvas || !canvas.getContext) return;

      const ctx = canvas.getContext('2d', { alpha: true });
      if (!ctx) return;

      const reducedMotion = Boolean(
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      );

      // Build lightweight offscreen sprite bitmaps once (avoids per-frame path/shadowBlur cost)
      function createOrbSprite(size) {
        const c = document.createElement('canvas');
        c.width = size;
        c.height = size;
        const g = c.getContext('2d');
        const half = size / 2;
        const grad = g.createRadialGradient(half, half, 0, half, half, half);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        grad.addColorStop(0.35, 'rgba(224, 242, 254, 0.65)');
        grad.addColorStop(0.75, 'rgba(186, 230, 253, 0.18)');
        grad.addColorStop(1, 'rgba(186, 230, 253, 0)');
        g.fillStyle = grad;
        g.fillRect(0, 0, size, size);
        return c;
      }

      function createCrystalSprite(size) {
        const c = document.createElement('canvas');
        c.width = size;
        c.height = size;
        const g = c.getContext('2d');
        const half = size / 2;
        const arm = half * 0.78;
        g.translate(half, half);
        g.strokeStyle = 'rgba(240, 249, 255, 0.95)';
        g.lineWidth = Math.max(1.1, size * 0.045);
        g.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
          g.save();
          g.rotate((Math.PI / 3) * i);
          g.beginPath();
          g.moveTo(0, 0);
          g.lineTo(0, -arm);
          // Tiny crystalline side-branches
          g.moveTo(0, -arm * 0.55);
          g.lineTo(-arm * 0.24, -arm * 0.76);
          g.moveTo(0, -arm * 0.55);
          g.lineTo(arm * 0.24, -arm * 0.76);
          g.stroke();
          g.restore();
        }
        g.fillStyle = 'rgba(255, 255, 255, 0.9)';
        g.beginPath();
        g.arc(0, 0, size * 0.055, 0, Math.PI * 2);
        g.fill();
        return c;
      }

      function createGlintSprite(size) {
        const c = document.createElement('canvas');
        c.width = size;
        c.height = size;
        const g = c.getContext('2d');
        const half = size / 2;
        const r = half * 0.82;
        const grad = g.createRadialGradient(half, half, 0, half, half, half);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        grad.addColorStop(0.4, 'rgba(165, 243, 252, 0.45)');
        grad.addColorStop(1, 'rgba(165, 243, 252, 0)');
        g.fillStyle = grad;
        g.fillRect(0, 0, size, size);
        g.fillStyle = 'rgba(255, 255, 255, 0.95)';
        g.beginPath();
        g.moveTo(half, half - r);
        g.lineTo(half + r * 0.16, half - r * 0.16);
        g.lineTo(half + r, half);
        g.lineTo(half + r * 0.16, half + r * 0.16);
        g.lineTo(half, half + r);
        g.lineTo(half - r * 0.16, half + r * 0.16);
        g.lineTo(half - r, half);
        g.lineTo(half - r * 0.16, half - r * 0.16);
        g.closePath();
        g.fill();
        return c;
      }

      // Pre-render realistic windowpane frost-rime sprites (left-edge orientation, mirrored for right edge)
      function createEdgeFrostSprite(w, h, variant) {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const g = c.getContext('2d');
        g.lineCap = 'round';
        g.lineJoin = 'round';

        // Deterministic pseudo-random helper per variant so sprites are crisp and varied
        let seed = 1337 + variant * 7919;
        const rand = function () {
          seed = (seed * 16807) % 2147483647;
          return (seed - 1) / 2147483646;
        };

        // 1. Whitish frosted glass rime haze hugged tight to the edge
        const grad = g.createLinearGradient(0, 0, w * 0.9, 0);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.58)');
        grad.addColorStop(0.45, 'rgba(224, 242, 254, 0.26)');
        grad.addColorStop(1, 'rgba(186, 230, 253, 0)');
        g.fillStyle = grad;
        g.beginPath();
        g.moveTo(0, h * 0.06);
        for (let py = 0.15; py <= 0.85; py += 0.14) {
          g.lineTo(w * (0.4 + rand() * 0.45), h * py);
        }
        g.lineTo(0, h * 0.94);
        g.closePath();
        g.fill();

        // 2. Crisp translucent ice-shard facets anchored at x = 0
        const shardCount = 3 + (variant % 2);
        for (let f = 0; f < shardCount; f++) {
          const y0 = h * (0.14 + (f / shardCount) * 0.65);
          const tipX = w * (0.42 + rand() * 0.48);
          const tipY = y0 + (rand() - 0.5) * (h * 0.28);
          const span = h * (0.09 + rand() * 0.10);
          g.fillStyle = f % 2 === 0 ? 'rgba(240, 249, 255, 0.38)' : 'rgba(255, 255, 255, 0.34)';
          g.beginPath();
          g.moveTo(0, y0 - span);
          g.lineTo(tipX, tipY);
          g.lineTo(0, y0 + span);
          g.closePath();
          g.fill();
        }

        // 3. Asymmetric jagged frost needles & hairline cracks (not pine-tree branches)
        const rayCount = 6 + (variant % 3);
        for (let r = 0; r < rayCount; r++) {
          const sy = h * (0.12 + rand() * 0.76);
          const angle = (rand() - 0.5) * 1.45;
          const len = w * (0.32 + rand() * 0.60);
          const mx = Math.cos(angle) * (len * 0.55);
          const my = sy + Math.sin(angle) * (len * 0.55) + (rand() - 0.5) * 2.5;
          const ex = Math.cos(angle + (rand() - 0.5) * 0.28) * len;
          const ey = sy + Math.sin(angle + (rand() - 0.5) * 0.28) * len;

          g.strokeStyle = r % 2 === 0 ? 'rgba(248, 250, 252, 0.75)' : 'rgba(186, 230, 253, 0.62)';
          g.lineWidth = 0.7 + rand() * 0.45;
          g.beginPath();
          g.moveTo(0, sy);
          g.lineTo(mx, my);
          g.lineTo(ex, ey);
          g.stroke();

          // Occasional single asymmetric splinter
          if (rand() > 0.35) {
            const sa = angle + (rand() > 0.5 ? 1 : -1) * (0.45 + rand() * 0.45);
            const sLen = len * (0.28 + rand() * 0.24);
            g.lineWidth = 0.6;
            g.beginPath();
            g.moveTo(mx, my);
            g.lineTo(mx + Math.cos(sa) * sLen, my + Math.sin(sa) * sLen);
            g.stroke();
          }
        }

        // 4. Tiny frozen rime micro-specks near the edge
        g.fillStyle = 'rgba(255, 255, 255, 0.72)';
        for (let d = 0; d < 10; d++) {
          const dx = rand() * (w * 0.62);
          const dy = h * (0.1 + rand() * 0.8);
          const dr = 0.5 + rand() * 0.8;
          g.beginPath();
          g.arc(dx, dy, dr, 0, Math.PI * 2);
          g.fill();
        }
        return c;
      }

      function createMirroredSprite(srcCanvas) {
        const c = document.createElement('canvas');
        c.width = srcCanvas.width;
        c.height = srcCanvas.height;
        const g = c.getContext('2d');
        g.translate(c.width, 0);
        g.scale(-1, 1);
        g.drawImage(srcCanvas, 0, 0);
        return c;
      }

      const sprites = [
        createOrbSprite(28),
        createCrystalSprite(36),
        createGlintSprite(26),
      ];
      const edgeFrostSpritesLeft = [
        createEdgeFrostSprite(20, 32, 0),
        createEdgeFrostSprite(18, 26, 1),
        createEdgeFrostSprite(22, 36, 2),
        createEdgeFrostSprite(16, 24, 3),
      ];
      // Pre-mirror right-edge sprites once so tick() needs zero save/scale/restore per cluster
      const edgeFrostSpritesRight = edgeFrostSpritesLeft.map(createMirroredSprite);

      let width = 0;
      let height = 0;
      let dpr = 1;
      let particles = [];
      let edgeClusters = [];
      let fallingClusters = [];
      let rafId = 0;
      let lastTime = 0;
      let pointerWind = 0;
      let targetWind = 0;
      let pointerX = -9999;
      let pointerY = -9999;
      let destroyed = false;

      function computeParticleCount(w, h) {
        if (reducedMotion) return 14;
        const area = w * h;
        const cores = navigator.hardwareConcurrency || 4;
        const perfScale = cores <= 2 ? 0.65 : cores <= 4 ? 0.85 : 1;
        const base = Math.round((area / 22000) * perfScale);
        return Math.max(22, Math.min(72, base));
      }

      function computeEdgeClusterCount(w, h) {
        if (reducedMotion) return Math.max(12, Math.round(h / 40) * 2);
        // Pack enough overlapping vertical slots so both left & right edges are continuously frosted
        const perSide = Math.max(10, Math.ceil(h / (w < 480 ? 22 : 20)) + 2);
        return perSide * 2;
      }

      function resetEdgeCluster(target, side, immediate, slotIdx, totalPerSide) {
        const idx = Math.floor(Math.random() * edgeFrostSpritesLeft.length);
        const sprite = side === 0 ? edgeFrostSpritesLeft[idx] : edgeFrostSpritesRight[idx];
        const scale = width < 480 ? (0.68 + Math.random() * 0.22) : (0.76 + Math.random() * 0.28);
        const w = sprite.width * scale;
        const h = sprite.height * scale;
        const usableH = Math.max(40, height - h);
        const baseY = totalPerSide > 1 ? (slotIdx / (totalPerSide - 1)) * usableH : 0;
        const jitter = (Math.random() - 0.5) * 14;
        const y = Math.max(0, Math.min(height - h, baseY + jitter));
        target.side = side;
        target.slotIdx = slotIdx;
        target.sprite = sprite;
        target.w = w;
        target.h = h;
        target.y = y;
        target.growth = immediate ? (0.7 + Math.random() * 0.3) : 0;
        target.growSpeed = 0.35 + Math.random() * 0.25;
        target.holdTimer = 16 + Math.random() * 18;
        target.willFall = !reducedMotion && Math.random() < 0.45;
        target.densityRank = Math.random();
        target.cooldown = immediate ? 0 : (0.4 + Math.random() * 1.1);
        target.maxAlpha = 0.62 + Math.random() * 0.28;
        return target;
      }

      function spawnEdgeCluster(side, immediate, slotIdx, totalPerSide) {
        return resetEdgeCluster({}, side, immediate, slotIdx, totalPerSide);
      }

      function detachEdgeCluster(c, gentle) {
        if (fallingClusters.length < 16) {
          const inwardDir = c.side === 0 ? 1 : -1;
          fallingClusters.push({
            side: c.side,
            sprite: c.sprite,
            x: c.side === 0 ? 0 : width - c.w,
            y: c.y,
            w: c.w,
            h: c.h,
            vx: inwardDir * (gentle ? (6 + Math.random() * 12) : (14 + Math.random() * 24)),
            vy: gentle ? (10 + Math.random() * 16) : (18 + Math.random() * 28),
            rot: 0,
            vRot: inwardDir * (gentle ? (0.45 + Math.random() * 0.75) : (0.9 + Math.random() * 1.4)),
            alpha: c.maxAlpha * Math.min(1, c.growth),
          });
        }

        // Release tiny ice-glint shards from the fracture point
        const shardX = c.side === 0 ? c.w * 0.45 : width - c.w * 0.45;
        const inwardDir = c.side === 0 ? 1 : -1;
        const shardCount = gentle ? 1 : 3;
        for (let s = 0; s < shardCount; s++) {
          if (particles.length >= 96) break;
          particles.push({
            kind: 3,
            sprite: sprites[2],
            x: shardX,
            y: c.y + c.h * (0.25 + Math.random() * 0.5),
            size: 7 + Math.random() * 6,
            depth: 1.05,
            vy: (gentle ? 25 : 45) + Math.random() * 45,
            vxBase: inwardDir * ((gentle ? 10 : 22) + Math.random() * 28),
            swayAmp: 6,
            swayFreq: 1.2,
            phase: Math.random() * Math.PI * 2,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 4,
            alpha: gentle ? 0.7 : 0.85,
            transient: true,
          });
        }
      }

      function resetParticle(target, randomY) {
        // 0: far bokeh orb, 1: mid snow orb, 2: near ice crystal, 3: drifting diamond glint
        const roll = Math.random();
        const kind = roll < 0.42 ? 0 : roll < 0.72 ? 1 : roll < 0.92 ? 2 : 3;
        const depth = kind === 0 ? 0.45 : kind === 1 ? 0.75 : kind === 2 ? 1.05 : 0.9;
        const size =
          kind === 0 ? 6 + Math.random() * 8 :
          kind === 1 ? 10 + Math.random() * 10 :
          kind === 2 ? 13 + Math.random() * 12 :
          9 + Math.random() * 9;

        target.kind = kind;
        target.sprite = kind === 0 || kind === 1 ? sprites[0] : kind === 2 ? sprites[1] : sprites[2];
        target.x = Math.random() * (width + 40) - 20;
        target.y = randomY ? Math.random() * height : -size - Math.random() * 40;
        target.size = size;
        target.depth = depth;
        target.vy = (18 + Math.random() * 28) * depth * (reducedMotion ? 0.35 : 1);
        target.vxBase = (Math.random() - 0.5) * 10 * depth;
        target.swayAmp = (8 + Math.random() * 16) * depth;
        target.swayFreq = 0.5 + Math.random() * 0.9;
        target.phase = Math.random() * Math.PI * 2;
        target.rot = Math.random() * Math.PI * 2;
        target.vRot = kind === 2 ? (Math.random() - 0.5) * 0.65 : (Math.random() - 0.5) * 0.25;
        target.alpha = kind === 0 ? 0.32 + Math.random() * 0.25 : 0.52 + Math.random() * 0.38;
        target.transient = false;
        return target;
      }

      function spawnParticle(randomY) {
        return resetParticle({}, randomY);
      }

      function resize() {
        if (destroyed) return;
        const nextW = window.innerWidth || document.documentElement.clientWidth || 1024;
        const nextH = window.innerHeight || document.documentElement.clientHeight || 768;
        // Cap DPR at 1.5 so high-DPI mobile screens stay locked at 60fps
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        width = nextW;
        height = nextH;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const targetCount = computeParticleCount(width, height);
        if (particles.length === 0) {
          for (let i = 0; i < targetCount; i++) particles.push(spawnParticle(true));
        } else if (particles.length < targetCount) {
          while (particles.length < targetCount) particles.push(spawnParticle(true));
        } else if (particles.length > targetCount) {
          particles.length = targetCount;
        }

        const targetEdgeCount = computeEdgeClusterCount(width, height);
        const perSide = Math.max(1, Math.floor(targetEdgeCount / 2));
        if (edgeClusters.length !== targetEdgeCount) {
          edgeClusters = [];
          for (let s = 0; s < perSide; s++) {
            edgeClusters.push(spawnEdgeCluster(0, true, s, perSide));
            edgeClusters.push(spawnEdgeCluster(1, true, s, perSide));
          }
        } else {
          // Re-clamp existing edge clusters into updated viewport height
          for (let i = 0; i < edgeClusters.length; i++) {
            if (edgeClusters[i].y > height - edgeClusters[i].h) {
              edgeClusters[i].y = Math.max(0, height - edgeClusters[i].h);
            }
          }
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
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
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
              particles[i] = particles[particles.length - 1];
              particles.pop();
            } else {
              resetParticle(p, false);
            }
            continue;
          }
          if (p.x < -p.size - 20) p.x = width + p.size;
          else if (p.x > width + p.size + 20) p.x = -p.size;

          const twinkle = p.kind === 3 ? 0.65 + 0.35 * Math.sin(tSec * 2.6 + p.phase) : 1;
          ctx.globalAlpha = p.alpha * twinkle;

          if (p.kind === 2 || p.kind === 3) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            const half = p.size * 0.5;
            ctx.drawImage(p.sprite, -half, -half, p.size, p.size);
            ctx.restore();
          } else {
            const half = p.size * 0.5;
            ctx.drawImage(p.sprite, p.x - half, p.y - half, p.size, p.size);
          }
        }

        // Render & update variable left/right edge frost clusters (organic density wave)
        const perSideCount = Math.max(1, Math.floor(edgeClusters.length / 2));
        const frostWave = reducedMotion ? 0.65 : (0.60 + 0.40 * Math.sin(tSec * 0.14));
        for (let i = 0; i < edgeClusters.length; i++) {
          const c = edgeClusters[i];
          if (c.cooldown > 0) {
            c.cooldown -= dt;
            continue;
          }

          const shouldBeVisible = frostWave >= c.densityRank * 0.88;
          if (!shouldBeVisible) {
            if (c.growth > 0) {
              c.growth = Math.max(0, c.growth - c.growSpeed * 0.8 * dt);
            }
            if (c.growth <= 0.01) continue;
          } else if (c.growth < 1) {
            c.growth = Math.min(1, c.growth + c.growSpeed * dt);
          } else {
            c.holdTimer -= dt;
            if (c.holdTimer <= 0) {
              // Naturally detach & fall sometimes, otherwise gently sublimate and regrow
              if (c.willFall) {
                detachEdgeCluster(c, true);
              }
              resetEdgeCluster(c, c.side, false, c.slotIdx, perSideCount);
              continue;
            }
          }

          // Check pointer contact on left/right edge
          if (c.growth > 0.18 && pointerX >= 0) {
            const hitPad = 10;
            const inX = c.side === 0 ? pointerX <= c.w + hitPad : pointerX >= width - c.w - hitPad;
            const inY = pointerY >= c.y - hitPad && pointerY <= c.y + c.h + hitPad;
            if (inX && inY) {
              detachEdgeCluster(c, false);
              resetEdgeCluster(c, c.side, false, c.slotIdx, perSideCount);
              continue;
            }
          }

          const drawW = c.w * (0.35 + 0.65 * c.growth);
          const fadeOut = !c.willFall && c.holdTimer < 1.5 ? Math.max(0, c.holdTimer / 1.5) : 1;
          const alpha = c.maxAlpha * Math.min(1, c.growth * 1.15) * fadeOut;
          if (alpha <= 0.01) continue;

          ctx.globalAlpha = alpha;
          if (c.side === 0) {
            ctx.drawImage(c.sprite, 0, c.y, drawW, c.h);
          } else {
            ctx.drawImage(c.sprite, width - drawW, c.y, drawW, c.h);
          }
        }

        // Render detached edge frost pieces falling realistically
        for (let i = fallingClusters.length - 1; i >= 0; i--) {
          const fc = fallingClusters[i];
          fc.vy += 170 * dt; // Gravity
          fc.vx *= Math.max(0, 1 - 1.4 * dt); // Air drag
          fc.x += fc.vx * dt;
          fc.y += fc.vy * dt;
          fc.rot += fc.vRot * dt;
          fc.alpha -= 0.42 * dt;

          if (fc.alpha <= 0.01 || fc.y > height + fc.h) {
            fallingClusters[i] = fallingClusters[fallingClusters.length - 1];
            fallingClusters.pop();
            continue;
          }

          ctx.globalAlpha = fc.alpha;
          ctx.save();
          ctx.translate(fc.x + fc.w * 0.5, fc.y + fc.h * 0.5);
          ctx.rotate(fc.rot);
          ctx.drawImage(fc.sprite, -fc.w * 0.5, -fc.h * 0.5, fc.w, fc.h);
          ctx.restore();
        }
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
        const norm = (e.clientX / width) - 0.5;
        targetWind = norm * 24;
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

      // Auto-cleanup without subtree:true so host-site DOM mutations never wake the observer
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
  window.SeazonifyController.injectVisualEffect(glacialFrostEffect);
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = glacialFrostEffect;
}
