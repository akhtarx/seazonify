// Crystal Snowfall Effect for Seazonify Controller
// Compatible with SeazonifyController.injectVisualEffect()
// Usage: SeazonifyController.injectVisualEffect(crystalSnowfallEffect);

const crystalSnowfallEffect = {
  name: "Crystal Snowfall",
  description: "Elevated snowfall with glowing sticky corner snowflake clusters, smart frost-bumped header nav border, soft snowballs, and varied falling crystal patterns.",
  author: "Md Mim Akhtar",
  type: "visual",
  icon: "❄️",
  thumbnail: "https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/effects/visual/thumbnails/crystal-snowfall.webp",
  license: "https://seazonify.com/license",
  version: "1.0.1",
  created: "2026-12-28",
  category: "winter",
  tags: ["winter", "snow", "snowfall", "snowflakes", "frost", "header-snow", "holiday", "seasonal", "canvas"],
  css: `
    #szfy-cs-bg-corners {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 0;
      overflow: hidden;
      contain: layout style size;
    }

    #szfy-cs-root {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 2147483000;
      overflow: hidden;
      contain: layout style size;
    }

    #szfy-cs-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
      pointer-events: none;
    }

    .szfy-cs-corner {
      position: fixed;
      top: 0;
      width: clamp(160px, 21vw, 290px);
      height: clamp(160px, 21vw, 290px);
      pointer-events: none;
      z-index: 2;
    }

    .szfy-cs-corner-left {
      left: 0;
    }

    .szfy-cs-corner-right {
      right: 0;
      transform: scaleX(-1);
    }

    .szfy-cs-corner-glow {
      position: absolute;
      top: -15%;
      left: -15%;
      width: 145%;
      height: 145%;
      background: radial-gradient(
        ellipse at 8% 8%,
        rgba(195, 222, 244, 0.11) 0%,
        rgba(168, 206, 236, 0.062) 18%,
        rgba(148, 194, 230, 0.028) 38%,
        rgba(130, 180, 222, 0.01) 58%,
        rgba(130, 180, 222, 0.003) 76%,
        rgba(130, 180, 222, 0) 92%
      );
      filter: blur(28px);
      opacity: 0.85;
    }

    .szfy-cs-cflake {
      position: absolute;
      color: rgba(198, 222, 242, 0.62);
      filter: drop-shadow(0 0 3px rgba(150, 196, 232, 0.2));
      transform-origin: center center;
    }

    .szfy-cs-cflake-1 {
      top: clamp(14px, 1.8vw, 24px);
      left: clamp(14px, 1.8vw, 24px);
      width: clamp(46px, 5.2vw, 74px);
      height: clamp(46px, 5.2vw, 74px);
      opacity: 0.56;
    }

    .szfy-cs-cflake-2 {
      top: clamp(28px, 3.6vw, 52px);
      left: clamp(78px, 8.8vw, 128px);
      width: clamp(26px, 2.9vw, 42px);
      height: clamp(26px, 2.9vw, 42px);
      opacity: 0.48;
    }

    .szfy-cs-cflake-3 {
      top: clamp(82px, 9.2vw, 134px);
      left: clamp(18px, 2.2vw, 32px);
      width: clamp(22px, 2.5vw, 36px);
      height: clamp(22px, 2.5vw, 36px);
      opacity: 0.44;
    }

    .szfy-cs-cflake-4 {
      top: clamp(76px, 8.5vw, 122px);
      left: clamp(68px, 7.6vw, 110px);
      width: clamp(15px, 1.7vw, 24px);
      height: clamp(15px, 1.7vw, 24px);
      opacity: 0.38;
    }

    #szfy-cs-header-snow {
      position: fixed;
      top: 0;
      left: 0;
      width: 0;
      height: 15px;
      pointer-events: none;
      z-index: 1;
      opacity: 0;
      transition: opacity 0.25s ease;
      filter: drop-shadow(0 1px 3px rgba(110, 152, 194, 0.24));
      will-change: transform, opacity;
    }

    #szfy-cs-header-snow.szfy-cs-visible {
      opacity: 1;
    }

    #szfy-cs-header-snow canvas {
      display: block;
      width: 100%;
      height: 100%;
    }

    .szfy-cs-melt-spot {
      opacity: 1;
      transition: opacity 2.8s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .szfy-cs-melt-spot.szfy-cs-regrow {
      opacity: 0;
    }

    #szfy-cs-btn-snow-layer {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
      overflow: hidden;
    }

    .szfy-cs-btn-snow {
      position: fixed;
      top: 0;
      left: 0;
      width: 0;
      height: 7px;
      pointer-events: none;
      opacity: 0;
      filter: drop-shadow(0 1px 2px rgba(110, 152, 194, 0.22));
      will-change: transform, opacity;
    }

    .szfy-cs-btn-snow.szfy-cs-visible {
      opacity: 1;
    }

    .szfy-cs-btn-snow svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }

    @media (max-width: 1024px) {
      .szfy-cs-corner {
        width: clamp(118px, 17vw, 170px);
        height: clamp(150px, 22vw, 210px);
      }
      .szfy-cs-cflake-1 { top: 28px; left: 8px; width: 42px; height: 42px; }
      .szfy-cs-cflake-2 { top: 44px; left: 56px; width: 24px; height: 24px; }
      .szfy-cs-cflake-3 { top: 88px; left: 10px; width: 20px; height: 20px; }
      .szfy-cs-cflake-4 { top: 84px; left: 46px; width: 14px; height: 14px; }
      #szfy-cs-header-snow {
        height: 13px;
      }
    }

    @media (max-width: 640px) {
      .szfy-cs-corner {
        width: 96px;
        height: 170px;
      }
      .szfy-cs-cflake-1 { top: 72px; left: 6px; width: 30px; height: 30px; }
      .szfy-cs-cflake-2 { top: 82px; left: 42px; width: 17px; height: 17px; }
      .szfy-cs-cflake-3 { top: 116px; left: 10px; width: 15px; height: 15px; }
      .szfy-cs-cflake-4 { top: 112px; left: 36px; width: 10px; height: 10px; }
      #szfy-cs-header-snow {
        height: 11px;
      }
      .szfy-cs-btn-snow {
        height: 6px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .szfy-cs-corner-glow,
      .szfy-cs-cflake {
        animation: none !important;
      }
      #szfy-cs-header-snow {
        transition: none !important;
      }
    }
  `,
  html: `<div id="szfy-cs-root" aria-hidden="true"></div>`,
  js: `
    (function () {
      if (typeof window.szfyCrystalSnowfallCleanup === 'function') {
        try { window.szfyCrystalSnowfallCleanup(); } catch (e) {}
      }

      var root = document.getElementById('szfy-cs-root');
      if (!root) return;

      var SVG_NS = 'http://www.w3.org/2000/svg';
      var reducedMotion = false;
      var mq = null;
      try {
        if (window.matchMedia) {
          mq = window.matchMedia('(prefers-reduced-motion: reduce)');
          reducedMotion = !!mq.matches;
        }
      } catch (e) {}

      function el(tag, attrs, parent) {
        var node = document.createElement(tag);
        if (attrs) {
          for (var k in attrs) {
            if (Object.prototype.hasOwnProperty.call(attrs, k)) {
              node.setAttribute(k, attrs[k]);
            }
          }
        }
        if (parent) parent.appendChild(node);
        return node;
      }

      function svgEl(tag, attrs, parent) {
        var node = document.createElementNS(SVG_NS, tag);
        if (attrs) {
          for (var k in attrs) {
            if (Object.prototype.hasOwnProperty.call(attrs, k)) {
              node.setAttribute(k, attrs[k]);
            }
          }
        }
        if (parent) parent.appendChild(node);
        return node;
      }

      function buildCornerFlakeSvg(variant, cls) {
        var svg = svgEl('svg', {
          viewBox: '0 0 64 64',
          class: 'szfy-cs-cflake ' + cls,
          'aria-hidden': 'true'
        });

        var mainGroup = svgEl('g', {
          stroke: 'currentColor',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          fill: 'none'
        }, svg);

        var i;
        if (variant === 0) {
          for (i = 0; i < 6; i++) {
            var g0 = svgEl('g', { transform: 'rotate(' + (i * 60) + ' 32 32)' }, mainGroup);
            svgEl('line', { x1: 32, y1: 32, x2: 32, y2: 6, 'stroke-width': '2.1' }, g0);
            svgEl('polyline', { points: '25,14 32,20 39,14', 'stroke-width': '1.6' }, g0);
            svgEl('polyline', { points: '27,22 32,26 37,22', 'stroke-width': '1.4' }, g0);
            svgEl('circle', { cx: 32, cy: 5, r: '1.6', fill: 'currentColor', stroke: 'none' }, g0);
          }
          svgEl('circle', { cx: 32, cy: 32, r: '3.2', fill: 'currentColor', stroke: 'none' }, svg);
        } else if (variant === 1) {
          for (i = 0; i < 6; i++) {
            var g1 = svgEl('g', { transform: 'rotate(' + (i * 60) + ' 32 32)' }, mainGroup);
            svgEl('line', { x1: 32, y1: 32, x2: 32, y2: 8, 'stroke-width': '2' }, g1);
            svgEl('line', { x1: 32, y1: 16, x2: 26, y2: 11, 'stroke-width': '1.5' }, g1);
            svgEl('line', { x1: 32, y1: 16, x2: 38, y2: 11, 'stroke-width': '1.5' }, g1);
            svgEl('polygon', { points: '32,22 35,26 32,30 29,26', fill: 'currentColor', 'fill-opacity': '0.55', stroke: 'none' }, g1);
          }
        } else if (variant === 2) {
          for (i = 0; i < 6; i++) {
            var g2 = svgEl('g', { transform: 'rotate(' + (i * 60) + ' 32 32)' }, mainGroup);
            svgEl('line', { x1: 32, y1: 32, x2: 32, y2: 10, 'stroke-width': '1.9' }, g2);
            svgEl('polyline', { points: '27,16 32,21 37,16', 'stroke-width': '1.4' }, g2);
          }
          svgEl('polygon', { points: '32,26 37,29 37,35 32,38 27,35 27,29', 'stroke-width': '1.4' }, mainGroup);
        } else {
          for (i = 0; i < 8; i++) {
            var g3 = svgEl('g', { transform: 'rotate(' + (i * 45) + ' 32 32)' }, mainGroup);
            svgEl('line', { x1: 32, y1: 32, x2: 32, y2: i % 2 === 0 ? 11 : 19, 'stroke-width': i % 2 === 0 ? '2' : '1.4' }, g3);
          }
          svgEl('circle', { cx: 32, cy: 32, r: '3', fill: 'currentColor', stroke: 'none' }, svg);
        }
        return svg;
      }

      var canvas = el('canvas', { id: 'szfy-cs-canvas', 'aria-hidden': 'true' }, root);
      var ctx = canvas.getContext ? canvas.getContext('2d') : null;

      var headerSnow = el('div', { id: 'szfy-cs-header-snow', 'aria-hidden': 'true' }, root);
      var btnSnowLayer = el('div', { id: 'szfy-cs-btn-snow-layer', 'aria-hidden': 'true' }, root);
      var btnSnowPool = [];
      var MAX_BTN_SNOW = 18;

      var bgCorners = el('div', { id: 'szfy-cs-bg-corners', 'aria-hidden': 'true' }, null);
      if (document.body.firstChild) {
        document.body.insertBefore(bgCorners, document.body.firstChild);
      } else {
        document.body.appendChild(bgCorners);
      }

      ['left', 'right'].forEach(function (side) {
        var corner = el('div', { class: 'szfy-cs-corner szfy-cs-corner-' + side, 'aria-hidden': 'true' }, bgCorners);
        el('div', { class: 'szfy-cs-corner-glow' }, corner);
        corner.appendChild(buildCornerFlakeSvg(0, 'szfy-cs-cflake-1'));
        corner.appendChild(buildCornerFlakeSvg(1, 'szfy-cs-cflake-2'));
        corner.appendChild(buildCornerFlakeSvg(2, 'szfy-cs-cflake-3'));
        corner.appendChild(buildCornerFlakeSvg(3, 'szfy-cs-cflake-4'));
      });

      var isCleaned = false;
      var rafId = null;
      var resizeRaf = null;
      var headerRaf = null;
      var resizeObs = null;
      var trackedHeader = null;
      var lastHeaderKey = '';
      var headerSvgWidth = 0;

      function isOwnNode(node) {
        if (!node || !node.id) return false;
        var id = String(node.id);
        if (id.indexOf('szfy-') === 0) return true;
        if (node.closest && node.closest('#szfy-cs-root, #szfy-cs-bg-corners, #szfy-combo, .szfy-combo-inner')) return true;
        return false;
      }

      function findHeaderNav() {
        var selectors = [
          'header',
          '[role="banner"]',
          'nav',
          '#header',
          '#masthead',
          '.site-header',
          '.navbar',
          '.main-header'
        ];
        var vw = window.innerWidth || document.documentElement.clientWidth || 1024;
        var bestEl = null;
        var bestScore = -1;
        var seen = [];

        for (var s = 0; s < selectors.length; s++) {
          var list;
          try {
            list = document.querySelectorAll(selectors[s]);
          } catch (e) {
            continue;
          }
          for (var i = 0; i < list.length && i < 12; i++) {
            var cand = list[i];
            if (!cand || seen.indexOf(cand) !== -1 || isOwnNode(cand)) continue;
            seen.push(cand);

            var rect;
            var style;
            try {
              style = window.getComputedStyle(cand);
              if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity || '1') <= 0.05) continue;
              rect = cand.getBoundingClientRect();
            } catch (e) {
              continue;
            }

            if (rect.width < vw * 0.58) continue;
            if (rect.height < 28 || rect.height > 210) continue;
            if (rect.bottom < 10 || rect.bottom > 280) continue;
            if (rect.top > 160) continue;

            var score = 0;
            var tag = cand.tagName ? cand.tagName.toLowerCase() : '';
            if (tag === 'header') score += 45;
            if (cand.getAttribute && cand.getAttribute('role') === 'banner') score += 40;
            if (tag === 'nav') score += 22;
            if (style.position === 'fixed' || style.position === 'sticky') score += 30;
            if (rect.top >= -4 && rect.top <= 48) score += 25;
            score += Math.min(20, (rect.width / vw) * 20);

            if (score > bestScore) {
              bestScore = score;
              bestEl = cand;
            }
          }
        }
        return bestEl;
      }

      var headerCanvas = null;
      var headerCtx = null;
      var headerW = 0;
      var headerH = 15;
      var headerDpr = 1;
      var headerCols = 0;
      var headerBaseProfile = [];
      var headerDepth = [];
      var headerHold = [];
      var headerDrips = [];
      var headerGrains = [];
      var headerDirty = false;
      var headerSeed = 0.5 + Math.random() * 100;

      function renderHeaderSnowSvg(w) {
        var safeW = Math.max(120, Math.round(w));
        headerW = safeW;
        headerH = 15;
        headerDpr = Math.min(window.devicePixelRatio || 1, 2);
        var scale = safeW < 640 ? 0.78 : (safeW < 1024 ? 0.9 : 1);

        if (!headerCanvas) {
          while (headerSnow.firstChild) {
            headerSnow.removeChild(headerSnow.firstChild);
          }
          headerCanvas = el('canvas', { 'aria-hidden': 'true' }, headerSnow);
          headerCtx = headerCanvas.getContext ? headerCanvas.getContext('2d') : null;
        }
        if (!headerCtx) return;

        headerCanvas.width = Math.round(safeW * headerDpr);
        headerCanvas.height = Math.round(headerH * headerDpr);
        headerCtx.setTransform(headerDpr, 0, 0, headerDpr, 0, 0);

        headerCols = Math.max(56, Math.min(180, Math.round(safeW / 9)));
        headerBaseProfile = new Array(headerCols + 1);
        headerDepth = new Array(headerCols + 1);
        headerHold = new Array(headerCols + 1);
        headerDrips = [];
        headerGrains = [];

        var s = headerSeed;
        for (var i = 0; i <= headerCols; i++) {
          var x = (i / headerCols) * safeW;
          var wave = Math.sin(x * 0.085 + s) * 1.6 + Math.cos(x * 0.21 + s * 1.7) * 1.3;
          var edgeFade = (x > 10 && x < safeW - 10) ? 1 : Math.max(0, Math.min(x, safeW - x) / 10);
          var peak = Math.pow(Math.max(0, Math.sin(x * 0.062 + s * 0.43)), 1.6) * 4.9 * edgeFade;
          var bump2 = Math.max(0, Math.sin(x * 0.17 + s * 1.31)) * 2.1 * edgeFade;
          var y = (2.8 + wave * 0.5 + peak + bump2) * scale;
          headerBaseProfile[i] = Math.max(1.8, Math.min(12.6, y));
          headerDepth[i] = 1;
          headerHold[i] = 0;

          if ((i % 7) === 2 && headerBaseProfile[i] > 4.1 && i > 0 && i < headerCols) {
            headerDrips.push({
              idx: i,
              x: x,
              len: (2.0 + (Math.sin(i * 3.4 + s) * 0.5 + 0.5) * 3.0) * scale
            });
          }
          if ((i % 4) === 1 && i > 0 && i < headerCols) {
            headerGrains.push({
              idx: i,
              x: x,
              r: (i % 8 === 1 ? 0.95 : 0.65)
            });
          }
        }
        headerDirty = true;
        drawHeaderSnow(0);
      }

      function wipeHeaderSnow(localX, screenX, screenY, radiusPx, isClick) {
        if (!headerCols || !headerDepth.length || !headerCtx) return;
        var span = radiusPx || 36;
        var touched = false;
        for (var i = 0; i <= headerCols; i++) {
          var colX = (i / headerCols) * headerW;
          var dist = Math.abs(colX - localX);
          if (dist <= span) {
            var falloff = 1 - (dist / span);
            var targetDepth = 1 - (falloff * falloff * 0.98);
            if (targetDepth < headerDepth[i]) {
              headerDepth[i] = Math.max(0, targetDepth);
              touched = true;
            }
            if (headerHold[i] < 4.0) {
              headerHold[i] = 4.0;
            }
          }
        }
        if (touched) {
          headerDirty = true;
          spawnFallCrumbs(screenX - span * 0.45, span * 0.9, screenY, isClick ? 5 : 2);
        }
      }

      function drawHeaderSnow(dt) {
        if (!headerCtx || !headerCols || !headerW) return;
        var animating = false;
        if (dt > 0) {
          for (var i = 0; i <= headerCols; i++) {
            if (headerHold[i] > 0) {
              headerHold[i] -= dt;
              animating = true;
            } else if (headerDepth[i] < 1) {
              headerDepth[i] = Math.min(1, headerDepth[i] + dt * 0.36);
              headerDirty = true;
              animating = true;
            }
          }
        }
        if (!headerDirty) return;
        headerDirty = animating;

        var ctxH = headerCtx;
        ctxH.clearRect(0, 0, headerW, headerH);

        var grad = ctxH.createLinearGradient(0, 0, 0, headerH);
        grad.addColorStop(0, 'rgba(200, 220, 240, 0.58)');
        grad.addColorStop(0.58, 'rgba(171, 200, 228, 0.48)');
        grad.addColorStop(1, 'rgba(142, 180, 216, 0.36)');

        ctxH.fillStyle = grad;
        ctxH.beginPath();
        ctxH.moveTo(0, 0);
        ctxH.lineTo(headerW, 0);
        for (var j = headerCols; j >= 0; j--) {
          var xj = (j / headerCols) * headerW;
          var yj = headerBaseProfile[j] * headerDepth[j];
          ctxH.lineTo(xj, yj);
        }
        ctxH.closePath();
        ctxH.fill();

        ctxH.strokeStyle = 'rgba(215, 232, 248, 0.44)';
        ctxH.lineWidth = 0.9;
        ctxH.lineCap = 'round';
        ctxH.beginPath();
        for (var r = 0; r <= headerCols; r++) {
          if (headerDepth[r] < 0.14) continue;
          var xr = (r / headerCols) * headerW;
          var yr = Math.max(0.8, headerBaseProfile[r] * headerDepth[r] - 2.1 * headerDepth[r]);
          if (r === 0 || headerDepth[r - 1] < 0.14) ctxH.moveTo(xr, yr);
          else ctxH.lineTo(xr, yr);
        }
        ctxH.stroke();

        ctxH.fillStyle = 'rgba(159, 194, 226, 0.48)';
        for (var d = 0; d < headerDrips.length; d++) {
          var dr = headerDrips[d];
          var dDepth = headerDepth[dr.idx];
          if (dDepth < 0.25) continue;
          var dy = headerBaseProfile[dr.idx] * dDepth;
          var dl = dr.len * dDepth;
          ctxH.beginPath();
          ctxH.moveTo(dr.x - 1.8 * dDepth, dy - 0.6);
          ctxH.quadraticCurveTo(dr.x, dy + dl, dr.x + 1.8 * dDepth, dy - 0.6);
          ctxH.closePath();
          ctxH.fill();
        }

        ctxH.fillStyle = 'rgba(205, 224, 242, 0.46)';
        for (var g = 0; g < headerGrains.length; g++) {
          var gr = headerGrains[g];
          var gDepth = headerDepth[gr.idx];
          if (gDepth < 0.3) continue;
          var gy = Math.max(1.1, headerBaseProfile[gr.idx] * gDepth - 1.5 * gDepth);
          ctxH.beginPath();
          ctxH.arc(gr.x, gy, gr.r * gDepth, 0, Math.PI * 2);
          ctxH.fill();
        }
      }

      var headerObs = null;

      function attachHeaderObserver(target) {
        if (resizeObs) {
          try { resizeObs.disconnect(); } catch (e) {}
          resizeObs = null;
        }
        if (headerObs) {
          try { headerObs.disconnect(); } catch (e) {}
          headerObs = null;
        }
        if (!target) return;
        if (typeof ResizeObserver !== 'undefined') {
          try {
            resizeObs = new ResizeObserver(scheduleHeaderSync);
            resizeObs.observe(target);
          } catch (e) {}
        }
        if (typeof MutationObserver !== 'undefined') {
          try {
            headerObs = new MutationObserver(scheduleHeaderSync);
            headerObs.observe(target, {
              attributes: true,
              attributeFilter: ['class', 'style', 'data-snow-active', 'data-szfy-snow']
            });
          } catch (e) {}
        }
      }

      function parseColorAlpha(colorStr) {
        if (!colorStr) return 0;
        var s = String(colorStr).trim().toLowerCase();
        if (!s || s === 'transparent') return 0;
        if (s.indexOf('rgba(') === 0) {
          var inner = s.slice(5, -1).split(',');
          if (inner.length >= 4) {
            var a = parseFloat(inner[3]);
            return isNaN(a) ? 0 : a;
          }
          return 1;
        }
        if (s.indexOf('rgb(') === 0) return 1;
        return 0.5;
      }

      function hasVisibleHeaderEdge(elNode, st) {
        if (!elNode || !st) return false;
        if (parseColorAlpha(st.backgroundColor) >= 0.15) return true;
        if (st.backgroundImage && st.backgroundImage !== 'none') return true;
        var bf = st.backdropFilter || st.webkitBackdropFilter || '';
        if (bf && bf.indexOf('blur(') !== -1) return true;
        var bw = parseFloat(st.borderBottomWidth || '0');
        if (bw >= 0.75 && parseColorAlpha(st.borderBottomColor) >= 0.08) return true;
        if (st.boxShadow && st.boxShadow !== 'none') return true;
        return false;
      }

      function getExplicitSnowFlag(elNode) {
        if (!elNode || !elNode.getAttribute) return null;
        var raw = elNode.getAttribute('data-snow-active');
        if (raw === null) raw = elNode.getAttribute('data-szfy-snow');
        if (raw === null) return null;
        var val = String(raw).trim().toLowerCase();
        if (val === 'true' || val === '1' || val === 'yes') return true;
        if (val === 'false' || val === '0' || val === 'no') return false;
        return null;
      }

      function resolveHeaderSurface(headerEl, headerStyle, vw) {
        var explicit = getExplicitSnowFlag(headerEl);
        if (explicit === false) return null;
        var hRect = headerEl.getBoundingClientRect();
        if (explicit === true) return { el: headerEl, rect: hRect };
        if (hasVisibleHeaderEdge(headerEl, headerStyle)) {
          return { el: headerEl, rect: hRect };
        }
        var kids = headerEl.children;
        if (kids && kids.length) {
          for (var k = 0; k < kids.length && k < 6; k++) {
            var child = kids[k];
            if (!child || isOwnNode(child)) continue;
            try {
              var cExplicit = getExplicitSnowFlag(child);
              if (cExplicit === false) continue;
              var cStyle = window.getComputedStyle(child);
              if (cStyle.display === 'none' || cStyle.visibility === 'hidden' || parseFloat(cStyle.opacity || '1') <= 0.05) continue;
              var cRect = child.getBoundingClientRect();
              if (cRect.width < vw * 0.45 || cRect.height < 28 || cRect.height > 180) continue;
              if (cExplicit === true || hasVisibleHeaderEdge(child, cStyle)) {
                return { el: child, rect: cRect };
              }
            } catch (e) {}
          }
        }
        return null;
      }

      var btnBaseSeed = Math.random() * 100;

      function buildButtonSnowSvg(w, slotIdx) {
        var safeW = Math.max(40, Math.round(w));
        var h = 7;
        var bSeed = btnBaseSeed + slotIdx * 7.31;
        var maskId = 'szfy-cs-bmask-' + slotIdx;
        var gradId = 'szfy-cs-bmg-' + slotIdx;
        var svg = svgEl('svg', {
          viewBox: '0 0 ' + safeW + ' ' + h,
          preserveAspectRatio: 'none',
          'aria-hidden': 'true'
        });

        var defs = svgEl('defs', {}, svg);
        var mGrad = svgEl('radialGradient', { id: gradId, cx: '50%', cy: '50%', r: '50%' }, defs);
        svgEl('stop', { offset: '0%', 'stop-color': '#000000', 'stop-opacity': '1' }, mGrad);
        svgEl('stop', { offset: '48%', 'stop-color': '#000000', 'stop-opacity': '0.82' }, mGrad);
        svgEl('stop', { offset: '78%', 'stop-color': '#000000', 'stop-opacity': '0.32' }, mGrad);
        svgEl('stop', { offset: '100%', 'stop-color': '#000000', 'stop-opacity': '0' }, mGrad);

        var mask = svgEl('mask', { id: maskId, x: '0', y: '0', width: safeW, height: h }, defs);
        svgEl('rect', { x: '0', y: '0', width: safeW, height: h, fill: '#ffffff' }, mask);
        var meltGroup = svgEl('g', {}, mask);
        var snowLayer = svgEl('g', { mask: 'url(#' + maskId + ')' }, svg);

        var pts = [];
        var step = Math.max(7, Math.min(12, safeW / 12));
        for (var x = 0; x <= safeW; x += step) {
          var wave = Math.sin(x * 0.22 + bSeed) * 0.95 + Math.cos(x * 0.41 + bSeed * 1.6) * 0.65;
          var peak = Math.pow(Math.max(0, Math.sin(x * 0.16 + bSeed * 0.7)), 1.5) * 2.4;
          var y = 1.9 + wave * 0.45 + peak;
          pts.push([Math.min(safeW, x), Math.max(1.2, Math.min(5.9, y))]);
        }
        if (pts[pts.length - 1][0] < safeW) {
          pts.push([safeW, 1.9]);
        }

        var d = 'M 0 0 L ' + safeW + ' 0 L ' + safeW + ' ' + pts[pts.length - 1][1].toFixed(1);
        for (var i = pts.length - 1; i > 0; i--) {
          var curr = pts[i];
          var prev = pts[i - 1];
          var cx = ((curr[0] + prev[0]) * 0.5).toFixed(1);
          var cy = ((curr[1] + prev[1]) * 0.5).toFixed(1);
          d += ' Q ' + curr[0].toFixed(1) + ' ' + curr[1].toFixed(1) + ' ' + cx + ' ' + cy;
        }
        d += ' L 0 ' + pts[0][1].toFixed(1) + ' Z';

        svgEl('path', { d: d, fill: '#c4d9ed', 'fill-opacity': '0.56' }, snowLayer);

        var ridge = 'M 1 0.9';
        for (var r = 1; r < pts.length; r++) {
          ridge += ' L ' + pts[r][0].toFixed(1) + ' ' + Math.max(0.6, pts[r][1] - 1.3).toFixed(1);
        }
        svgEl('path', {
          d: ridge,
          fill: 'none',
          stroke: 'rgba(215,232,248,0.44)',
          'stroke-width': '0.7',
          'stroke-linecap': 'round'
        }, snowLayer);

        for (var b = 1; b < pts.length - 1; b += 2) {
          var bp = pts[b];
          if ((b % 4) === 1) {
            var dripH = 1.2 + (Math.sin(b * 2.9) * 0.5 + 0.5) * 1.6;
            svgEl('path', {
              d: 'M ' + (bp[0] - 1.2).toFixed(1) + ' ' + (bp[1] - 0.5).toFixed(1) +
                 ' Q ' + bp[0].toFixed(1) + ' ' + (bp[1] + dripH).toFixed(1) +
                 ' ' + (bp[0] + 1.2).toFixed(1) + ' ' + (bp[1] - 0.5).toFixed(1) + ' Z',
              fill: '#9fc2e2',
              'fill-opacity': '0.46'
            }, snowLayer);
          }
          svgEl('circle', {
            cx: bp[0].toFixed(1),
            cy: Math.max(0.8, bp[1] - 0.9).toFixed(1),
            r: '0.55',
            fill: '#cde0f2',
            'fill-opacity': '0.44'
          }, snowLayer);
        }
        return { svg: svg, meltGroup: meltGroup, gradId: gradId, h: h };
      }

      function syncButtonSnow(headerBottom) {
        var vw = window.innerWidth || document.documentElement.clientWidth || 1024;
        var vh = window.innerHeight || document.documentElement.clientHeight || 768;
        var selectors = 'button, [role="button"], a.btn, a.button, input[type="submit"], input[type="button"]';
        var nodes;
        try {
          nodes = document.querySelectorAll(selectors);
        } catch (e) {
          return;
        }

        var used = 0;
        var seen = [];
        for (var i = 0; i < nodes.length && used < MAX_BTN_SNOW; i++) {
          var btn = nodes[i];
          if (!btn || seen.indexOf(btn) !== -1 || isOwnNode(btn) || btn.disabled) continue;
          seen.push(btn);

          var style;
          var rect;
          try {
            style = window.getComputedStyle(btn);
            if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity || '1') <= 0.1) continue;
            rect = btn.getBoundingClientRect();
          } catch (e) {
            continue;
          }

          if (rect.width < 56 || rect.width > 420) continue;
          if (rect.height < 26 || rect.height > 84) continue;
          if (rect.bottom < 8 || rect.top > vh - 4) continue;
          if (rect.right < 8 || rect.left > vw - 8) continue;
          if (headerBottom > 0 && rect.bottom < headerBottom + 2) continue;

          var slot = btnSnowPool[used];
          if (!slot) {
            slot = {
              el: el('div', { class: 'szfy-cs-btn-snow', 'aria-hidden': 'true' }, btnSnowLayer),
              w: 0,
              h: 7,
              key: '',
              target: null,
              meltGroup: null,
              gradId: '',
              lastMeltX: -9999,
              lastMeltAt: 0
            };
            btnSnowPool.push(slot);
          }
          slot.target = btn;

          var left = Math.max(0, Math.round(rect.left + 4));
          var maxW = Math.max(0, Math.round(rect.width - 8));
          var width = Math.min(maxW, vw - left);
          if (width < 40) continue;
          var top = Math.round(rect.bottom - 2);
          var key = left + ':' + top + ':' + width;

          if (key !== slot.key) {
            slot.key = key;
            slot.el.style.transform = 'translate3d(' + left + 'px, ' + top + 'px, 0)';
            slot.el.style.width = width + 'px';
            if (Math.abs(width - slot.w) > 10) {
              slot.w = width;
              while (slot.el.firstChild) slot.el.removeChild(slot.el.firstChild);
              var built = buildButtonSnowSvg(width, used);
              slot.el.appendChild(built.svg);
              slot.meltGroup = built.meltGroup;
              slot.gradId = built.gradId;
              slot.h = built.h;
            }
          }
          slot.el.classList.add('szfy-cs-visible');
          used++;
        }

        for (var j = used; j < btnSnowPool.length; j++) {
          btnSnowPool[j].el.classList.remove('szfy-cs-visible');
          btnSnowPool[j].target = null;
        }
      }

      function syncHeaderSnow() {
        headerRaf = null;
        if (isCleaned || !root.isConnected) return;

        if (!trackedHeader || !trackedHeader.isConnected) {
          trackedHeader = findHeaderNav();
          attachHeaderObserver(trackedHeader);
        }

        var headerBottom = 0;
        if (!trackedHeader) {
          headerSnow.classList.remove('szfy-cs-visible');
          lastHeaderKey = '';
          syncButtonSnow(0);
          return;
        }

        var vw = window.innerWidth || document.documentElement.clientWidth || 1024;
        var surface;
        try {
          var style = window.getComputedStyle(trackedHeader);
          if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity || '1') <= 0.05) {
            headerSnow.classList.remove('szfy-cs-visible');
            syncButtonSnow(0);
            return;
          }
          surface = resolveHeaderSurface(trackedHeader, style, vw);
        } catch (e) {
          headerSnow.classList.remove('szfy-cs-visible');
          syncButtonSnow(0);
          return;
        }

        if (!surface || !surface.rect) {
          headerSnow.classList.remove('szfy-cs-visible');
          syncButtonSnow(0);
          return;
        }

        var rect = surface.rect;
        if (rect.width < 120 || rect.bottom <= 4 || rect.bottom > 300) {
          headerSnow.classList.remove('szfy-cs-visible');
          syncButtonSnow(0);
          return;
        }

        headerBottom = rect.bottom;
        var left = Math.max(0, Math.round(rect.left));
        var width = Math.max(0, Math.round(Math.min(rect.width, (window.innerWidth || rect.width) - left)));
        var top = Math.round(rect.bottom - 3);
        var key = left + ':' + top + ':' + width;

        if (key !== lastHeaderKey) {
          lastHeaderKey = key;
          headerSnow.style.transform = 'translate3d(' + left + 'px, ' + top + 'px, 0)';
          headerSnow.style.width = width + 'px';
          if (Math.abs(width - headerSvgWidth) > 12) {
            headerSvgWidth = width;
            renderHeaderSnowSvg(width);
          }
        }
        headerSnow.classList.add('szfy-cs-visible');
        syncButtonSnow(headerBottom);
      }

      function scheduleHeaderSync() {
        if (isCleaned || headerRaf !== null) return;
        headerRaf = window.requestAnimationFrame(syncHeaderSnow);
      }

      var width = 0;
      var height = 0;
      var dpr = 1;
      var particles = [];
      var sparkles = [];

      function getTargetCount(w, h) {
        if (w <= 480) return 22;
        if (w <= 768) return 32;
        if (w <= 1024) return 44;
        var scaled = Math.round((w * h) / 26000);
        return Math.max(48, Math.min(72, scaled));
      }

      function createParticle(randomY) {
        var roll = Math.random();
        var kind = roll < 0.62 ? 'ball' : (roll < 0.84 ? 'speck' : (roll < 0.9 ? 'dendrite' : (roll < 0.95 ? 'star' : 'hex')));
        var isTiny = kind === 'speck';
        var isBall = kind === 'ball';
        var size = isTiny
          ? (0.9 + Math.random() * 1.3)
          : (isBall ? (1.8 + Math.random() * 2.8) : (4.5 + Math.random() * 6.5));
        var speedY = isTiny
          ? (18 + Math.random() * 24)
          : (isBall ? (34 + Math.random() * 44) : (26 + Math.random() * 34));

        return {
          kind: kind,
          x: Math.random() * width,
          y: randomY ? Math.random() * height : (-size - Math.random() * 40),
          size: size,
          vy: speedY,
          vx: (Math.random() - 0.5) * 14,
          swayAmp: isTiny ? (8 + Math.random() * 12) : (14 + Math.random() * 26),
          swayFreq: 0.45 + Math.random() * 0.85,
          phase: Math.random() * Math.PI * 2,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 1.15,
          alpha: isTiny ? (0.24 + Math.random() * 0.24) : (0.4 + Math.random() * 0.3)
        };
      }

      function syncParticlePool() {
        var target = getTargetCount(width, height);
        while (particles.length < target) {
          particles.push(createParticle(true));
        }
        if (particles.length > target) {
          particles.length = target;
        }
      }

      function resizeCanvas() {
        resizeRaf = null;
        if (isCleaned || !ctx) return;
        width = window.innerWidth || document.documentElement.clientWidth || 1024;
        height = window.innerHeight || document.documentElement.clientHeight || 768;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        syncParticlePool();
        trackedHeader = findHeaderNav();
        attachHeaderObserver(trackedHeader);
        scheduleHeaderSync();
        if (reducedMotion) {
          drawFrame(0);
        }
      }

      function scheduleResize() {
        if (isCleaned || resizeRaf !== null) return;
        resizeRaf = window.requestAnimationFrame(resizeCanvas);
      }

      function drawDendrite(r) {
        ctx.beginPath();
        for (var i = 0; i < 6; i++) {
          ctx.rotate(Math.PI / 3);
          ctx.moveTo(0, 0);
          ctx.lineTo(0, -r);
          var b1 = r * 0.62;
          var b2 = r * 0.34;
          ctx.moveTo(0, -b1);
          ctx.lineTo(-r * 0.24, -b1 - r * 0.22);
          ctx.moveTo(0, -b1);
          ctx.lineTo(r * 0.24, -b1 - r * 0.22);
          ctx.moveTo(0, -b2);
          ctx.lineTo(-r * 0.16, -b2 - r * 0.16);
          ctx.moveTo(0, -b2);
          ctx.lineTo(r * 0.16, -b2 - r * 0.16);
        }
        ctx.stroke();
      }

      function drawStar(r) {
        ctx.beginPath();
        for (var i = 0; i < 6; i++) {
          ctx.rotate(Math.PI / 3);
          ctx.moveTo(0, 0);
          ctx.lineTo(0, -r);
          ctx.moveTo(0, -r * 0.55);
          ctx.lineTo(-r * 0.26, -r * 0.72);
          ctx.moveTo(0, -r * 0.55);
          ctx.lineTo(r * 0.26, -r * 0.72);
        }
        ctx.stroke();
      }

      function drawHex(r) {
        ctx.beginPath();
        for (var i = 0; i < 6; i++) {
          var a = (i * Math.PI) / 3;
          var px = Math.cos(a) * r * 0.62;
          var py = Math.sin(a) * r * 0.62;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        for (var j = 0; j < 6; j++) {
          var a2 = (j * Math.PI) / 3;
          ctx.moveTo(Math.cos(a2) * r * 0.62, Math.sin(a2) * r * 0.62);
          ctx.lineTo(Math.cos(a2) * r, Math.sin(a2) * r);
        }
        ctx.stroke();
      }

      function drawFrame(dt) {
        if (!ctx) return;
        drawHeaderSnow(dt);
        ctx.clearRect(0, 0, width, height);

        var tNow = performance.now() * 0.001;
        for (var i = 0; i < particles.length; i++) {
          var p = particles[i];
          if (dt > 0) {
            var sway = Math.sin(tNow * p.swayFreq + p.phase) * p.swayAmp;
            p.x += (p.vx + sway * 0.45) * dt;
            p.y += p.vy * dt;
            p.angle += p.spin * dt;

            if (p.y > height + p.size + 12) {
              if (p.temp) {
                particles.splice(i, 1);
                i--;
                continue;
              }
              particles[i] = createParticle(false);
              p = particles[i];
            } else if (p.x > width + 24) {
              p.x = -20;
            } else if (p.x < -24) {
              p.x = width + 20;
            }
          }

          ctx.globalAlpha = p.alpha;
          if (p.kind === 'speck') {
            ctx.fillStyle = '#d4e6f6';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.kind === 'ball') {
            var grad = ctx.createRadialGradient(p.x - p.size * 0.25, p.y - p.size * 0.25, 0.2, p.x, p.y, p.size * 1.45);
            grad.addColorStop(0, 'rgba(232,244,255,0.88)');
            grad.addColorStop(0.55, 'rgba(202,226,246,0.72)');
            grad.addColorStop(1, 'rgba(170,206,238,0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 1.45, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            ctx.strokeStyle = '#d6e7f7';
            ctx.lineWidth = Math.max(0.85, p.size * 0.13);
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            if (p.kind === 'dendrite') drawDendrite(p.size);
            else if (p.kind === 'star') drawStar(p.size);
            else drawHex(p.size);
            ctx.restore();
          }
        }

        if (sparkles.length > 0) {
          for (var s = sparkles.length - 1; s >= 0; s--) {
            var sp = sparkles[s];
            if (dt > 0) {
              sp.life += dt;
              if (sp.life >= sp.maxLife) {
                sparkles.splice(s, 1);
                continue;
              }
              sp.vy += sp.gravity * dt;
              sp.x += sp.vx * dt;
              sp.y += sp.vy * dt;
              sp.vx *= 0.96;
              sp.angle += sp.spin * dt;
            }
            var prog = sp.life / sp.maxLife;
            var fade = (1 - prog) * (1 - prog);
            ctx.globalAlpha = sp.alpha * fade;
            if (sp.kind === 'glint') {
              ctx.save();
              ctx.translate(sp.x, sp.y);
              ctx.rotate(sp.angle);
              var gr = sp.size * (0.9 + Math.sin(prog * Math.PI) * 0.45);
              ctx.fillStyle = '#dcebfa';
              ctx.beginPath();
              ctx.moveTo(0, -gr);
              ctx.quadraticCurveTo(gr * 0.18, -gr * 0.18, gr, 0);
              ctx.quadraticCurveTo(gr * 0.18, gr * 0.18, 0, gr);
              ctx.quadraticCurveTo(-gr * 0.18, gr * 0.18, -gr, 0);
              ctx.quadraticCurveTo(-gr * 0.18, -gr * 0.18, 0, -gr);
              ctx.closePath();
              ctx.fill();
              ctx.restore();
            } else {
              var sGrad = ctx.createRadialGradient(sp.x, sp.y, 0.1, sp.x, sp.y, sp.size * 1.4);
              sGrad.addColorStop(0, 'rgba(228,242,255,0.85)');
              sGrad.addColorStop(1, 'rgba(176,208,238,0)');
              ctx.fillStyle = sGrad;
              ctx.beginPath();
              ctx.arc(sp.x, sp.y, sp.size * 1.4, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        ctx.globalAlpha = 1;
      }

      var lastTs = 0;
      function loop(ts) {
        if (isCleaned || !root.isConnected) {
          cleanup();
          return;
        }
        if (document.hidden || reducedMotion) {
          rafId = null;
          return;
        }
        if (!lastTs) lastTs = ts;
        var dt = Math.min(0.05, Math.max(0, (ts - lastTs) * 0.001));
        lastTs = ts;
        drawFrame(dt);
        rafId = window.requestAnimationFrame(loop);
      }

      function startLoop() {
        if (isCleaned || reducedMotion || document.hidden || rafId !== null) return;
        lastTs = 0;
        rafId = window.requestAnimationFrame(loop);
      }

      function onVisibilityChange() {
        if (document.hidden) {
          if (rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
          }
        } else {
          scheduleHeaderSync();
          startLoop();
        }
      }

      function onMotionChange(e) {
        reducedMotion = !!e.matches;
        if (reducedMotion) {
          if (rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
          }
          drawFrame(0);
        } else {
          startLoop();
        }
      }

      var spotTimers = [];

      function spawnFallCrumbs(xStart, widthPx, yPx, count) {
        if (reducedMotion || document.hidden || !widthPx) return;
        var cap = Math.min(12, count);
        for (var c = 0; c < cap; c++) {
          if (particles.length >= 110) break;
          var size = 1.1 + Math.random() * 1.9;
          particles.push({
            kind: Math.random() < 0.7 ? 'ball' : 'speck',
            temp: true,
            x: xStart + Math.random() * widthPx,
            y: yPx + Math.random() * 3,
            size: size,
            vy: 64 + Math.random() * 68,
            vx: (Math.random() - 0.5) * 26,
            swayAmp: 6 + Math.random() * 9,
            swayFreq: 1.1 + Math.random() * 0.9,
            phase: Math.random() * Math.PI * 2,
            angle: 0,
            spin: 0,
            alpha: 0.4 + Math.random() * 0.24
          });
        }
      }

      function carveMeltSpot(meltGroup, gradId, localX, h, rxMin, rxMax, screenX, screenY, crumbCount, maxSpots, holdMs) {
        if (!meltGroup || isCleaned) return;
        var limit = maxSpots || 28;
        if (meltGroup.childNodes && meltGroup.childNodes.length >= limit) {
          meltGroup.removeChild(meltGroup.firstChild);
        }
        var rx = rxMin + Math.random() * (rxMax - rxMin);
        var ry = h * (1.28 + Math.random() * 0.32);
        var spot = svgEl('ellipse', {
          cx: localX.toFixed(1),
          cy: (h * 0.5).toFixed(1),
          rx: rx.toFixed(1),
          ry: ry.toFixed(1),
          fill: 'url(#' + gradId + ')',
          class: 'szfy-cs-melt-spot'
        }, meltGroup);

        spawnFallCrumbs(screenX - rx * 0.45, rx * 0.9, screenY, crumbCount);

        var t1 = window.setTimeout(function () {
          if (!isCleaned && spot.parentNode) {
            spot.classList.add('szfy-cs-regrow');
          }
          var t2 = window.setTimeout(function () {
            if (spot.parentNode) spot.parentNode.removeChild(spot);
          }, 2900);
          spotTimers.push(t2);
        }, holdMs || 3200);
        spotTimers.push(t1);
      }

      function spawnClickSparkle(cx, cy) {
        if (reducedMotion || document.hidden || isCleaned) return;
        if (typeof cx !== 'number' || typeof cy !== 'number') return;
        var count = 9;
        for (var i = 0; i < count; i++) {
          if (sparkles.length >= 60) break;
          var ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
          var isGlint = i % 3 === 0;
          var spd = isGlint ? (24 + Math.random() * 34) : (34 + Math.random() * 52);
          sparkles.push({
            kind: isGlint ? 'glint' : 'puff',
            x: cx + (Math.random() - 0.5) * 4,
            y: cy + (Math.random() - 0.5) * 4,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 16,
            gravity: isGlint ? 46 : 78,
            size: isGlint ? (3.4 + Math.random() * 2.8) : (1.6 + Math.random() * 2.2),
            angle: Math.random() * Math.PI,
            spin: (Math.random() - 0.5) * 2.4,
            alpha: isGlint ? 0.72 : 0.56,
            life: 0,
            maxLife: isGlint ? (0.58 + Math.random() * 0.34) : (0.48 + Math.random() * 0.32)
          });
        }
      }

      function onInteractiveSnow(e) {
        if (isCleaned || !e || !e.target) return;
        var cx = e.clientX;
        var cy = e.clientY;
        var now = Date.now();
        var isClick = e.type === 'click' || e.type === 'pointerdown';

        if (e.type === 'click') {
          spawnClickSparkle(cx, cy);
        }
        var tgt = e.target;
        if (isOwnNode(tgt) || typeof cx !== 'number' || typeof cy !== 'number') return;

        if (headerCanvas && headerSnow.classList.contains('szfy-cs-visible')) {
          try {
            var hr = headerSnow.getBoundingClientRect();
            if (cx >= hr.left - 8 && cx <= hr.right + 8 && Math.abs(cy - hr.top) <= (isClick ? 44 : 38)) {
              wipeHeaderSnow(cx - hr.left, cx, hr.top + 2, isClick ? 46 : 36, isClick);
            }
          } catch (err) {}
        }

        for (var i = 0; i < btnSnowPool.length; i++) {
          var slot = btnSnowPool[i];
          if (!slot.target || !slot.meltGroup) continue;
          if (slot.target === tgt || (slot.target.contains && slot.target.contains(tgt))) {
            try {
              var br = slot.el.getBoundingClientRect();
              if (isClick || Math.abs(cx - slot.lastMeltX) >= 12 || now - slot.lastMeltAt >= 160) {
                slot.lastMeltX = cx;
                slot.lastMeltAt = now;
                var localX = Math.max(0, Math.min(br.width, cx - br.left));
                carveMeltSpot(slot.meltGroup, slot.gradId, localX, slot.h, 16, 26, cx, br.top + 1, isClick ? 4 : 2, 24, 2800);
              }
            } catch (err) {}
            break;
          }
        }
      }

      function cleanup() {
        if (isCleaned) return;
        isCleaned = true;
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        if (resizeRaf !== null) {
          window.cancelAnimationFrame(resizeRaf);
          resizeRaf = null;
        }
        if (headerRaf !== null) {
          window.cancelAnimationFrame(headerRaf);
          headerRaf = null;
        }
        for (var st = 0; st < spotTimers.length; st++) {
          window.clearTimeout(spotTimers[st]);
        }
        spotTimers.length = 0;
        if (resizeObs) {
          try { resizeObs.disconnect(); } catch (e) {}
          resizeObs = null;
        }
        if (headerObs) {
          try { headerObs.disconnect(); } catch (e) {}
          headerObs = null;
        }
        window.removeEventListener('resize', scheduleResize);
        window.removeEventListener('scroll', scheduleHeaderSync);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        document.removeEventListener('pointermove', onInteractiveSnow);
        document.removeEventListener('pointerdown', onInteractiveSnow);
        document.removeEventListener('click', onInteractiveSnow);
        if (mq) {
          try {
            if (mq.removeEventListener) mq.removeEventListener('change', onMotionChange);
            else if (mq.removeListener) mq.removeListener(onMotionChange);
          } catch (e) {}
        }
        if (ctx) {
          try { ctx.clearRect(0, 0, canvas.width, canvas.height); } catch (e) {}
        }
        particles.length = 0;
        sparkles.length = 0;
        btnSnowPool.length = 0;
        if (bgCorners && bgCorners.parentNode) {
          bgCorners.parentNode.removeChild(bgCorners);
        }
        if (root && root.parentNode) {
          root.parentNode.removeChild(root);
        }
        if (window.szfyCrystalSnowfallCleanup === cleanup) {
          window.szfyCrystalSnowfallCleanup = null;
        }
      }

      window.szfyCrystalSnowfallCleanup = cleanup;

      window.addEventListener('resize', scheduleResize, { passive: true });
      window.addEventListener('scroll', scheduleHeaderSync, { passive: true });
      document.addEventListener('visibilitychange', onVisibilityChange);
      document.addEventListener('pointermove', onInteractiveSnow, { passive: true });
      document.addEventListener('pointerdown', onInteractiveSnow, { passive: true });
      document.addEventListener('click', onInteractiveSnow, { passive: true });
      if (mq) {
        try {
          if (mq.addEventListener) mq.addEventListener('change', onMotionChange);
          else if (mq.addListener) mq.addListener(onMotionChange);
        } catch (e) {}
      }

      resizeCanvas();
      syncHeaderSnow();
      if (reducedMotion) {
        drawFrame(0);
      } else {
        startLoop();
      }
    })();
  `
};

if (typeof window !== 'undefined' && window.SeazonifyController && typeof window.SeazonifyController.injectVisualEffect === 'function') {
  window.SeazonifyController.injectVisualEffect(crystalSnowfallEffect);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = crystalSnowfallEffect;
}
