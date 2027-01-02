// Grand Buffet Feast — "Stack the Buffet Tower" One-Tap Arcade & Reward Combo Effect
// Compatible with SeazonifyController.injectComboEffect()
// Built for National Buffet Day (January 2) & year-round restaurants, buffets, cafes & catering:
//  - Animated silver serving cloche launcher with lifting lid, rising aroma steam & rotating tip
//  - Unique ONE-TAP timing/stacking game: drop sliding dishes onto your overflowing buffet plate!
//  - Perfect-center streak chimes, smooth upward camera scroll, real buffet sway physics
//  - 3 configurable reward tiers (Bronze / Silver / Gold) with one-click copy promo code
//  - Configurable maxAttempts + attemptsResetHours with live reset countdown
//  - Bistro ivory, burgundy & burnished gold UI, local serif/sans fonts (ZERO cloud URLs)
//  - Shadow DOM isolation, Hide floating button checkbox, Web Audio API sounds, szfyComboCleanup()

const grandBuffetFeastEffect = {
  name: "Grand Buffet Feast",
  description: "Celebrate National Buffet Day (January 2) or boost restaurant orders year-round with an addictive one-tap 'Stack the Buffet Tower' mini-game. Drop sliding dishes squarely onto your plate, hit Perfect streaks, unlock tiered dining promo codes, and protect margins with configurable attempt limits.",
  author: "Md Mim Akhtar",
  type: "combo",
  icon: "🍽️",
  thumbnail: "https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/effects/combo/thumbnails/grand-buffet-feast.webp",
  license: "https://seazonify.com/license",
  version: "1.0.0",
  created: "2027-01-01",
  category: "campaign",
  tags: ["national buffet day", "buffet", "restaurant", "dining", "stacking game", "mini-game", "food", "coupon", "reward", "interactive", "combo", "campaign"],
  schema: [
    { key: "brandTitle", label: "Title", type: "text", group: "Content", default: "Grand Buffet Stack" },
    { key: "triggerText", label: "Launcher Tip Text", type: "text", group: "Content", default: "Stack & Win up to 20% Off" },
    { key: "bronzeCode", label: "Bronze Code", type: "text", group: "Rewards", default: "BUFFET5" },
    { key: "bronzeLabel", label: "Bronze Reward Label", type: "text", group: "Rewards", default: "5% OFF" },
    { key: "bronzeScore", label: "Bronze Dishes", type: "number", group: "Rewards", default: 5, min: 3, max: 20 },
    { key: "silverCode", label: "Silver Code", type: "text", group: "Rewards", default: "BUFFET10" },
    { key: "silverLabel", label: "Silver Reward Label", type: "text", group: "Rewards", default: "10% OFF" },
    { key: "silverScore", label: "Silver Dishes", type: "number", group: "Rewards", default: 9, min: 5, max: 30 },
    { key: "goldCode", label: "Gold Code", type: "text", group: "Rewards", default: "BUFFET20" },
    { key: "goldLabel", label: "Gold Reward Label", type: "text", group: "Rewards", default: "20% OFF" },
    { key: "goldScore", label: "Gold Dishes", type: "number", group: "Rewards", default: 14, min: 8, max: 40 },
    { key: "ctaText", label: "CTA Button Text", type: "text", group: "Rewards", default: "Book / Order Now" },
    { key: "ctaUrl", label: "CTA Link", type: "url", group: "Rewards", default: "#menu" },
    { key: "maxAttempts", label: "Max Attempts per User (0 = Unlimited)", type: "number", group: "Gameplay", default: 3, min: 0, max: 10 },
    { key: "attemptsResetHours", label: "Reset Tries After (hours, 0 = Never)", type: "number", group: "Gameplay", default: 24, min: 0, max: 720 },
    { key: "soundEnabled", label: "Enable Sounds", type: "toggle", group: "Gameplay", default: true },
    {
      key: "triggerPosition",
      label: "Launcher Position",
      type: "select",
      group: "Appearance",
      default: "bottom-right",
      options: [
        { label: "Bottom Right", value: "bottom-right" },
        { label: "Bottom Left", value: "bottom-left" }
      ]
    },
    { key: "accentColor", label: "Accent Color", type: "color", group: "Appearance", default: "#6e2230" }
  ],
  defaultConfig: {
    brandTitle: "Grand Buffet Stack",
    triggerText: "Stack & Win up to 20% Off",
    bronzeCode: "BUFFET5",
    bronzeLabel: "5% OFF",
    bronzeScore: 5,
    silverCode: "BUFFET10",
    silverLabel: "10% OFF",
    silverScore: 9,
    goldCode: "BUFFET20",
    goldLabel: "20% OFF",
    goldScore: 14,
    ctaText: "Book / Order Now",
    ctaUrl: "#menu",
    maxAttempts: 3,
    attemptsResetHours: 24,
    soundEnabled: true,
    triggerPosition: "bottom-right",
    accentColor: "#6e2230"
  },
  css: "#szfy-gbf-host { position: fixed; inset: 0; z-index: 2147483000; pointer-events: none; }",
  html: "",
  js: `
    (function () {
      if (typeof window === 'undefined' || typeof document === 'undefined') return;
      if (typeof window.szfyComboCleanup === 'function') {
        try { window.szfyComboCleanup(); } catch (e) {}
      }

      var rawCfg = (window.SeazonifyController && typeof window.SeazonifyController.getComboConfig === 'function')
        ? (window.SeazonifyController.getComboConfig() || {})
        : {};

      var cfg = {
        brandTitle: String(rawCfg.brandTitle || 'Grand Buffet Stack'),
        triggerText: String(rawCfg.triggerText || 'Stack & Win up to 20% Off'),
        bronzeCode: String(rawCfg.bronzeCode || 'BUFFET5'),
        bronzeLabel: String(rawCfg.bronzeLabel || '5% OFF'),
        bronzeScore: Math.max(3, Math.min(20, Number(rawCfg.bronzeScore) || 5)),
        silverCode: String(rawCfg.silverCode || 'BUFFET10'),
        silverLabel: String(rawCfg.silverLabel || '10% OFF'),
        silverScore: Math.max(5, Math.min(30, Number(rawCfg.silverScore) || 9)),
        goldCode: String(rawCfg.goldCode || 'BUFFET20'),
        goldLabel: String(rawCfg.goldLabel || '20% OFF'),
        goldScore: Math.max(8, Math.min(40, Number(rawCfg.goldScore) || 14)),
        ctaText: String(rawCfg.ctaText || 'Book / Order Now'),
        ctaUrl: String(rawCfg.ctaUrl || '#menu'),
        maxAttempts: rawCfg.maxAttempts === undefined || rawCfg.maxAttempts === null || rawCfg.maxAttempts === '' ? 3 : Math.max(0, Math.min(10, Number(rawCfg.maxAttempts) || 0)),
        attemptsResetHours: rawCfg.attemptsResetHours === undefined || rawCfg.attemptsResetHours === null || rawCfg.attemptsResetHours === '' ? 24 : Math.max(0, Math.min(720, Number(rawCfg.attemptsResetHours) || 0)),
        soundEnabled: rawCfg.soundEnabled !== false,
        triggerPosition: rawCfg.triggerPosition === 'bottom-left' ? 'bottom-left' : 'bottom-right',
        accentColor: /^#[0-9a-f]{3,8}$/i.test(String(rawCfg.accentColor || '')) ? String(rawCfg.accentColor) : '#6e2230'
      };

      var DISPLAY_FONT = '"Palatino Linotype", "Book Antiqua", Palatino, "Didot", Georgia, serif';
      var UI_FONT = '"Avenir Next", "Segoe UI", "Helvetica Neue", ui-sans-serif, system-ui, sans-serif';

      function escapeHtml(s) {
        return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
      }
      function escapeAttr(s) {
        var url = String(s || '#').trim();
        if (/^(javascript|vbscript|data):/i.test(url)) return '#';
        return escapeHtml(url);
      }

      var DISHES = [
        { name: 'Herb Focaccia',   top: '#d9a466', side: '#a66d34', garnish: '#5a8f49' },
        { name: 'Truffle Pasta',   top: '#f2dfb8', side: '#c9a66b', garnish: '#7a5a3a' },
        { name: 'Sushi Tray',      top: '#f7f3eb', side: '#2f3d36', garnish: '#e8745a' },
        { name: 'Wood-Fired Pizza',top: '#e8b45a', side: '#b84232', garnish: '#4f8f47' },
        { name: 'Smoky BBQ Ribs',  top: '#7d3a2c', side: '#4a1e16', garnish: '#f2c16b' },
        { name: 'Saffron Biryani', top: '#f0c45c', side: '#c98828', garnish: '#6aa356' },
        { name: 'Berry Tart',      top: '#f5b8c6', side: '#b84965', garnish: '#fffaf2' },
        { name: 'Garlic Naan',     top: '#eed4a8', side: '#b88c52', garnish: '#4a7a3e' }
      ];

      var host = document.createElement('div');
      host.id = 'szfy-gbf-host';
      host.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483000;contain:layout style;';
      document.body.appendChild(host);
      var shadow = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;

      var posStyle = cfg.triggerPosition === 'bottom-left' ? 'left:18px;' : 'right:18px;';

      shadow.innerHTML =
        '<style>' +
        ':host, * { box-sizing: border-box; font-family: ' + UI_FONT + '; }' +

        /* Animated serving cloche launcher */
        '.launcher {' +
          'position: fixed; bottom: 18px; ' + posStyle +
          'pointer-events: auto; cursor: pointer; background: none; border: none; padding: 0;' +
          'display: inline-flex; align-items: center; gap: 8px;' +
          (cfg.triggerPosition === 'bottom-left' ? 'flex-direction: row-reverse;' : 'flex-direction: row;') +
          'z-index: 10;' +
        '}' +
        '.launcher-tip {' +
          'padding: 7px 14px; border-radius: 999px;' +
          'background: #fcf8f2; color: #311d1f;' +
          'border: 1px solid rgba(200, 154, 74, 0.52);' +
          'box-shadow: 0 8px 22px rgba(49, 29, 31, 0.16), inset 0 1px 0 #fff;' +
          'font-size: 11.5px; font-weight: 700; white-space: nowrap;' +
          'opacity: 0; transform: translateX(' + (cfg.triggerPosition === 'bottom-left' ? '-8px' : '8px') + ') scale(0.94);' +
          'transition: opacity 0.35s ease, transform 0.35s cubic-bezier(0.22,1,0.36,1);' +
          'pointer-events: none;' +
        '}' +
        '.launcher.show-tip .launcher-tip, .launcher:hover .launcher-tip { opacity: 1; transform: translateX(0) scale(1); }' +
        '.cloche-btn {' +
          'width: 62px; height: 54px; display: flex; align-items: center; justify-content: center;' +
          'filter: drop-shadow(0 8px 14px rgba(49, 29, 31, 0.24));' +
          'transform-origin: center bottom;' +
        '}' +
        '.cloche-dome { transform-origin: 32px 36px; animation: szfyDomeLift 4.2s ease-in-out infinite; }' +
        '.launcher:hover .cloche-dome { animation: szfyDomePeek 0.55s ease-in-out infinite alternate; }' +
        '.cloche-steam { opacity: 0; animation: szfyAroma 4.2s ease-out infinite; }' +
        '@keyframes szfyDomeLift {' +
          '0%, 64%, 100% { transform: translateY(0) rotate(0deg); }' +
          '72% { transform: translateY(-7px) rotate(-6deg); }' +
          '82% { transform: translateY(-1px) rotate(2deg); }' +
          '90% { transform: translateY(-3px) rotate(-2deg); }' +
        '}' +
        '@keyframes szfyDomePeek {' +
          'from { transform: translateY(-2px) rotate(-3deg); }' +
          'to   { transform: translateY(-7px) rotate(3deg); }' +
        '}' +
        '@keyframes szfyAroma {' +
          '0%, 66% { opacity: 0; transform: translateY(0); }' +
          '76% { opacity: 0.9; transform: translateY(-6px); }' +
          '96%, 100% { opacity: 0; transform: translateY(-14px); }' +
        '}' +

        /* Bistro modal */
        '.backdrop {' +
          'position: fixed; inset: 0; pointer-events: none; opacity: 0;' +
          'background: rgba(34, 18, 22, 0.46);' +
          'display: flex; align-items: center; justify-content: center; padding: 14px;' +
          'transition: opacity 0.25s ease; z-index: 20;' +
        '}' +
        '.backdrop.is-open { opacity: 1; pointer-events: auto; }' +
        '.modal {' +
          'position: relative; width: min(100%, 400px); max-height: calc(100vh - 20px);' +
          'border-radius: 22px; overflow: hidden;' +
          'background: linear-gradient(180deg, #fffdf9 0%, #f7efe2 100%);' +
          'border: 1.5px solid rgba(200, 154, 74, 0.52);' +
          'box-shadow: 0 34px 86px rgba(28, 12, 16, 0.36), inset 0 0 0 1px rgba(200, 154, 74, 0.2), inset 0 1px 0 #fff;' +
          'color: #2e1b1f; display: flex; flex-direction: column;' +
          'transform: translateY(10px) scale(0.98);' +
          'transition: transform 0.26s cubic-bezier(0.22,1,0.36,1);' +
        '}' +
        '.backdrop.is-open .modal { transform: translateY(0) scale(1); }' +

        '.topbar {' +
          'display: flex; align-items: center; justify-content: space-between; gap: 10px;' +
          'padding: 10px 14px 9px; background: #fffdf9;' +
          'border-bottom: 1px solid rgba(200, 154, 74, 0.22);' +
        '}' +
        '.brand { flex: 1; display: flex; flex-direction: column; gap: 5px; min-width: 0; }' +
        '.brand-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }' +
        '.brand-name { font-family: ' + DISPLAY_FONT + '; font-size: 16.5px; font-weight: 700; font-style: italic; color: #2e1b1f; white-space: nowrap; }' +
        '.brand-goal { font-size: 11px; font-weight: 700; color: #8c632c; font-variant-numeric: tabular-nums; white-space: nowrap; }' +
        '.progress-track { height: 5px; border-radius: 999px; background: #efe2d0; overflow: hidden; }' +
        '.progress-fill { height: 100%; width: 0%; border-radius: 999px; background: linear-gradient(90deg, ' + cfg.accentColor + ', #c89a4a); transition: width 0.22s ease; }' +
        '.actions { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }' +
        '.icon-btn {' +
          'width: 30px; height: 30px; border-radius: 999px; border: 1px solid rgba(200,154,74,0.32);' +
          'background: #fcf7f0; color: #542d35; cursor: pointer; font-size: 12px;' +
          'display: inline-flex; align-items: center; justify-content: center;' +
        '}' +
        '.icon-btn:hover { background: #f0e2ce; }' +

        '.stage {' +
          'position: relative; width: 100%; height: 390px; max-height: 60vh;' +
          'touch-action: manipulation; cursor: pointer; overflow: hidden; user-select: none;' +
          'background: linear-gradient(180deg, #f9f0e4 0%, #f3e6d4 82%, #e6d4be 100%);' +
        '}' +
        'canvas { display: block; width: 100%; height: 100%; }' +
        '.tap-hint {' +
          'position: absolute; bottom: 14px; left: 50%; transform: translateX(-50%);' +
          'padding: 5px 12px; border-radius: 999px; pointer-events: none;' +
          'background: rgba(255,253,249,0.88); border: 1px solid rgba(200,154,74,0.32);' +
          'font-size: 10.5px; font-weight: 700; color: #5e383c; white-space: nowrap;' +
        '}' +
        '.pill-top {' +
          'position: absolute; top: 14px; left: 14px; right: 14px;' +
          'display: flex; align-items: center; justify-content: space-between;' +
          'pointer-events: none; z-index: 4;' +
        '}' +
        '.pill {' +
          'padding: 5px 11px; border-radius: 999px;' +
          'background: rgba(255,253,249,0.92); border: 1px solid rgba(200,154,74,0.32);' +
          'font-size: 11px; font-weight: 700; color: #2e1b1f; font-variant-numeric: tabular-nums;' +
          'box-shadow: 0 4px 10px rgba(46,27,31,0.08);' +
        '}' +

        '.overlay {' +
          'position: absolute; inset: 0; z-index: 6; cursor: default;' +
          'display: flex; flex-direction: column; align-items: center; justify-content: center;' +
          'text-align: center; padding: 18px 20px; gap: 8px;' +
          'background: rgba(253, 250, 245, 0.96);' +
        '}' +
        '.overlay.is-hidden { display: none; }' +
        '.kicker { font-size: 9.5px; font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase; color: #a4762a; }' +
        '.title { font-family: ' + DISPLAY_FONT + '; font-size: 23px; font-weight: 700; font-style: italic; color: #2e1b1f; margin: 0; line-height: 1.15; }' +
        '.sub { font-size: 11.5px; color: #6a4a4c; margin: 0; max-width: 240px; line-height: 1.4; }' +
        '.tiers { display: flex; flex-wrap: wrap; justify-content: center; gap: 5px; margin: 2px 0 4px; }' +
        '.tier { font-size: 10px; font-weight: 700; color: #4e3135; padding: 4px 9px; border-radius: 999px; background: #fffdf9; border: 1px solid rgba(200,154,74,0.38); box-shadow: 0 2px 6px rgba(46,27,31,0.05); }' +
        '.tier:nth-child(1) { background: linear-gradient(180deg, #fffaf4, #f4e4d0); border-color: #c99764; }' +
        '.tier:nth-child(2) { background: linear-gradient(180deg, #ffffff, #eceef0); border-color: #b5bcc4; }' +
        '.tier:nth-child(3) { background: linear-gradient(180deg, #fff9e6, #f7e1a0); border-color: #c89a28; }' +
        '.tap-hint.is-faded { opacity: 0; transition: opacity 0.45s ease; }' +
        '.btn-primary { padding: 12px 30px; border-radius: 999px; border: none; background: ' + cfg.accentColor + '; color: #fffaf4; font-size: 13px; font-weight: 700; text-decoration: none; cursor: pointer; box-shadow: 0 10px 24px rgba(110,34,48,0.22); }' +
        '.btn-primary:hover { filter: brightness(1.08); }' +
        '.btn-ghost { padding: 9px 18px; border-radius: 999px; border: 1px solid rgba(200,154,74,0.45); background: #fffdf9; color: #4e3135; font-size: 12px; font-weight: 700; cursor: pointer; }' +
        '.coupon { display: inline-flex; align-items: center; gap: 10px; padding: 9px 12px 9px 16px; border-radius: 13px; background: #fffdf9; border: 1.5px dashed #c89a4a; }' +
        '.code { font-family: ' + DISPLAY_FONT + '; font-size: 20px; font-weight: 700; letter-spacing: 0.12em; color: #2e1b1f; }' +
        '.copy-btn { padding: 6px 12px; border-radius: 8px; border: none; background: ' + cfg.accentColor + '; color: #fff; font-size: 11px; font-weight: 700; cursor: pointer; }' +
        '.meta { font-size: 11px; font-weight: 600; color: #8c632c; }' +

        '.modal-foot {' +
          'display: flex; align-items: center; justify-content: center;' +
          'padding: 6px 12px; background: #fffdf9; border-top: 1px solid rgba(200,154,74,0.18);' +
        '}' +
        '.hide-opt { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; color: #7a5850; cursor: pointer; user-select: none; }' +
        '.hide-opt input { accent-color: ' + cfg.accentColor + '; cursor: pointer; margin: 0; }' +
        'button:focus-visible, a:focus-visible, input:focus-visible { outline: 2px solid ' + cfg.accentColor + '; outline-offset: 2px; }' +
        '@media (prefers-reduced-motion: reduce) {' +
          '.cloche-dome, .cloche-steam { animation: none; }' +
          '.modal, .backdrop, .launcher-tip, .progress-fill { transition: none; }' +
        '}' +
        '@media (max-width: 480px) {' +
          '.launcher { bottom: 12px; ' + (cfg.triggerPosition === 'bottom-left' ? 'left:12px;' : 'right:12px;') + ' }' +
          '.stage { height: 370px; }' +
        '}' +
        '</style>' +

        '<button type="button" class="launcher" id="gbf-launch" aria-label="' + escapeHtml(cfg.brandTitle) + '">' +
          '<span class="launcher-tip">' + escapeHtml(cfg.triggerText) + '</span>' +
          '<span class="cloche-btn">' +
            '<svg viewBox="0 0 64 56" width="60" height="52" fill="none" xmlns="http://www.w3.org/2000/svg">' +
              '<path class="cloche-steam" d="M24 14C22 10 26 8 24 4" stroke="#d9b06e" stroke-width="1.8" stroke-linecap="round"/>' +
              '<path class="cloche-steam" d="M32 12C30 8 34 6 32 2" stroke="#d9b06e" stroke-width="1.8" stroke-linecap="round" style="animation-delay:0.2s"/>' +
              '<path class="cloche-steam" d="M40 14C38 10 42 8 40 4" stroke="#d9b06e" stroke-width="1.8" stroke-linecap="round" style="animation-delay:0.4s"/>' +
              '<g class="cloche-dome">' +
                '<circle cx="32" cy="17" r="3.4" fill="#c89a4a" stroke="#6e4b19" stroke-width="1.3"/>' +
                '<path d="M12 37C12 24 21 19 32 19C43 19 52 24 52 37Z" fill="url(#gbfSilver)" stroke="#6c6660" stroke-width="1.6"/>' +
                '<path d="M19 31C21 25 25 23 30 22" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.85"/>' +
              '</g>' +
              '<defs><linearGradient id="gbfSilver" x1="12" y1="19" x2="52" y2="37" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#f7f4f0"/><stop offset="55%" stop-color="#d2cbc3"/><stop offset="100%" stop-color="#9e968e"/></linearGradient></defs>' +
              '<rect x="8" y="37" width="48" height="6" rx="3" fill="' + cfg.accentColor + '" stroke="#3c131b" stroke-width="1.4"/>' +
              '<rect x="13" y="43" width="38" height="3.2" rx="1.6" fill="#c89a4a"/>' +
            '</svg>' +
          '</span>' +
        '</button>' +

        '<div class="backdrop" id="gbf-backdrop">' +
          '<div class="modal" role="dialog" aria-label="' + escapeHtml(cfg.brandTitle) + '">' +
            '<div class="topbar">' +
              '<div class="brand">' +
                '<div class="brand-row">' +
                  '<span class="brand-name">' + escapeHtml(cfg.brandTitle) + '</span>' +
                  '<span class="brand-goal"><span id="gbf-count">0</span> / ' + cfg.goldScore + '</span>' +
                '</div>' +
                '<div class="progress-track"><div class="progress-fill" id="gbf-prog"></div></div>' +
              '</div>' +
              '<div class="actions">' +
                '<button type="button" class="icon-btn" id="gbf-mute" title="Sound">' + (cfg.soundEnabled ? '🔊' : '🔇') + '</button>' +
                '<button type="button" class="icon-btn" id="gbf-close" title="Close" data-szfy-track="dismiss" data-szfy-label="modal_close">✕</button>' +
              '</div>' +
            '</div>' +

            '<div class="stage" id="gbf-stage">' +
              '<div class="pill-top">' +
                '<span class="pill" id="gbf-dish-pill">Ready</span>' +
                '<span class="pill" id="gbf-streak-pill">Streak 0</span>' +
              '</div>' +
              '<canvas id="gbf-canvas"></canvas>' +
              '<div class="tap-hint" id="gbf-hint">Tap or press Space to drop</div>' +

              '<div class="overlay" id="gbf-start">' +
                '<svg viewBox="0 0 96 76" width="84" height="66" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                  '<ellipse cx="48" cy="64" rx="38" ry="8" fill="#dfd0bd"/>' +
                  '<rect x="18" y="48" width="60" height="10" rx="5" fill="#e8b45a" stroke="#7a4c1d" stroke-width="1.6"/>' +
                  '<rect x="24" y="38" width="48" height="10" rx="5" fill="#7d3a2c" stroke="#421c15" stroke-width="1.6"/>' +
                  '<rect x="29" y="28" width="38" height="10" rx="5" fill="#f0c45c" stroke="#7a5410" stroke-width="1.6"/>' +
                  '<path d="M24 26C24 14 35 10 48 10C61 10 72 14 72 26Z" fill="#d8d1c8" stroke="#6c6660" stroke-width="1.5"/>' +
                  '<circle cx="48" cy="8" r="3" fill="#c89a4a"/>' +
                '</svg>' +
                '<div class="kicker">Jan 2 · National Buffet Day</div>' +
                '<h3 class="title">Stack Higher, Save More</h3>' +
                '<div class="tiers">' +
                  '<span class="tier">🥉 ' + cfg.bronzeScore + '+ · ' + escapeHtml(cfg.bronzeLabel) + '</span>' +
                  '<span class="tier">🥈 ' + cfg.silverScore + '+ · ' + escapeHtml(cfg.silverLabel) + '</span>' +
                  '<span class="tier">🥇 ' + cfg.goldScore + '+ · ' + escapeHtml(cfg.goldLabel) + '</span>' +
                '</div>' +
                '<button type="button" class="btn-primary" id="gbf-play">Play</button>' +
                '<div class="meta" id="gbf-tries"></div>' +
              '</div>' +

              '<div class="overlay is-hidden" id="gbf-end">' +
                '<div class="kicker" id="gbf-end-kicker">Complete</div>' +
                '<h3 class="title" id="gbf-end-title">Tower Fell</h3>' +
                '<p class="sub" id="gbf-end-sub"></p>' +
                '<div class="coupon" id="gbf-coupon" style="display:none;">' +
                  '<span class="code" id="gbf-code"></span>' +
                  '<button type="button" class="copy-btn" id="gbf-copy" data-szfy-track="copy" data-szfy-label="coupon_code">Copy</button>' +
                '</div>' +
                '<div class="meta" id="gbf-best"></div>' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:4px;">' +
                  '<a class="btn-primary" id="gbf-cta" href="' + escapeAttr(cfg.ctaUrl) + '" data-szfy-track="click" data-szfy-label="cta_button" style="display:none;">' + escapeHtml(cfg.ctaText) + '</a>' +
                  '<button type="button" class="btn-ghost" id="gbf-retry">Play Again</button>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="modal-foot">' +
              '<label class="hide-opt"><input type="checkbox" id="gbf-hide-btn" /> Hide floating button</label>' +
            '</div>' +
          '</div>' +
        '</div>';

      var launcher = shadow.getElementById('gbf-launch');
      var backdrop = shadow.getElementById('gbf-backdrop');
      var stage = shadow.getElementById('gbf-stage');
      var canvas = shadow.getElementById('gbf-canvas');
      var ctx = canvas.getContext('2d');
      var startOv = shadow.getElementById('gbf-start');
      var endOv = shadow.getElementById('gbf-end');
      var endKicker = shadow.getElementById('gbf-end-kicker');
      var endTitle = shadow.getElementById('gbf-end-title');
      var endSub = shadow.getElementById('gbf-end-sub');
      var couponEl = shadow.getElementById('gbf-coupon');
      var codeEl = shadow.getElementById('gbf-code');
      var bestEl = shadow.getElementById('gbf-best');
      var triesEl = shadow.getElementById('gbf-tries');
      var countEl = shadow.getElementById('gbf-count');
      var progEl = shadow.getElementById('gbf-prog');
      var dishPill = shadow.getElementById('gbf-dish-pill');
      var streakPill = shadow.getElementById('gbf-streak-pill');
      var hintEl = shadow.getElementById('gbf-hint');
      var playBtn = shadow.getElementById('gbf-play');
      var retryBtn = shadow.getElementById('gbf-retry');
      var copyBtn = shadow.getElementById('gbf-copy');
      var ctaEl = shadow.getElementById('gbf-cta');
      var muteBtn = shadow.getElementById('gbf-mute');
      var closeBtn = shadow.getElementById('gbf-close');
      var hideChk = shadow.getElementById('gbf-hide-btn');

      var BEST_KEY = 'szfy_gbf_best';
      var ATTEMPTS_KEY = 'szfy_gbf_attempts_state';
      var HIDE_KEY = 'szfy_gbf_hide_launcher';
      var soundOn = cfg.soundEnabled;
      var audioCtx = null;
      var unlockedCode = cfg.bronzeCode;

      function track(eventType, meta) {
        try {
          if (window.SeazonifyController && typeof window.SeazonifyController.trackCampaignEvent === 'function') {
            var details = Object.assign({ campaignName: cfg.brandTitle || 'Grand Buffet Feast' }, meta || {});
            if (!details.label) details.label = details.prize || details.code || details.url || '';
            window.SeazonifyController.trackCampaignEvent(eventType, details);
          }
        } catch (e) {}
      }

      function applyHide() {
        var h = false;
        try { h = localStorage.getItem(HIDE_KEY) === '1'; } catch (e) {}
        if (hideChk) hideChk.checked = h;
        if (launcher) launcher.style.display = h ? 'none' : '';
      }
      applyHide();

      function getAc() {
        if (!soundOn) return null;
        if (audioCtx) { if (audioCtx.state === 'suspended') audioCtx.resume().catch(function(){}); return audioCtx; }
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        try { audioCtx = new AC(); } catch (e) { return null; }
        return audioCtx;
      }
      function playTone(freqs, dur, type) {
        var ac = getAc();
        if (!ac || ac.state !== 'running') return;
        var now = ac.currentTime;
        freqs.forEach(function (f, i) {
          try {
            var osc = ac.createOscillator();
            var g = ac.createGain();
            osc.type = type || 'sine';
            osc.frequency.setValueAtTime(f, now + i * 0.055);
            g.gain.setValueAtTime(0.0001, now + i * 0.055);
            g.gain.linearRampToValueAtTime(0.025, now + i * 0.055 + 0.012);
            g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + dur);
            osc.connect(g); g.connect(ac.destination);
            osc.start(now + i * 0.055); osc.stop(now + i * 0.055 + dur + 0.02);
          } catch (e) {}
        });
      }

      function getAttemptState() {
        var now = Date.now();
        var resetMs = cfg.attemptsResetHours > 0 ? cfg.attemptsResetHours * 3600000 : 0;
        var st = { used: 0, resetAt: resetMs ? now + resetMs : 0 };
        try {
          var raw = localStorage.getItem(ATTEMPTS_KEY);
          if (raw) {
            var p = JSON.parse(raw);
            if (p && typeof p.used === 'number') {
              st.used = Math.max(0, p.used);
              st.resetAt = typeof p.resetAt === 'number' ? p.resetAt : 0;
            }
          }
        } catch (e) {}
        if (resetMs > 0 && st.resetAt > 0 && now >= st.resetAt) {
          st = { used: 0, resetAt: now + resetMs };
          try { localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(st)); } catch (e) {}
        }
        return st;
      }
      function incAttempt() {
        var st = getAttemptState();
        var resetMs = cfg.attemptsResetHours > 0 ? cfg.attemptsResetHours * 3600000 : 0;
        st.used += 1;
        if (resetMs > 0 && !st.resetAt) st.resetAt = Date.now() + resetMs;
        try { localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(st)); } catch (e) {}
      }
      function attemptsLeft() {
        if (!cfg.maxAttempts) return Infinity;
        return Math.max(0, cfg.maxAttempts - getAttemptState().used);
      }
      function formatReset() {
        if (!cfg.attemptsResetHours) return 'No tries left';
        var rem = Math.max(0, (getAttemptState().resetAt || 0) - Date.now());
        if (!rem) return 'Resets soon';
        var mins = Math.ceil(rem / 60000);
        if (mins < 60) return 'Resets in ' + mins + 'm';
        var hrs = Math.floor(mins / 60);
        var rm = mins % 60;
        return 'Resets in ' + hrs + 'h' + (rm ? (' ' + rm + 'm') : '');
      }
      function getBest() {
        try { return Math.max(0, parseInt(localStorage.getItem(BEST_KEY) || '0', 10) || 0); } catch (e) { return 0; }
      }
      function getTier(s) {
        if (s >= cfg.goldScore) return { name: 'Gold Tier 🥇', label: cfg.goldLabel, code: cfg.goldCode, next: null };
        if (s >= cfg.silverScore) return { name: 'Silver Tier 🥈', label: cfg.silverLabel, code: cfg.silverCode, next: cfg.goldScore + ' dishes for ' + cfg.goldLabel };
        if (s >= cfg.bronzeScore) return { name: 'Bronze Tier 🥉', label: cfg.bronzeLabel, code: cfg.bronzeCode, next: cfg.silverScore + ' dishes for ' + cfg.silverLabel };
        return null;
      }
      function syncTriesUI() {
        var left = attemptsLeft();
        if (triesEl) triesEl.textContent = left === Infinity ? '' : (left > 0 ? (left + (left === 1 ? ' try left' : ' tries left')) : formatReset());
        playBtn.disabled = left <= 0;
        playBtn.style.opacity = left <= 0 ? '0.5' : '';
        retryBtn.style.display = left <= 0 ? 'none' : 'inline-flex';
      }

      // Stack Tower game state
      var W = 380, H = 420, dpr = 1;
      function resizeCanvas() {
        var r = stage.getBoundingClientRect();
        W = Math.max(260, Math.floor(r.width || 380));
        H = Math.max(260, Math.floor(r.height || 420));
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.floor(W * dpr);
        canvas.height = Math.floor(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      var DISH_H = 22;
      var stack = [];
      var activeDish = null;
      var falling = [];
      var sparks = [];
      var floats = [];
      var running = false;
      var rafId = null;
      var endRoundTimer = null;
      var lastTs = 0;
      var count = 0;
      var perfectStreak = 0;
      var camY = 0;
      var targetCamY = 0;
      var swayT = 0;
      var swayAmp = 0;

      function syncHud() {
        countEl.textContent = String(count);
        progEl.style.width = Math.min(100, Math.round((count / cfg.goldScore) * 100)) + '%';
        streakPill.textContent = 'Streak ' + perfectStreak;
        if (activeDish) dishPill.textContent = activeDish.dish.name + (activeDish.gold ? ' ★' : '');
      }

      function spawnNext() {
        var top = stack[stack.length - 1];
        var isGold = count > 0 && Math.random() < 0.14;
        var dish = isGold ? { name: 'Chef Gold Roast', top: '#f5cb52', side: '#9e6f14', garnish: '#fff8c4' } : DISHES[count % DISHES.length];
        var speed = Math.min(340, 148 + count * 17);
        var fromLeft = count % 2 === 0;
        var w = Math.max(46, Math.min(150, top.w));
        activeDish = {
          x: fromLeft ? -w * 0.5 : W + w * 0.5,
          y: top.y - DISH_H - 18,
          w: w,
          vx: (fromLeft ? 1 : -1) * speed,
          dish: dish,
          gold: isGold
        };
        syncHud();
      }

      function spawnSparks(x, y, col, n) {
        for (var i = 0; i < n; i++) {
          var a = (Math.PI * 2 * i) / n + Math.random() * 0.3;
          var sp = 45 + Math.random() * 75;
          sparks.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 28, life: 0.7, color: col });
        }
      }

      function endRound() {
        running = false;
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        var best = Math.max(count, getBest());
        try { localStorage.setItem(BEST_KEY, String(best)); } catch (e) {}
        var tier = getTier(count) || getTier(best);
        var left = attemptsLeft();
        bestEl.textContent = 'Stacked: ' + count + ' · Best: ' + best + (left === Infinity ? '' : (' · ' + (left > 0 ? (left + ' left') : formatReset())));
        if (tier) {
          unlockedCode = tier.code;
          codeEl.textContent = tier.code;
          endKicker.textContent = tier.name;
          endTitle.textContent = tier.label + ' Unlocked';
          endSub.textContent = left <= 0 ? 'Best reward saved below.' : (tier.next ? ('Stack ' + tier.next) : 'Master Buffet Chef!');
          couponEl.style.display = 'inline-flex';
          ctaEl.style.display = 'inline-flex';
          track('win', { prize: tier.label, code: tier.code, score: count, tier: tier.name });
          playTone([523.25, 659.25, 783.99, 1046.5], 0.5, 'triangle');
        } else {
          endKicker.textContent = left <= 0 ? 'No Tries Left' : 'Tower Toppled';
          endTitle.textContent = count + ' dishes';
          endSub.textContent = left <= 0 ? formatReset() : ((cfg.bronzeScore - count) + ' more for ' + cfg.bronzeLabel);
          couponEl.style.display = 'none';
          ctaEl.style.display = 'none';
          playTone([210, 145], 0.25, 'sawtooth');
        }
        syncTriesUI();
        endOv.classList.remove('is-hidden');
      }

      function dropDish() {
        if (!running || !activeDish) return;
        getAc();
        var top = stack[stack.length - 1];
        var d = activeDish;
        var diff = d.x - top.x;
        var overlap = (top.w * 0.5 + d.w * 0.5) - Math.abs(diff);

        if (overlap <= 8) {
          // Missed the tower — tumbles off!
          falling.push({ x: d.x, y: d.y, w: d.w, vx: d.vx * 0.35, vy: -30, rot: 0, vr: (diff >= 0 ? 1 : -1) * 4, dish: d.dish });
          activeDish = null;
          if (endRoundTimer) clearTimeout(endRoundTimer);
          endRoundTimer = setTimeout(function () {
            endRoundTimer = null;
            if (backdrop.classList.contains('is-open')) endRound();
          }, 420);
          return;
        }

        var isPerfect = Math.abs(diff) <= 7;
        var newX, newW;
        if (isPerfect) {
          perfectStreak += 1;
          newX = top.x;
          newW = d.gold ? Math.min(156, top.w + 14) : top.w;
          spawnSparks(newX, top.y - DISH_H * 0.5, '#f5c542', 14);
          floats.push({ x: newX, y: top.y - DISH_H - 12, text: d.gold ? 'GOLD PERFECT! ★' : 'PERFECT!', color: '#a86c08', life: 0.9 });
          playTone([523.25 + perfectStreak * 28, 783.99 + perfectStreak * 28], 0.26, 'sine');
          swayAmp = Math.max(0, swayAmp - 1.5);
        } else {
          perfectStreak = 0;
          newW = Math.max(26, overlap);
          newX = diff >= 0 ? (top.x + (top.w - newW) * 0.5) : (top.x - (top.w - newW) * 0.5);
          // Trimmed overhanging crumb falls off!
          var cutW = Math.max(10, d.w - newW);
          var cutX = diff >= 0 ? (newX + newW * 0.5 + cutW * 0.5) : (newX - newW * 0.5 - cutW * 0.5);
          falling.push({ x: cutX, y: top.y - DISH_H, w: cutW, vx: (diff >= 0 ? 60 : -60), vy: -20, rot: 0, vr: (diff >= 0 ? 3 : -3), dish: d.dish });
          spawnSparks(newX, top.y - DISH_H * 0.5, d.dish.top, 7);
          playTone([360, 480], 0.14, 'triangle');
          swayAmp = Math.min(12, count * 0.9);
        }

        stack.push({ x: newX, y: top.y - DISH_H, w: newW, dish: d.dish, gold: d.gold });
        count += 1;
        if (hintEl && count >= 1) hintEl.classList.add('is-faded');
        // Celebrate crossing Bronze, Silver, or Gold tier milestones!
        if (count === cfg.bronzeScore || count === cfg.silverScore || count === cfg.goldScore) {
          spawnSparks(newX, top.y - DISH_H, '#f5c542', 20);
          floats.push({
            x: W * 0.5, y: top.y - DISH_H - 28,
            text: count === cfg.goldScore ? ('★ ' + cfg.goldLabel + '!') : (count === cfg.silverScore ? ('🥈 ' + cfg.silverLabel + '!') : ('🥉 ' + cfg.bronzeLabel + '!')),
            color: '#9c6e0e', life: 1.35
          });
          playTone([523.25, 659.25, 783.99, 1046.5], 0.35, 'triangle');
        }
        if (count > 3) targetCamY = (count - 3) * DISH_H;
        activeDish = null;
        syncHud();
        spawnNext();
      }

      function drawDishRect(x, y, w, h, dish, gold) {
        var r = 6;
        ctx.save();
        ctx.translate(x - w * 0.5, y);
        // Subtle porcelain rim under each dish
        ctx.fillStyle = gold ? '#fff4bd' : '#fffcf7';
        ctx.fillRect(-3, h - 4, w + 6, 4);
        ctx.fillStyle = dish.side;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(0, 0, w, h - 3, r) : ctx.rect(0, 0, w, h - 3);
        ctx.fill();
        // Top food layer
        ctx.fillStyle = dish.top;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(0, 0, w, h * 0.54, [r, r, 2, 2]) : ctx.rect(0, 0, w, h * 0.54);
        ctx.fill();
        // Garnish specks & glossy highlight
        ctx.fillStyle = dish.garnish;
        for (var g = 8; g < w - 10; g += 18) {
          ctx.beginPath(); ctx.arc(g, 5.5, 1.8, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = 'rgba(255,255,255,0.38)';
        ctx.fillRect(6, 2, Math.max(8, w - 14), 1.8);
        if (gold) {
          ctx.strokeStyle = '#fff5b8';
          ctx.lineWidth = 1.8;
          ctx.strokeRect(1, 1, w - 2, h - 4);
        }
        ctx.restore();
      }

      function loop(ts) {
        if (!running && falling.length === 0 && sparks.length === 0) { rafId = null; return; }
        var dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
        lastTs = ts;
        swayT += dt;
        camY += (targetCamY - camY) * Math.min(1, dt * 8);

        if (activeDish && running) {
          activeDish.x += activeDish.vx * dt;
          if (activeDish.x > W - activeDish.w * 0.35) activeDish.vx = -Math.abs(activeDish.vx);
          if (activeDish.x < activeDish.w * 0.35) activeDish.vx = Math.abs(activeDish.vx);
        }

        ctx.clearRect(0, 0, W, H);
        // Subtle burgundy & gold scalloped bistro awning along top
        var awW = 28;
        var awCount = Math.ceil(W / awW) + 1;
        for (var ai = 0; ai < awCount; ai++) {
          ctx.fillStyle = ai % 2 === 0 ? 'rgba(110, 34, 48, 0.14)' : 'rgba(200, 154, 74, 0.12)';
          ctx.beginPath();
          ctx.rect(ai * awW, 0, awW, 6);
          ctx.arc(ai * awW + awW * 0.5, 6, awW * 0.5, 0, Math.PI);
          ctx.fill();
        }
        // Soft warm ambient candlelight bokeh specks
        ctx.fillStyle = 'rgba(200, 154, 74, 0.18)';
        for (var bi = 0; bi < 10; bi++) {
          var bx = (bi * 67 + swayT * (bi % 2 === 0 ? 11 : -8) + 9999) % W;
          var by = (bi * 53 + Math.sin(swayT * 0.9 + bi) * 14 + 40) % (H - 36);
          ctx.beginPath(); ctx.arc(bx, by, 1.8 + (bi % 3) * 0.9, 0, Math.PI * 2); ctx.fill();
        }
        // Subtle bistro table runner
        ctx.fillStyle = '#6e2230';
        ctx.fillRect(0, H - 18, W, 18);
        ctx.fillStyle = '#c89a4a';
        ctx.fillRect(0, H - 18, W, 2);

        ctx.save();
        var swayOffset = Math.sin(swayT * 1.9) * swayAmp * 0.5;
        ctx.translate(swayOffset, camY);

        // Serving base plate
        var base = stack[0];
        if (!base) { ctx.restore(); rafId = null; return; }

        // Live reward milestone dashed lines on canvas (Bronze / Silver / Gold!)
        var milestones = [
          { n: cfg.bronzeScore, label: '🥉 ' + cfg.bronzeLabel, col: '#b07b42' },
          { n: cfg.silverScore, label: '🥈 ' + cfg.silverLabel, col: '#7c828a' },
          { n: cfg.goldScore,   label: '🥇 ' + cfg.goldLabel,   col: '#b88612' }
        ];
        ctx.save();
        ctx.font = '700 10px sans-serif';
        ctx.textAlign = 'left';
        ctx.setLineDash([5, 5]);
        for (var mi = 0; mi < milestones.length; mi++) {
          var ml = milestones[mi];
          var my = base.y - ml.n * DISH_H;
          ctx.strokeStyle = count >= ml.n ? ml.col : 'rgba(140, 102, 58, 0.32)';
          ctx.lineWidth = count >= ml.n ? 1.6 : 1;
          ctx.beginPath(); ctx.moveTo(10, my); ctx.lineTo(W - 10, my); ctx.stroke();
          ctx.fillStyle = ml.col;
          ctx.fillText(ml.label + ' (' + ml.n + ')', 14, my - 4);
        }
        ctx.setLineDash([]);
        ctx.restore();

        ctx.fillStyle = '#fffdf9';
        ctx.strokeStyle = '#c89a4a';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(base.x - base.w * 0.56, base.y, base.w * 1.12, 12, 6) : ctx.rect(base.x - base.w * 0.56, base.y, base.w * 1.12, 12);
        ctx.fill(); ctx.stroke();

        // Stacked buffet dishes
        for (var i = 1; i < stack.length; i++) {
          var st = stack[i];
          drawDishRect(st.x, st.y, st.w, DISH_H - 1, st.dish, st.gold);
        }

        // Sliding dish with tiny serving guide line
        if (activeDish) {
          ctx.strokeStyle = 'rgba(200, 154, 74, 0.25)';
          ctx.setLineDash([4, 4]);
          ctx.beginPath(); ctx.moveTo(activeDish.x, activeDish.y + DISH_H); ctx.lineTo(activeDish.x, stack[stack.length - 1].y); ctx.stroke();
          ctx.setLineDash([]);
          drawDishRect(activeDish.x, activeDish.y, activeDish.w, DISH_H - 1, activeDish.dish, activeDish.gold);
        }

        // Tumbling overhang slices
        for (var f = falling.length - 1; f >= 0; f--) {
          var fl = falling[f];
          fl.vy += 420 * dt;
          fl.x += fl.vx * dt;
          fl.y += fl.vy * dt;
          fl.rot += fl.vr * dt;
          ctx.save();
          ctx.translate(fl.x, fl.y);
          ctx.rotate(fl.rot);
          drawDishRect(0, -DISH_H * 0.5, fl.w, DISH_H - 1, fl.dish, false);
          ctx.restore();
          if (fl.y > H + 120 - camY) falling.splice(f, 1);
        }

        // Sparks
        for (var s = sparks.length - 1; s >= 0; s--) {
          var sp = sparks[s];
          sp.x += sp.vx * dt; sp.y += sp.vy * dt; sp.vy += 180 * dt; sp.life -= dt * 1.4;
          if (sp.life <= 0) { sparks.splice(s, 1); continue; }
          ctx.globalAlpha = Math.max(0, sp.life);
          ctx.fillStyle = sp.color;
          ctx.beginPath(); ctx.arc(sp.x, sp.y, 2.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;

        // Floating text
        ctx.font = '800 13px sans-serif';
        ctx.textAlign = 'center';
        for (var k = floats.length - 1; k >= 0; k--) {
          var ft = floats[k];
          ft.y -= 28 * dt; ft.life -= dt * 1.1;
          if (ft.life <= 0) { floats.splice(k, 1); continue; }
          ctx.globalAlpha = Math.max(0, ft.life);
          ctx.fillStyle = ft.color;
          ctx.fillText(ft.text, ft.x, ft.y);
        }
        ctx.globalAlpha = 1;

        ctx.restore();
        rafId = requestAnimationFrame(loop);
      }

      function startRound() {
        if (attemptsLeft() <= 0) { syncTriesUI(); return; }
        if (endRoundTimer) { clearTimeout(endRoundTimer); endRoundTimer = null; }
        incAttempt();
        syncTriesUI();
        resizeCanvas();
        stack = [{ x: W * 0.5, y: H - 30, w: 152, dish: DISHES[0] }];
        falling = [];
        sparks = [];
        floats = [];
        count = 0;
        perfectStreak = 0;
        camY = 0;
        targetCamY = 0;
        swayAmp = 0;
        startOv.classList.add('is-hidden');
        endOv.classList.add('is-hidden');
        if (hintEl) hintEl.classList.remove('is-faded');
        running = true;
        track('play', { label: count > 0 ? 'retry' : 'start' });
        spawnNext();
        syncHud();
        getAc();
        lastTs = performance.now();
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(loop);
      }

      function openModal() {
        backdrop.classList.add('is-open');
        track('open', { label: 'launcher' });
        resizeCanvas();
        syncTriesUI();
        if (attemptsLeft() <= 0) {
          var bt = getTier(getBest());
          startOv.classList.add('is-hidden');
          endKicker.textContent = bt ? bt.name : 'No Tries Left';
          endTitle.textContent = bt ? (bt.label + ' Unlocked') : 'Thanks for playing!';
          endSub.textContent = bt ? 'Best reward saved below.' : formatReset();
          bestEl.textContent = 'Best: ' + getBest() + ' dishes · ' + formatReset();
          if (bt) {
            unlockedCode = bt.code;
            codeEl.textContent = bt.code;
            couponEl.style.display = 'inline-flex';
            ctaEl.style.display = 'inline-flex';
          } else {
            couponEl.style.display = 'none';
            ctaEl.style.display = 'none';
          }
          endOv.classList.remove('is-hidden');
        }
      }
      function closeModal(reason) {
        running = false;
        if (endRoundTimer) { clearTimeout(endRoundTimer); endRoundTimer = null; }
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        activeDish = null;
        falling = [];
        sparks = [];
        floats = [];
        backdrop.classList.remove('is-open');
        endOv.classList.add('is-hidden');
        startOv.classList.remove('is-hidden');
        track('dismiss', { label: reason || 'modal_close' });
      }

      var tipEl = launcher.querySelector('.launcher-tip');
      var tipLines = [
        cfg.triggerText,
        'Stack ' + cfg.goldScore + ' for ' + cfg.goldLabel,
        'One-tap buffet challenge',
        'National Buffet Day'
      ];
      var tipIdx = 0;
      function flashTip() {
        if (!launcher || backdrop.classList.contains('is-open')) return;
        if (tipEl) { tipEl.textContent = tipLines[tipIdx % tipLines.length]; tipIdx++; }
        launcher.classList.add('show-tip');
        setTimeout(function () { if (launcher) launcher.classList.remove('show-tip'); }, 4000);
      }
      var tipTimer = setTimeout(flashTip, 2200);
      var tipInterval = setInterval(flashTip, 13000);

      function onKey(e) {
        if (e.key === 'Escape' && backdrop.classList.contains('is-open')) closeModal('escape');
        if ((e.key === ' ' || e.key === 'ArrowDown') && running) {
          e.preventDefault();
          dropDish();
        }
      }

      launcher.addEventListener('click', openModal);
      closeBtn.addEventListener('click', function () { closeModal('modal_close'); });
      backdrop.addEventListener('click', function (e) { if (e.target === backdrop) closeModal('backdrop'); });
      playBtn.addEventListener('click', startRound);
      retryBtn.addEventListener('click', startRound);
      ctaEl.addEventListener('click', function () { track('click', { url: cfg.ctaUrl, code: unlockedCode, label: 'cta_button' }); });
      stage.addEventListener('pointerdown', function (e) {
        if (running && e.target === canvas) dropDish();
      });
      muteBtn.addEventListener('click', function () {
        soundOn = !soundOn;
        muteBtn.textContent = soundOn ? '🔊' : '🔇';
      });
      copyBtn.addEventListener('click', function () {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(unlockedCode).catch(function(){});
          }
        } catch (e) {}
        copyBtn.textContent = 'Copied ✓';
        track('copy', { code: unlockedCode, label: 'coupon_code' });
        setTimeout(function () { copyBtn.textContent = 'Copy'; }, 1600);
      });
      hideChk.addEventListener('change', function () {
        try { localStorage.setItem(HIDE_KEY, hideChk.checked ? '1' : '0'); } catch (e) {}
        applyHide();
      });
      function onVisibility() {
        if (document.hidden && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!document.hidden && running && !rafId) {
          lastTs = performance.now();
          rafId = requestAnimationFrame(loop);
        }
      }
      document.addEventListener('visibilitychange', onVisibility);
      window.addEventListener('keydown', onKey);
      window.addEventListener('resize', resizeCanvas, { passive: true });

      window.szfyComboCleanup = function () {
        running = false;
        clearTimeout(tipTimer);
        clearInterval(tipInterval);
        if (endRoundTimer) { clearTimeout(endRoundTimer); endRoundTimer = null; }
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        document.removeEventListener('visibilitychange', onVisibility);
        window.removeEventListener('keydown', onKey);
        window.removeEventListener('resize', resizeCanvas);
        if (audioCtx && typeof audioCtx.close === 'function') {
          try { audioCtx.close(); } catch (e) {}
          audioCtx = null;
        }
        if (host && host.parentNode) host.parentNode.removeChild(host);
        try { delete window.szfyComboCleanup; } catch (e) { window.szfyComboCleanup = undefined; }
      };
    })();
  `
};

if (typeof window !== "undefined" && window.SeazonifyController && typeof window.SeazonifyController.injectComboEffect === "function") {
  window.SeazonifyController.injectComboEffect(grandBuffetFeastEffect);
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = grandBuffetFeastEffect;
}
