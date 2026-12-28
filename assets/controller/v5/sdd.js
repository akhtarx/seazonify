(function () {
  /*
   * Seazonify Controller for Embed
   * Author: Seazonify
   * Copyright: © Seazonify
   * Version: 5.0.0
   * License: All Rights Reserved
   * Support: https://seazonify.com/contact
   * Source: https://github.com/akhtarx/seazonify
   */
  // --- Color & Font Variables ---
  const fontStack = "'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'";
  const gradient = 'linear-gradient(135deg, #3b82f6, #60a5fa, #22d3a8, #fbbf24)';
  const primary = '#3b82f6';
  const accent = '#22d3a8';
  const secondary = '#fbbf24';
  const muted = '#f8fafc';
  const cardLight = '#fff';
  const cardDark = '#181f2a';
  const border = '#e5e7eb';
  const text = '#334155';
  const mutedText = '#64748b';

  // --- Effect Storage ---
  let audioEffects = [];
  let visualEffects = [];
  let comboEffects = [];
  let comboConfig = {};
  let currentAudio = null;
  let currentVisual = null;
  let currentCombo = null;
  let audioElement = null;
  let visualElement = null;
  let visualStyle = null;
  let visualScript = null;
  let comboElement = null;
  let comboStyle = null;
  let comboScript = null;
  let audioPaused = false;
  let visualHidden = false;
  let comboHidden = false;
  let audioPauseTime = 0;

  // Flag for autoplay blocking & host media/route suspension
  let audioBlockedByAutoplay = false;
  let pausedAudioBySiteMedia = false;
  let pausedVisualBySiteMedia = false;
  let suspendedByRoute = false;
  let shouldSuspendForHostMedia = () => false;

  const currentScriptEl = document.currentScript || (() => {
    const scripts = document.getElementsByTagName('script');
    for (let i = scripts.length - 1; i >= 0; i--) {
      const s = scripts[i].src || '';
      if (s.indexOf('controller.js') !== -1 || s.indexOf('seazonify') !== -1) return scripts[i];
    }
    return null;
  })();

  const sidebarAttr = currentScriptEl ? (currentScriptEl.getAttribute('data-sidebar') || '').trim().toLowerCase() : '';
  const posAttr = currentScriptEl ? (currentScriptEl.getAttribute('data-position') || '').trim().toLowerCase() : '';
  const sidebarEnabled = sidebarAttr === 'true' || sidebarAttr === 'show' || sidebarAttr === 'visible' || sidebarAttr === 'auto-hide' || sidebarAttr === 'bottom-right' || sidebarAttr === 'bottom-left';
  const sidebarDisabled = !sidebarEnabled;
  const sidebarAutoHide = sidebarAttr === 'auto-hide';
  const sidebarPosition = (sidebarAttr === 'bottom-right' || posAttr === 'bottom-right')
    ? 'bottom-right'
    : ((sidebarAttr === 'bottom-left' || posAttr === 'bottom-left') ? 'bottom-left' : 'right');
  const allowAutoPopup = Boolean(currentScriptEl && currentScriptEl.getAttribute('data-auto-popup') === 'true');
  const respectHostMedia = !(currentScriptEl && currentScriptEl.getAttribute('data-respect-media') === 'false');
  const respectSensitiveRoutes = !(currentScriptEl && currentScriptEl.getAttribute('data-respect-routes') === 'false');
  const rawExcludePaths = currentScriptEl ? (currentScriptEl.getAttribute('data-exclude-paths') || '') : '';
  const excludePaths = rawExcludePaths
    ? rawExcludePaths.split(',').map(p => p.trim().toLowerCase()).filter(Boolean)
    : [];
  const audioAutoplayMode = (currentScriptEl && (currentScriptEl.getAttribute('data-audio-autoplay') || '').trim().toLowerCase()) || 'gesture';
  const hideBranding = Boolean(currentScriptEl && (currentScriptEl.getAttribute('data-hide-branding') || '').trim().toLowerCase() === 'true');
  const brandColor = currentScriptEl ? (currentScriptEl.getAttribute('data-brand-color') || '').trim() : '';
  const rawThemeAttr = currentScriptEl ? (currentScriptEl.getAttribute('data-theme') || '').trim().toLowerCase() : 'auto';

  function hasAnyEffects() {
    return audioEffects.length > 0 || visualEffects.length > 0 || comboEffects.length > 0;
  }

  const SENSITIVE_ROUTE_RE = /(?:^|\/)(?:cart|checkout|basket|bag|payment|payments|pay|billing|order|orders|login|signin|sign-in|signup|sign-up|register|auth|oauth|sso|password|reset-password|forgot-password|verify|otp|2fa|admin|wp-admin)(?:$|\/|-|_)/i;
  function isSensitiveRoute() {
    const path = (window.location.pathname || '/').toLowerCase();
    const hash = (window.location.hash || '').toLowerCase();
    const target = `${path}${hash.startsWith('#/') ? hash.slice(1) : ''}`;
    if (excludePaths.length > 0) {
      for (let i = 0; i < excludePaths.length; i++) {
        const rule = excludePaths[i];
        if (!rule) continue;
        if (rule.endsWith('*')) {
          if (target.startsWith(rule.slice(0, -1))) return true;
        } else if (target === rule || target.startsWith(rule.endsWith('/') ? rule : rule + '/')) {
          return true;
        }
      }
    }
    if (!respectSensitiveRoutes) return false;
    return SENSITIVE_ROUTE_RE.test(target);
  }

  // --- Asset Caching ---
  const logoUrl = 'https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/img/seazonify-logo.png';
  let cachedLogoImg = null;
  const loadedScripts = new Set(); // Track loaded scripts to prevent duplicates
  const loadedImages = new Set(); // Track loaded images for caching

  // --- Debug helper ---
  const dbg = () => { };

  // --- Audio consent persistence ---
  const AUDIO_CONSENT_KEY = 'seazonify_audio_consent';
  const NO_AUTO_POPUP_KEY = 'seazonify_no_auto_popup';
  const FIRST_SEEN_KEY = 'seazonify_first_seen';
  const getAudioConsent = () => {
    try { return localStorage.getItem(AUDIO_CONSENT_KEY) === '1'; } catch { return false; }
  };
  const setAudioConsent = (v) => {
    try { localStorage.setItem(AUDIO_CONSENT_KEY, v ? '1' : '0'); } catch { }
    dbg('audio consent set', v);
  };
  const getNoAutoPopup = () => {
    try { return localStorage.getItem(NO_AUTO_POPUP_KEY) === '1'; } catch { return false; }
  };
  const setNoAutoPopup = (v) => {
    try { localStorage.setItem(NO_AUTO_POPUP_KEY, v ? '1' : '0'); } catch { }
    dbg('noAutoPopup set', v);
  };
  const hasFirstSeen = () => {
    try { return localStorage.getItem(FIRST_SEEN_KEY) === '1'; } catch { return false; }
  };
  const markFirstSeen = () => {
    try { localStorage.setItem(FIRST_SEEN_KEY, '1'); } catch { }
    dbg('first seen marked');
  };

  // --- Simplified Toggle Persistence ---
  const AUDIO_TOGGLE_KEY = 'seazonify_audio_toggle'; // '1' = active, '0' = inactive
  const VISUAL_TOGGLE_KEY = 'seazonify_visual_toggle'; // '1' = active, '0' = inactive
  const COMBO_TOGGLE_KEY = 'seazonify_combo_toggle'; // '1' = active, '0' = inactive
  const VISITED_KEY = 'seazonify_visited';

  const isFirstVisit = () => {
    try { return localStorage.getItem(VISITED_KEY) !== '1'; } catch { return true; }
  };

  const markVisited = () => {
    try { localStorage.setItem(VISITED_KEY, '1'); } catch { }
  };

  const getAudioToggle = () => {
    if (isFirstVisit()) return true; // Default ON
    try { return localStorage.getItem(AUDIO_TOGGLE_KEY) !== '0'; } catch { return true; }
  };

  const setAudioToggle = (v) => {
    try { localStorage.setItem(AUDIO_TOGGLE_KEY, v ? '1' : '0'); } catch { }
    markVisited();
  };

  const getVisualToggle = () => {
    if (isFirstVisit()) return true; // Default ON
    try { return localStorage.getItem(VISUAL_TOGGLE_KEY) !== '0'; } catch { return true; }
  };

  const setVisualToggle = (v) => {
    try { localStorage.setItem(VISUAL_TOGGLE_KEY, v ? '1' : '0'); } catch { }
    markVisited();
  };

  const getComboToggle = () => {
    if (isFirstVisit()) return true; // Default ON
    try { return localStorage.getItem(COMBO_TOGGLE_KEY) !== '0'; } catch { return true; }
  };

  const setComboToggle = (v) => {
    try { localStorage.setItem(COMBO_TOGGLE_KEY, v ? '1' : '0'); } catch { }
    markVisited();
  };

  // --- Detect dark mode ---
  const isDark = () => window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  // --- Asset Caching Functions ---
  function preloadLogo() {
    if (cachedLogoImg) return cachedLogoImg;

    cachedLogoImg = new Image();
    cachedLogoImg.src = logoUrl;
    cachedLogoImg.onload = () => { dbg('Logo cached'); };
    cachedLogoImg.onerror = () => { dbg('Logo cache failed'); };

    return cachedLogoImg;
  }

  function preloadImage(url) {
    if (loadedImages.has(url)) return Promise.resolve();

    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        loadedImages.add(url);
        dbg('Image cached', url);
        resolve();
      };
      img.onerror = () => {
        dbg('Image cache failed', url);
        reject();
      };
      img.src = url;
    });
  }

  function loadScriptOnce(url) {
    if (loadedScripts.has(url)) {
      dbg('Script already loaded', url);
      return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = url;
      script.async = true;
      script.onload = () => {
        loadedScripts.add(url);
        dbg('Script loaded', url);
        resolve();
      };
      script.onerror = () => {
        dbg('Script load failed', url);
        reject();
      };
      document.head.appendChild(script);
    });
  }

  // --- Shadow DOM Mount for Controller UI ---
  let controllerHost = null;
  let controllerRoot = null;
  function getControllerMount() {
    if (controllerRoot) return controllerRoot;
    const existing = document.getElementById('szfy-controller-host');
    if (existing) {
      controllerHost = existing;
      controllerRoot = existing.shadowRoot || existing;
      return controllerRoot;
    }
    controllerHost = document.createElement('div');
    controllerHost.id = 'szfy-controller-host';
    controllerHost.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;z-index:2147483647;overflow:visible;';
    controllerRoot = (typeof controllerHost.attachShadow === 'function')
      ? controllerHost.attachShadow({ mode: 'open' })
      : controllerHost;
    (document.body || document.documentElement).appendChild(controllerHost);
    return controllerRoot;
  }

  // --- Styles ---
  const style = document.createElement('style');
  style.textContent = `
    :host {
      all: initial;
      font-family: ${fontStack};
    }
    *, *::before, *::after {
      box-sizing: border-box;
    }
    .szfy-sidebar-btn {
      font-family: ${fontStack};
      position: fixed;
      top: 50%;
      right: 0;
      transform: translateY(-50%);
      z-index: 2147483646;
      background: #181f2a;
      color: #fff;
      border-radius: 40px 0 0 40px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.12);
      padding: 6px 12px 6px 8px;
      font-size: 0;
      cursor: pointer;
      border: 1px solid #232b3a;
      display: flex;
      align-items: center;
      gap: 0;
      transition: background 0.3s, box-shadow 0.2s, opacity 0.3s, transform 0.3s;
      opacity: 0.96;
      width: auto;
      height: auto;
    }
    .szfy-sidebar-btn.szfy-corner-br {
      top: auto;
      bottom: 20px;
      right: 20px;
      transform: none;
      border-radius: 9999px;
      padding: 10px;
    }
    .szfy-sidebar-btn.szfy-corner-bl {
      top: auto;
      bottom: 20px;
      left: 20px;
      right: auto;
      transform: none;
      border-radius: 9999px;
      padding: 10px;
    }
    .szfy-sidebar-btn.szfy-auto-hide.szfy-idle {
      opacity: 0.22;
      transform: translateY(-50%) translateX(65%);
    }
    .szfy-sidebar-btn.szfy-corner-br.szfy-auto-hide.szfy-idle,
    .szfy-sidebar-btn.szfy-corner-bl.szfy-auto-hide.szfy-idle {
      opacity: 0.25;
      transform: scale(0.88);
    }
    .szfy-sidebar-btn.szfy-auto-hide:hover,
    .szfy-sidebar-btn.szfy-auto-hide:focus-visible {
      opacity: 1;
      transform: translateY(-50%) translateX(0);
    }
    .szfy-sidebar-btn.szfy-corner-br.szfy-auto-hide:hover,
    .szfy-sidebar-btn.szfy-corner-br.szfy-auto-hide:focus-visible,
    .szfy-sidebar-btn.szfy-corner-bl.szfy-auto-hide:hover,
    .szfy-sidebar-btn.szfy-corner-bl.szfy-auto-hide:focus-visible {
      opacity: 1;
      transform: scale(1);
    }
    .szfy-sidebar-btn.white {
      background: #fff;
      color: #181f2a;
      border: 1px solid #e5e7eb;
    }
    .szfy-sidebar-btn:hover {
      background: #232b3a;
      box-shadow: 0 4px 18px rgba(0,0,0,0.13);
      opacity: 1;
    }
    .szfy-sidebar-logo {
      width: 22px;
      height: 22px;
      display: block;
      transition: width 0.2s, height 0.2s;
    }
    @media (max-width: 600px) {
      .szfy-sidebar-btn {
        padding: 4px 8px 4px 6px;
      }
      .szfy-sidebar-logo {
        width: 18px;
        height: 18px;
      }
    }
    .szfy-overlay {
      font-family: ${fontStack};
      position: fixed;
      inset: 0;
      background: rgba(8, 12, 21, 0.7);
      backdrop-filter: blur(8px);
      z-index: 2147483647;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: szfy-fade-in 0.2s ease-out;
    }
    @keyframes szfy-fade-in {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .szfy-modal {
      font-family: ${fontStack};
      background: rgba(24, 31, 42, 0.82);
      border-radius: 20px;
      box-shadow: 0 12px 40px rgba(0,0,0,0.3);
      border: 1px solid rgba(255, 255, 255, 0.08);
      padding: 18px 14px 14px 14px;
      min-width: 280px;
      max-width: 420px;
      max-height: 85vh;
      width: 90%;
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      animation: szfy-pop-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      color: #f8fafc;
      overflow-y: auto;
      scrollbar-width: none;
    }
    .szfy-modal::-webkit-scrollbar { display: none; }
    .szfy-nature {
      position: absolute;
      pointer-events: none;
      z-index: 0;
      opacity: 0.1;
      animation: szfy-nature-float 8s infinite alternate ease-in-out;
      filter: blur(0.5px);
    }
    @keyframes szfy-nature-float {
      0% { transform: translateY(0) rotate(0deg) scale(1); }
      100% { transform: translateY(-8px) rotate(2deg) scale(1.05); }
    }
    .szfy-nature.n1 { --c1: #2d5016; --c2: #4a7c59; --c3: #6b8e23; left: 8px; top: 12px; width: 36px; animation-delay: 0s; }
    .szfy-nature.n2 { --c1: #8b4513; --c2: #cd853f; --c3: #daa520; right: 12px; top: 24px; width: 32px; animation-delay: 1.8s; }
    .szfy-nature.n3 { --c1: #228b22; --c2: #32cd32; --c3: #90ee90; left: 32px; bottom: 16px; width: 28px; animation-delay: 3.2s; }
    .szfy-nature.n4 { --c1: #556b2f; --c2: #6b8e23; --c3: #9acd32; right: 24px; bottom: 8px; width: 40px; animation-delay: 2.4s; }
    .szfy-nature.n5 { --c1: #8b0000; --c2: #dc143c; --c3: #ff6347; left: 20px; top: 50%; width: 24px; animation-delay: 4.1s; }
    .szfy-nature.n6 { --c1: #2f4f4f; --c2: #708090; --c3: #a9a9a9; right: 40px; top: 60%; width: 30px; animation-delay: 1.5s; }
    @keyframes szfy-pop-in {
      from { transform: scale(0.96); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
    .szfy-modal .szfy-close {
      position: absolute;
      top: 10px;
      right: 10px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 18px;
      color: #94a3b8;
      cursor: pointer;
      transition: all 0.15s ease;
      width: 26px;
      height: 26px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10;
    }
    .szfy-modal .szfy-close:hover {
      color: #ef4444;
      background: rgba(239, 68, 68, 0.1);
      border-color: rgba(239, 68, 68, 0.2);
    }
    .szfy-modal .szfy-feedback {
      position: absolute;
      top: 10px;
      left: 10px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 14px;
      color: #94a3b8;
      cursor: pointer;
      transition: all 0.15s ease;
      width: 26px;
      height: 26px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10;
    }
    .szfy-modal .szfy-feedback:hover {
      color: #3b82f6;
      background: rgba(59, 130, 246, 0.1);
      border-color: rgba(59, 130, 246, 0.2);
    }
    .szfy-brand {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1px;
      margin-bottom: 10px;
      z-index: 2;
    }
    .szfy-brand img {
      height: 32px;
      width: 32px;
      border-radius: 9px;
      margin-bottom: 0;
    }
    .szfy-brand span {
      font-size: 1.35rem;
      font-weight: 800;
      letter-spacing: -0.01em;
      background: ${gradient};
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      display: block;
      text-align: center;
    }
    .szfy-message {
      font-size: 0.92rem;
      color: #cbd5e1;
      margin-bottom: 12px;
      text-align: center;
      font-weight: 500;
      line-height: 1.4;
      opacity: 0.9;
      z-index: 2;
      max-width: 340px;
    }
    .szfy-instructions {
      font-size: 0.8rem;
      color: #94a3b8;
      text-align: center;
      font-weight: 400;
      z-index: 2;
      margin-bottom: 10px;
    }
    .szfy-cards {
      width: 100%;
      display: flex;
      gap: 10px;
      z-index: 2;
      justify-content: center;
      flex-wrap: nowrap;
      margin-bottom: 16px;
    }
    .szfy-card {
      background: rgba(30, 41, 59, 0.45);
      border: 1px solid rgba(255, 255, 255, 0.05);
      border-radius: 14px;
      padding: 10px 8px;
      min-width: 0;
      flex: 1 1 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      transition: all 0.2s ease;
      cursor: pointer;
      user-select: none;
    }
    .szfy-card:hover {
      background: rgba(30, 41, 59, 0.6);
      border-color: rgba(255, 255, 255, 0.12);
    }
    .szfy-card.selected {
      background: rgba(59, 130, 246, 0.1);
      border-color: rgba(59, 130, 246, 0.4);
    }
    .szfy-thumb {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      margin-bottom: 6px;
      object-fit: cover;
      border: 1px solid rgba(255, 255, 255, 0.12);
      padding: 1px;
    }
    .szfy-label {
      font-size: 0.82rem;
      font-weight: 700;
      margin-bottom: 1px;
      color: #f1f5f9;
    }
    .szfy-desc {
      font-size: 0.7rem;
      color: #94a3b8;
      text-align: center;
      line-height: 1.2;
    }
    .szfy-powered {
      font-size: 0.68rem;
      color: #64748b;
      margin-top: 10px;
      text-align: center;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 3px;
    }
    .szfy-powered .szfy-brand-gradient {
      font-weight: bold;
      background: ${gradient};
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-size: 0.72rem;
    }
    .szfy-powered a {
      color: ${primary};
      text-decoration: none;
      font-weight: 600;
      opacity: 0.9;
    }
    @media (max-width: 600px) {
      .szfy-modal {
        width: 88%;
        padding: 14px 12px 12px 12px;
      }
      .szfy-brand img { height: 28px; width: 28px; }
      .szfy-brand span { font-size: 1.15rem; }
      .szfy-message { font-size: 0.8rem; margin-bottom: 10px; max-width: 220px; }
      .szfy-cards { gap: 8px; margin-bottom: 12px; flex-wrap: nowrap; }
      .szfy-card { min-width: 0; padding: 8px 6px; }
      .szfy-thumb { width: 34px; height: 34px; border-radius: 8px; }
      .szfy-label { font-size: 0.78rem; }
      .szfy-desc { font-size: 0.65rem; }
    }
    @media (max-height: 500px) {
      .szfy-modal { padding-top: 10px; max-height: 92vh; }
      .szfy-brand { margin-bottom: 5px; }
      .szfy-brand img { height: 24px; width: 24px; }
      .szfy-brand span { font-size: 1rem; }
      .szfy-message { font-size: 0.75rem; margin-bottom: 8px; }
      .szfy-cards { margin-bottom: 8px; }
    }
  `;
  getControllerMount().appendChild(style);

  // --- State ---
  let state = {
    audio: false,
    visual: false,
    combo: false,
    overlay: null,
    modal: null,
    btn: null,
    selectedAudio: 0,
    selectedVisual: 0,
    selectedCombo: 0,
  };

  // --- Effect Handlers ---
  function playAudioEffect(effect) {
    if (audioElement) {
      audioElement.pause();
      audioElement.remove();
      audioElement = null;
    }
    currentAudio = effect;
    const getSavedUserVolume = () => {
      try {
        const raw = localStorage.getItem('szfy_user_volume');
        const v = raw !== null && raw !== '' ? parseFloat(raw) : NaN;
        return Number.isFinite(v) ? Math.min(0.8, Math.max(0, v)) : null;
      } catch {
        return null;
      }
    };
    const targetVolume = (() => {
      const userVol = getSavedUserVolume();
      if (userVol !== null) return userVol;
      const rawAttr = currentScriptEl && currentScriptEl.getAttribute('data-audio-volume');
      const parsedAttr = rawAttr !== null && rawAttr !== '' ? parseFloat(rawAttr) : NaN;
      const raw = typeof effect.volume === 'number' ? effect.volume : (Number.isFinite(parsedAttr) ? parsedAttr : 0.25);
      return Math.min(0.8, Math.max(0, raw));
    })();
    const fadeInAudio = (el, target, durationMs = 2000) => {
      if (!el) return;
      if (el._szfyFadeRaf) { cancelAnimationFrame(el._szfyFadeRaf); el._szfyFadeRaf = null; }
      if (el._szfyFadeTimer) { clearInterval(el._szfyFadeTimer); el._szfyFadeTimer = null; }
      if (target <= 0) { el.volume = 0; return; }
      el.volume = 0;
      const start = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
      const tick = (now) => {
        if (!el || el.paused || el !== audioElement) {
          el._szfyFadeRaf = null;
          return;
        }
        const elapsed = ((typeof performance !== 'undefined' && performance.now && typeof now === 'number') ? now : Date.now()) - start;
        const t = Math.min(1, Math.max(0, elapsed / durationMs));
        const eased = 1 - Math.pow(1 - t, 2);
        el.volume = Math.min(target, target * eased);
        if (t < 1) {
          el._szfyFadeRaf = requestAnimationFrame(tick);
        } else {
          el._szfyFadeRaf = null;
        }
      };
      el._szfyFadeRaf = requestAnimationFrame(tick);
    };

    const applySavedAudioSeek = (el, time) => {
      if (!el || !Number.isFinite(time) || time <= 0) return;
      const doSeek = () => {
        try {
          const max = Number.isFinite(el.duration) && el.duration > 0 ? Math.max(0, el.duration - 0.25) : time;
          el.currentTime = Math.min(time, max);
        } catch { }
      };
      if (el.readyState >= 1) doSeek();
      else el.addEventListener('loadedmetadata', doSeek, { once: true });
    };

    const getResumeTimeForEffect = (eff) => {
      if (audioPauseTime > 0) return audioPauseTime;
      try {
        const saved = loadSeazonifyState();
        if (!saved || !saved.audio || !Number.isFinite(saved.audio.pauseTime) || saved.audio.pauseTime <= 0) return 0;
        const effSrc = eff && (eff.url || eff.src || eff.audioJsUrl);
        const matches = (saved.audio.src && effSrc && saved.audio.src === effSrc) ||
          (saved.audio.name && eff && eff.name && saved.audio.name === eff.name);
        return matches ? saved.audio.pauseTime : 0;
      } catch {
        return 0;
      }
    };

    audioElement = document.createElement('audio');
    audioElement.src = effect.url;
    audioElement.loop = effect.loop !== false;
    audioElement.volume = 0;
    audioElement._szfyTargetVolume = targetVolume;
    audioElement._szfyFadeIn = fadeInAudio;
    audioElement.autoplay = true;
    audioElement.id = 'szfy-audio';
    dbg('playAudioEffect', { url: effect.url, loop: audioElement.loop, targetVolume });
    const resumeTime = getResumeTimeForEffect(effect);
    if (resumeTime > 0) {
      applySavedAudioSeek(audioElement, resumeTime);
      audioPauseTime = 0;
    }
    let lastTimeSave = 0;
    audioElement.addEventListener('timeupdate', () => {
      const now = Date.now();
      if (now - lastTimeSave < 6000) return;
      lastTimeSave = now;
      if (audioElement && !audioElement.paused && audioElement.currentTime > 0) {
        saveSeazonifyState();
      }
    });
    document.body.appendChild(audioElement);
    const p = audioElement.play();
    audioBlockedByAutoplay = false;
    if (p && typeof p.then === 'function') {
      p.then(() => { setAudioConsent(true); fadeInAudio(audioElement, targetVolume, 2000); }).catch(() => {
        // Browser blocked autoplay; wait for user gesture
        audioBlockedByAutoplay = true;
        dbg('audioElement.play() blocked by browser - awaiting user gesture');
        armUserGestureResume();
      });
    } else {
      fadeInAudio(audioElement, targetVolume, 2000);
    }
    pausedAudioBySiteMedia = false;
    if (shouldSuspendForHostMedia() || isSensitiveRoute()) {
      audioPauseTime = audioElement.currentTime;
      audioElement.pause();
      pausedAudioBySiteMedia = true;
    }
    saveSeazonifyState();
  }
  function pauseAudioEffect() {
    if (audioElement) {
      audioElement.pause();
      audioPaused = true;
      audioPauseTime = audioElement.currentTime;
      dbg('pauseAudioEffect at', audioPauseTime);
      saveSeazonifyState();
    }
  }
  function resumeAudioEffect() {
    if (audioElement && audioElement.paused) {
      dbg('resumeAudioEffect');
      audioElement.play().then(() => { setAudioConsent(true); }).catch(() => { dbg('resume blocked; awaiting user gesture'); armUserGestureResume(); });
      audioPaused = false;
      saveSeazonifyState();
    }
  }
  function stopAudioEffect() {
    if (audioElement) {
      dbg('stopAudioEffect');
      audioElement.pause();
      audioElement.remove();
      audioElement = null;
    }
    audioPaused = false;
    audioPauseTime = 0;
    saveSeazonifyState();
  }
  function showVisualEffect(effect) {
    removeVisualEffect();
    if (!effect) return;
    currentVisual = effect;
    // Dynamically load effect JS file if present (always attempt if file exists)
    if (effect.file) {
      // Check if the URL is already absolute (starts with http/https)
      const scriptUrl = effect.file.startsWith('http') ? effect.file : `/effects/${effect.file}`;

      // Use caching system to prevent duplicate loads
      loadScriptOnce(scriptUrl).then(() => {
        // Script loaded successfully, continue with effect rendering
        // Wait for the effect to be injected, then render it
        const prevCount = visualEffects.length;
        const checkInjected = setInterval(() => {
          if (visualEffects.length > prevCount) {
            clearInterval(checkInjected);
            // Render the last injected effect
            showVisualEffect(visualEffects[visualEffects.length - 1]);
          }
        }, 50);
        return; // Wait for async load
      }).catch(() => {
        // Failed to load visual effect script
      });
    }
    // Inject CSS
    if (effect.css) {
      visualStyle = document.createElement('style');
      visualStyle.textContent = effect.css;
      document.head.appendChild(visualStyle);
    }
    // Inject HTML
    if (effect.html) {
      visualElement = document.createElement('div');
      visualElement.innerHTML = effect.html;
      visualElement.id = 'szfy-visual';
      document.body.appendChild(visualElement);
    }
    // Inject JS
    if (effect.js) {
      visualScript = document.createElement('script');
      visualScript.textContent = effect.js;
      document.body.appendChild(visualScript);
    }
    visualHidden = false;
    if (visualElement && (shouldSuspendForHostMedia() || isSensitiveRoute())) {
      visualElement.style.display = 'none';
      pausedVisualBySiteMedia = true;
    }
  }
  function hideVisualEffect() {
    if (visualElement) {
      visualElement.style.display = 'none';
      visualHidden = true;
    }
  }
  function showHiddenVisualEffect() {
    if (visualElement && visualHidden) {
      visualElement.style.display = '';
      visualHidden = false;
    }
  }
  function removeVisualEffect() {
    if (visualElement) { visualElement.remove(); visualElement = null; }
    if (visualStyle) { visualStyle.remove(); visualStyle = null; }
    if (visualScript) { visualScript.remove(); visualScript = null; }
    currentVisual = null;
    visualHidden = false;
  }

  function getComboDismissKey(effect) {
    const name = (effect && effect.name) ? String(effect.name).trim().toLowerCase().replace(/[^a-z0-9_-]+/g, '_') : 'default';
    return `szfy_combo_dismissed_${name}`;
  }
  function clearComboDismissed(effect) {
    const key = getComboDismissKey(effect);
    try { sessionStorage.removeItem(key); } catch { }
    try { localStorage.removeItem(key); } catch { }
  }
  function markComboDismissed(effect, cooldown) {
    const mode = String(cooldown || (comboConfig && comboConfig.dismissCooldown) || (effect && effect.defaultConfig && effect.defaultConfig.dismissCooldown) || '0');
    if (!mode || mode === '0') return;
    const key = getComboDismissKey(effect);
    if (mode === 'session') {
      try { sessionStorage.setItem(key, '1'); } catch { }
      return;
    }
    if (mode === 'never') {
      try { localStorage.setItem(key, 'never'); } catch { }
      return;
    }
    const ms = mode === '7d' ? 7 * 24 * 60 * 60 * 1000 : mode === '24h' ? 24 * 60 * 60 * 1000 : 0;
    if (ms > 0) {
      try { localStorage.setItem(key, String(Date.now() + ms)); } catch { }
    }
  }
  function isComboDismissed(effect) {
    const key = getComboDismissKey(effect);
    try { if (sessionStorage.getItem(key) === '1') return true; } catch { }
    try {
      const val = localStorage.getItem(key);
      if (!val) return false;
      if (val === 'never') return true;
      const until = parseInt(val, 10);
      if (!Number.isNaN(until) && Date.now() < until) return true;
      localStorage.removeItem(key);
    } catch { }
    return false;
  }
  function removeComboEffect() {
    try {
      if (typeof window.szfyComboCleanup === 'function') {
        window.szfyComboCleanup();
        window.szfyComboCleanup = null;
      }
    } catch { }
    if (comboElement) { comboElement.remove(); comboElement = null; }
    if (comboStyle) { comboStyle.remove(); comboStyle = null; }
    if (comboScript) { comboScript.remove(); comboScript = null; }
  }
  function showComboEffect(effect, forceShow = false) {
    removeComboEffect();
    if (!effect || isSensitiveRoute()) return;
    if (!forceShow && isComboDismissed(effect)) {
      currentCombo = effect;
      comboHidden = true;
      state.combo = false;
      return;
    }
    if (forceShow) clearComboDismissed(effect);
    currentCombo = effect;
    comboHidden = false;
    state.combo = true;
    if (effect.file && !effect.css && !effect.html && !effect.js) {
      const scriptUrl = effect.file.startsWith('http') || effect.file.startsWith('/') ? effect.file : `/effects/${effect.file}`;
      loadScriptOnce(scriptUrl).catch(() => { });
      return;
    }
    if (effect.html || effect.css) {
      comboElement = document.createElement('div');
      comboElement.id = 'szfy-combo';
      const comboRoot = (typeof comboElement.attachShadow === 'function')
        ? comboElement.attachShadow({ mode: 'open' })
        : comboElement;
      const baseReset = document.createElement('style');
      baseReset.textContent = ':host { all: initial; display: block; } *, *::before, *::after { box-sizing: border-box; }';
      comboRoot.appendChild(baseReset);
      if (effect.css) {
        comboStyle = document.createElement('style');
        comboStyle.textContent = effect.css;
        comboRoot.appendChild(comboStyle);
      }
      if (effect.html) {
        const inner = document.createElement('div');
        inner.className = 'szfy-combo-inner';
        inner.innerHTML = effect.html;
        inner.addEventListener('click', (e) => {
          const target = e.target && e.target.closest ? e.target.closest('[data-szfy-track="dismiss"]') : null;
          if (target) {
            markComboDismissed(effect, comboConfig && comboConfig.dismissCooldown);
            comboHidden = true;
            state.combo = false;
          }
        });
        comboRoot.appendChild(inner);
      }
      document.body.appendChild(comboElement);
    }
    if (effect.js) {
      comboScript = document.createElement('script');
      comboScript.textContent = effect.js;
      document.body.appendChild(comboScript);
    }
  }
  function hideComboEffect() {
    removeComboEffect();
    comboHidden = true;
  }
  function showHiddenComboEffect() {
    if (comboEffects.length === 0) return;
    comboHidden = false;
    const idx = Math.min(state.selectedCombo || comboEffects.length - 1, comboEffects.length - 1);
    showComboEffect(comboEffects[idx], true);
  }

  // --- Persistent State Helpers ---
  function saveSeazonifyState() {
    const s = {
      audio: currentAudio ? {
        name: currentAudio.name || null,
        src: currentAudio.url || currentAudio.src,
        paused: audioPaused,
        pauseTime: audioElement && Number.isFinite(audioElement.currentTime) ? audioElement.currentTime : (audioPauseTime || 0)
      } : null,
      visual: currentVisual ? {
        src: currentVisual.url || currentVisual.src,
        hidden: visualHidden
      } : null
    };
    dbg('saveSeazonifyState', s);
    try { localStorage.setItem('seazonify_state', JSON.stringify(s)); } catch { }
  }

  // Persist audio timestamp reliably on refresh, tab switch, or page navigation
  const persistAudioProgressNow = () => {
    if (currentAudio && audioElement) saveSeazonifyState();
  };
  window.addEventListener('pagehide', persistAudioProgressNow);
  window.addEventListener('beforeunload', persistAudioProgressNow);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) persistAudioProgressNow();
  });

  function loadSeazonifyState() {
    try {
      const s = JSON.parse(localStorage.getItem('seazonify_state')) || {};
      dbg('loadSeazonifyState', s);
      return s;
    } catch {
      dbg('loadSeazonifyState parse failed');
      return {};
    }
  }

  function saveCDNState() {
    const cdnState = {
      visualUrls: visualEffects.map(e => e.file).filter(Boolean),
      audioUrls: audioEffects.map(e => e.audioJsUrl).filter(Boolean),
      lastSaved: Date.now()
    };
    localStorage.setItem('seazonify_cdn_state', JSON.stringify(cdnState));
  }

  function loadCDNState() {
    try {
      return JSON.parse(localStorage.getItem('seazonify_cdn_state') || '{}');
    } catch {
      return {};
    }
  }

  // --- Patch effect/audio start/stop to persist state ---
  const _playAudioEffect = playAudioEffect;
  playAudioEffect = function (effect) {
    _playAudioEffect(effect);
    saveSeazonifyState();
  };
  const _pauseAudioEffect = pauseAudioEffect;
  pauseAudioEffect = function () {
    _pauseAudioEffect();
    saveSeazonifyState();
  };
  const _resumeAudioEffect = resumeAudioEffect;
  resumeAudioEffect = function () {
    _resumeAudioEffect();
    saveSeazonifyState();
  };
  const _stopAudioEffect = stopAudioEffect;
  stopAudioEffect = function () {
    _stopAudioEffect();
    saveSeazonifyState();
  };
  const _showVisualEffect = showVisualEffect;
  showVisualEffect = function (effect) {
    _showVisualEffect(effect);
    saveSeazonifyState();
  };
  const _removeVisualEffect = removeVisualEffect;
  removeVisualEffect = function () {
    _removeVisualEffect();
    saveSeazonifyState();
  };

  // --- Restore state on load ---
  window.addEventListener('DOMContentLoaded', () => {
    const savedState = loadSeazonifyState();
    const userConsented = getAudioConsent();
    dbg('audio consent on load', userConsented);

    function tryRestoreAudio(attempt = 0) {
      if (!savedState.audio || !getAudioToggle()) return;
      if (typeof savedState.selectedAudio === 'number') state.selectedAudio = savedState.selectedAudio;

      const match = audioEffects.find(e =>
        (savedState.audio.name && e.name === savedState.audio.name) ||
        (savedState.audio.src && (e.url === savedState.audio.src || e.audioJsUrl === savedState.audio.src || e.src === savedState.audio.src))
      );

      dbg('tryRestoreAudio', { attempt, name: savedState.audio.name, found: !!match });
      if (match) {
        // Mark as active since we found a match to restore
        state.audio = true;

        // If user consented previously, keep audio active; else still attempt but modal will prompt
        if (!savedState.audio || !userConsented) { savedState.audio.paused = true; } // Safety if no consent
        playAudioEffect(match);
        if (audioElement && savedState.audio.pauseTime > 0) {
          const t = savedState.audio.pauseTime;
          const doSeek = () => {
            try {
              const max = Number.isFinite(audioElement.duration) && audioElement.duration > 0 ? Math.max(0, audioElement.duration - 0.25) : t;
              audioElement.currentTime = Math.min(t, max);
            } catch { }
          };
          if (audioElement.readyState >= 1) doSeek();
          else audioElement.addEventListener('loadedmetadata', doSeek, { once: true });
        }
        if (savedState.audio.paused) {
          pauseAudioEffect();
          audioPaused = true;
        } else {
          audioPaused = false;
        }
        if (state.modal) renderModalContent();
        return;
      }
      if (attempt < 20) { // retry up to ~2s while effects register
        setTimeout(() => tryRestoreAudio(attempt + 1), 100);
      }
    }

    function tryRestoreVisual(attempt = 0) {
      if (!savedState.visual || !getVisualToggle()) return;
      if (typeof savedState.selectedVisual === 'number') state.selectedVisual = savedState.selectedVisual;

      const match = visualEffects.find(e =>
        (savedState.visual.name && e.name === savedState.visual.name) ||
        (savedState.visual.src && (e.url === savedState.visual.src || e.visualJsUrl === savedState.visual.src || e.src === savedState.visual.src || (typeof e.file === 'string' && e.file === savedState.visual.src)))
      );

      dbg('tryRestoreVisual', { attempt, name: savedState.visual.name, found: !!match });
      if (match) {
        state.visual = true;
        showVisualEffect(match);
        if (savedState.visual.hidden) {
          hideVisualEffect();
          visualHidden = true;
        } else {
          visualHidden = false;
        }
        if (state.modal) renderModalContent();
        return;
      }
      if (attempt < 20) {
        setTimeout(() => tryRestoreVisual(attempt + 1), 100);
      }
    }

    tryRestoreAudio();
    tryRestoreVisual();
  });

  // --- UI Functions ---
  function renderModalContent() {
    if (!state.modal) return;
    dbg('renderModalContent', { audioCount: audioEffects.length, visualCount: visualEffects.length, stateAudio: state.audio, stateVisual: state.visual, audioPaused, audioPauseTime });

    // Preload thumbnails for better performance
    const thumbnailUrls = [];
    if (audioEffects.length && audioEffects[state.selectedAudio]?.thumbnail) {
      thumbnailUrls.push(audioEffects[state.selectedAudio].thumbnail);
    }
    if (visualEffects.length && visualEffects[state.selectedVisual]?.thumbnail) {
      thumbnailUrls.push(visualEffects[state.selectedVisual].thumbnail);
    }

    // Preload all thumbnails in parallel
    Promise.all(thumbnailUrls.map(url => preloadImage(url))).catch(() => {
      // Silently handle preload failures
    });

    // Remove old content except close button, feedback button, brand and nature SVGs
    Array.from(state.modal.children).forEach(child => {
      if (!child.classList.contains('szfy-close') &&
        !child.classList.contains('szfy-feedback') &&
        !child.classList.contains('szfy-brand') &&
        !child.classList.contains('szfy-nature')) {
        state.modal.removeChild(child);
      }
    });
    // Message
    const message = document.createElement('div');
    message.className = 'szfy-message';
    message.textContent = 'Enjoy immersive soundscapes and stunning visuals as you explore this site.';
    state.modal.appendChild(message);
    // Sound hint only when browser actually blocked autoplay
    if (audioEffects.length > 0 && audioBlockedByAutoplay) {
      const hint = document.createElement('div');
      hint.setAttribute('role', 'status');
      hint.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 0 12px;padding:8px 10px 8px 12px;border-radius:10px;border:1px solid rgba(148,163,184,0.22);background:rgba(15,23,42,0.55);color:#cbd5e1;font-size:12px;line-height:1.3;';
      const hintLeft = document.createElement('div');
      hintLeft.style.cssText = 'display:flex;align-items:center;gap:8px;min-width:0;';
      hintLeft.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;opacity:0.85;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Tap to unmute ambient audio</span>';
      const accentColor = brandColor && /^#[0-9a-fA-F]{3,8}$/.test(brandColor) ? brandColor : '#3b82f6';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = 'Play';
      btn.style.cssText = 'flex-shrink:0;padding:5px 12px;border-radius:7px;border:none;background:' + accentColor + ';color:#fff;font-size:12px;font-weight:600;cursor:pointer;line-height:1.2;transition:opacity 0.15s;';
      btn.onmouseenter = () => { btn.style.opacity = '0.9'; };
      btn.onmouseleave = () => { btn.style.opacity = '1'; };
      btn.onclick = function () { setAudioConsent(true); audioBlockedByAutoplay = false; state.audio = true; if (audioEffects.length) playAudioEffect(audioEffects[state.selectedAudio]); renderModalContent(); };
      hint.appendChild(hintLeft);
      hint.appendChild(btn);
      state.modal.appendChild(hint);
    }
    // Determine if audio/visual/combo are active (should be false if no effects)
    const isAudioActive = state.audio && audioEffects.length > 0 && !audioPaused;
    const isVisualActive = state.visual && visualEffects.length > 0 && !visualHidden;
    const hasCombo = comboEffects.length > 0;
    const activeComboEffect = hasCombo ? comboEffects[Math.min(state.selectedCombo || comboEffects.length - 1, comboEffects.length - 1)] : null;
    const isComboActive = state.combo && hasCombo && !comboHidden;
    // Cards
    const cards = document.createElement('div');
    cards.className = 'szfy-cards';

    // SVG placeholders
    const audioPlaceholder = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOTRhM2I4IiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTkgMThoNXYtOC4yYTIgMiAwIDAgMC0xLjY3LTEuOTdsLTItLjMzQTIgMiAwIDAgMCA4IDkuNVYxOGF6Ij48L3BhdGg+PHBhdGggZD0iTTkgMTlhMyAzIDAgMSAwIDAtNmEzIDMgMCAwIDAgMCA2eiI+PC9wYXRoPjxwYXRoIGQ9Ik0xOCAxM2EzIDMgMCAxIDAgMC02YTMgMyAwIDAgMCAwIDZ6Ij48L3BhdGg+PC9zdmc+'; // Music icon
    const visualPlaceholder = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOTRhM2I4IiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTIgOGEyIDIgMCAwIDEgMi0yaDE2YTIgMiAwIDAgMSAyIDJ2OGEyIDIgMCAwIDEtMiAyaC0xNmEyIDIgMCAwIDEtMi0yeiI+PC9wYXRoPjxwYXRoIGQ9Ik0xMiAxM2EzIDMgMCAxIDAgMC02YTMgMyAwIDAgMCAwIDZ6Ij48L3BhdGg+PHBhdGggZD0iTTcgMjFoMTBNMTIgMTd2NCI+PC9wYXRoPjwvc3ZnPg=='; // Monitor icon
    const comboPlaceholder = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOTRhM2I4IiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0ibTEyIDMgMS45MTIgNS44MTNMMjAgMTBsLTYuMDg4IDEuMTg3TDEyIDE3bC0xLjkxMi01LjgxM0w0IDEwbDYuMDg4LTEuMTg3TDEyIDN6Ij48L3BhdGg+PC9zdmc+'; // Sparkle icon

    // Audio Card
    const audioCard = document.createElement('div');
    audioCard.className = 'szfy-card' + (isAudioActive ? ' selected' : '');
    const audioThumb = audioEffects.length && audioEffects[state.selectedAudio].thumbnail ? audioEffects[state.selectedAudio].thumbnail : audioPlaceholder;
    audioCard.innerHTML = `<img class="szfy-thumb" src="${audioThumb}" alt="Audio Effect" /><div class="szfy-label">Audio</div><div class="szfy-desc">${audioEffects.length ? audioEffects[state.selectedAudio].name : 'No audio loaded.'}</div>`;
    audioCard.onclick = () => {
      dbg('audioCard.click', { hasEffects: audioEffects.length > 0, isActive: state.audio, paused: audioPaused });
      if (audioEffects.length > 0) {
        if (state.audio && !audioPaused) {
          pauseAudioEffect();
          setAudioToggle(false);
        } else if (state.audio && audioPaused) {
          resumeAudioEffect();
          setAudioToggle(true);
        } else {
          state.audio = true;
          setAudioToggle(true);
          setAudioConsent(true);
          playAudioEffect(audioEffects[state.selectedAudio]);
        }
        audioCard.classList.toggle('selected', state.audio && !audioPaused);
      }
    };
    // Visual Card
    const visualCard = document.createElement('div');
    visualCard.className = 'szfy-card' + (isVisualActive ? ' selected' : '');
    const visualThumb = visualEffects.length && visualEffects[state.selectedVisual].thumbnail ? visualEffects[state.selectedVisual].thumbnail : visualPlaceholder;
    visualCard.innerHTML = `<img class="szfy-thumb" src="${visualThumb}" alt="Visual Effect" /><div class="szfy-label">Visual</div><div class="szfy-desc">${visualEffects.length ? visualEffects[state.selectedVisual].name : 'No visual loaded.'}</div>`;
    visualCard.onclick = () => {
      dbg('visualCard.click', { hasEffects: visualEffects.length > 0, isActive: state.visual, hidden: visualHidden });
      if (visualEffects.length > 0) {
        if (state.visual && !visualHidden) {
          hideVisualEffect();
          setVisualToggle(false);
        } else if (state.visual && visualHidden) {
          showHiddenVisualEffect();
          setVisualToggle(true);
        } else {
          state.visual = true;
          setVisualToggle(true);
          showVisualEffect(visualEffects[state.selectedVisual]);
        }
        visualCard.classList.toggle('selected', state.visual && !visualHidden);
      }
    };
    cards.appendChild(audioCard);
    cards.appendChild(visualCard);
    if (hasCombo && activeComboEffect) {
      const comboCard = document.createElement('div');
      comboCard.className = 'szfy-card' + (isComboActive ? ' selected' : '');
      const comboThumb = activeComboEffect.thumbnail || activeComboEffect.thumbnail_url || activeComboEffect.thumbnailUrl || comboPlaceholder;
      comboCard.innerHTML = `<img class="szfy-thumb" src="${comboThumb}" alt="Campaign Effect" /><div class="szfy-label">Campaign</div><div class="szfy-desc">${activeComboEffect.name || 'Active Campaign'}</div>`;
      comboCard.onclick = () => {
        if (state.combo && !comboHidden) {
          hideComboEffect();
          setComboToggle(false);
        } else if (state.combo && comboHidden) {
          clearComboDismissed(activeComboEffect);
          showHiddenComboEffect();
          setComboToggle(true);
        } else {
          clearComboDismissed(activeComboEffect);
          state.combo = true;
          setComboToggle(true);
          showComboEffect(activeComboEffect, true);
        }
        comboCard.classList.toggle('selected', state.combo && !comboHidden);
      };
      cards.appendChild(comboCard);
    }
    state.modal.appendChild(cards);
    // Instructions below cards
    const instructions = document.createElement('div');
    instructions.className = 'szfy-instructions';
    instructions.textContent = hasCombo ? 'Toggle audio, visual, or campaign effects.' : 'Toggle audio or visual effects.';
    state.modal.appendChild(instructions);
    // Sidebar toggle option (hidden when site owner disabled sidebar via data-sidebar="false")
    if (!sidebarDisabled) {
      const sidebarOption = document.createElement('div');
      sidebarOption.style.margin = '10px 0 0 0';
      sidebarOption.style.display = 'flex';
      sidebarOption.style.alignItems = 'center';
      sidebarOption.style.gap = '8px';
      const sidebarCheckbox = document.createElement('input');
      sidebarCheckbox.type = 'checkbox';
      sidebarCheckbox.id = 'szfy-hide-sidebar';
      sidebarCheckbox.checked = localStorage.getItem('szfyHideSidebar') === '1';
      sidebarCheckbox.onchange = function () {
        if (sidebarCheckbox.checked) {
          localStorage.setItem('szfyHideSidebar', '1');
          if (state.btn) { state.btn.style.display = 'none'; }
        } else {
          localStorage.removeItem('szfyHideSidebar');
          if (state.btn) { state.btn.style.display = ''; }
        }
      };
      const sidebarLabel = document.createElement('label');
      sidebarLabel.htmlFor = 'szfy-hide-sidebar';
      sidebarLabel.style.fontSize = '0.85em';
      sidebarLabel.style.color = '#cbd5e1';
      sidebarLabel.textContent = 'Hide sidebar button';
      sidebarOption.appendChild(sidebarCheckbox);
      sidebarOption.appendChild(sidebarLabel);
      state.modal.appendChild(sidebarOption);
    }

    // No auto-open option (only relevant when data-auto-popup="true")
    if (allowAutoPopup) {
      const autoOption = document.createElement('div');
      autoOption.style.margin = '8px 0 0 0';
      autoOption.style.display = 'flex';
      autoOption.style.alignItems = 'center';
      autoOption.style.gap = '8px';
      const noAutoCheckbox = document.createElement('input');
      noAutoCheckbox.type = 'checkbox';
      noAutoCheckbox.id = 'szfy-no-auto-popup';
      noAutoCheckbox.checked = getNoAutoPopup();
      noAutoCheckbox.onchange = function () {
        setNoAutoPopup(noAutoCheckbox.checked);
      };
      const noAutoLabel = document.createElement('label');
      noAutoLabel.htmlFor = 'szfy-no-auto-popup';
      noAutoLabel.style.fontSize = '0.85em';
      noAutoLabel.style.color = '#cbd5e1';
      noAutoLabel.textContent = "Don't auto-open on new pages or refresh";
      autoOption.appendChild(noAutoCheckbox);
      autoOption.appendChild(noAutoLabel);
      state.modal.appendChild(autoOption);
    }

    // Controller open instructions (small, below sidebar option)
    const openInstructions = document.createElement('div');
    openInstructions.style.fontSize = '0.85em';
    openInstructions.style.color = '#a0aec0';
    openInstructions.style.marginTop = '4px';
    openInstructions.style.textAlign = 'center';
    openInstructions.innerHTML = '<strong>Tip:</strong> Press Ctrl+Shift+Z (or Cmd+Shift+Z on Mac) on desktop, or two-finger double-tap on mobile, to open this controller anytime.';
    state.modal.appendChild(openInstructions);
    // Inline visitor volume control (only shown when audio effects exist)
    if (audioEffects.length > 0) {
      const volWrap = document.createElement('div');
      volWrap.style.cssText = 'display:flex;align-items:center;gap:10px;margin:10px 0 6px;padding:8px 12px;border-radius:10px;border:1px solid rgba(148,163,184,0.22);background:rgba(15,23,42,0.35);';
      const volLabel = document.createElement('span');
      volLabel.style.cssText = 'font-size:11.5px;font-weight:600;color:#cbd5e1;white-space:nowrap;';
      const initialVol = (() => {
        try {
          const s = localStorage.getItem('szfy_user_volume');
          const n = s !== null && s !== '' ? parseFloat(s) : NaN;
          if (Number.isFinite(n)) return Math.min(0.8, Math.max(0, n));
        } catch { }
        return audioElement ? Math.min(0.8, Math.max(0, audioElement.volume || 0.25)) : 0.25;
      })();
      const pct = document.createElement('span');
      pct.style.cssText = 'font-size:11px;font-variant-numeric:tabular-nums;color:#94a3b8;min-width:34px;text-align:right;';
      pct.textContent = Math.round((initialVol / 0.8) * 100) + '%';
      volLabel.textContent = 'Volume';
      const slider = document.createElement('input');
      slider.type = 'range';
      slider.min = '0';
      slider.max = '0.8';
      slider.step = '0.02';
      slider.value = String(initialVol);
      slider.setAttribute('aria-label', 'Ambient audio volume');
      slider.style.cssText = 'flex:1;cursor:pointer;accent-color:' + (brandColor && /^#[0-9a-fA-F]{3,8}$/.test(brandColor) ? brandColor : '#7c3aed') + ';';
      slider.oninput = () => {
        const v = Math.min(0.8, Math.max(0, parseFloat(slider.value) || 0));
        pct.textContent = Math.round((v / 0.8) * 100) + '%';
        try { localStorage.setItem('szfy_user_volume', String(v)); } catch { }
        if (audioElement) {
          if (audioElement._szfyFadeRaf) { cancelAnimationFrame(audioElement._szfyFadeRaf); audioElement._szfyFadeRaf = null; }
          if (audioElement._szfyFadeTimer) { clearInterval(audioElement._szfyFadeTimer); audioElement._szfyFadeTimer = null; }
          audioElement.volume = v;
        }
      };
      volWrap.appendChild(volLabel);
      volWrap.appendChild(slider);
      volWrap.appendChild(pct);
      state.modal.appendChild(volWrap);
    }

    // Powered by branding (respects white-label data-hide-branding="true")
    if (!hideBranding) {
      const powered = document.createElement('div');
      powered.className = 'szfy-powered';
      if (brandColor && /^#[0-9a-fA-F]{3,8}$/.test(brandColor)) {
        powered.style.setProperty('--szfy-brand', brandColor);
      }
      const siteUrl = encodeURIComponent(window.location.hostname);
      powered.innerHTML = `Bring your site to life with <a href="https://seazonify.com?ref=${siteUrl}" target="_blank" rel="noopener"><span class="szfy-brand-gradient">Seazonify</span></a>.`;
      state.modal.appendChild(powered);
    }
    if (rawThemeAttr === 'light' && state.modal) {
      state.modal.style.filter = 'none';
      state.modal.setAttribute('data-szfy-theme', 'light');
    }

    // Focus trap (single listener cleaned up on re-render and closeModal)
    if (activeTrapTabHandler) {
      document.removeEventListener('keydown', activeTrapTabHandler, true);
      activeTrapTabHandler = null;
    }
    const getFocusable = (root) => {
      const sel = ['a[href]', 'button', 'input', 'select', 'textarea', '[tabindex]:not([tabindex="-1"])'];
      return Array.from(root.querySelectorAll(sel.join(','))).filter(el => !el.disabled && el.tabIndex !== -1);
    };
    activeTrapTabHandler = function trapTabOnce(e) {
      if (!state.modal) {
        document.removeEventListener('keydown', activeTrapTabHandler, true);
        activeTrapTabHandler = null;
        return;
      }
      if (e.key !== 'Tab') return;
      const list = getFocusable(state.modal);
      if (!list.length) { e.preventDefault(); return; }
      const first = list[0], last = list[list.length - 1];
      const activeEl = document.activeElement;
      if (e.shiftKey) { if (activeEl === first || activeEl === state.modal) { e.preventDefault(); last.focus(); } }
      else { if (activeEl === last) { e.preventDefault(); first.focus(); } }
    };
    document.addEventListener('keydown', activeTrapTabHandler, true);
  }

  let activeTrapTabHandler = null;
  let activeEscCloseHandler = null;

  let sidebarIdleTimer = null;

  function removeSidebarBtn() {
    if (sidebarIdleTimer) {
      clearTimeout(sidebarIdleTimer);
      sidebarIdleTimer = null;
    }
    if (state.btn) {
      state.btn.remove();
      state.btn = null;
    }
  }

  function renderSidebarBtn() {
    if (sidebarDisabled || !hasAnyEffects()) {
      removeSidebarBtn();
      return;
    }
    if (state.btn) {
      if (localStorage.getItem('szfyHideSidebar') !== '1') {
        state.btn.style.display = '';
      }
      return;
    }
    const btn = document.createElement('button');
    btn.className = 'szfy-sidebar-btn';
    if (sidebarPosition === 'bottom-right') btn.classList.add('szfy-corner-br');
    else if (sidebarPosition === 'bottom-left') btn.classList.add('szfy-corner-bl');
    if (sidebarAutoHide) {
      btn.classList.add('szfy-auto-hide');
      const startIdle = () => {
        if (sidebarIdleTimer) clearTimeout(sidebarIdleTimer);
        sidebarIdleTimer = setTimeout(() => { btn.classList.add('szfy-idle'); }, 3000);
      };
      const wake = () => {
        if (sidebarIdleTimer) clearTimeout(sidebarIdleTimer);
        btn.classList.remove('szfy-idle');
      };
      btn.addEventListener('mouseenter', wake);
      btn.addEventListener('focus', wake);
      btn.addEventListener('touchstart', wake, { passive: true });
      btn.addEventListener('mouseleave', startIdle);
      btn.addEventListener('blur', startIdle);
      startIdle();
    }
    btn.setAttribute('aria-label', 'Open Seazonify Controller');
    btn.innerHTML = `<img src="${logoUrl}" alt="" class="szfy-sidebar-logo" />`;
    btn.onclick = openModal;
    getControllerMount().appendChild(btn);
    state.btn = btn;
    // Hide if user preference
    if (localStorage.getItem('szfyHideSidebar') === '1') {
      btn.style.display = 'none';
    }
  }

  function openModal() {
    if (!hasAnyEffects()) return;
    if (state.overlay) return;
    // Overlay
    const overlay = document.createElement('div');
    overlay.className = 'szfy-overlay';
    overlay.onclick = (e) => { if (e.target === overlay) closeModal(); };
    // Modal
    const modal = document.createElement('div');
    modal.className = 'szfy-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.tabIndex = -1;
    // Nature SVGs (Optimized Symbol Engine)
    modal.innerHTML += `
      <svg class="szfy-nature" style="display:none">
        <symbol id="szfy-leaf" viewBox="0 0 36 36">
          <path d="M18 2C15 3 12 5 10 8C8 12 9 16 11 20C13 24 16 26 18 28C20 26 23 24 25 20C27 16 28 12 26 8C24 5 21 3 18 2Z" fill="var(--c1)" fill-opacity="0.4"/>
          <path d="M18 4C16 5 14 7 13 9C12 12 13 15 14 18C15 21 17 23 18 25C19 23 21 21 22 18C23 15 24 12 23 9C22 7 20 5 18 4Z" fill="var(--c2)" fill-opacity="0.3"/>
          <path d="M18 6C17 7 16 8 15 10C14 12 15 14 16 16C17 18 18 19 18 20C18 19 19 18 20 16C21 14 22 12 21 10C20 8 19 7 18 6Z" fill="var(--c3)" fill-opacity="0.2"/>
        </symbol>
      </svg>
      <svg class="szfy-nature n1"><use href="#szfy-leaf" /></svg>
      <svg class="szfy-nature n2"><use href="#szfy-leaf" /></svg>
      <svg class="szfy-nature n3"><use href="#szfy-leaf" /></svg>
      <svg class="szfy-nature n4"><use href="#szfy-leaf" /></svg>
      <svg class="szfy-nature n5"><use href="#szfy-leaf" /></svg>
      <svg class="szfy-nature n6"><use href="#szfy-leaf" /></svg>
    `;
    // Close button
    const closeBtn = document.createElement('button');
    closeBtn.className = 'szfy-close';
    closeBtn.setAttribute('aria-label', 'Close Modal');
    closeBtn.innerHTML = '&times;';
    closeBtn.onclick = closeModal;
    modal.appendChild(closeBtn);
    // Feedback button
    const feedbackBtn = document.createElement('button');
    feedbackBtn.className = 'szfy-feedback';
    feedbackBtn.setAttribute('aria-label', 'Submit Feedback');
    feedbackBtn.setAttribute('title', 'Give Feedback');
    feedbackBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`;
    feedbackBtn.onclick = () => {
      const activeAudioName = audioEffects.length ? audioEffects[state.selectedAudio].name : 'None';
      const activeVisualName = visualEffects.length ? visualEffects[state.selectedVisual].name : 'None';
      const currentUrl = window.location.href;
      const isAudioOn = state.audio && !audioPaused;
      const isVisualOn = state.visual && !visualHidden;

      const feedbackUrl = new URL('https://seazonify.com/feedback');
      feedbackUrl.searchParams.set('url', currentUrl);
      feedbackUrl.searchParams.set('audio_effect', isAudioOn ? activeAudioName : 'None');
      feedbackUrl.searchParams.set('visual_effect', isVisualOn ? activeVisualName : 'None');
      feedbackUrl.searchParams.set('audio_status', isAudioOn ? 'active' : 'inactive');
      feedbackUrl.searchParams.set('visual_status', isVisualOn ? 'active' : 'inactive');
      feedbackUrl.searchParams.set('utm_source', window.location.hostname);
      feedbackUrl.searchParams.set('utm_medium', 'controller_v2');

      window.open(feedbackUrl.toString(), '_blank');
    };
    modal.appendChild(feedbackBtn);
    // Branding
    const brand = document.createElement('div');
    brand.className = 'szfy-brand';
    brand.innerHTML = `<img src="${logoUrl}" alt="Seazonify Logo" /><span>Seazonify</span>`;
    modal.appendChild(brand);
    state.modal = modal;
    renderModalContent();
    overlay.appendChild(modal);
    getControllerMount().appendChild(overlay);
    state.overlay = overlay;
    if (activeEscCloseHandler) {
      document.removeEventListener('keydown', activeEscCloseHandler, true);
      activeEscCloseHandler = null;
    }
    activeEscCloseHandler = function escCloseOnce(e) {
      if (e.key === 'Escape') { closeModal(); }
    };
    document.addEventListener('keydown', activeEscCloseHandler, true);
    try { modal.focus(); } catch { }
    if (!hasFirstSeen()) markFirstSeen();
    // If audio was blocked, arm immediate resume on opening modal
    armUserGestureResume();
  }

  function closeModal() {
    if (activeEscCloseHandler) {
      document.removeEventListener('keydown', activeEscCloseHandler, true);
      activeEscCloseHandler = null;
    }
    if (activeTrapTabHandler) {
      document.removeEventListener('keydown', activeTrapTabHandler, true);
      activeTrapTabHandler = null;
    }
    if (state.overlay) {
      state.overlay.remove();
      state.overlay = null;
      state.modal = null;
    }
  }

  // --- Load effects from URL parameters ---
  function loadEffectsFromURL() {
    const currentScript = document.currentScript;
    if (!currentScript) return;

    // Get URL parameters
    const visualParam = currentScript.getAttribute('visual');
    const audioParam = currentScript.getAttribute('audio');
    const comboParam = currentScript.getAttribute('combo');
    const rawComboConfig = currentScript.getAttribute('data-combo-config');
    if (rawComboConfig) {
      try { comboConfig = JSON.parse(rawComboConfig); } catch { comboConfig = {}; }
    }
    dbg('loadEffectsFromURL', { visualParam, audioParam, comboParam });

    // Load visual effects
    if (visualParam) {
      const visualUrls = visualParam.split(',').map(url => url.trim());
      visualUrls.forEach(url => {
        loadVisualEffectFromURL(url);
      });
    }

    // Load audio effects
    if (audioParam) {
      const audioUrls = audioParam.split(',').map(url => url.trim());
      audioUrls.forEach(url => {
        loadAudioEffectFromURL(url);
      });
    }

    // Load combo effects
    if (comboParam) {
      const comboUrls = comboParam.split(',').map(url => url.trim());
      comboUrls.forEach(url => {
        loadComboEffectFromURL(url);
      });
    }
  }

  function loadVisualEffectFromURL(url) {
    loadScriptOnce(url).then(() => {
      // Wait a bit for the effect to register itself
      setTimeout(() => {
        // Check if any new effects were added
        if (visualEffects.length > 0) {
          // Check visual toggle status
          if (getVisualToggle()) {
            state.visual = true;
            showVisualEffect(visualEffects[0]);
            if (state.modal) renderModalContent();
          } else {
            state.visual = false; // Stay inactive
          }
        }
      }, 100);
    }).catch(() => {
      // Failed to load visual effect
    });
  }

  function loadAudioEffectFromURL(url) {
    loadScriptOnce(url).then(() => {
      // Wait a bit for the effect to register itself
      setTimeout(() => {
        // Check if any new effects were added
        if (audioEffects.length > 0) {
          // Check audio toggle status
          if (getAudioToggle()) {
            state.audio = true;
            playAudioEffect(audioEffects[0]);
            if (state.modal) renderModalContent();
          } else {
            state.audio = false; // Stay inactive
          }

          // Show controller for audio to handle autoplay restrictions
          if (allowAutoPopup) {
            const delayMs = hasFirstSeen() ? 500 : 7000; // delay more on the first visit
            setTimeout(() => {
              if (!state.overlay && !getNoAutoPopup()) {
                openModal();
              }
            }, delayMs);
          }
        }
      }, 100);
    }).catch(() => {
      // Failed to load audio effect
    });
  }

  function loadComboEffectFromURL(url) {
    loadScriptOnce(url).then(() => {
      // Wait a bit for the effect to register itself
      setTimeout(() => {
        if (comboEffects.length > 0) {
          if (getComboToggle()) {
            state.combo = true;
            showComboEffect(comboEffects[comboEffects.length - 1]);
            if (state.modal) renderModalContent();
          } else {
            state.combo = false;
          }
        } else if (visualEffects.length > 0) {
          // Fallback for legacy combo scripts that inject into visualEffects
          if (getVisualToggle()) {
            state.visual = true;
            showVisualEffect(visualEffects[0]);
            if (state.modal) renderModalContent();
          } else {
            state.visual = false;
          }
        }
      }, 100);
    }).catch(() => {
      // Failed to load combo effect
    });
  }

  // --- Public API ---
  window.SeazonifyController = {
    open: openModal,
    close: closeModal,
    getComboRoot: () => (comboElement && comboElement.shadowRoot) ? comboElement.shadowRoot : document,
    getCapabilities: () => {
      const w = window.innerWidth || 1024;
      const reducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
      const saveData = Boolean(conn && conn.saveData);
      const cores = navigator.hardwareConcurrency || 0;
      const mem = navigator.deviceMemory || 0;
      const lowPower = saveData || (cores > 0 && cores <= 2) || (mem > 0 && mem <= 2);
      return { isMobile: w < 768, reducedMotion, saveData, lowPower };
    },
    setSidebarVisible: (show) => {
      if (state.btn) {
        state.btn.style.display = show ? 'flex' : 'none';
      }
    },
    setAudio: (on) => {
      dbg('API setAudio', on);
      state.audio = !!on;
      if (on && audioEffects.length) {
        playAudioEffect(audioEffects[state.selectedAudio]);
      } else {
        stopAudioEffect();
      }
    },
    setVisual: (on) => {
      dbg('API setVisual', on);
      state.visual = !!on;
      if (on && visualEffects.length) {
        showVisualEffect(visualEffects[state.selectedVisual]);
      } else {
        removeVisualEffect();
      }
    },
    isAudio: () => !!state.audio,
    isVisual: () => !!state.visual,
    injectAudioEffect: function (effectObj) {
      dbg('injectAudioEffect', effectObj);
      if (!effectObj) return;
      const thumb = effectObj.thumbnail || effectObj.thumbnail_url || effectObj.thumbnailUrl;
      if (thumb) {
        effectObj.thumbnail = thumb;
        effectObj.thumbnail_url = thumb;
      }
      const existingIndex = audioEffects.findIndex(e => (e.name && effectObj.name && e.name === effectObj.name) || (e.url && effectObj.url && e.url === effectObj.url));
      if (existingIndex !== -1) {
        const preservedThumb = thumb || audioEffects[existingIndex].thumbnail || audioEffects[existingIndex].thumbnail_url;
        audioEffects[existingIndex] = { ...audioEffects[existingIndex], ...effectObj };
        if (preservedThumb) {
          audioEffects[existingIndex].thumbnail = preservedThumb;
          audioEffects[existingIndex].thumbnail_url = preservedThumb;
        }
      } else {
        audioEffects.push(effectObj);
      }
      saveCDNState();
      renderSidebarBtn();
      if (state.modal) renderModalContent();
    },
    injectVisualEffect: function (effectObj) {
      dbg('injectVisualEffect', effectObj);
      if (!effectObj) return;
      const thumb = effectObj.thumbnail || effectObj.thumbnail_url || effectObj.thumbnailUrl;
      if (thumb) {
        effectObj.thumbnail = thumb;
        effectObj.thumbnail_url = thumb;
      }
      const existingIndex = visualEffects.findIndex(e => (e.name && effectObj.name && e.name === effectObj.name) || (e.file && effectObj.file && e.file === effectObj.file));
      if (existingIndex !== -1) {
        const preservedThumb = thumb || visualEffects[existingIndex].thumbnail || visualEffects[existingIndex].thumbnail_url;
        visualEffects[existingIndex] = { ...visualEffects[existingIndex], ...effectObj };
        if (preservedThumb) {
          visualEffects[existingIndex].thumbnail = preservedThumb;
          visualEffects[existingIndex].thumbnail_url = preservedThumb;
        }
        if (state.visual && !visualHidden) {
          showVisualEffect(visualEffects[existingIndex]);
        }
      } else {
        visualEffects.push(effectObj);
      }
      saveCDNState();
      renderSidebarBtn();
      if (state.modal) renderModalContent();
    },
    clearAudioEffects: function () {
      dbg('clearAudioEffects');
      audioEffects = [];
      stopAudioEffect();
      saveCDNState();
      if (!hasAnyEffects()) {
        removeSidebarBtn();
        closeModal();
      } else if (state.modal) {
        renderModalContent();
      }
    },
    clearVisualEffects: function () {
      dbg('clearVisualEffects');
      visualEffects = [];
      removeVisualEffect();
      saveCDNState();
      if (!hasAnyEffects()) {
        removeSidebarBtn();
        closeModal();
      } else if (state.modal) {
        renderModalContent();
      }
    },
    injectComboEffect: function (effectObj) {
      if (!effectObj) return;
      const idx = comboEffects.findIndex((e) =>
        (e.name && effectObj.name && e.name === effectObj.name) ||
        (e.file && effectObj.file && e.file === effectObj.file)
      );
      const targetEffect = idx !== -1 ? (comboEffects[idx] = { ...comboEffects[idx], ...effectObj }) : (comboEffects.push(effectObj), effectObj);
      if (getComboToggle()) {
        state.combo = true;
        showComboEffect(targetEffect);
      } else {
        state.combo = false;
      }
      renderSidebarBtn();
      if (state.modal) renderModalContent();
    },
    clearComboEffects: function () {
      comboEffects = [];
      state.combo = false;
      comboHidden = false;
      removeComboEffect();
      if (!hasAnyEffects()) {
        removeSidebarBtn();
        closeModal();
      } else if (state.modal) {
        renderModalContent();
      }
    },
    getComboConfig: function () {
      return { ...(comboConfig || {}) };
    },
    setComboConfig: function (nextConfig) {
      comboConfig = { ...(nextConfig || {}) };
      if (comboEffects.length > 0) {
        showComboEffect(comboEffects[comboEffects.length - 1]);
      }
    },
    dismissComboEffect: function (cooldown) {
      if (currentCombo) {
        markComboDismissed(currentCombo, cooldown);
      }
      comboHidden = true;
      state.combo = false;
      if (state.modal) renderModalContent();
    },
    trackCampaignEvent: function () {
      // No-op in lightweight free controller (zero analytics requests)
    }
  };

  // --- Init ---
  renderSidebarBtn();
  loadEffectsFromURL();

  // Restore CDN effects from previous session
  const cdnState = loadCDNState();
  if (cdnState.visualUrls && cdnState.visualUrls.length > 0) {
    cdnState.visualUrls.forEach(url => loadVisualEffectFromURL(url));
  }
  if (cdnState.audioUrls && cdnState.audioUrls.length > 0) {
    cdnState.audioUrls.forEach(url => loadAudioEffectFromURL(url));
  }

  // --- Intentional Open Triggers (Two-finger double-tap on mobile + Ctrl+Shift+Z / Cmd+Shift+Z on desktop) ---
  let lastControllerOpen = 0;
  let lastTwoFingerTap = 0;
  let twoFingerTap = null;
  const CONTROLLER_COOLDOWN = 2000; // 2s cooldown

  document.addEventListener('touchstart', function (e) {
    if (!e.touches || e.touches.length !== 2) {
      twoFingerTap = null;
      return;
    }
    const t1 = e.touches[0], t2 = e.touches[1];
    twoFingerTap = { startTime: Date.now(), x1: t1.clientX, y1: t1.clientY, x2: t2.clientX, y2: t2.clientY, moved: false };
  }, { capture: true, passive: true });

  document.addEventListener('touchmove', function (e) {
    if (!twoFingerTap || !e.touches || e.touches.length < 2) return;
    const t1 = e.touches[0], t2 = e.touches[1];
    if (Math.hypot(t1.clientX - twoFingerTap.x1, t1.clientY - twoFingerTap.y1) > 14 ||
      Math.hypot(t2.clientX - twoFingerTap.x2, t2.clientY - twoFingerTap.y2) > 14) {
      twoFingerTap.moved = true;
    }
  }, { capture: true, passive: true });

  document.addEventListener('touchend', function (e) {
    if (!twoFingerTap) return;
    if (e.touches && e.touches.length > 0) return;
    const tap = twoFingerTap;
    twoFingerTap = null;
    const now = Date.now();
    if (tap.moved || now - tap.startTime > 320) return;
    if (now - lastTwoFingerTap <= 450) {
      lastTwoFingerTap = 0;
      if (now - lastControllerOpen < CONTROLLER_COOLDOWN) return;
      if (!window.SeazonifyController || state.overlay) return;
      if (e.target && e.target.closest && e.target.closest('.szfy-modal')) return;
      window.SeazonifyController.open();
      lastControllerOpen = now;
    } else {
      lastTwoFingerTap = now;
    }
  }, { capture: true, passive: true });

  document.addEventListener('touchcancel', function () {
    twoFingerTap = null;
  }, { capture: true, passive: true });

  // --- Keyboard shortcut (Ctrl+Shift+Z) ---
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'Z' || e.key === 'z')) {
      const now = Date.now();
      if (now - lastControllerOpen < CONTROLLER_COOLDOWN) return; // Cooldown check
      if (!window.SeazonifyController || state.overlay) return;
      window.SeazonifyController.open();
      lastControllerOpen = now;
    }
  });

  // One-time user gesture resume handler for autoplay (explicit opt-in by default; gesture only when data-audio-autoplay="gesture")
  function armUserGestureResume() {
    if (!audioBlockedByAutoplay) return;
    if (audioAutoplayMode !== 'gesture') {
      return;
    }
    const tryResume = () => {
      if (!audioElement) { disarm(); return; }
      // Defensive check: if user toggled OFF or manually paused, DO NOT resume!
      if (!getAudioToggle() || audioPaused) {
        dbg('gesture resume aborted: audio toggled off or paused');
        disarm();
        return;
      }
      if (shouldSuspendForHostMedia() || isSensitiveRoute()) return;
      audioElement.play().then(() => {
        dbg('audio resumed after user gesture');
        audioBlockedByAutoplay = false;
        pausedAudioBySiteMedia = false;
        setAudioConsent(true);
        if (audioElement && audioElement.volume === 0 && typeof audioElement._szfyFadeIn === 'function' && audioElement._szfyTargetVolume > 0) {
          audioElement._szfyFadeIn(audioElement, audioElement._szfyTargetVolume, 2000);
        }
        disarm();
      }).catch(() => { /* keep armed until a subsequent gesture */ });
    };
    const events = ['click', 'touchend', 'pointerup', 'keydown'];
    const disarm = () => { events.forEach(ev => document.removeEventListener(ev, tryResume, true)); };
    disarm();
    events.forEach(ev => document.addEventListener(ev, tryResume, true));
  }

  // --- Host Media-Aware Auto-Pause/Resume ---
  if (respectHostMedia) {
    let siteMediaResumeTimer = null;
    let suspendedWatchdog = null;
    let mediaIframeFocused = false;
    let focusedMediaIframe = null;
    const activeIframeSources = new Set();
    const trackedMediaElements = new Set();
    const MEDIA_IFRAME_RE = /(instagram\.com|tiktok\.com|youtube\.com|youtube-nocookie\.com|vimeo\.com|spotify\.com|soundcloud\.com|twitch\.tv|dailymotion\.com|facebook\.com\/plugins\/video|loom\.com|wistia\.(com|net)|streamable\.com|jwplayer\.com|bunny\.net|cloudflarestream\.com|music\.apple\.com|bandcamp\.com|podbean\.com|anchor\.fm|mixcloud\.com|audiomack\.com)/i;

    if (typeof HTMLMediaElement !== 'undefined' && HTMLMediaElement.prototype && !HTMLMediaElement.prototype.__szfyPatched) {
      const origPlay = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.__szfyPatched = true;
      HTMLMediaElement.prototype.play = function () {
        try {
          if (this !== audioElement && !trackedMediaElements.has(this)) {
            trackedMediaElements.add(this);
            const onStateChange = () => {
              if (isPlayingUnmutedExternal(this)) {
                suspendForSiteMedia();
              } else {
                scheduleResumeFromSiteMedia();
              }
            };
            ['play', 'playing', 'pause', 'ended', 'emptied', 'volumechange'].forEach((evt) => {
              this.addEventListener(evt, onStateChange);
            });
          }
          if (this !== audioElement && this.volume > 0 && !(this.tagName === 'VIDEO' && this.muted)) {
            setTimeout(() => {
              if (isPlayingUnmutedExternal(this)) suspendForSiteMedia();
            }, 0);
          }
        } catch { }
        return origPlay.apply(this, arguments);
      };
    }

    const isExternalMedia = (el) =>
      Boolean(el && (el.tagName === 'VIDEO' || el.tagName === 'AUDIO') && el !== audioElement);

    const isPlayingUnmutedExternal = (el) =>
      isExternalMedia(el) && !el.paused && !el.ended && el.volume > 0 && !(el.tagName === 'VIDEO' && el.muted);

    // Fast targeted query (shadow-DOM media elements are captured via HTMLMediaElement.prototype.play patch)
    const hasActiveExternalMedia = () => {
      if (mediaIframeFocused) {
        if (!focusedMediaIframe || !focusedMediaIframe.isConnected) {
          mediaIframeFocused = false;
          focusedMediaIframe = null;
        } else {
          return true;
        }
      }
      for (const win of Array.from(activeIframeSources)) {
        if (!win || win.closed) activeIframeSources.delete(win);
      }
      if (activeIframeSources.size > 0) return true;
      const mediaNodes = document.querySelectorAll('video, audio');
      for (let i = 0; i < mediaNodes.length; i++) {
        if (isPlayingUnmutedExternal(mediaNodes[i])) return true;
      }
      for (const el of Array.from(trackedMediaElements)) {
        if (isPlayingUnmutedExternal(el)) return true;
        if (el.ended || !el.isConnected) trackedMediaElements.delete(el);
      }
      return false;
    };

    shouldSuspendForHostMedia = () => document.hidden || hasActiveExternalMedia();

    const stopWatchdog = () => {
      if (suspendedWatchdog) {
        clearInterval(suspendedWatchdog);
        suspendedWatchdog = null;
      }
    };

    const startWatchdog = () => {
      if (suspendedWatchdog) return;
      suspendedWatchdog = setInterval(() => {
        if (!pausedAudioBySiteMedia && !pausedVisualBySiteMedia) {
          stopWatchdog();
          return;
        }
        if (!document.hidden && !suspendedByRoute && !isSensitiveRoute() && !hasActiveExternalMedia()) {
          scheduleResumeFromSiteMedia();
        }
      }, 1500);
    };

    const suspendForSiteMedia = () => {
      if (siteMediaResumeTimer) {
        clearTimeout(siteMediaResumeTimer);
        siteMediaResumeTimer = null;
      }
      if (audioElement && !audioElement.paused) {
        audioPauseTime = audioElement.currentTime;
        audioElement.pause();
        pausedAudioBySiteMedia = true;
      }
      if (visualElement && !visualHidden && visualElement.style.display !== 'none') {
        visualElement.style.display = 'none';
        pausedVisualBySiteMedia = true;
      }
      if (pausedAudioBySiteMedia || pausedVisualBySiteMedia) {
        startWatchdog();
      }
    };

    const scheduleResumeFromSiteMedia = () => {
      if (siteMediaResumeTimer) clearTimeout(siteMediaResumeTimer);
      siteMediaResumeTimer = setTimeout(() => {
        siteMediaResumeTimer = null;
        if (document.hidden || suspendedByRoute || isSensitiveRoute() || hasActiveExternalMedia()) return;

        stopWatchdog();
        if (pausedAudioBySiteMedia) {
          pausedAudioBySiteMedia = false;
          if (audioElement && !audioPaused && state.audio) {
            audioElement.play().then(() => { setAudioConsent(true); }).catch(() => { armUserGestureResume(); });
          }
        }
        if (pausedVisualBySiteMedia) {
          pausedVisualBySiteMedia = false;
          if (visualElement && !visualHidden && state.visual) {
            visualElement.style.display = '';
          }
        }
      }, 250);
    };

    ['play', 'playing'].forEach((evt) => {
      document.addEventListener(evt, (e) => {
        if (isPlayingUnmutedExternal(e.target)) suspendForSiteMedia();
      }, true);
    });

    document.addEventListener('volumechange', (e) => {
      if (!isExternalMedia(e.target)) return;
      if (isPlayingUnmutedExternal(e.target)) suspendForSiteMedia();
      else scheduleResumeFromSiteMedia();
    }, true);

    ['pause', 'ended', 'emptied'].forEach((evt) => {
      document.addEventListener(evt, (e) => {
        if (isExternalMedia(e.target)) scheduleResumeFromSiteMedia();
      }, true);
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) suspendForSiteMedia();
      else scheduleResumeFromSiteMedia();
    });

    window.addEventListener('pagehide', suspendForSiteMedia);
    window.addEventListener('pageshow', scheduleResumeFromSiteMedia);
    document.addEventListener('fullscreenchange', scheduleResumeFromSiteMedia);
    document.addEventListener('webkitendfullscreen', scheduleResumeFromSiteMedia, true);

    window.addEventListener('blur', () => {
      setTimeout(() => {
        if (document.hidden) return;
        const active = document.activeElement;
        if (active && active.tagName === 'IFRAME') {
          const src = active.getAttribute('src') || active.src || '';
          const rect = active.getBoundingClientRect();
          const isVisiblePlayerSize = rect.width >= 120 && rect.height >= 40;
          if (MEDIA_IFRAME_RE.test(src) || isVisiblePlayerSize) {
            mediaIframeFocused = true;
            focusedMediaIframe = active;
            suspendForSiteMedia();
          }
        }
      }, 0);
    });

    const clearMediaIframeFocus = () => {
      if (!mediaIframeFocused) return;
      const prevIframe = focusedMediaIframe;
      mediaIframeFocused = false;
      focusedMediaIframe = null;
      try { if (prevIframe && typeof prevIframe.blur === 'function') prevIframe.blur(); } catch { }
      scheduleResumeFromSiteMedia();
    };

    let touchStartPos = null;
    document.addEventListener('touchstart', (e) => {
      const t = e.touches && e.touches[0];
      touchStartPos = t ? { x: t.clientX, y: t.clientY } : null;
    }, { capture: true, passive: true });
    document.addEventListener('touchend', (e) => {
      if (!mediaIframeFocused || !touchStartPos) return;
      const t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      const dx = Math.abs(t.clientX - touchStartPos.x);
      const dy = Math.abs(t.clientY - touchStartPos.y);
      touchStartPos = null;
      if (dx < 12 && dy < 12) clearMediaIframeFocus();
    }, { capture: true, passive: true });

    window.addEventListener('focus', clearMediaIframeFocus);
    document.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch') clearMediaIframeFocus();
    }, true);
    document.addEventListener('keydown', clearMediaIframeFocus, true);

    window.addEventListener('message', (e) => {
      if (typeof e.data !== 'string' && (!e.data || typeof e.data !== 'object')) return;
      let msg = e.data;
      if (typeof msg === 'string') {
        try { msg = JSON.parse(msg); } catch { return; }
      }
      if (!msg || typeof msg !== 'object') return;
      const ytState = msg.info && typeof msg.info.playerState === 'number' ? msg.info.playerState : null;
      if (ytState === 1 || msg.event === 'play') {
        if (e.source) activeIframeSources.add(e.source);
        suspendForSiteMedia();
      } else if (ytState === 0 || ytState === 2 || msg.event === 'pause' || msg.event === 'finish' || msg.event === 'ended') {
        if (e.source) activeIframeSources.delete(e.source);
        mediaIframeFocused = false;
        focusedMediaIframe = null;
        scheduleResumeFromSiteMedia();
      }
    });
  }

  // --- Sensitive Route Suppression & SPA Navigation Support ---
  let routeCheckScheduled = false;
  function handleRouteChange() {
    if (routeCheckScheduled) return;
    routeCheckScheduled = true;
    setTimeout(() => {
      routeCheckScheduled = false;
      const blocked = isSensitiveRoute();
      if (blocked) {
        suspendedByRoute = true;
        if (state.btn) state.btn.style.display = 'none';
        if (state.overlay) closeModal();
        if (audioElement && !audioElement.paused) {
          audioPauseTime = audioElement.currentTime;
          audioElement.pause();
          pausedAudioBySiteMedia = true;
        }
        if (visualElement && !visualHidden && visualElement.style.display !== 'none') {
          visualElement.style.display = 'none';
          pausedVisualBySiteMedia = true;
        }
        if (comboElement) comboElement.style.display = 'none';
        return;
      }

      if (suspendedByRoute) {
        suspendedByRoute = false;
        if (comboElement && !comboHidden && state.combo) comboElement.style.display = '';
        if (state.btn) {
          const hidePref = sidebarDisabled || localStorage.getItem('szfyHideSidebar') === '1';
          state.btn.style.display = hidePref ? 'none' : '';
        }
        if (!shouldSuspendForHostMedia()) {
          if (pausedAudioBySiteMedia) {
            pausedAudioBySiteMedia = false;
            if (audioElement && !audioPaused && state.audio) {
              audioElement.play().then(() => { setAudioConsent(true); }).catch(() => { armUserGestureResume(); });
            }
          }
          if (pausedVisualBySiteMedia) {
            pausedVisualBySiteMedia = false;
            if (visualElement && !visualHidden && state.visual) {
              visualElement.style.display = '';
            }
          }
        }
      }
    }, 0);
  }

  ['pushState', 'replaceState'].forEach((method) => {
    const orig = window.history && window.history[method];
    if (typeof orig === 'function') {
      window.history[method] = function () {
        const ret = orig.apply(this, arguments);
        handleRouteChange();
        return ret;
      };
    }
  });
  window.addEventListener('popstate', handleRouteChange);
  window.addEventListener('hashchange', handleRouteChange);
  handleRouteChange();
})();
