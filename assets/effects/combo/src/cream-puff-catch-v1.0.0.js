// Cream Puff Catch — French Patisserie Mini-Game & Reward Combo Effect for Seazonify Controller
// Compatible with SeazonifyController.injectComboEffect()
// Features:
//  - Opt-in warm cream patisserie launcher pill (zero clutter on product pages)
//  - Shadow DOM isolation with host-site font inheritance (never leaks CSS or colors)
//  - Clean, airy cream UI: top bakery awning, single minimal HUD with live goal progress bar,
//    countertop ledge, ceramic-and-gold bouncing plate, custom cream-puff SVG start screen
//  - High-craft canvas game: 5 flavors (+1), sparkling 24K Gold Crown Puff (+5 & x3 Sugar Rush),
//    Berry Puff (+3 & +1 heart), smoky Burnt Puff (dodge! screen-shake on hit)
//  - Celebratory confetti burst + one-click Copy promo code card on reaching targetScore
//  - Mouse, touch drag & arrow keys, procedural Web Audio API with mute toggle, szfyComboCleanup()

const creamPuffCatchEffect = {
  name: "Cream Puff Catch",
  description: "A refined, warm-cream patisserie mini-game & coupon reward combo effect for National Cream Puff Day (January 2) and year-round bakery promos. Catch glazed cream puffs on a porcelain-and-gold plate, dodge smoky burnt puffs, trigger Sugar Rush streaks, and unlock a customizable promo code.",
  author: "Md Mim Akhtar",
  type: "combo",
  icon: "🥐",
  thumbnail: "https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/effects/combo/thumbnails/cream-puff-catch.webp",
  license: "https://seazonify.com/license",
  version: "1.0.0",
  created: "2027-01-01",
  category: "campaign",
  tags: ["mini-game", "cream puff", "bakery", "coupon", "reward", "interactive", "national cream puff day", "gamification", "combo", "campaign"],
  schema: [
    { key: "brandTitle", label: "Game Title", type: "text", group: "Content", default: "Cream Puff Catch" },
    { key: "triggerText", label: "Launcher Button Text", type: "text", group: "Content", default: "Play · Win a Treat" },
    { key: "bronzeCode", label: "Bronze Code (Target)", type: "text", group: "Rewards", default: "PUFF5" },
    { key: "bronzeLabel", label: "Bronze Reward Label", type: "text", group: "Rewards", default: "5% OFF" },
    { key: "targetScore", label: "Bronze Score", type: "number", group: "Rewards", default: 30, min: 5, max: 150 },
    { key: "silverCode", label: "Silver Code", type: "text", group: "Rewards", default: "PUFF10" },
    { key: "silverLabel", label: "Silver Reward Label", type: "text", group: "Rewards", default: "10% OFF" },
    { key: "silverScore", label: "Silver Score", type: "number", group: "Rewards", default: 65, min: 15, max: 200 },
    { key: "goldCode", label: "Gold Code", type: "text", group: "Rewards", default: "PUFF20" },
    { key: "goldLabel", label: "Gold Reward Label", type: "text", group: "Rewards", default: "20% OFF" },
    { key: "goldScore", label: "Gold Score", type: "number", group: "Rewards", default: 110, min: 25, max: 300 },
    { key: "ctaText", label: "CTA Button Text", type: "text", group: "Rewards", default: "Shop Now" },
    { key: "ctaUrl", label: "CTA Link", type: "url", group: "Rewards", default: "#shop" },
    { key: "gameDuration", label: "Round Duration (seconds)", type: "number", group: "Gameplay", default: 30, min: 15, max: 60 },
    { key: "maxAttempts", label: "Max Attempts per User (0 = Unlimited)", type: "number", group: "Gameplay", default: 3, min: 0, max: 10 },
    { key: "attemptsResetHours", label: "Reset Tries After (hours, 0 = Never)", type: "number", group: "Gameplay", default: 24, min: 0, max: 720 },
    { key: "soundEnabled", label: "Enable Game Sounds", type: "toggle", group: "Gameplay", default: true },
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
    { key: "accentColor", label: "Accent Color", type: "color", group: "Appearance", default: "#d9934c" }
  ],
  defaultConfig: {
    brandTitle: "Cream Puff Catch",
    triggerText: "Play · Win up to 20% Off",
    bronzeCode: "PUFF5",
    bronzeLabel: "5% OFF",
    targetScore: 30,
    silverCode: "PUFF10",
    silverLabel: "10% OFF",
    silverScore: 65,
    goldCode: "PUFF20",
    goldLabel: "20% OFF",
    goldScore: 110,
    ctaText: "Shop Now",
    ctaUrl: "#shop",
    gameDuration: 30,
    maxAttempts: 3,
    attemptsResetHours: 24,
    soundEnabled: true,
    triggerPosition: "bottom-right",
    accentColor: "#d9934c"
  },
  css: "#szfy-cpc-host { position: fixed; inset: 0; z-index: 2147483000; pointer-events: none; }",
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
        brandTitle: String(rawCfg.brandTitle || 'Cream Puff Catch'),
        triggerText: String(rawCfg.triggerText || 'Play · Win up to 20% Off'),
        bronzeCode: String(rawCfg.bronzeCode || 'PUFF5'),
        bronzeLabel: String(rawCfg.bronzeLabel || '5% OFF'),
        targetScore: Math.max(5, Math.min(150, Number(rawCfg.targetScore) || 30)),
        silverCode: String(rawCfg.silverCode || 'PUFF10'),
        silverLabel: String(rawCfg.silverLabel || '10% OFF'),
        silverScore: Math.max(15, Math.min(200, Number(rawCfg.silverScore) || 65)),
        goldCode: String(rawCfg.goldCode || 'PUFF20'),
        goldLabel: String(rawCfg.goldLabel || '20% OFF'),
        goldScore: Math.max(25, Math.min(300, Number(rawCfg.goldScore) || 110)),
        ctaText: String(rawCfg.ctaText || 'Shop Now'),
        ctaUrl: String(rawCfg.ctaUrl || '#shop'),
        gameDuration: Math.max(15, Math.min(60, Number(rawCfg.gameDuration) || 30)),
        maxAttempts: rawCfg.maxAttempts === undefined || rawCfg.maxAttempts === null || rawCfg.maxAttempts === '' ? 3 : Math.max(0, Math.min(10, Number(rawCfg.maxAttempts) || 0)),
        attemptsResetHours: rawCfg.attemptsResetHours === undefined || rawCfg.attemptsResetHours === null || rawCfg.attemptsResetHours === '' ? 24 : Math.max(0, Math.min(720, Number(rawCfg.attemptsResetHours) || 0)),
        soundEnabled: rawCfg.soundEnabled !== false,
        triggerPosition: rawCfg.triggerPosition === 'bottom-left' ? 'bottom-left' : 'bottom-right',
        accentColor: /^#[0-9a-f]{3,8}$/i.test(String(rawCfg.accentColor || '')) ? String(rawCfg.accentColor) : '#d9934c'
      };
      var unlockedCode = cfg.bronzeCode;

      function track(eventType, meta) {
        try {
          if (window.SeazonifyController && typeof window.SeazonifyController.trackCampaignEvent === 'function') {
            var details = Object.assign({ campaignName: cfg.brandTitle || 'Cream Puff Catch' }, meta || {});
            if (!details.label) details.label = details.prize || details.code || details.url || '';
            window.SeazonifyController.trackCampaignEvent(eventType, details);
          }
        } catch (e) {}
      }

      var DISPLAY_FONT = '"Palatino Linotype", "Book Antiqua", Palatino, "Didot", "Bodoni MT", Georgia, serif';
      var UI_FONT = '"Avenir Next", "Segoe UI", "Helvetica Neue", ui-sans-serif, system-ui, sans-serif';

      function escapeHtml(s) {
        return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
      }
      function escapeAttr(s) {
        var url = String(s || '#').trim();
        if (/^(javascript|vbscript|data):/i.test(url)) return '#';
        return escapeHtml(url);
      }

      var host = document.createElement('div');
      host.id = 'szfy-cpc-host';
      host.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483000;contain:layout style;';
      document.body.appendChild(host);
      var shadow = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;

      var posStyle = cfg.triggerPosition === 'bottom-left' ? 'left:18px;' : 'right:18px;';

      shadow.innerHTML =
        '<style>' +
        ':host { all: initial; display: block; font-family: ' + UI_FONT + '; line-height: normal; letter-spacing: normal; font-style: normal; text-transform: none; -webkit-font-smoothing: antialiased; }' +
        '*, *::before, *::after { box-sizing: border-box; font-family: ' + UI_FONT + '; }' +
        '.launcher {' +
          'position: fixed; bottom: 18px; ' + posStyle +
          'pointer-events: auto; cursor: pointer; background: none; border: none; padding: 0;' +
          'display: inline-flex; align-items: center; gap: 8px;' +
          (cfg.triggerPosition === 'bottom-left' ? 'flex-direction: row-reverse;' : 'flex-direction: row;') +
          'z-index: 10;' +
        '}' +
        '.launcher-tip {' +
          'padding: 7px 13px; border-radius: 999px;' +
          'background: #fffaf3; color: #362217;' +
          'border: 1px solid rgba(180, 130, 82, 0.44);' +
          'box-shadow: 0 8px 22px rgba(54, 34, 23, 0.14), inset 0 1px 0 #fff;' +
          'font-size: 11.5px; font-weight: 700; white-space: nowrap;' +
          'opacity: 0; transform: translateX(' + (cfg.triggerPosition === 'bottom-left' ? '-8px' : '8px') + ') scale(0.94);' +
          'transition: opacity 0.35s ease, transform 0.35s cubic-bezier(0.22,1,0.36,1);' +
          'pointer-events: none;' +
        '}' +
        '.launcher.show-tip .launcher-tip, .launcher:hover .launcher-tip {' +
          'opacity: 1; transform: translateX(0) scale(1);' +
        '}' +
        '.puff-btn {' +
          'width: 62px; height: 56px; display: flex; align-items: center; justify-content: center;' +
          'filter: drop-shadow(0 8px 14px rgba(54, 34, 23, 0.22));' +
          'animation: szfyPuffHop 3.8s ease-in-out infinite;' +
          'transform-origin: center bottom;' +
        '}' +
        '.launcher:hover .puff-btn { animation: szfyPuffWiggle 0.55s ease-in-out infinite; }' +
        '.puff-cap { transform-origin: 31px 28px; animation: szfyCapBounce 3.8s ease-in-out infinite; }' +
        '.puff-cream { transform-origin: 31px 32px; animation: szfyCreamSquish 3.8s ease-in-out infinite; }' +
        '.puff-eyes { transform-origin: 32px 39px; animation: szfyPuffBlink 4.6s ease-in-out infinite; }' +
        '@keyframes szfyPuffBlink {' +
          '0%, 90%, 100% { transform: scaleY(1); }' +
          '94% { transform: scaleY(0.12); }' +
        '}' +
        '.puff-cr { opacity: 0; animation: szfyCrumbPop 3.8s ease-out infinite; }' +
        '@keyframes szfyCrumbPop {' +
          '0%, 66% { opacity: 0; transform: translate(0, 0) scale(0.5); }' +
          '74% { opacity: 1; transform: translate(0, -10px) scale(1.1); }' +
          '92%, 100% { opacity: 0; transform: translate(0, -22px) scale(0.6); }' +
        '}' +
        '.puff-spark { animation: szfySparkBlink 2.4s ease-in-out infinite; }' +
        '@keyframes szfyPuffHop {' +
          '0%, 62%, 100% { transform: translateY(0) scale(1, 1); }' +
          '68% { transform: translateY(2px) scale(1.08, 0.92); }' +
          '76% { transform: translateY(-9px) scale(0.95, 1.07); }' +
          '84% { transform: translateY(0) scale(1.06, 0.94); }' +
          '91% { transform: translateY(-3px) scale(0.99, 1.02); }' +
        '}' +
        '@keyframes szfyCapBounce {' +
          '0%, 64%, 100% { transform: translateY(0) rotate(0deg); }' +
          '74% { transform: translateY(-5px) rotate(-4deg); }' +
          '82% { transform: translateY(1px) rotate(2deg); }' +
          '90% { transform: translateY(-2px) rotate(-1deg); }' +
        '}' +
        '@keyframes szfyCreamSquish {' +
          '0%, 64%, 100% { transform: scaleY(1); }' +
          '74% { transform: scaleY(1.18); }' +
          '84% { transform: scaleY(0.88); }' +
        '}' +
        '@keyframes szfyPuffWiggle {' +
          '0%, 100% { transform: rotate(-4deg) scale(1.05); }' +
          '50% { transform: rotate(4deg) scale(1.08); }' +
        '}' +
        '@keyframes szfySparkBlink {' +
          '0%, 100% { opacity: 0.25; transform: scale(0.8); }' +
          '50% { opacity: 1; transform: scale(1.15); }' +
        '}' +
        '.backdrop {' +
          'position: fixed; inset: 0; pointer-events: none; opacity: 0;' +
          'background: rgba(54, 34, 23, 0.36);' +
          'display: flex; align-items: center; justify-content: center; padding: 14px;' +
          'transition: opacity 0.25s ease; z-index: 20;' +
        '}' +
        '.backdrop.is-open { opacity: 1; pointer-events: auto; }' +
        '.modal {' +
          'position: relative; width: min(100%, 420px); max-height: calc(100vh - 28px);' +
          'border-radius: 28px; overflow: hidden;' +
          'background: #fffcf7;' +
          'border: 1px solid rgba(186, 138, 92, 0.34);' +
          'box-shadow: 0 32px 80px rgba(48, 28, 16, 0.26), inset 0 1px 0 #ffffff;' +
          'color: #362217; display: flex; flex-direction: column;' +
          'transform: translateY(10px) scale(0.98);' +
          'transition: transform 0.28s cubic-bezier(0.22,1,0.36,1);' +
        '}' +
        '.backdrop.is-open .modal { transform: translateY(0) scale(1); }' +

        /* Single clean header bar with integrated goal progress bar */
        '.topbar {' +
          'display: flex; align-items: center; justify-content: space-between;' +
          'padding: 13px 16px 11px; background: #fffdf9;' +
          'border-bottom: 1px solid rgba(186, 138, 92, 0.18); gap: 12px;' +
        '}' +
        '.brand { display: flex; flex-direction: column; gap: 5px; min-width: 0; flex: 1; }' +
        '.brand-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }' +
        '.brand-name { font-family: ' + DISPLAY_FONT + '; font-size: 16px; font-weight: 700; font-style: italic; color: #362217; letter-spacing: 0.01em; white-space: nowrap; }' +
        '.brand-goal { font-size: 11px; font-weight: 700; color: #8c5e3c; font-variant-numeric: tabular-nums; white-space: nowrap; }' +
        '.progress-track { height: 6px; border-radius: 999px; background: #efe2d2; overflow: hidden; }' +
        '.progress-fill { height: 100%; width: 0%; border-radius: 999px; background: linear-gradient(90deg, #7d1f30 0%, #c96234 55%, #e8a944 100%); transition: width 0.22s ease; }' +
        '.actions { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }' +
        '.icon-btn {' +
          'width: 30px; height: 30px; border-radius: 999px;' +
          'border: 1px solid rgba(186,138,92,0.28); background: #fffaf3;' +
          'color: #5c3d2a; cursor: pointer; font-size: 12px;' +
          'display: inline-flex; align-items: center; justify-content: center;' +
          'transition: background 0.15s ease;' +
        '}' +
        '.icon-btn:hover { background: #f4e5d2; }' +

        /* Patisserie canvas stage */
        '.stage {' +
          'position: relative; width: 100%; height: 420px; max-height: 62vh;' +
          'touch-action: none; cursor: none; overflow: hidden;' +
          'background: linear-gradient(180deg, #fcf4e8 0%, #f8ebd9 84%, #efe0cb 100%);' +
        '}' +
        'canvas { display: block; width: 100%; height: 100%; }' +

        /* Floating minimal pills inside stage */
        '.pill-hud {' +
          'position: absolute; top: 18px; left: 14px; right: 14px;' +
          'display: flex; align-items: center; justify-content: space-between;' +
          'pointer-events: none; z-index: 4;' +
        '}' +
        '.pill {' +
          'display: inline-flex; align-items: center; gap: 6px;' +
          'padding: 5px 11px; border-radius: 999px;' +
          'background: rgba(255, 252, 247, 0.92);' +
          'border: 1px solid rgba(186, 138, 92, 0.28);' +
          'box-shadow: 0 4px 12px rgba(54, 34, 23, 0.08);' +
          'font-size: 11.5px; font-weight: 700; color: #362217;' +
          'font-variant-numeric: tabular-nums;' +
        '}' +
        '.pill .mult { color: #b66828; }' +
        '.hearts { display: inline-flex; gap: 3px; font-size: 12px; }' +

        /* Clean start & reward overlays */
        '.overlay {' +
          'position: absolute; inset: 0; z-index: 6;' +
          'display: flex; flex-direction: column; align-items: center; justify-content: center;' +
          'text-align: center; padding: 16px 22px 18px; cursor: default;' +
          'background: rgba(255, 250, 243, 0.78); gap: 7px;' +
        '}' +
        '.overlay.is-hidden { display: none; }' +
        '.hero-art { width: 92px; height: 74px; margin-bottom: 2px; }' +
        '.kicker {' +
          'font-size: 9.5px; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase;' +
          'color: #a6622c;' +
        '}' +
        '.title { font-family: ' + DISPLAY_FONT + '; font-size: 27px; font-weight: 700; font-style: italic; color: #362217; margin: 0; letter-spacing: -0.01em; line-height: 1.15; }' +
        '.sub { font-size: 12.5px; color: #6e4f3d; line-height: 1.5; max-width: 280px; margin: 0; }' +
        '.chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 4px 0 6px; }' +
        '.chip {' +
          'font-size: 10.5px; font-weight: 700; color: #593b29;' +
          'padding: 5px 10px; border-radius: 999px;' +
          'background: #ffffff; border: 1px solid rgba(186,138,92,0.28);' +
          'box-shadow: 0 2px 6px rgba(54,34,23,0.05);' +
        '}' +
        '.btn-primary {' +
          'display: inline-flex; align-items: center; justify-content: center;' +
          'min-width: 132px; height: 40px; padding: 0 26px; border-radius: 999px; border: none; cursor: pointer;' +
          'background: #7d1428; color: #fffaf3;' +
          'font-size: 13px; font-weight: 700; line-height: 1; letter-spacing: 0.01em; white-space: nowrap;' +
          'box-shadow: 0 8px 18px rgba(125, 20, 40, 0.25); text-decoration: none;' +
          'transition: transform 0.16s ease, background 0.16s ease;' +
        '}' +
        '.btn-primary:hover { transform: translateY(-1px); background: #941b32; }' +
        '.btn-ghost {' +
          'display: inline-flex; align-items: center; justify-content: center;' +
          'min-width: 132px; height: 40px; padding: 0 22px; border-radius: 999px;' +
          'border: 1.2px solid rgba(186,154,124,0.55); background: #fffdf9;' +
          'color: #362217; font-size: 13px; font-weight: 700; line-height: 1; white-space: nowrap; cursor: pointer;' +
          'box-shadow: 0 4px 12px rgba(54,34,23,0.06);' +
        '}' +
        '.btn-ghost:hover { background: #f4e6d4; }' +
        '.coupon {' +
          'display: inline-flex; align-items: center; justify-content: space-between; gap: 18px;' +
          'min-width: 236px; padding: 10px 12px 10px 22px; border-radius: 14px; margin: 4px 0;' +
          'background: rgba(255,253,249,0.92); border: 1.5px dashed #d49635;' +
          'box-shadow: 0 4px 14px rgba(54,34,23,0.06);' +
        '}' +
        '.code { font-family: ' + DISPLAY_FONT + '; font-size: 21px; font-weight: 800; line-height: 1; letter-spacing: 0.1em; color: #362217; }' +
        '.copy-btn {' +
          'display: inline-flex; align-items: center; justify-content: center;' +
          'height: 32px; padding: 0 16px; border-radius: 9px; border: none; cursor: pointer;' +
          'background: linear-gradient(180deg, #eea435, #d98216); color: #fffdf9; font-size: 12px; font-weight: 800; line-height: 1; white-space: nowrap;' +
          'box-shadow: 0 3px 8px rgba(217,130,22,0.28);' +
        '}' +
        '.meta-pill { font-size: 11px; font-weight: 600; color: #8c6244; }' +
        '.modal-foot {' +
          'display: flex; align-items: center; justify-content: center;' +
          'padding: 8px 14px; background: #fffdf9;' +
          'border-top: 1px solid rgba(186, 138, 92, 0.16);' +
        '}' +
        '.hide-opt {' +
          'display: inline-flex; align-items: center; gap: 6px;' +
          'font-size: 11px; color: #8c6244; cursor: pointer; user-select: none;' +
        '}' +
        '.hide-opt input { accent-color: ' + cfg.accentColor + '; cursor: pointer; margin: 0; }' +
        'button:focus-visible, a:focus-visible, input:focus-visible { outline: 2px solid ' + cfg.accentColor + '; outline-offset: 2px; }' +
        '@media (prefers-reduced-motion: reduce) {' +
          '.puff-btn, .puff-cap, .puff-cream, .puff-eyes, .puff-cr, .puff-spark { animation: none; }' +
          '.modal, .backdrop, .launcher-tip, .progress-fill { transition: none; }' +
        '}' +
        '@media (max-width: 480px) {' +
          '.launcher { bottom: 12px; ' + (cfg.triggerPosition === 'bottom-left' ? 'left:12px;' : 'right:12px;') + ' font-size: 12px; }' +
          '.stage { height: 370px; }' +
        '}' +
        '</style>' +

        '<button type="button" class="launcher" id="cpc-launch" aria-label="' + escapeHtml(cfg.brandTitle) + '">' +
          '<span class="launcher-tip">' + escapeHtml(cfg.triggerText) + '</span>' +
          '<span class="puff-btn">' +
            '<svg viewBox="0 0 64 58" width="60" height="54" fill="none" xmlns="http://www.w3.org/2000/svg">' +
              '<ellipse cx="32" cy="50" rx="22" ry="5" fill="rgba(54,34,23,0.16)"/>' +
              '<ellipse cx="32" cy="39" rx="21" ry="9.5" fill="#d48e48" stroke="#6d4020" stroke-width="1.8"/>' +
              '<ellipse cx="21" cy="41.5" rx="3" ry="1.8" fill="#f09b9b" fill-opacity="0.7"/>' +
              '<ellipse cx="43" cy="41.5" rx="3" ry="1.8" fill="#f09b9b" fill-opacity="0.7"/>' +
              '<g class="puff-eyes">' +
                '<circle cx="26.5" cy="39.2" r="2.1" fill="#3a2318"/>' +
                '<circle cx="27.2" cy="38.5" r="0.7" fill="#fff"/>' +
                '<circle cx="37.5" cy="39.2" r="2.1" fill="#3a2318"/>' +
                '<circle cx="38.2" cy="38.5" r="0.7" fill="#fff"/>' +
              '</g>' +
              '<path d="M29.8 41.8Q32 43.6 34.2 41.8" stroke="#5a341d" stroke-width="1.3" stroke-linecap="round" fill="none"/>' +
              '<g class="puff-cr">' +
                '<circle cx="21" cy="24" r="1.8" fill="#f7a8b8"/>' +
                '<circle cx="43" cy="22" r="1.6" fill="#ffd87a"/>' +
                '<circle cx="32" cy="18" r="1.5" fill="#a8d19a"/>' +
              '</g>' +
              '<g class="puff-cream">' +
                '<ellipse cx="20" cy="32" rx="8.5" ry="5.5" fill="#fffaf2"/>' +
                '<ellipse cx="32" cy="33" rx="10" ry="6" fill="#fffaf2"/>' +
                '<ellipse cx="44" cy="32" rx="8.5" ry="5.5" fill="#fffaf2"/>' +
              '</g>' +
              '<g class="puff-cap">' +
                '<ellipse cx="32" cy="26" rx="20" ry="11.5" fill="#e6a866" stroke="#6d4020" stroke-width="1.7"/>' +
                '<path d="M14 23C17 12 47 12 50 23C43 20 38 28 32 22C26 28 21 20 14 23Z" fill="#f7a8b8" stroke="#b86073" stroke-width="1.2"/>' +
                '<path d="M22 17C28 14 36 14 42 17" stroke="#fff4f6" stroke-width="2.4" stroke-linecap="round"/>' +
                '<rect x="25" y="19" width="4.5" height="2" rx="1" transform="rotate(-14 25 19)" fill="#ffd87a"/>' +
                '<rect x="36" y="18" width="4.5" height="2" rx="1" transform="rotate(18 36 18)" fill="#a8d19a"/>' +
              '</g>' +
              '<circle class="puff-spark" cx="54" cy="11" r="2.4" fill="#f5c542"/>' +
              '<circle class="puff-spark" cx="10" cy="14" r="1.8" fill="#f7a8b8" style="animation-delay:0.9s"/>' +
            '</svg>' +
          '</span>' +
        '</button>' +

        '<div class="backdrop" id="cpc-backdrop">' +
          '<div class="modal" role="dialog" aria-label="' + escapeHtml(cfg.brandTitle) + '">' +
            '<div class="topbar">' +
              '<div class="brand">' +
                '<div class="brand-row">' +
                  '<span class="brand-name">' + escapeHtml(cfg.brandTitle) + '</span>' +
                  '<span class="brand-goal"><span id="cpc-score">0</span> / ' + cfg.targetScore + '</span>' +
                '</div>' +
                '<div class="progress-track"><div class="progress-fill" id="cpc-prog"></div></div>' +
              '</div>' +
              '<div class="actions">' +
                '<button type="button" class="icon-btn" id="cpc-mute" title="Sound">' + (cfg.soundEnabled ? '<svg viewBox="0 0 24 24" width="14" height="14" fill="#5278b8"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>' : '<svg viewBox="0 0 24 24" width="14" height="14" fill="#9c8a7e"><path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.97 6.97 0 0 1 14 18.97v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z"/></svg>') + '</button>' +
                '<button type="button" class="icon-btn" id="cpc-close" title="Close" data-szfy-track="dismiss" data-szfy-label="modal_close">✕</button>' +
              '</div>' +
            '</div>' +

            '<div class="stage" id="cpc-stage">' +
              '<div class="pill-hud">' +
                '<div class="pill"><span class="hearts" id="cpc-hearts">❤️❤️❤️</span><span class="mult" id="cpc-mult">×1</span></div>' +
                '<div class="pill"><span id="cpc-time" style="display:inline-flex;align-items:center;gap:4px;"><svg viewBox="0 0 24 24" width="14" height="14" fill="none"><circle cx="12" cy="13" r="8" fill="#f7d38a" stroke="#784b18" stroke-width="1.8"/><path d="M9 3h6M12 13V9M12 13l3 2" stroke="#784b18" stroke-width="1.8" stroke-linecap="round"/></svg>' + cfg.gameDuration + ' s</span></div>' +
              '</div>' +

              '<canvas id="cpc-canvas"></canvas>' +

              '<div class="overlay" id="cpc-start">' +
                '<svg class="hero-art" viewBox="0 0 110 86" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                  '<ellipse cx="55" cy="70" rx="40" ry="9" fill="#eadbc8"/>' +
                  '<ellipse cx="55" cy="54" rx="34" ry="15" fill="#d48e48" stroke="#6d4020" stroke-width="2"/>' +
                  '<ellipse cx="36" cy="44" rx="13" ry="8" fill="#fffaf2"/>' +
                  '<ellipse cx="55" cy="45" rx="15" ry="9" fill="#fffaf2"/>' +
                  '<ellipse cx="74" cy="44" rx="13" ry="8" fill="#fffaf2"/>' +
                  '<ellipse cx="55" cy="36" rx="32" ry="18" fill="#e6a866" stroke="#6d4020" stroke-width="2"/>' +
                  '<path d="M26 32C30 16 80 16 84 32C74 28 66 39 55 31C44 39 36 28 26 32Z" fill="#f7a8b8" stroke="#b86073" stroke-width="1.4"/>' +
                  '<path d="M39 24C48 20 60 20 69 24" stroke="#fff4f6" stroke-width="3" stroke-linecap="round"/>' +
                  '<rect x="44" y="26" width="6" height="2.4" rx="1.2" transform="rotate(-14 44 26)" fill="#ffd87a"/>' +
                  '<rect x="61" y="25" width="6" height="2.4" rx="1.2" transform="rotate(18 61 25)" fill="#a8d19a"/>' +
                '</svg>' +
                '<div class="kicker">Jan 2 · Cream Puff Day</div>' +
                '<h3 class="title">Score Higher, Save More</h3>' +
                '<div class="chips">' +
                  '<span class="chip">🥉 ' + cfg.targetScore + '+ · ' + escapeHtml(cfg.bronzeLabel) + '</span>' +
                  '<span class="chip">🥈 ' + cfg.silverScore + '+ · ' + escapeHtml(cfg.silverLabel) + '</span>' +
                  '<span class="chip">🥇 ' + cfg.goldScore + '+ · ' + escapeHtml(cfg.goldLabel) + '</span>' +
                '</div>' +
                '<button type="button" class="btn-primary" id="cpc-play">Play</button>' +
                '<div class="meta-pill" id="cpc-tries"></div>' +
              '</div>' +

              '<div class="overlay is-hidden" id="cpc-end">' +
                '<div id="cpc-crest" style="display:none;margin-top:-6px;margin-bottom:-6px;">' +
                  '<svg viewBox="0 0 180 112" width="160" height="100" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                    '<defs><linearGradient id="cpcMed" x1="60" y1="10" x2="120" y2="74" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#c97b28"/><stop offset="100%" stop-color="#874810"/></linearGradient></defs>' +
                    /* Laurel wreaths */
                    '<g fill="#e6ae44" stroke="#9e6d1c" stroke-width="1">' +
                      '<ellipse cx="44" cy="64" rx="7" ry="3.4" transform="rotate(-38 44 64)"/>' +
                      '<ellipse cx="38" cy="52" rx="7" ry="3.4" transform="rotate(-62 38 52)"/>' +
                      '<ellipse cx="38" cy="39" rx="7" ry="3.4" transform="rotate(-82 38 39)"/>' +
                      '<ellipse cx="44" cy="27" rx="7" ry="3.4" transform="rotate(-112 44 27)"/>' +
                      '<ellipse cx="136" cy="64" rx="7" ry="3.4" transform="rotate(38 136 64)"/>' +
                      '<ellipse cx="142" cy="52" rx="7" ry="3.4" transform="rotate(62 142 52)"/>' +
                      '<ellipse cx="142" cy="39" rx="7" ry="3.4" transform="rotate(82 142 39)"/>' +
                      '<ellipse cx="136" cy="27" rx="7" ry="3.4" transform="rotate(112 136 27)"/>' +
                    '</g>' +
                    /* Medallion */
                    '<circle cx="90" cy="44" r="35" fill="#f7c852" stroke="#a66f14" stroke-width="2.6"/>' +
                    '<circle cx="90" cy="44" r="28" fill="url(#cpcMed)" stroke="#fce08e" stroke-width="1.8"/>' +
                    /* Chef hat */
                    '<path d="M74 52H106V58C106 59.6 104.7 60.5 103.2 60.5H76.8C75.3 60.5 74 59.6 74 58V52Z" fill="#fffaf0" stroke="#7d4a18" stroke-width="1.6"/>' +
                    '<path d="M75 52C69 52 66.5 43.5 72 39C72 30.5 80 26.5 85 29.5C88 24 95 24 98 29.5C103.5 26.5 110.5 31 110.5 39C116 43.5 112.5 52 106.5 52H75Z" fill="#ffffff" stroke="#7d4a18" stroke-width="1.8" stroke-linejoin="round"/>' +
                    /* Wide ribbon tails + spacious banner */
                    '<path d="M18 78L42 74L40 94L20 92L28 84Z" fill="#d99a26" stroke="#8a5a10" stroke-width="1.4"/>' +
                    '<path d="M162 78L138 74L140 94L160 92L152 84Z" fill="#d99a26" stroke="#8a5a10" stroke-width="1.4"/>' +
                    '<rect x="34" y="68" width="112" height="28" rx="8" fill="#f8ca52" stroke="#9c6a12" stroke-width="1.8"/>' +
                    '<text id="cpc-crest-text" x="90" y="86.5" text-anchor="middle" font-size="11.5" font-weight="800" fill="#3b210b" letter-spacing="0.9">GOLD TIER</text>' +
                  '</svg>' +
                '</div>' +
                '<div class="kicker" id="cpc-end-kicker">Complete</div>' +
                '<h3 class="title" id="cpc-end-title">Sweet Run</h3>' +
                '<p class="sub" id="cpc-end-sub"></p>' +
                '<div class="coupon" id="cpc-coupon" style="display:none;">' +
                  '<span class="code" id="cpc-code">' + escapeHtml(cfg.bronzeCode) + '</span>' +
                  '<button type="button" class="copy-btn" id="cpc-copy" data-szfy-track="copy" data-szfy-label="coupon_code">Copy</button>' +
                '</div>' +
                '<div class="meta-pill" id="cpc-best"></div>' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:4px;">' +
                  '<a class="btn-primary" id="cpc-cta" href="' + escapeAttr(cfg.ctaUrl) + '" data-szfy-track="click" data-szfy-label="cta_button" style="display:none;">' + escapeHtml(cfg.ctaText) + '</a>' +
                  '<button type="button" class="btn-ghost" id="cpc-retry">Play Again</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="modal-foot">' +
              '<label class="hide-opt"><input type="checkbox" id="cpc-hide-btn" /> Hide floating button</label>' +
            '</div>' +
          '</div>' +
        '</div>';

      var launcher = shadow.getElementById('cpc-launch');
      var backdrop = shadow.getElementById('cpc-backdrop');
      var stage = shadow.getElementById('cpc-stage');
      var canvas = shadow.getElementById('cpc-canvas');
      var ctx = canvas.getContext('2d');
      var startOv = shadow.getElementById('cpc-start');
      var endOv = shadow.getElementById('cpc-end');
      var endKicker = shadow.getElementById('cpc-end-kicker');
      var crestEl = shadow.getElementById('cpc-crest');
      var crestTextEl = shadow.getElementById('cpc-crest-text');
      var endTitle = shadow.getElementById('cpc-end-title');
      var endSub = shadow.getElementById('cpc-end-sub');
      var couponBox = shadow.getElementById('cpc-coupon');
      var codeEl = shadow.getElementById('cpc-code');
      var bestEl = shadow.getElementById('cpc-best');
      var triesEl = shadow.getElementById('cpc-tries');
      var ctaEl = shadow.getElementById('cpc-cta');
      var scoreEl = shadow.getElementById('cpc-score');
      var progEl = shadow.getElementById('cpc-prog');
      var multEl = shadow.getElementById('cpc-mult');
      var heartsEl = shadow.getElementById('cpc-hearts');
      var timeEl = shadow.getElementById('cpc-time');
      var muteBtn = shadow.getElementById('cpc-mute');
      var closeBtn = shadow.getElementById('cpc-close');
      var playBtn = shadow.getElementById('cpc-play');
      var retryBtn = shadow.getElementById('cpc-retry');
      var copyBtn = shadow.getElementById('cpc-copy');
      var hideBtnChk = shadow.getElementById('cpc-hide-btn');

      var HIDE_KEY = 'szfy_cpc_hide_launcher';
      function applyHideBtn() {
        var hidden = false;
        try { hidden = localStorage.getItem(HIDE_KEY) === '1'; } catch (e) {}
        if (hideBtnChk) hideBtnChk.checked = hidden;
        if (launcher) launcher.style.display = hidden ? 'none' : '';
      }
      applyHideBtn();

      var BEST_KEY = 'szfy_cpc_best';
      var ATTEMPTS_KEY = 'szfy_cpc_attempts_state';
      function getAttemptState() {
        var now = Date.now();
        var resetMs = cfg.attemptsResetHours > 0 ? cfg.attemptsResetHours * 3600000 : 0;
        var st = { used: 0, resetAt: resetMs ? now + resetMs : 0 };
        try {
          var raw = localStorage.getItem(ATTEMPTS_KEY);
          if (raw) {
            var parsed = JSON.parse(raw);
            if (parsed && typeof parsed.used === 'number') {
              st.used = Math.max(0, parsed.used);
              st.resetAt = typeof parsed.resetAt === 'number' ? parsed.resetAt : 0;
            }
          }
        } catch (e) {}
        if (resetMs > 0 && st.resetAt > 0 && now >= st.resetAt) {
          st = { used: 0, resetAt: now + resetMs };
          try { localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(st)); } catch (e) {}
        }
        return st;
      }
      function getAttemptsUsed() {
        return getAttemptState().used;
      }
      function incAttemptsUsed() {
        var st = getAttemptState();
        var resetMs = cfg.attemptsResetHours > 0 ? cfg.attemptsResetHours * 3600000 : 0;
        st.used += 1;
        if (resetMs > 0 && !st.resetAt) st.resetAt = Date.now() + resetMs;
        try { localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(st)); } catch (e) {}
      }
      function getAttemptsLeft() {
        if (!cfg.maxAttempts) return Infinity;
        return Math.max(0, cfg.maxAttempts - getAttemptsUsed());
      }
      function formatResetText() {
        if (!cfg.attemptsResetHours) return 'No tries left';
        var st = getAttemptState();
        var rem = Math.max(0, (st.resetAt || 0) - Date.now());
        if (!rem) return 'Tries refresh soon';
        var mins = Math.ceil(rem / 60000);
        if (mins < 60) return 'Resets in ' + mins + 'm';
        var hrs = Math.floor(mins / 60);
        var rm = mins % 60;
        return 'Resets in ' + hrs + 'h' + (rm ? (' ' + rm + 'm') : '');
      }
      function getBestScore() {
        try { return Math.max(0, parseInt(localStorage.getItem(BEST_KEY) || '0', 10) || 0); } catch (e) { return 0; }
      }
      function getTierForScore(s) {
        if (s >= cfg.goldScore) return { name: 'Gold Tier 🥇', label: cfg.goldLabel, code: cfg.goldCode, next: null };
        if (s >= cfg.silverScore) return { name: 'Silver Tier 🥈', label: cfg.silverLabel, code: cfg.silverCode, next: cfg.goldScore + ' pts for ' + cfg.goldLabel };
        if (s >= cfg.targetScore) return { name: 'Bronze Tier 🥉', label: cfg.bronzeLabel, code: cfg.bronzeCode, next: cfg.silverScore + ' pts for ' + cfg.silverLabel };
        return null;
      }
      function syncTriesUI() {
        var left = getAttemptsLeft();
        if (triesEl) {
          triesEl.textContent = left === Infinity ? '' : (left > 0 ? (left + (left === 1 ? ' try left' : ' tries left')) : formatResetText());
        }
        if (playBtn) {
          playBtn.disabled = left <= 0;
          playBtn.style.opacity = left <= 0 ? '0.5' : '';
          playBtn.style.cursor = left <= 0 ? 'not-allowed' : 'pointer';
        }
        if (retryBtn) {
          retryBtn.style.display = left <= 0 ? 'none' : 'inline-flex';
        }
      }
      var soundOn = cfg.soundEnabled;
      var audioCtx = null;

      function getAc() {
        if (!soundOn) return null;
        if (audioCtx) { if (audioCtx.state === 'suspended') audioCtx.resume().catch(function(){}); return audioCtx; }
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        try { audioCtx = new AC(); } catch (e) { return null; }
        return audioCtx;
      }
      function playTone(freqs, dur, type, vol) {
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
            g.gain.linearRampToValueAtTime(vol || 0.028, now + i * 0.055 + 0.01);
            g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + dur);
            osc.connect(g); g.connect(ac.destination);
            osc.start(now + i * 0.055); osc.stop(now + i * 0.055 + dur + 0.02);
          } catch (e) {}
        });
      }

      var FLAVORS = [
        { glaze: '#fff6e6', edge: '#d9be98', drizzle: '#f0cfa0', sprinkle: '#e898a8' },
        { glaze: '#f7a8b8', edge: '#cc7486', drizzle: '#fff0f3', sprinkle: '#ffd27d' },
        { glaze: '#5c3a2c', edge: '#3a2219', drizzle: '#8a5b46', sprinkle: '#f8d29c' },
        { glaze: '#9ec28e', edge: '#6d945d', drizzle: '#ebf4e4', sprinkle: '#f7a8b8' },
        { glaze: '#d9934c', edge: '#a66529', drizzle: '#fce3ba', sprinkle: '#fff6e6' }
      ];

      var W = 380, H = 420, dpr = 1;
      function resizeCanvas() {
        var r = stage.getBoundingClientRect();
        W = Math.max(260, Math.floor(r.width || 380));
        H = Math.max(260, Math.floor(r.height || 420));
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.floor(W * dpr);
        canvas.height = Math.floor(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        plate.y = H - 36;
        plate.x = Math.max(plate.w * 0.5 + 8, Math.min(W - plate.w * 0.5 - 8, plate.x));
      }

      var running = false;
      var rafId = null;
      var lastTs = 0;
      var timeLeft = cfg.gameDuration;
      var score = 0;
      var hearts = 3;
      var streak = 0;
      var rushTimer = 0;
      var shrinkTimer = 0;
      var waveNum = 1;
      var waveBanner = '';
      var waveBannerTimer = 0;
      var shakeTimer = 0;
      var hitFlash = 0;
      var nextSpawn = 0;
      var items = [];
      var particles = [];
      var floats = [];
      var plate = { x: 190, y: 384, w: 64, baseW: 64, targetX: 190, bounce: 0 };
      var keys = { left: false, right: false };

      function syncHud() {
        var mult = rushTimer > 0 ? 3 : (streak >= 6 ? 2 : 1);
        scoreEl.textContent = String(score);
        progEl.style.width = Math.min(100, Math.round((score / cfg.targetScore) * 100)) + '%';
        multEl.textContent = '×' + mult + (rushTimer > 0 ? ' ★' : '');
        var hStr = '';
        for (var i = 0; i < 3; i++) {
          hStr += '<svg viewBox="0 0 24 24" width="14" height="14" style="display:block;"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="' + (i < hearts ? '#e84366' : '#e6d6c8') + '" stroke="' + (i < hearts ? '#a82240' : '#c9b6a7') + '" stroke-width="1.2"/></svg>';
        }
        heartsEl.innerHTML = hStr;
        timeEl.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none"><circle cx="12" cy="13" r="8" fill="#f7d38a" stroke="#784b18" stroke-width="1.8"/><path d="M9 3h6M12 13V9M12 13l3 2" stroke="#784b18" stroke-width="1.8" stroke-linecap="round"/></svg>' + Math.max(0, Math.ceil(timeLeft)) + ' s';
      }

      function burst(x, y, color, count) {
        for (var i = 0; i < count; i++) {
          var a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
          var sp = 55 + Math.random() * 95;
          particles.push({
            x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 42,
            life: 0.72, color: color, r: 2 + Math.random() * 2.6,
            rot: Math.random() * Math.PI, sprinkle: i % 2 === 0
          });
        }
      }

      function spawnItem(forcedKind) {
        var elapsed = cfg.gameDuration - timeLeft;
        var progress = Math.min(1, elapsed / Math.max(10, cfg.gameDuration));
        var newWave = progress < 0.25 ? 1 : (progress < 0.55 ? 2 : (progress < 0.8 ? 3 : 4));
        if (newWave > waveNum) {
          waveNum = newWave;
          waveBanner = waveNum === 2 ? 'WAVE 2 · RUSH HOUR' : (waveNum === 3 ? 'WAVE 3 · STORM!' : 'FINAL FRENZY!');
          waveBannerTimer = 1.6;
          playTone([392, 523.25], 0.22, 'triangle', 0.025);
        }

        var r = Math.random();
        var kind = forcedKind || 'classic';
        if (!forcedKind) {
          var burntChance = 0.22 + waveNum * 0.045;
          if (r < burntChance) kind = 'burnt';
          else if (r < burntChance + 0.06) kind = 'gold';
          else if (r < burntChance + 0.105) kind = 'berry';
        }

        var size = kind === 'gold' ? 18 : (kind === 'burnt' ? 18 : 17);
        var baseSpeed = (188 + waveNum * 38 + Math.random() * 62);
        if (kind === 'gold') baseSpeed *= 1.48;
        if (kind === 'burnt' && waveNum >= 3) baseSpeed *= 1.2;

        return {
          kind: kind,
          x: 28 + Math.random() * Math.max(40, W - 56),
          y: -26,
          vy: baseSpeed,
          vx: (waveNum >= 2 && Math.random() < 0.55) ? ((Math.random() < 0.5 ? -1 : 1) * (58 + waveNum * 22)) : 0,
          sway: Math.random() * Math.PI * 2,
          swayAmp: kind === 'gold' ? 86 : (waveNum >= 3 ? 52 : 26),
          size: size,
          flavor: FLAVORS[Math.floor(Math.random() * FLAVORS.length)],
          rot: (Math.random() - 0.5) * 0.3
        };
      }

      function drawBackdrop(ts) {
        // Warm blush-cream bakery wall with subtle vertical sheen
        var bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#fae8d8');
        bg.addColorStop(0.76, '#f6e1ce');
        bg.addColorStop(1, '#edd2ba');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        // Bold scalloped patisserie awning along top
        var stripeW = 30;
        var count = Math.ceil(W / stripeW) + 1;
        for (var i = 0; i < count; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#edd0bc' : '#fff8f0';
          ctx.beginPath();
          ctx.rect(i * stripeW, 0, stripeW, 18);
          ctx.arc(i * stripeW + stripeW * 0.5, 18, stripeW * 0.5, 0, Math.PI);
          ctx.fill();
        }

        // Faint bakery cake-stand silhouettes on bottom left & right for depth
        ctx.fillStyle = 'rgba(218, 188, 160, 0.36)';
        ctx.fillRect(10, H - 72, 54, 48);
        ctx.beginPath(); ctx.ellipse(37, H - 80, 22, 10, 0, Math.PI, Math.PI * 2); ctx.fill();
        ctx.fillRect(W - 64, H - 64, 54, 40);
        ctx.beginPath(); ctx.ellipse(W - 37, H - 72, 24, 11, 0, Math.PI, Math.PI * 2); ctx.fill();

        // Warm wooden countertop ledge at bottom
        ctx.fillStyle = '#e7cbb2';
        ctx.fillRect(0, H - 24, W, 24);
        ctx.fillStyle = rushTimer > 0 ? '#f0b957' : '#d5b293';
        ctx.fillRect(0, H - 24, W, 2);

        // Soft floating sugar dust
        ctx.fillStyle = 'rgba(255, 250, 240, 0.45)';
        for (var d = 0; d < 12; d++) {
          var dx = (d * 61 + ts * 0.012 * (d % 2 === 0 ? 1 : -0.6) + 9999) % W;
          var dy = (d * 47 + ts * 0.02 + d * 13) % (H - 28);
          ctx.beginPath();
          ctx.arc(dx, dy, 1.2 + (d % 3) * 0.6, 0, Math.PI * 2);
          ctx.fill();
        }

        // Shimmer sparkles during Sugar Rush
        if (rushTimer > 0) {
          for (var s = 0; s < 6; s++) {
            var sx = ((ts * 0.04 + s * 73) % W);
            var sy = ((ts * 0.06 + s * 91) % (H - 30));
            ctx.fillStyle = 'rgba(245, 197, 66, 0.55)';
            ctx.beginPath(); ctx.arc(sx, sy, 2.2, 0, Math.PI * 2); ctx.fill();
          }
        }
      }

      function drawItem(it, ts) {
        var s = it.size * 1.18;
        // Subtle vertical falling motion lines behind each puff
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(it.x - s * 0.48, it.y - s * 1.45); ctx.lineTo(it.x - s * 0.48, it.y - s * 0.55);
        ctx.moveTo(it.x + s * 0.44, it.y - s * 1.85); ctx.lineTo(it.x + s * 0.44, it.y - s * 0.72);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.translate(it.x, it.y);
        ctx.rotate(it.rot);

        if (it.kind === 'burnt') {
          // 3 wavy smoke lines above smoky burnt puff
          ctx.strokeStyle = 'rgba(90, 74, 68, 0.55)';
          ctx.lineWidth = 1.7;
          ctx.lineCap = 'round';
          for (var sm = -1; sm <= 1; sm++) {
            ctx.beginPath();
            ctx.moveTo(sm * 7, -s * 0.62);
            ctx.quadraticCurveTo(sm * 7 - 4, -s * 0.92, sm * 7 + 2, -s * 1.24);
            ctx.stroke();
          }
          ctx.fillStyle = '#3a2219';
          ctx.strokeStyle = '#6c2e1c';
          ctx.lineWidth = 1.9;
          ctx.beginPath(); ctx.ellipse(0, 2, s * 0.9, s * 0.54, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = '#f05a52';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(-4, -2); ctx.lineTo(4, 6);
          ctx.moveTo(4, -2); ctx.lineTo(-4, 6);
          ctx.stroke();
        } else {
          if (it.kind === 'gold') {
            var spk = Math.sin(ts * 0.01) * 0.5 + 0.5;
            var gh = ctx.createRadialGradient(0, -s * 0.05, 4, 0, -s * 0.05, s * 2.25);
            gh.addColorStop(0, 'rgba(255, 224, 110, ' + (0.62 + spk * 0.2) + ')');
            gh.addColorStop(0.55, 'rgba(255, 238, 165, 0.28)');
            gh.addColorStop(1, 'rgba(255, 238, 165, 0)');
            ctx.fillStyle = gh;
            ctx.beginPath(); ctx.arc(0, -s * 0.05, s * 2.25, 0, Math.PI * 2); ctx.fill();
          }

          // Baked choux base with rich espresso outline
          ctx.fillStyle = it.kind === 'gold' ? '#e8ac44' : '#e09a4e';
          ctx.strokeStyle = '#5c3116';
          ctx.lineWidth = 1.65;
          ctx.beginPath(); ctx.ellipse(0, s * 0.24, s * 0.9, s * 0.42, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

          // Fluffy ruffled whipped cream filling
          ctx.fillStyle = '#fffcf5';
          ctx.beginPath();
          ctx.ellipse(-s * 0.46, s * 0.06, s * 0.34, s * 0.24, 0, 0, Math.PI * 2);
          ctx.ellipse(0, s * 0.08, s * 0.42, s * 0.26, 0, 0, Math.PI * 2);
          ctx.ellipse(s * 0.46, s * 0.06, s * 0.34, s * 0.24, 0, 0, Math.PI * 2);
          ctx.fill();

          // Top glaze dome
          var gCol = it.kind === 'gold' ? '#f7c552' : (it.kind === 'berry' ? '#ff9db8' : it.flavor.glaze);
          var eCol = it.kind === 'gold' ? '#8c5a10' : (it.kind === 'berry' ? '#a6415e' : '#5c3116');
          ctx.fillStyle = gCol;
          ctx.strokeStyle = eCol;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.ellipse(0, -s * 0.16, s * 0.82, s * 0.46, 0, Math.PI, Math.PI * 2);
          ctx.quadraticCurveTo(s * 0.82, s * 0.06, 0, -s * 0.02);
          ctx.quadraticCurveTo(-s * 0.82, s * 0.06, -s * 0.82, -s * 0.16);
          ctx.closePath(); ctx.fill(); ctx.stroke();

          // Glossy shine highlight
          ctx.fillStyle = 'rgba(255,255,255,0.75)';
          ctx.beginPath(); ctx.ellipse(-s * 0.26, -s * 0.36, s * 0.2, s * 0.08, -0.35, 0, Math.PI * 2); ctx.fill();

          if (it.kind === 'gold') {
            ctx.fillStyle = '#ffd95e';
            ctx.strokeStyle = '#7d500a';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(-7, -s * 0.56); ctx.lineTo(-9, -s * 0.96); ctx.lineTo(-3, -s * 0.72);
            ctx.lineTo(0, -s * 1.06); ctx.lineTo(3, -s * 0.72); ctx.lineTo(9, -s * 0.96);
            ctx.lineTo(7, -s * 0.56); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#f5b82e';
            ctx.beginPath();
            ctx.arc(-s * 1.08, -s * 0.25, 2.3, 0, Math.PI * 2);
            ctx.arc(s * 1.08, -s * 0.35, 2.5, 0, Math.PI * 2);
            ctx.arc(0, s * 0.95, 2, 0, Math.PI * 2);
            ctx.fill();
          } else if (it.kind === 'berry') {
            // Glossy strawberry topper + green leaf
            ctx.fillStyle = '#e0283d';
            ctx.strokeStyle = '#7d1420';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(0, -s * 0.92);
            ctx.quadraticCurveTo(6.5, -s * 0.78, 4.5, -s * 0.5);
            ctx.quadraticCurveTo(0, -s * 0.42, -4.5, -s * 0.5);
            ctx.quadraticCurveTo(-6.5, -s * 0.78, 0, -s * 0.92);
            ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#539e46';
            ctx.beginPath();
            ctx.ellipse(-2.5, -s * 0.92, 3, 1.4, -0.45, 0, Math.PI * 2);
            ctx.ellipse(2.5, -s * 0.92, 3, 1.4, 0.45, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      function drawPlate() {
        var pw = plate.w * 1.38;
        var by = plate.y - 6 + plate.bounce * 5;
        var sx = 1 + plate.bounce * 0.06;
        var sy = 1 - plate.bounce * 0.06;
        ctx.save();
        ctx.translate(plate.x, by);
        ctx.scale(sx, sy);

        // Grounded oval shadow under bowl
        ctx.fillStyle = 'rgba(110, 68, 36, 0.24)';
        ctx.beginPath(); ctx.ellipse(0, 20, pw * 0.36, 6, 0, 0, Math.PI * 2); ctx.fill();

        // Rounded porcelain bowl body
        ctx.fillStyle = '#fffdf9';
        ctx.strokeStyle = '#b57b30';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-pw * 0.5, 0);
        ctx.quadraticCurveTo(-pw * 0.42, 19, -pw * 0.2, 20);
        ctx.lineTo(pw * 0.2, 20);
        ctx.quadraticCurveTo(pw * 0.42, 19, pw * 0.5, 0);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Gold base foot band
        ctx.fillStyle = '#e8b354';
        ctx.fillRect(-pw * 0.2, 17, pw * 0.4, 3);

        // Top gold rim oval + inner cream dish
        ctx.fillStyle = '#f5ca6e';
        ctx.strokeStyle = '#9c6a1f';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.ellipse(0, 0, pw * 0.5, 8.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fffdf9';
        ctx.beginPath(); ctx.ellipse(0, 0.4, pw * 0.42, 6, 0, 0, Math.PI * 2); ctx.fill();

        // Cute golden patisserie bow centered on front of bowl
        ctx.fillStyle = '#f5be4e';
        ctx.strokeStyle = '#7d500a';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(0, 12); ctx.quadraticCurveTo(-8, 6, -9, 13); ctx.quadraticCurveTo(-6, 17, 0, 12);
        ctx.moveTo(0, 12); ctx.quadraticCurveTo(8, 6, 9, 13); ctx.quadraticCurveTo(6, 17, 0, 12);
        ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 12, 2.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // 3 celebratory golden rays above the bowl
        ctx.strokeStyle = rushTimer > 0 ? '#f0a61c' : '#f2be4c';
        ctx.lineWidth = rushTimer > 0 ? 3.2 : 2.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-10, -14); ctx.lineTo(-14, -22);
        ctx.moveTo(0, -16);   ctx.lineTo(0, -25);
        ctx.moveTo(10, -14);  ctx.lineTo(14, -22);
        ctx.stroke();

        ctx.restore();
      }

      var celebrationActive = false;
      var confetti = [];
      function startCelebration(tierName) {
        celebrationActive = true;
        confetti = [];
        var palette = /Gold/.test(tierName)
          ? ['#f5c542', '#ffe694', '#fff7d6', '#e5a05b', '#f7a8b8']
          : (/Silver/.test(tierName)
            ? ['#cbd5e1', '#e2e8f0', '#f5c542', '#f7a8b8', '#9ec28e']
            : ['#d9934c', '#f6c08a', '#f7a8b8', '#fff4df', '#9ec28e']);
        for (var c = 0; c < 46; c++) {
          confetti.push({
            x: Math.random() * W,
            y: -15 - Math.random() * H * 0.5,
            vx: (Math.random() - 0.5) * 48,
            vy: 65 + Math.random() * 95,
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 7,
            w: 5 + Math.random() * 4,
            h: 2.8 + Math.random() * 2,
            color: palette[c % palette.length]
          });
        }
        lastTs = performance.now();
        if (!rafId) rafId = requestAnimationFrame(celebrationLoop);
      }
      function celebrationLoop(ts) {
        if (!celebrationActive || running) { rafId = null; return; }
        if (document.hidden) { rafId = null; return; }
        var dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
        lastTs = ts;
        ctx.clearRect(0, 0, W, H);
        drawBackdrop(ts);
        for (var i = 0; i < confetti.length; i++) {
          var cf = confetti[i];
          cf.y += cf.vy * dt;
          cf.x += cf.vx * dt + Math.sin(ts * 0.003 + i) * 12 * dt;
          cf.rot += cf.vr * dt;
          if (cf.y > H + 16) { cf.y = -12; cf.x = Math.random() * W; }
          ctx.save();
          ctx.translate(cf.x, cf.y);
          ctx.rotate(cf.rot);
          ctx.fillStyle = cf.color;
          ctx.fillRect(-cf.w * 0.5, -cf.h * 0.5, cf.w, cf.h);
          ctx.restore();
        }
        rafId = requestAnimationFrame(celebrationLoop);
      }

      function endRound() {
        running = false;
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        var best = Math.max(score, getBestScore());
        try { localStorage.setItem(BEST_KEY, String(best)); } catch (e) {}
        var tier = getTierForScore(score);
        var bestTier = getTierForScore(best);
        var showTier = tier || bestTier;
        var left = getAttemptsLeft();

        bestEl.textContent = 'Score: ' + score + ' · Best: ' + best + (left === Infinity ? '' : (' · ' + (left > 0 ? (left + ' left') : formatResetText())));
        if (showTier) {
          unlockedCode = showTier.code;
          if (codeEl) codeEl.textContent = showTier.code;
          if (crestEl) crestEl.style.display = 'block';
          if (crestTextEl) {
            crestTextEl.textContent = /Gold/.test(showTier.name) ? 'GOLD TIER' : (/Silver/.test(showTier.name) ? 'SILVER TIER' : 'BRONZE TIER');
          }
          endKicker.style.display = 'none';
          endTitle.textContent = showTier.label + ' Unlocked';
          var rankTag = /Gold/.test(showTier.name) ? 'Master Pastry Chef! ' : (/Silver/.test(showTier.name) ? 'Star Baker! ' : 'Sweet Catch! ');
          endSub.textContent = left <= 0 ? (rankTag + 'Best reward saved below.') : (showTier.next ? (rankTag + 'Beat ' + showTier.next) : 'Master Pastry Chef! Max reward unlocked.');
          couponBox.style.display = 'inline-flex';
          couponBox.style.borderColor = /Gold/.test(showTier.name) ? '#c89a28' : (/Silver/.test(showTier.name) ? '#94a3b8' : cfg.accentColor);
          ctaEl.style.display = 'inline-flex';
          track('win', { prize: showTier.label, code: showTier.code, score: score, tier: showTier.name });
          playTone(/Gold/.test(showTier.name) ? [523.25, 659.25, 783.99, 1046.5, 1318.5] : [523.25, 659.25, 783.99, 1046.5], 0.58, 'triangle', 0.032);
          startCelebration(showTier.name);
        } else {
          celebrationActive = false;
          if (crestEl) crestEl.style.display = 'none';
          endKicker.style.display = '';
          endKicker.textContent = left <= 0 ? 'No Tries Left' : (hearts <= 0 ? 'Out of Hearts' : 'Time Up');
          endTitle.textContent = score + ' pts';
          endSub.textContent = left <= 0 ? 'Thanks for playing!' : ((cfg.targetScore - score) + ' more pts for ' + cfg.bronzeLabel);
          couponBox.style.display = 'none';
          ctaEl.style.display = 'none';
          playTone([320, 260], 0.25, 'sine', 0.025);
        }
        syncTriesUI();
        endOv.classList.remove('is-hidden');
      }

      function startRound() {
        if (getAttemptsLeft() <= 0) { syncTriesUI(); return; }
        celebrationActive = false;
        confetti = [];
        incAttemptsUsed();
        syncTriesUI();
        resizeCanvas();
        items = [];
        particles = [];
        floats = [];
        score = 0;
        hearts = 3;
        streak = 0;
        rushTimer = 0;
        shrinkTimer = 0;
        waveNum = 1;
        waveBanner = 'WAVE 1 · READY!';
        waveBannerTimer = 1.25;
        shakeTimer = 0;
        hitFlash = 0;
        timeLeft = cfg.gameDuration;
        nextSpawn = 0.2;
        plate.w = plate.baseW;
        plate.x = W * 0.5;
        plate.targetX = W * 0.5;
        plate.bounce = 0;
        startOv.classList.add('is-hidden');
        endOv.classList.add('is-hidden');
        syncHud();
        running = true;
        track('play', { label: 'start' });
        lastTs = performance.now();
        getAc();
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(loop);
      }

      function loop(ts) {
        if (!running) { rafId = null; return; }
        var dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
        lastTs = ts;

        timeLeft -= dt;
        if (rushTimer > 0) rushTimer = Math.max(0, rushTimer - dt);
        if (shrinkTimer > 0) shrinkTimer = Math.max(0, shrinkTimer - dt);
        if (waveBannerTimer > 0) waveBannerTimer = Math.max(0, waveBannerTimer - dt);
        if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);
        if (hitFlash > 0) hitFlash = Math.max(0, hitFlash - dt * 2.5);
        plate.bounce = Math.max(0, plate.bounce - dt * 6);

        var targetW = shrinkTimer > 0 ? 44 : (rushTimer > 0 ? 78 : plate.baseW);
        plate.w += (targetW - plate.w) * Math.min(1, dt * 10);

        if (keys.left) plate.targetX -= 420 * dt;
        if (keys.right) plate.targetX += 420 * dt;
        plate.targetX = Math.max(plate.w * 0.5 + 6, Math.min(W - plate.w * 0.5 - 6, plate.targetX));
        plate.x += (plate.targetX - plate.x) * Math.min(1, dt * 22);

        nextSpawn -= dt;
        if (nextSpawn <= 0) {
          items.push(spawnItem());
          // Twin drops in Wave 2+ and frantic pairs in Wave 4!
          if ((waveNum === 2 && Math.random() < 0.26) || (waveNum >= 3 && Math.random() < 0.44)) {
            items.push(spawnItem(Math.random() < 0.55 ? 'burnt' : 'classic'));
          }
          var gap = Math.max(0.28, 0.78 - (waveNum - 1) * 0.14);
          nextSpawn = gap + Math.random() * 0.22;
        }

        ctx.save();
        if (shakeTimer > 0) {
          var mag = shakeTimer * 18;
          ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
        }

        ctx.clearRect(-10, -10, W + 20, H + 20);
        drawBackdrop(ts);

        for (var i = items.length - 1; i >= 0; i--) {
          var it = items[i];
          it.y += it.vy * dt;
          it.sway += dt * (it.kind === 'gold' ? 3.8 : 2.6);
          it.x += (it.vx + Math.sin(it.sway) * it.swayAmp) * dt;
          if (it.x < it.size + 8) { it.x = it.size + 8; it.vx = Math.abs(it.vx); }
          if (it.x > W - it.size - 8) { it.x = W - it.size - 8; it.vx = -Math.abs(it.vx); }

          var dx = Math.abs(it.x - plate.x);
          if (it.y + it.size * 0.5 >= plate.y - 8 && it.y - it.size * 0.5 <= plate.y + 12 &&
              dx <= plate.w * 0.54 + it.size * 0.36) {
            plate.bounce = 1;
            if (it.kind === 'burnt') {
              hearts = Math.max(0, hearts - 1);
              streak = 0;
              shrinkTimer = 3.5;
              shakeTimer = 0.28;
              hitFlash = 0.68;
              burst(it.x, it.y, '#d65b48', 12);
              floats.push({ x: it.x, y: it.y - 10, text: 'Shrunk! −1♥', color: '#b53a2a', life: 0.95 });
              playTone([180, 110], 0.24, 'sawtooth', 0.024);
            } else {
              streak++;
              var isPerfect = dx <= 9;
              var mult = rushTimer > 0 ? 3 : (streak >= 6 ? 2 : 1);
              var pts = (it.kind === 'gold' ? 4 : (it.kind === 'berry' ? 2 : 1)) + (isPerfect ? 1 : 0);
              score += pts * mult;
              if (it.kind === 'gold') {
                rushTimer = 3.0;
                shrinkTimer = 0;
                burst(it.x, it.y, '#f5c542', 18);
                floats.push({ x: it.x, y: it.y - 12, text: '+' + (pts * mult) + ' GOLD ★', color: '#a86c08', life: 1.05 });
                playTone([523.25, 659.25, 783.99], 0.35, 'sine', 0.028);
              } else if (it.kind === 'berry') {
                if (hearts < 3) hearts++;
                shrinkTimer = 0;
                burst(it.x, it.y, '#f27997', 12);
                floats.push({ x: it.x, y: it.y - 12, text: '+' + (pts * mult) + ' +♥', color: '#b8375a', life: 0.95 });
                playTone([493.88, 659.25], 0.25, 'sine', 0.026);
              } else {
                burst(it.x, it.y, it.flavor.glaze, isPerfect ? 12 : 8);
                floats.push({
                  x: it.x, y: it.y - 8,
                  text: isPerfect ? 'PERFECT +' + (pts * mult) : '+' + (pts * mult),
                  color: isPerfect ? '#b66828' : '#4f3222',
                  life: 0.85
                });
                playTone(isPerfect ? [520, 820] : [440, 700], 0.14, 'sine', 0.022);
              }
            }
            items.splice(i, 1);
            syncHud();
            continue;
          }

          drawItem(it, ts);
          if (it.y > H + 30) {
            // Miss penalty: dropping a good puff resets streak & deducts 1 pt!
            if (it.kind !== 'burnt') {
              streak = 0;
              if (score > 0) score = Math.max(0, score - 1);
              floats.push({ x: Math.max(46, Math.min(W - 46, it.x)), y: H - 46, text: 'Missed! −1', color: '#a35244', life: 0.65 });
            }
            items.splice(i, 1);
          }
        }

        drawPlate();

        for (var p = particles.length - 1; p >= 0; p--) {
          var pt = particles[p];
          pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 190 * dt; pt.life -= dt * 1.35;
          if (pt.life <= 0) { particles.splice(p, 1); continue; }
          ctx.save();
          ctx.globalAlpha = Math.max(0, pt.life);
          ctx.translate(pt.x, pt.y);
          ctx.fillStyle = pt.color;
          if (pt.sprinkle) {
            ctx.rotate(pt.rot);
            ctx.fillRect(-3, -1.3, 6, 2.6);
          } else {
            ctx.beginPath(); ctx.arc(0, 0, pt.r, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        }

        ctx.font = '800 13px sans-serif';
        ctx.textAlign = 'center';
        for (var f = floats.length - 1; f >= 0; f--) {
          var fl = floats[f];
          fl.y -= 34 * dt; fl.life -= dt * 1.25;
          if (fl.life <= 0) { floats.splice(f, 1); continue; }
          ctx.globalAlpha = Math.max(0, fl.life);
          ctx.fillStyle = fl.color;
          ctx.fillText(fl.text, fl.x, fl.y);
        }
        ctx.globalAlpha = 1;

        if (hitFlash > 0.01) {
          ctx.fillStyle = 'rgba(200, 75, 58, ' + (hitFlash * 0.22) + ')';
          ctx.fillRect(0, 0, W, H);
        }

        // Last-heart subtle pulsing danger glow along bottom edge
        if (hearts === 1) {
          var pulse = 0.08 + Math.sin(ts * 0.01) * 0.05;
          var dg = ctx.createLinearGradient(0, H - 64, 0, H);
          dg.addColorStop(0, 'rgba(200, 75, 58, 0)');
          dg.addColorStop(1, 'rgba(200, 75, 58, ' + pulse + ')');
          ctx.fillStyle = dg;
          ctx.fillRect(0, H - 64, W, 64);
        }

        // Wave transition banner
        if (waveBannerTimer > 0 && waveBanner) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, waveBannerTimer * 1.4);
          ctx.font = '800 16px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = '#5a3622';
          ctx.fillText(waveBanner, W * 0.5, H * 0.42);
          ctx.restore();
        }

        ctx.restore();

        syncHud();
        if (timeLeft <= 0 || hearts <= 0) { endRound(); return; }
        rafId = requestAnimationFrame(loop);
      }

      function openModal() {
        backdrop.classList.add('is-open');
        track('open', { label: 'launcher' });
        resizeCanvas();
        ctx.clearRect(0, 0, W, H);
        drawBackdrop(0);
        syncTriesUI();
        if (getAttemptsLeft() <= 0) {
          var bt = getTierForScore(getBestScore());
          startOv.classList.add('is-hidden');
          endKicker.textContent = bt ? bt.name : 'No Tries Left';
          endTitle.textContent = bt ? (bt.label + ' Unlocked') : 'Thanks for playing!';
          endSub.textContent = bt ? 'Your best reward code is saved below.' : 'You used all attempts.';
          bestEl.textContent = 'Best: ' + getBestScore() + ' pts · ' + formatResetText();
          if (bt) {
            unlockedCode = bt.code;
            if (codeEl) codeEl.textContent = bt.code;
            if (crestEl) crestEl.style.display = 'block';
            if (crestTextEl) {
              crestTextEl.textContent = /Gold/.test(bt.name) ? 'GOLD TIER' : (/Silver/.test(bt.name) ? 'SILVER TIER' : 'BRONZE TIER');
            }
            endKicker.style.display = 'none';
            couponBox.style.display = 'inline-flex';
            couponBox.style.borderColor = /Gold/.test(bt.name) ? '#c89a28' : (/Silver/.test(bt.name) ? '#94a3b8' : cfg.accentColor);
            ctaEl.style.display = 'inline-flex';
          } else {
            if (crestEl) crestEl.style.display = 'none';
            endKicker.style.display = '';
            couponBox.style.display = 'none';
            ctaEl.style.display = 'none';
          }
          endOv.classList.remove('is-hidden');
        }
      }
      function closeModal(reason) {
        running = false;
        celebrationActive = false;
        confetti = [];
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        items = [];
        particles = [];
        floats = [];
        backdrop.classList.remove('is-open');
        endOv.classList.add('is-hidden');
        startOv.classList.remove('is-hidden');
        track('dismiss', { label: reason || 'modal_close' });
      }

      function moveFromPointer(clientX) {
        var r = stage.getBoundingClientRect();
        plate.targetX = clientX - r.left;
      }

      function onStagePointerMove(e) { if (running) moveFromPointer(e.clientX); }
      function onStageTouchMove(e) {
        if (!running || !e.touches || !e.touches[0]) return;
        e.preventDefault();
        moveFromPointer(e.touches[0].clientX);
      }
      function onKeyDown(e) {
        if (e.key === 'ArrowLeft') keys.left = true;
        if (e.key === 'ArrowRight') keys.right = true;
        if (e.key === 'Escape' && backdrop.classList.contains('is-open')) closeModal('escape');
      }
      function onKeyUp(e) {
        if (e.key === 'ArrowLeft') keys.left = false;
        if (e.key === 'ArrowRight') keys.right = false;
      }
      function onCopy() {
        var code = unlockedCode;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).catch(function(){});
          }
        } catch (e) {}
        copyBtn.textContent = 'Copied ✓';
        track('copy', { code: unlockedCode, label: 'coupon_code' });
        setTimeout(function () { copyBtn.textContent = 'Copy'; }, 1600);
      }
      function onMute() {
        soundOn = !soundOn;
        muteBtn.innerHTML = soundOn
          ? '<svg viewBox="0 0 24 24" width="14" height="14" fill="#5278b8"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>'
          : '<svg viewBox="0 0 24 24" width="14" height="14" fill="#9c8a7e"><path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.97 6.97 0 0 1 14 18.97v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z"/></svg>';
      }
      function onBackdropClick(e) {
        if (e.target === backdrop) closeModal('backdrop');
      }

      function onHideToggle() {
        try { localStorage.setItem(HIDE_KEY, hideBtnChk && hideBtnChk.checked ? '1' : '0'); } catch (e) {}
        applyHideBtn();
      }

      launcher.addEventListener('click', openModal);
      if (hideBtnChk) hideBtnChk.addEventListener('change', onHideToggle);

      // Periodic rotating whisper tooltip that slides out & tucks back neatly
      var tipEl = launcher.querySelector('.launcher-tip');
      var tipLines = [
        cfg.triggerText,
        'Catch & win a treat!',
        'Hit ' + cfg.goldScore + ' pts for ' + cfg.goldLabel,
        'Cream Puff Day'
      ];
      var tipIdx = 0;
      function flashTip() {
        if (!launcher || backdrop.classList.contains('is-open')) return;
        if (tipEl) {
          tipEl.textContent = tipLines[tipIdx % tipLines.length];
          tipIdx++;
        }
        launcher.classList.add('show-tip');
        setTimeout(function () { if (launcher) launcher.classList.remove('show-tip'); }, 4000);
      }
      var tipTimer = setTimeout(flashTip, 2200);
      var tipInterval = setInterval(flashTip, 13000);
      closeBtn.addEventListener('click', function () { closeModal('modal_close'); });
      ctaEl.addEventListener('click', function () { track('click', { url: cfg.ctaUrl, code: unlockedCode, label: 'cta_button' }); });
      backdrop.addEventListener('click', onBackdropClick);
      playBtn.addEventListener('click', startRound);
      retryBtn.addEventListener('click', startRound);
      copyBtn.addEventListener('click', onCopy);
      muteBtn.addEventListener('click', onMute);
      stage.addEventListener('pointermove', onStagePointerMove, { passive: true });
      stage.addEventListener('touchstart', onStageTouchMove, { passive: false });
      stage.addEventListener('touchmove', onStageTouchMove, { passive: false });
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
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);
      window.addEventListener('resize', resizeCanvas, { passive: true });

      window.szfyComboCleanup = function () {
        running = false;
        clearTimeout(tipTimer);
        clearInterval(tipInterval);
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        document.removeEventListener('visibilitychange', onVisibility);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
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

if (typeof window !== 'undefined' && window.SeazonifyController && typeof window.SeazonifyController.injectComboEffect === 'function') {
  window.SeazonifyController.injectComboEffect(creamPuffCatchEffect);
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = creamPuffCatchEffect;
}
