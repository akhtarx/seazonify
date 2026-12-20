// Holiday Promo Banner Effect for Seazonify Controller
// Compatible with SeazonifyController.injectComboEffect()
// Usage: SeazonifyController.injectComboEffect(holidayPromoBannerEffect);

const holidayPromoBannerEffect = {
  name: "Holiday Promo Banner",
  description: "Festive announcement bar with animated holiday shimmer, coupon copy button, CTA, and header-safe push.",
  author: "Md Mim Akhtar",
  type: "combo",
  icon: "🏷️",
  thumbnail: "https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/effects/combo/thumbnails/holiday-promo-banner.webp",
  license: "https://seazonify.com/license",
  version: "1.0.2",
  created: "2026-12-18",
  category: "campaign",
  tags: ["campaign", "banner", "promo", "coupon", "holiday", "festive"],
  schema: [
    // Content
    { key: "text", label: "Headline", type: "text", group: "Content", default: "✨ Holiday Special — Enjoy 20% Off Sitewide!" },
    { key: "coupon", label: "Coupon Code", type: "text", group: "Content", default: "SEASON20", placeholder: "Optional" },
    { key: "ctaText", label: "Button Text", type: "text", group: "Content", default: "Shop Now" },
    { key: "ctaUrl", label: "Button Link", type: "url", group: "Content", default: "#pricing" },
    // Colors & Typography
    { key: "bgColor", label: "Background Color", type: "color", group: "Colors & Typography", default: "#0f172a" },
    { key: "textColor", label: "Text Color", type: "color", group: "Colors & Typography", default: "#f8fafc" },
    { key: "accentColor", label: "Button Color", type: "color", group: "Colors & Typography", default: "#7c3aed" },
    { key: "accentHoverColor", label: "Button Hover Color", type: "color", group: "Colors & Typography", default: "#6d28d9" },
    { key: "buttonTextColor", label: "Button Text Color", type: "color", group: "Colors & Typography", default: "#ffffff" },
    { key: "couponBgColor", label: "Coupon Background", type: "color", group: "Colors & Typography", default: "#1e293b" },
    { key: "couponHoverBgColor", label: "Coupon Hover Background", type: "color", group: "Colors & Typography", default: "#334155" },
    { key: "closeColor", label: "Close Button Color", type: "color", group: "Colors & Typography", default: "#cbd5e1" },
    {
      key: "fontFamily",
      label: "Font Family",
      type: "select",
      group: "Colors & Typography",
      options: [
        { label: "Inter (Clean Sans)", value: "'Inter', system-ui, sans-serif" },
        { label: "Plus Jakarta Sans", value: "'Plus Jakarta Sans', system-ui, sans-serif" },
        { label: "Editorial Serif", value: "Georgia, 'Times New Roman', serif" },
        { label: "Monospace", value: "ui-monospace, SFMono-Regular, monospace" },
      ],
      default: "'Inter', system-ui, sans-serif",
    },
    { key: "fontSize", label: "Font Size", type: "range", group: "Colors & Typography", min: 11, max: 18, step: 1, unit: "px", default: 13 },
    // Borders & Effects
    { key: "showBorder", label: "Show Bottom Border", type: "toggle", group: "Borders & Effects", default: true },
    { key: "borderColor", label: "Banner Border Color", type: "color", group: "Borders & Effects", default: "#334155" },
    { key: "borderWidth", label: "Banner Border Width", type: "range", group: "Borders & Effects", min: 0, max: 6, step: 1, unit: "px", default: 1 },
    { key: "showAccentStrip", label: "Show Bottom Accent Strip", type: "toggle", group: "Borders & Effects", default: true },
    { key: "couponBorderColor", label: "Coupon Border Color", type: "color", group: "Borders & Effects", default: "#64748b" },
    {
      key: "couponBorderStyle",
      label: "Coupon Border Style",
      type: "select",
      group: "Borders & Effects",
      options: [
        { label: "Dashed", value: "dashed" },
        { label: "Solid", value: "solid" },
        { label: "Dotted", value: "dotted" },
        { label: "None", value: "none" },
      ],
      default: "dashed",
    },
    { key: "buttonBorderColor", label: "Button Border Color", type: "color", group: "Borders & Effects", default: "#8b5cf6" },
    { key: "buttonBorderWidth", label: "Button Border Width", type: "range", group: "Borders & Effects", min: 0, max: 4, step: 1, unit: "px", default: 0 },
    { key: "showShimmer", label: "Enable Shimmer Animation", type: "toggle", group: "Borders & Effects", default: true },
    // Layout & Spacing
    { key: "pushPage", label: "Push site down (leave gap above header)", type: "toggle", group: "Layout & Spacing", default: true },
    { key: "pageGap", label: "Extra Gap Below Banner", type: "range", group: "Layout & Spacing", min: 0, max: 32, step: 2, unit: "px", default: 0 },
    { key: "showClose", label: "Allow Visitors to Dismiss", type: "toggle", group: "Layout & Spacing", default: true },
    {
      key: "dismissCooldown",
      label: "Re-show After Dismiss",
      type: "select",
      group: "Layout & Spacing",
      options: [
        { label: "This page only (re-show on reload)", value: "0" },
        { label: "Current browser session", value: "session" },
        { label: "24 hours", value: "24h" },
        { label: "7 days", value: "7d" },
        { label: "Never show again", value: "never" },
      ],
      default: "24h",
    },
    { key: "paddingY", label: "Bar Vertical Padding", type: "range", group: "Layout & Spacing", min: 4, max: 24, step: 1, unit: "px", default: 10 },
    { key: "paddingX", label: "Bar Horizontal Padding", type: "range", group: "Layout & Spacing", min: 8, max: 48, step: 2, unit: "px", default: 16 },
    { key: "gap", label: "Element Gap", type: "range", group: "Layout & Spacing", min: 4, max: 24, step: 1, unit: "px", default: 10 },
    { key: "marginTop", label: "Top Offset Margin", type: "range", group: "Layout & Spacing", min: 0, max: 24, step: 1, unit: "px", default: 0 },
    { key: "buttonRadius", label: "Button Corner Radius", type: "range", group: "Layout & Spacing", min: 0, max: 24, step: 1, unit: "px", default: 8 },
  ],
  defaultConfig: {
    text: "✨ Holiday Special — Enjoy 20% Off Sitewide!",
    coupon: "SEASON20",
    ctaText: "Shop Now",
    ctaUrl: "#pricing",
    bgColor: "#0f172a",
    textColor: "#f8fafc",
    accentColor: "#7c3aed",
    accentHoverColor: "#6d28d9",
    buttonTextColor: "#ffffff",
    couponBgColor: "#1e293b",
    couponHoverBgColor: "#334155",
    closeColor: "#cbd5e1",
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: 13,
    showBorder: true,
    borderColor: "#334155",
    borderWidth: 1,
    showAccentStrip: true,
    couponBorderColor: "#64748b",
    couponBorderStyle: "dashed",
    buttonBorderColor: "#8b5cf6",
    buttonBorderWidth: 0,
    showShimmer: true,
    pushPage: true,
    pageGap: 0,
    showClose: true,
    dismissCooldown: "24h",
    paddingY: 10,
    paddingX: 16,
    gap: 10,
    marginTop: 0,
    buttonRadius: 8,
  },
  css: `
    .szfy-promo-bar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 2147483640;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      border-bottom: 1px solid rgba(255, 255, 255, 0.14);
      line-height: 1.4;
      box-shadow: 0 6px 24px rgba(0, 0, 0, 0.28);
      box-sizing: border-box;
      overflow: hidden;
    }
    .szfy-promo-bar::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.08) 50%, transparent 100%);
      transform: translateX(-100%);
      animation: szfy-promo-shimmer 5s ease-in-out infinite;
      pointer-events: none;
    }
    .szfy-promo-bar.szfy-no-shimmer::before {
      display: none;
    }
    .szfy-promo-bar::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: var(--szfy-accent, #7c3aed);
      opacity: 0.85;
      pointer-events: none;
    }
    .szfy-promo-bar.szfy-no-accent-strip::after {
      display: none;
    }
    @keyframes szfy-promo-shimmer {
      0%, 55% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }
    .szfy-promo-text {
      position: relative;
      z-index: 1;
      font-weight: 500;
    }
    .szfy-promo-coupon {
      position: relative;
      z-index: 1;
      padding: 3px 9px;
      border-radius: 6px;
      border: 1px dashed var(--szfy-coupon-border, rgba(255, 255, 255, 0.38));
      background: var(--szfy-coupon-bg, rgba(255, 255, 255, 0.1));
      font-family: monospace;
      font-weight: 700;
      color: inherit;
      cursor: pointer;
      transition: transform 0.15s ease, background 0.15s ease, border-color 0.15s ease;
    }
    .szfy-promo-coupon:hover {
      transform: translateY(-1px);
      background: var(--szfy-coupon-hover-bg, rgba(255, 255, 255, 0.16));
    }
    .szfy-promo-cta {
      position: relative;
      z-index: 1;
      padding: 5px 13px;
      color: var(--szfy-btn-text, #ffffff);
      background: var(--szfy-accent, #7c3aed);
      font-weight: 600;
      text-decoration: none;
      font-size: 0.92em;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
      transition: background 0.15s ease, filter 0.15s ease, transform 0.15s ease;
    }
    .szfy-promo-cta:hover {
      background: var(--szfy-accent-hover, #6d28d9) !important;
      transform: translateY(-1px);
    }
    .szfy-promo-close {
      position: absolute;
      z-index: 2;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      background: transparent;
      border: none;
      color: inherit;
      opacity: 0.7;
      font-size: 18px;
      cursor: pointer;
      line-height: 1;
    }
    .szfy-promo-close:hover { opacity: 1; }
  `,
  html: `
    <div class="szfy-promo-bar" id="szfy-promo-bar">
      <span class="szfy-promo-text" id="szfy-promo-text"></span>
      <button type="button" class="szfy-promo-coupon" id="szfy-promo-coupon" data-szfy-track="copy" style="display:none"></button>
      <a class="szfy-promo-cta" id="szfy-promo-cta" data-szfy-track="click" style="display:none"></a>
      <button type="button" class="szfy-promo-close" id="szfy-promo-close" data-szfy-track="dismiss" data-szfy-label="Close Banner" aria-label="Close banner">&times;</button>
    </div>
  `,
  js: `
    (function () {
      const defaults = {
        text: "✨ Holiday Special — Enjoy 20% Off Sitewide!",
        coupon: "SEASON20",
        ctaText: "Shop Now",
        ctaUrl: "#pricing",
        bgColor: "#0f172a",
        textColor: "#f8fafc",
        accentColor: "#7c3aed",
        accentHoverColor: "#6d28d9",
        buttonTextColor: "#ffffff",
        couponBgColor: "#1e293b",
        couponHoverBgColor: "#334155",
        closeColor: "#cbd5e1",
        fontFamily: "'Inter', system-ui, sans-serif",
        fontSize: 13,
        showBorder: true,
        borderColor: "#334155",
        borderWidth: 1,
        showAccentStrip: true,
        couponBorderColor: "#64748b",
        couponBorderStyle: "dashed",
        buttonBorderColor: "#8b5cf6",
        buttonBorderWidth: 0,
        showShimmer: true,
        pushPage: true,
        pageGap: 0,
        showClose: true,
        dismissCooldown: "24h",
        paddingY: 10,
        paddingX: 16,
        gap: 10,
        marginTop: 0,
        buttonRadius: 8
      };
      const userCfg = (window.SeazonifyController && typeof window.SeazonifyController.getComboConfig === 'function')
        ? window.SeazonifyController.getComboConfig()
        : {};
      const cfg = Object.assign({}, defaults, userCfg);

      const comboRoot = (window.SeazonifyController && typeof window.SeazonifyController.getComboRoot === 'function')
        ? window.SeazonifyController.getComboRoot()
        : document;

      const bar = comboRoot.getElementById('szfy-promo-bar');
      const textEl = comboRoot.getElementById('szfy-promo-text');
      const couponEl = comboRoot.getElementById('szfy-promo-coupon');
      const ctaEl = comboRoot.getElementById('szfy-promo-cta');
      const closeEl = comboRoot.getElementById('szfy-promo-close');
      if (!bar || !textEl) return;

      const accent = cfg.accentColor || defaults.accentColor;
      const accentHover = cfg.accentHoverColor || defaults.accentHoverColor;
      bar.style.setProperty('--szfy-accent', accent);
      bar.style.setProperty('--szfy-accent-hover', accentHover);
      bar.style.setProperty('--szfy-btn-text', cfg.buttonTextColor || defaults.buttonTextColor);
      bar.style.setProperty('--szfy-coupon-bg', cfg.couponBgColor || defaults.couponBgColor);
      bar.style.setProperty('--szfy-coupon-hover-bg', cfg.couponHoverBgColor || defaults.couponHoverBgColor);
      bar.style.setProperty('--szfy-coupon-border', cfg.couponBorderColor || defaults.couponBorderColor);

      bar.style.background = cfg.bgColor || defaults.bgColor;
      bar.style.color = cfg.textColor || defaults.textColor;
      bar.style.fontFamily = cfg.fontFamily || defaults.fontFamily;
      bar.style.fontSize = (Number(cfg.fontSize) || defaults.fontSize) + 'px';
      bar.style.gap = (Number(cfg.gap) >= 0 ? Number(cfg.gap) : defaults.gap) + 'px';
      bar.style.top = (Number(cfg.marginTop) >= 0 ? Number(cfg.marginTop) : 0) + 'px';

      const borderW = (cfg.showBorder === false) ? 0 : (Number(cfg.borderWidth) >= 0 ? Number(cfg.borderWidth) : defaults.borderWidth);
      bar.style.borderBottom = borderW > 0 ? (borderW + 'px solid ' + (cfg.borderColor || defaults.borderColor)) : 'none';
      bar.classList.toggle('szfy-no-shimmer', cfg.showShimmer === false);
      bar.classList.toggle('szfy-no-accent-strip', cfg.showAccentStrip === false);

      const padY = Number(cfg.paddingY) >= 0 ? Number(cfg.paddingY) : defaults.paddingY;
      const padX = Number(cfg.paddingX) >= 0 ? Number(cfg.paddingX) : defaults.paddingX;
      bar.style.padding = padY + 'px ' + Math.max(padX, 36) + 'px ' + padY + 'px ' + padX + 'px';

      textEl.textContent = cfg.text || '';

      if (cfg.coupon && couponEl) {
        couponEl.style.display = '';
        couponEl.textContent = cfg.coupon;
        couponEl.setAttribute('data-szfy-label', cfg.coupon);
        const cStyle = cfg.couponBorderStyle || defaults.couponBorderStyle;
        couponEl.style.borderStyle = cStyle;
        couponEl.style.borderWidth = cStyle === 'none' ? '0px' : '1px';
        couponEl.style.borderColor = cfg.couponBorderColor || defaults.couponBorderColor;
        couponEl.onclick = function () {
          try { navigator.clipboard.writeText(cfg.coupon); } catch {}
          const old = couponEl.textContent;
          couponEl.textContent = 'Copied!';
          setTimeout(function () { couponEl.textContent = old; }, 1500);
        };
      }

      if (cfg.ctaText && cfg.ctaUrl && ctaEl) {
        ctaEl.style.display = '';
        ctaEl.textContent = cfg.ctaText;
        ctaEl.setAttribute('data-szfy-label', cfg.ctaText);
        ctaEl.href = cfg.ctaUrl;
        ctaEl.style.background = accent;
        ctaEl.style.color = cfg.buttonTextColor || defaults.buttonTextColor;
        ctaEl.style.borderRadius = (Number(cfg.buttonRadius) >= 0 ? Number(cfg.buttonRadius) : defaults.buttonRadius) + 'px';
        const btnBorderW = Number(cfg.buttonBorderWidth) >= 0 ? Number(cfg.buttonBorderWidth) : defaults.buttonBorderWidth;
        ctaEl.style.border = btnBorderW > 0 ? (btnBorderW + 'px solid ' + (cfg.buttonBorderColor || defaults.buttonBorderColor)) : 'none';
      }

      if (closeEl) {
        closeEl.style.color = cfg.closeColor || defaults.closeColor;
      }

      const prevBodyPaddingTop = document.body ? document.body.style.paddingTop : '';
      let baseBodyPaddingTop = null;
      const shiftedTopNodes = new Map();
      const postPreviewGap = function (gapPx) {
        try {
          if (window.parent && window.parent !== window) {
            window.parent.postMessage({ seazonifyComboGap: gapPx }, '*');
          }
        } catch {}
      };

      const restorePageGap = function () {
        if (document.body) {
          document.body.style.paddingTop = prevBodyPaddingTop;
        }
        baseBodyPaddingTop = null;
        shiftedTopNodes.forEach(function (saved, el) {
          if (el && el.style) el.style.top = saved.inlineTop;
        });
        shiftedTopNodes.clear();
        postPreviewGap(0);
      };

      const syncBodyGap = function () {
        if (cfg.pushPage !== false && bar.parentNode && document.body) {
          const rectH = bar.getBoundingClientRect().height;
          const barH = rectH > 0 ? Math.floor(rectH * 100) / 100 : (bar.offsetHeight || 0);
          if (!barH) return;
          const extraGap = Number(cfg.pageGap) >= 0 ? Number(cfg.pageGap) : defaults.pageGap;
          const totalGap = barH + (Number(cfg.marginTop) || 0) + extraGap;

          if (baseBodyPaddingTop === null) {
            const computedBodyPad = parseFloat(window.getComputedStyle(document.body).paddingTop);
            baseBodyPaddingTop = Number.isNaN(computedBodyPad) ? 0 : computedBodyPad;
          }
          document.body.style.paddingTop = (baseBodyPaddingTop + totalGap) + 'px';
          postPreviewGap(totalGap);

          try {
            const headerCandidates = document.querySelectorAll('header, nav, [data-sticky], .sticky, .fixed');
            for (let i = 0; i < headerCandidates.length; i++) {
              const el = headerCandidates[i];
              if (!el || el === bar || bar.contains(el) || el.id === 'szfy-combo' || (typeof el.className === 'string' && el.className.indexOf('szfy-') !== -1)) continue;
              const cs = window.getComputedStyle(el);
              if (cs.position === 'fixed' || cs.position === 'sticky') {
                if (!shiftedTopNodes.has(el)) {
                  const topVal = parseFloat(cs.top);
                  if (!Number.isNaN(topVal) && topVal <= 8) {
                    shiftedTopNodes.set(el, { inlineTop: el.style.top, baseTop: topVal });
                    el.style.top = (topVal + totalGap) + 'px';
                  }
                } else {
                  const saved = shiftedTopNodes.get(el);
                  el.style.top = ((saved ? saved.baseTop : 0) + totalGap) + 'px';
                }
              }
            }
          } catch {}
        }
      };

      let barResizeObserver = null;
      let domObserver = null;
      let domObserverTimer = null;

      if (cfg.pushPage !== false) {
        syncBodyGap();
        requestAnimationFrame(syncBodyGap);
        setTimeout(syncBodyGap, 150);
        setTimeout(syncBodyGap, 600);
        window.addEventListener('resize', syncBodyGap);
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', syncBodyGap);
        }
        if (document.readyState !== 'complete') {
          window.addEventListener('load', syncBodyGap);
        }
        if (typeof ResizeObserver !== 'undefined') {
          try {
            barResizeObserver = new ResizeObserver(syncBodyGap);
            barResizeObserver.observe(bar);
          } catch {}
        }
        if (typeof MutationObserver !== 'undefined' && document.body) {
          try {
            domObserver = new MutationObserver(syncBodyGap);
            domObserver.observe(document.body, { childList: true, subtree: true });
            domObserverTimer = setTimeout(function () {
              if (domObserver) {
                domObserver.disconnect();
                domObserver = null;
              }
            }, 4000);
          } catch {}
        }
      } else {
        postPreviewGap(0);
      }

      const cleanup = function () {
        window.removeEventListener('resize', syncBodyGap);
        document.removeEventListener('DOMContentLoaded', syncBodyGap);
        window.removeEventListener('load', syncBodyGap);
        if (barResizeObserver) {
          try { barResizeObserver.disconnect(); } catch {}
          barResizeObserver = null;
        }
        if (domObserver) {
          try { domObserver.disconnect(); } catch {}
          domObserver = null;
        }
        if (domObserverTimer) {
          clearTimeout(domObserverTimer);
          domObserverTimer = null;
        }
        restorePageGap();
        if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
      };

      if (closeEl) {
        if (cfg.showClose === false) {
          closeEl.style.display = 'none';
        } else {
          closeEl.onclick = function () {
            cleanup();
            if (window.SeazonifyController && typeof window.SeazonifyController.dismissComboEffect === 'function') {
              window.SeazonifyController.dismissComboEffect(cfg.dismissCooldown);
            }
          };
        }
      }

      window.szfyComboCleanup = cleanup;
    })();
  `,
};

// Auto-inject if SeazonifyController is available
if (typeof window !== 'undefined' && window.SeazonifyController && typeof window.SeazonifyController.injectComboEffect === 'function') {
  window.SeazonifyController.injectComboEffect(holidayPromoBannerEffect);
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = holidayPromoBannerEffect;
}
