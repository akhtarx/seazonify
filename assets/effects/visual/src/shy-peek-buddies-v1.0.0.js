// Shy Peek Buddies — World Introvert Day Effect for Seazonify Controller
// Star of the show: a shy little introvert creature AND its cozy quiet partner
// living behind the edges of your screen:
//  - Peeks from rotating edges (bottom-right, left, bottom-left, right, top)
//  - Sometimes appears solo, sometimes side-by-side with its tiny buddy ("comfortable silence ✓")
//  - Random cozy moods: shy wave, warm tea mug, open book, headphones (♪), mini nap (z Z)
//  - Playful hide-and-seek: when your cursor gets too close, it blushes, says "eep!",
//    ducks back, and occasionally sneaks a tiny eye-peek ("still there?") before vanishing
//  - Whisper-soft windowpane raindrops + warm drifting motes + floating ♪ / z / sparkle puffs
//  - Host-site font inheritance (fonts only, contrast-safe bubble palette)
//  - Light/dark contrast detection, Web Audio API soft micro-sounds,
//    prefers-reduced-motion, visibilitychange pause, full szfyCleanup()

const shyPeekBuddiesEffect = {
  name: "Shy Peek Buddies",
  description: "Celebrate World Introvert Day (January 2) with two adorable, shy companions that peek out from rotating screen edges, blink, wave, sip warm tea, read books, listen to lo-fi on headphones, nap, share comfortable silence together, and blush & hide when your cursor gets too close.",
  type: "visual",
  author: "Md Mim Akhtar",
  icon: "🐾",
  thumbnail: "https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/effects/visual/thumbnails/shy-peek-buddies.webp",
  version: "1.0.0",
  license: "https://seazonify.com/license",
  created: "2027-01-01",
  category: "holiday",
  tags: ["world introvert day", "introvert", "shy peek buddies", "shy creature", "duo", "cute", "mascot", "peek", "hide", "cozy", "rain", "interactive", "headphones", "minimal", "holiday"],

  css: `
    .szfy-shy-root {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 99998;
      overflow: hidden;
      contain: layout style;
    }

    .szfy-shy-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      display: block;
    }

    /* Duo/solo stage anchored cleanly to rotating edges */
    .szfy-shy-stage {
      position: fixed;
      display: inline-flex;
      align-items: flex-end;
      gap: 0;
      pointer-events: auto;
      cursor: pointer;
      z-index: 99999;
      transform: translate(0, 120%);
      transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
      will-change: transform;
      user-select: none;
    }

    .szfy-shy-actor {
      width: 80px;
      height: 80px;
      flex-shrink: 0;
    }

    .szfy-shy-partner {
      width: 64px;
      height: 64px;
      margin-left: -14px;
      flex-shrink: 0;
      opacity: 0;
      display: none;
      transition: opacity 0.45s ease;
    }

    .szfy-shy-stage.with-partner .szfy-shy-partner {
      display: block;
      opacity: 1;
    }

    /* Edge placements */
    .szfy-shy-stage.edge-bottom-right { right: 10%; bottom: 0; }
    .szfy-shy-stage.edge-bottom-left  { left: 10%;  bottom: 0; }
    .szfy-shy-stage.edge-right        { right: 0;   top: 52%; }
    .szfy-shy-stage.edge-left         { left: 0;    top: 48%; }
    .szfy-shy-stage.edge-top          { right: 20%; top: 0;   }

    .szfy-shy-stage.edge-bottom-right.is-hidden,
    .szfy-shy-stage.edge-bottom-left.is-hidden { transform: translate(0, 112%); }
    .szfy-shy-stage.edge-bottom-right.is-peek,
    .szfy-shy-stage.edge-bottom-left.is-peek   { transform: translate(0, 44%); }
    .szfy-shy-stage.edge-bottom-right.is-out,
    .szfy-shy-stage.edge-bottom-left.is-out    { transform: translate(0, 8%); }

    .szfy-shy-stage.edge-right.is-hidden { transform: translate(112%, -50%) rotate(-90deg); }
    .szfy-shy-stage.edge-right.is-peek   { transform: translate(46%, -50%) rotate(-90deg); }
    .szfy-shy-stage.edge-right.is-out    { transform: translate(10%, -50%) rotate(-90deg); }

    .szfy-shy-stage.edge-left.is-hidden { transform: translate(-112%, -50%) rotate(90deg); }
    .szfy-shy-stage.edge-left.is-peek   { transform: translate(-46%, -50%) rotate(90deg); }
    .szfy-shy-stage.edge-left.is-out    { transform: translate(-10%, -50%) rotate(90deg); }

    .szfy-shy-stage.edge-top.is-hidden { transform: translate(0, -112%) rotate(180deg); }
    .szfy-shy-stage.edge-top.is-peek   { transform: translate(0, -46%) rotate(180deg); }
    .szfy-shy-stage.edge-top.is-out    { transform: translate(0, -10%) rotate(180deg); }

    /* Peeking right above a real element on the host website */
    .szfy-shy-stage.edge-element { right: auto; bottom: auto; }
    .szfy-shy-stage.edge-element.is-hidden { transform: translate(-50%, 0) scale(0.3); opacity: 0; }
    .szfy-shy-stage.edge-element.is-peek   { transform: translate(-50%, -48%) scale(1); opacity: 1; }
    .szfy-shy-stage.edge-element.is-out    { transform: translate(-50%, -88%) scale(1); opacity: 1; }

    .szfy-shy-stage.is-startled {
      transition: transform 0.24s cubic-bezier(0.55, 0.06, 0.68, 0.19);
    }

    .szfy-shy-svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }

    /* Eyes & blink */
    .szfy-shy-pupils, .szfy-p-pupils {
      transition: transform 0.35s ease;
    }
    .szfy-shy-eyes, .szfy-p-eyes {
      transition: transform 0.11s ease;
    }
    .szfy-shy-eyes.is-blink { transform-origin: 41px 43px; transform: scaleY(0.12); }
    .szfy-p-eyes.is-blink   { transform-origin: 36px 40px; transform: scaleY(0.12); }

    /* Shy blush */
    .szfy-shy-blush, .szfy-p-blush {
      opacity: 0.32;
      transition: opacity 0.25s ease;
    }
    .szfy-shy-stage.is-blushing .szfy-shy-blush,
    .szfy-shy-stage.is-blushing .szfy-p-blush {
      opacity: 0.94;
    }

    /* Ears subtle wiggle */
    .szfy-shy-ear-l, .szfy-p-ear-r { transform-origin: center bottom; }
    .szfy-shy-stage.is-out .szfy-shy-ear-l { animation: szfyEarTwitch 5s ease-in-out infinite; }
    .szfy-shy-stage.is-out.with-partner .szfy-p-ear-r { animation: szfyEarTwitch 6.2s ease-in-out infinite 1.2s; }
    @keyframes szfyEarTwitch {
      0%, 86%, 100% { transform: rotate(0deg); }
      90% { transform: rotate(-9deg); }
      94% { transform: rotate(3deg); }
    }

    /* Props toggled by mood & duo scenes */
    .szfy-shy-paw, .szfy-shy-cup, .szfy-shy-book, .szfy-shy-phones, .szfy-shy-zzz,
    .szfy-p-cup, .szfy-p-phone, .szfy-p-zzz, .szfy-duo-pat, .szfy-duo-umbrella,
    .szfy-duo-cookie, .szfy-duo-blanket, .szfy-duo-star {
      opacity: 0;
      transition: opacity 0.28s ease;
    }

    .szfy-shy-stage.mood-wave .szfy-shy-paw {
      opacity: 1;
      transform-origin: 60px 62px;
      animation: szfyWave 0.65s ease-in-out infinite alternate;
    }
    .szfy-shy-stage.mood-cup .szfy-shy-cup { opacity: 1; }
    .szfy-shy-stage.mood-book .szfy-shy-book { opacity: 1; }
    .szfy-shy-stage.mood-music .szfy-shy-phones { opacity: 1; }
    .szfy-shy-stage.mood-music .szfy-shy-actor {
      animation: szfyHeadBob 1.3s ease-in-out infinite;
    }
    .szfy-shy-stage.mood-nap .szfy-shy-zzz {
      opacity: 1;
      animation: szfyZzz 2s ease-in-out infinite;
    }
    .szfy-shy-stage.mood-nap .szfy-shy-eyes {
      transform-origin: 41px 43px;
      transform: scaleY(0.14);
    }

    /* ── 12 Unique Duo Interaction Scenes ── */
    /* 1. share-headphones: both share music & bob slightly */
    .szfy-shy-stage.scene-share-headphones .szfy-shy-phones,
    .szfy-shy-stage.scene-share-headphones .szfy-p-phone { opacity: 1; }
    .szfy-shy-stage.scene-share-headphones .szfy-shy-actor { animation: szfyHeadBob 1.25s ease-in-out infinite; }
    .szfy-shy-stage.scene-share-headphones .szfy-shy-partner {
      animation: szfyPartnerLeanBob 1.25s ease-in-out infinite 0.15s;
    }

    /* 2. tea-toast: both clink tiny warm mugs */
    .szfy-shy-stage.scene-tea-toast .szfy-shy-cup,
    .szfy-shy-stage.scene-tea-toast .szfy-p-cup { opacity: 1; }
    .szfy-shy-stage.scene-tea-toast .szfy-shy-cup {
      transform-origin: 41px 60px;
      animation: szfyToastL 2.2s ease-in-out infinite;
    }
    .szfy-shy-stage.scene-tea-toast .szfy-p-cup {
      transform-origin: 28px 54px;
      animation: szfyToastR 2.2s ease-in-out infinite;
    }

    /* 3. read-together: cat holds book, bunny peeks over shoulder */
    .szfy-shy-stage.scene-read-together .szfy-shy-book { opacity: 1; }
    .szfy-shy-stage.scene-read-together .szfy-shy-partner {
      transform: translateX(-8px) rotate(-10deg);
    }

    /* 4. head-pat: cat gently pats bunny's head, bunny blushes */
    .szfy-shy-stage.scene-head-pat .szfy-duo-pat {
      opacity: 1;
      transform-origin: 64px 48px;
      animation: szfyPat 1.1s ease-in-out infinite alternate;
    }
    .szfy-shy-stage.scene-head-pat .szfy-p-blush { opacity: 0.92; }
    .szfy-shy-stage.scene-head-pat .szfy-shy-partner {
      animation: szfySquish 1.1s ease-in-out infinite alternate;
    }

    /* 5. hug-lean: bunny leans softly on cat's shoulder */
    .szfy-shy-stage.scene-hug-lean .szfy-shy-partner {
      transform: translateX(-12px) rotate(-14deg);
    }
    .szfy-shy-stage.scene-hug-lean .szfy-shy-blush,
    .szfy-shy-stage.scene-hug-lean .szfy-p-blush { opacity: 0.88; }

    /* 6. umbrella-share: cat tilts a leaf umbrella over bunny */
    .szfy-shy-stage.scene-umbrella-share .szfy-duo-umbrella { opacity: 1; }
    .szfy-shy-stage.scene-umbrella-share .szfy-shy-partner {
      transform: translateX(-6px);
    }

    /* 7. nap-shoulder: bunny naps on shoulder, cat keeps quiet watch */
    .szfy-shy-stage.scene-nap-shoulder .szfy-p-zzz {
      opacity: 1;
      animation: szfyZzz 2.1s ease-in-out infinite;
    }
    .szfy-shy-stage.scene-nap-shoulder .szfy-p-eyes {
      transform-origin: 36px 40px;
      transform: scaleY(0.14);
    }
    .szfy-shy-stage.scene-nap-shoulder .szfy-shy-partner {
      transform: translateX(-11px) rotate(-16deg);
    }

    /* 8. whisper-secret: bunny leans up to whisper in cat's ear */
    .szfy-shy-stage.scene-whisper-secret .szfy-shy-partner {
      transform: translate(-10px, -8px) rotate(-18deg);
    }
    .szfy-shy-stage.scene-whisper-secret .szfy-shy-actor {
      animation: szfyHeadTilt 1.6s ease-in-out infinite alternate;
    }

    /* 9. pass-cookie: cat offers a tiny cookie to bunny */
    .szfy-shy-stage.scene-pass-cookie .szfy-duo-cookie {
      opacity: 1;
      animation: szfyOffer 1.8s ease-in-out infinite alternate;
    }
    .szfy-shy-stage.scene-pass-cookie .szfy-p-blush { opacity: 0.8; }

    /* 10. boop-nose: playful boop + bunny hops back blushing */
    .szfy-shy-stage.scene-boop-nose .szfy-shy-paw {
      opacity: 1;
      transform-origin: 60px 58px;
      animation: szfyBoop 1.5s ease-in-out infinite;
    }
    .szfy-shy-stage.scene-boop-nose .szfy-shy-partner {
      animation: szfyBunnyHop 1.5s ease-in-out infinite;
    }
    .szfy-shy-stage.scene-boop-nose .szfy-p-blush { opacity: 0.96; }

    /* 11. blanket-fort: cozy knit blanket shared across both */
    .szfy-shy-stage.scene-blanket-fort .szfy-duo-blanket { opacity: 1; }
    .szfy-shy-stage.scene-blanket-fort .szfy-shy-partner { transform: translateX(-8px); }

    /* 12. star-gaze: both stare quietly up at a floating star */
    .szfy-shy-stage.scene-star-gaze .szfy-duo-star {
      opacity: 1;
      animation: szfyStarTwinkle 1.8s ease-in-out infinite alternate;
    }
    .szfy-shy-stage.scene-star-gaze .szfy-shy-pupils,
    .szfy-shy-stage.scene-star-gaze .szfy-p-pupils {
      transform: translate(0, -2.5px) !important;
    }

    @keyframes szfyWave {
      from { transform: rotate(-8deg); }
      to   { transform: rotate(18deg); }
    }
    @keyframes szfyHeadBob {
      0%, 100% { transform: translateY(0) rotate(-1deg); }
      50%      { transform: translateY(2px) rotate(1.5deg); }
    }
    @keyframes szfyPartnerLeanBob {
      0%, 100% { transform: translateX(-7px) rotate(-6deg) translateY(0); }
      50%      { transform: translateX(-7px) rotate(-3deg) translateY(2px); }
    }
    @keyframes szfyToastL {
      0%, 100% { transform: rotate(0deg); }
      45%, 55% { transform: translateX(6px) rotate(14deg); }
    }
    @keyframes szfyToastR {
      0%, 100% { transform: rotate(0deg); }
      45%, 55% { transform: translateX(-6px) rotate(-14deg); }
    }
    @keyframes szfyPat {
      from { transform: translateY(0); }
      to   { transform: translateY(5px); }
    }
    @keyframes szfySquish {
      from { transform: translateX(-6px) scaleY(1); }
      to   { transform: translateX(-6px) scaleY(0.93) scaleX(1.04); }
    }
    @keyframes szfyHeadTilt {
      from { transform: rotate(0deg); }
      to   { transform: rotate(6deg); }
    }
    @keyframes szfyOffer {
      from { transform: translateX(0); }
      to   { transform: translateX(6px); }
    }
    @keyframes szfyBoop {
      0%, 55%, 100% { transform: translateX(0); }
      30% { transform: translateX(10px) translateY(-3px); }
    }
    @keyframes szfyBunnyHop {
      0%, 28%, 100% { transform: translateY(0); }
      40% { transform: translateY(-7px) rotate(5deg); }
      58% { transform: translateY(0); }
    }
    @keyframes szfyStarTwinkle {
      from { transform: scale(0.86); opacity: 0.7; }
      to   { transform: scale(1.16); opacity: 1; }
    }
    @keyframes szfyZzz {
      0%   { transform: translateY(2px); opacity: 0; }
      35%  { opacity: 0.95; }
      100% { transform: translateY(-10px); opacity: 0; }
    }

    /* Independent far-side buddy for distance interactions */
    .szfy-shy-far-buddy {
      position: fixed;
      width: 68px;
      height: 68px;
      pointer-events: auto;
      cursor: pointer;
      z-index: 99999;
      transform: translate(0, 120%);
      transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
      will-change: transform;
      user-select: none;
    }
    .szfy-shy-far-buddy.edge-bottom-right { right: 12%; bottom: 0; }
    .szfy-shy-far-buddy.edge-bottom-left  { left: 12%;  bottom: 0; }
    .szfy-shy-far-buddy.edge-right        { right: 0;   top: 52%; }
    .szfy-shy-far-buddy.edge-left         { left: 0;    top: 48%; }

    .szfy-shy-far-buddy.edge-bottom-right.is-hidden,
    .szfy-shy-far-buddy.edge-bottom-left.is-hidden { transform: translate(0, 116%); }
    .szfy-shy-far-buddy.edge-bottom-right.is-peek,
    .szfy-shy-far-buddy.edge-bottom-left.is-peek   { transform: translate(0, 46%); }
    .szfy-shy-far-buddy.edge-bottom-right.is-out,
    .szfy-shy-far-buddy.edge-bottom-left.is-out    { transform: translate(0, 8%); }

    .szfy-shy-far-buddy.edge-right.is-hidden { transform: translate(116%, -50%) rotate(-90deg); }
    .szfy-shy-far-buddy.edge-right.is-peek   { transform: translate(48%, -50%) rotate(-90deg); }
    .szfy-shy-far-buddy.edge-right.is-out    { transform: translate(10%, -50%) rotate(-90deg); }

    .szfy-shy-far-buddy.edge-left.is-hidden { transform: translate(-116%, -50%) rotate(90deg); }
    .szfy-shy-far-buddy.edge-left.is-peek   { transform: translate(-48%, -50%) rotate(90deg); }
    .szfy-shy-far-buddy.edge-left.is-out    { transform: translate(-10%, -50%) rotate(90deg); }

    .szfy-shy-far-buddy.is-blushing .szfy-p-blush { opacity: 0.94; }
    .szfy-shy-far-buddy .szfy-f-cup { opacity: 0; transition: opacity 0.28s ease; }
    .szfy-shy-far-buddy.mood-cup .szfy-f-cup { opacity: 1; }
    .szfy-shy-far-buddy .szfy-f-phone { opacity: 0; transition: opacity 0.28s ease; }
    .szfy-shy-far-buddy.mood-music .szfy-f-phone { opacity: 1; }
    .szfy-shy-far-buddy.mood-music { animation: szfyHeadBob 1.3s ease-in-out infinite; }

    /* Tiny speech bubble — stays upright regardless of edge */
    .szfy-shy-bubble {
      position: fixed;
      z-index: 100000;
      pointer-events: none;
      opacity: 0;
      transform: translate(-50%, 6px) scale(0.92);
      transition: opacity 0.35s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      padding: 7px 14px;
      border-radius: 14px;
      background: rgba(24, 21, 20, 0.94);
      border: 1px solid rgba(235, 198, 152, 0.48);
      box-shadow: 0 8px 24px rgba(8, 6, 5, 0.32);
      color: #fbf3e8;
      font-size: 12px;
      font-weight: 500;
      line-height: 1.3;
      white-space: nowrap;
      max-width: calc(100vw - 24px);
      font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    }

    .szfy-shy-bubble.is-visible {
      opacity: 1;
      transform: translate(-50%, 0) scale(1);
    }

    .szfy-shy-bubble strong {
      color: #f3c894;
      font-weight: 600;
    }

    @media (max-width: 640px) {
      .szfy-shy-actor { width: 64px; height: 64px; }
      .szfy-shy-partner { width: 52px; height: 52px; margin-left: -12px; }
      .szfy-shy-bubble { font-size: 11px; padding: 6px 11px; }
    }

    @media (prefers-reduced-motion: reduce) {
      .szfy-shy-stage, .szfy-shy-bubble { transition: opacity 0.3s ease; }
      .szfy-shy-stage.is-out .szfy-shy-ear-l,
      .szfy-shy-stage.is-out.with-partner .szfy-p-ear-r,
      .szfy-shy-stage.mood-wave .szfy-shy-paw,
      .szfy-shy-stage.mood-music .szfy-shy-actor,
      .szfy-shy-stage.mood-nap .szfy-shy-zzz { animation: none; }
    }
  `,

  html: `
    <div class="szfy-shy-root" id="szfy-shy-root" aria-hidden="true">
      <canvas class="szfy-shy-canvas" id="szfy-shy-canvas"></canvas>

      <div class="szfy-shy-stage edge-bottom-right is-hidden" id="szfy-shy-stage" title="psst...">
        <!-- Main shy cream spirit -->
        <div class="szfy-shy-actor">
          <svg class="szfy-shy-svg" viewBox="0 0 82 82" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="szfyShyFur" x1="20" y1="18" x2="62" y2="74" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#f7efe3"/>
                <stop offset="100%" stop-color="#e3d2bc"/>
              </linearGradient>
            </defs>
            <path class="szfy-shy-ear-l" d="M22 36L16 14C15.5 11.8 18 10.2 19.8 11.5L34 22Z" fill="#f0e3d0" stroke="#473c35" stroke-width="2" stroke-linejoin="round"/>
            <path d="M23 30L19.5 17.5L28 24Z" fill="#e9b4a8" fill-opacity="0.72"/>
            <path class="szfy-shy-ear-r" d="M60 36L66 14C66.5 11.8 64 10.2 62.2 11.5L48 22Z" fill="#f0e3d0" stroke="#473c35" stroke-width="2" stroke-linejoin="round"/>
            <path d="M59 30L62.5 17.5L54 24Z" fill="#e9b4a8" fill-opacity="0.72"/>
            <ellipse cx="41" cy="51" rx="26" ry="26" fill="url(#szfyShyFur)" stroke="#473c35" stroke-width="2.1"/>
            <path d="M20 63C28 69 54 69 62 63" stroke="#d48c6a" stroke-width="7" stroke-linecap="round"/>
            <path d="M20 63C28 69 54 69 62 63" stroke="#e9b492" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 6"/>
            <ellipse class="szfy-shy-blush" cx="25" cy="49" rx="5.5" ry="3.2" fill="#f09b9b"/>
            <ellipse class="szfy-shy-blush" cx="57" cy="49" rx="5.5" ry="3.2" fill="#f09b9b"/>
            <g class="szfy-shy-eyes" id="szfy-shy-eyes">
              <g class="szfy-shy-pupils" id="szfy-shy-pupils">
                <circle cx="31.5" cy="43" r="4.1" fill="#2e2622"/>
                <circle cx="32.9" cy="41.6" r="1.4" fill="#ffffff"/>
                <circle cx="50.5" cy="43" r="4.1" fill="#2e2622"/>
                <circle cx="51.9" cy="41.6" r="1.4" fill="#ffffff"/>
              </g>
            </g>
            <path d="M38.2 49.5Q41 52 43.8 49.5" stroke="#473c35" stroke-width="1.8" stroke-linecap="round" fill="none"/>
            <!-- Mood: headphones -->
            <g class="szfy-shy-phones">
              <path d="M15 44C15 26 67 26 67 44" stroke="#6f8778" stroke-width="3.6" fill="none"/>
              <rect x="10" y="39" width="8.5" height="14" rx="4" fill="#5b7265" stroke="#37423c" stroke-width="1.5"/>
              <rect x="63.5" y="39" width="8.5" height="14" rx="4" fill="#5b7265" stroke="#37423c" stroke-width="1.5"/>
            </g>
            <!-- Mood: shy wave paw -->
            <g class="szfy-shy-paw">
              <circle cx="64" cy="54" r="6.8" fill="#f7efe3" stroke="#473c35" stroke-width="1.9"/>
              <circle cx="64" cy="54.2" r="2.2" fill="#e9b4a8"/>
            </g>
            <!-- Mood: warm mug -->
            <g class="szfy-shy-cup">
              <rect x="33" y="54" width="16" height="12" rx="3.5" fill="#d48c6a" stroke="#473c35" stroke-width="1.6"/>
              <path d="M49 57H51.5C53 57 53 62 51.5 62H49" stroke="#473c35" stroke-width="1.5" fill="none"/>
              <path d="M38 51C37.5 48.5 39 47.5 38.5 45" stroke="#f5d4aa" stroke-width="1.4" stroke-linecap="round"/>
              <path d="M43 51C42.5 48.5 44 47.5 43.5 45" stroke="#f5d4aa" stroke-width="1.4" stroke-linecap="round"/>
            </g>
            <!-- Mood: open book -->
            <g class="szfy-shy-book">
              <path d="M27 56L41 59V69L27 66Z" fill="#fffaf0" stroke="#473c35" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M55 56L41 59V69L55 66Z" fill="#fffaf0" stroke="#473c35" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M30 60H37M30 63H36M45 60H52M46 63H52" stroke="#c0ae9a" stroke-width="1.2" stroke-linecap="round"/>
            </g>
            <!-- Mood: head-pat paw reaching over to bunny -->
            <g class="szfy-duo-pat">
              <ellipse cx="82" cy="40" rx="8" ry="5.5" fill="#f7efe3" stroke="#473c35" stroke-width="1.8"/>
              <circle cx="80" cy="40" r="1.4" fill="#e9b4a8"/>
              <circle cx="84.5" cy="40.5" r="1.4" fill="#e9b4a8"/>
            </g>
            <!-- Duo: leaf umbrella tilted over bunny -->
            <g class="szfy-duo-umbrella">
              <path d="M58 58L74 16" stroke="#5d4c3e" stroke-width="2" stroke-linecap="round"/>
              <path d="M40 22C54 2 88 2 104 20C84 18 62 19 40 22Z" fill="#7fa68a" stroke="#3c5244" stroke-width="1.6"/>
              <path d="M74 16C70 10 66 8 58 8" stroke="#a6cbb0" stroke-width="1.2" stroke-linecap="round"/>
            </g>
            <!-- Duo: tiny warm cookie offered to bunny -->
            <g class="szfy-duo-cookie">
              <circle cx="71" cy="54" r="6" fill="#d9a16c" stroke="#5c422c" stroke-width="1.5"/>
              <circle cx="69.2" cy="52.4" r="1" fill="#5c422c"/>
              <circle cx="72.8" cy="53.6" r="1" fill="#5c422c"/>
              <circle cx="70.5" cy="56" r="0.9" fill="#5c422c"/>
            </g>
            <!-- Duo: shared cozy blanket fort -->
            <g class="szfy-duo-blanket">
              <path d="M12 62C34 52 96 52 126 62V82H12Z" fill="#c98e7a" fill-opacity="0.94" stroke="#5a3f36" stroke-width="1.8"/>
              <path d="M18 67C46 60 88 60 120 67" stroke="#f0d1be" stroke-width="1.8" stroke-dasharray="5 5" stroke-linecap="round"/>
            </g>
            <!-- Duo: floating stargazing star -->
            <g class="szfy-duo-star">
              <path d="M68 -6L70.2 0L76.4 0.6L71.6 4.4L73.1 10.4L68 7.2L62.9 10.4L64.4 4.4L59.6 0.6L65.8 0Z" fill="#fde68a" stroke="#c9963a" stroke-width="1"/>
            </g>
            <text class="szfy-shy-zzz" x="59" y="24" font-size="11" font-weight="700" fill="#e9b492">z</text>
            <text class="szfy-shy-zzz" x="66" y="16" font-size="13" font-weight="700" fill="#f5d4aa" style="animation-delay:0.5s">Z</text>
          </svg>
        </div>

        <!-- Tiny shy sage-bunny partner -->
        <div class="szfy-shy-partner">
          <svg class="szfy-shy-svg" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="szfyPFur" x1="16" y1="16" x2="54" y2="66" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#c9d6cc"/>
                <stop offset="100%" stop-color="#9fb3a5"/>
              </linearGradient>
            </defs>
            <ellipse cx="26" cy="18" rx="5.5" ry="12" transform="rotate(-10 26 18)" fill="#bfd0c3" stroke="#3c463f" stroke-width="1.8"/>
            <ellipse class="szfy-p-ear-r" cx="46" cy="18" rx="5.5" ry="12" transform="rotate(10 46 18)" fill="#bfd0c3" stroke="#3c463f" stroke-width="1.8"/>
            <ellipse cx="26" cy="18" rx="2.6" ry="7.2" transform="rotate(-10 26 18)" fill="#e8b8b8" fill-opacity="0.65"/>
            <ellipse cx="46" cy="18" rx="2.6" ry="7.2" transform="rotate(10 46 18)" fill="#e8b8b8" fill-opacity="0.65"/>
            <ellipse cx="36" cy="46" rx="22" ry="22" fill="url(#szfyPFur)" stroke="#3c463f" stroke-width="1.9"/>
            <path d="M19 57C26 62 46 62 53 57" stroke="#c890a4" stroke-width="5.5" stroke-linecap="round"/>
            <ellipse class="szfy-p-blush" cx="22.5" cy="45" rx="4.5" ry="2.6" fill="#f09b9b"/>
            <ellipse class="szfy-p-blush" cx="49.5" cy="45" rx="4.5" ry="2.6" fill="#f09b9b"/>
            <g class="szfy-p-eyes" id="szfy-p-eyes">
              <g class="szfy-p-pupils" id="szfy-p-pupils">
                <circle cx="28.5" cy="40" r="3.4" fill="#262c28"/>
                <circle cx="29.7" cy="38.8" r="1.1" fill="#ffffff"/>
                <circle cx="43.5" cy="40" r="3.4" fill="#262c28"/>
                <circle cx="44.7" cy="38.8" r="1.1" fill="#ffffff"/>
              </g>
            </g>
            <path d="M33.8 45.8Q36 47.8 38.2 45.8" stroke="#3c463f" stroke-width="1.6" stroke-linecap="round" fill="none"/>
            <!-- Partner: shared earbud headphone -->
            <g class="szfy-p-phone">
              <rect x="48" y="36" width="6.5" height="10" rx="3" fill="#5b7265" stroke="#262c28" stroke-width="1.3"/>
            </g>
            <!-- Partner: warm mug for tea toast -->
            <g class="szfy-p-cup">
              <rect x="18" y="48" width="13" height="10" rx="3" fill="#c890a4" stroke="#3c463f" stroke-width="1.4"/>
              <path d="M18 51H15.8C14.5 51 14.5 55 15.8 55H18" stroke="#3c463f" stroke-width="1.3" fill="none"/>
              <path d="M23 45C22.6 43 24 42 23.5 40" stroke="#f5d4aa" stroke-width="1.2" stroke-linecap="round"/>
            </g>
            <!-- Partner: sleepy z -->
            <text class="szfy-p-zzz" x="48" y="22" font-size="10" font-weight="700" fill="#e9b492">z</text>
            <text class="szfy-p-zzz" x="54" y="14" font-size="12" font-weight="700" fill="#f5d4aa" style="animation-delay:0.5s">Z</text>
          </svg>
        </div>
      </div>

      <div class="szfy-shy-far-buddy edge-bottom-left is-hidden" id="szfy-shy-far-buddy" title="hey over here...">
        <svg class="szfy-shy-svg" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="szfyFFur" x1="16" y1="16" x2="54" y2="66" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#c9d6cc"/>
              <stop offset="100%" stop-color="#9fb3a5"/>
            </linearGradient>
          </defs>
          <ellipse cx="26" cy="18" rx="5.5" ry="12" transform="rotate(-10 26 18)" fill="#bfd0c3" stroke="#3c463f" stroke-width="1.8"/>
          <ellipse cx="46" cy="18" rx="5.5" ry="12" transform="rotate(10 46 18)" fill="#bfd0c3" stroke="#3c463f" stroke-width="1.8"/>
          <ellipse cx="26" cy="18" rx="2.6" ry="7.2" transform="rotate(-10 26 18)" fill="#e8b8b8" fill-opacity="0.65"/>
          <ellipse cx="46" cy="18" rx="2.6" ry="7.2" transform="rotate(10 46 18)" fill="#e8b8b8" fill-opacity="0.65"/>
          <ellipse cx="36" cy="46" rx="22" ry="22" fill="url(#szfyFFur)" stroke="#3c463f" stroke-width="1.9"/>
          <path d="M19 57C26 62 46 62 53 57" stroke="#c890a4" stroke-width="5.5" stroke-linecap="round"/>
          <ellipse class="szfy-p-blush" cx="22.5" cy="45" rx="4.5" ry="2.6" fill="#f09b9b"/>
          <ellipse class="szfy-p-blush" cx="49.5" cy="45" rx="4.5" ry="2.6" fill="#f09b9b"/>
          <g class="szfy-p-eyes">
            <circle cx="28.5" cy="40" r="3.4" fill="#262c28"/>
            <circle cx="29.7" cy="38.8" r="1.1" fill="#ffffff"/>
            <circle cx="43.5" cy="40" r="3.4" fill="#262c28"/>
            <circle cx="44.7" cy="38.8" r="1.1" fill="#ffffff"/>
          </g>
          <path d="M33.8 45.8Q36 47.8 38.2 45.8" stroke="#3c463f" stroke-width="1.6" stroke-linecap="round" fill="none"/>
          <g class="szfy-f-phone">
            <path d="M14 40C14 25 58 25 58 40" stroke="#6f8778" stroke-width="3" fill="none"/>
            <rect x="9" y="36" width="7" height="11" rx="3.5" fill="#5b7265" stroke="#262c28" stroke-width="1.3"/>
            <rect x="56" y="36" width="7" height="11" rx="3.5" fill="#5b7265" stroke="#262c28" stroke-width="1.3"/>
          </g>
          <g class="szfy-f-cup">
            <rect x="29" y="49" width="14" height="10" rx="3" fill="#c890a4" stroke="#3c463f" stroke-width="1.4"/>
            <path d="M43 52H45.2C46.5 52 46.5 56 45.2 56H43" stroke="#3c463f" stroke-width="1.3" fill="none"/>
          </g>
        </svg>
      </div>

      <div class="szfy-shy-bubble" id="szfy-shy-bubble">hi...</div>
      <div class="szfy-shy-bubble" id="szfy-shy-far-bubble">oh, hey!</div>
    </div>
  `,

  js: `
    (function () {
      if (typeof window === 'undefined' || typeof document === 'undefined') return;
      if (typeof window.szfyCleanup === 'function') {
        try { window.szfyCleanup(); } catch (e) {}
      }

      var root = document.getElementById('szfy-shy-root');
      var canvas = document.getElementById('szfy-shy-canvas');
      var stage = document.getElementById('szfy-shy-stage');
      var eyes = document.getElementById('szfy-shy-eyes');
      var pupils = document.getElementById('szfy-shy-pupils');
      var pEyes = document.getElementById('szfy-p-eyes');
      var pPupils = document.getElementById('szfy-p-pupils');
      var bubble = document.getElementById('szfy-shy-bubble');
      var farBuddy = document.getElementById('szfy-shy-far-buddy');
      var farBubble = document.getElementById('szfy-shy-far-bubble');
      if (!root || !canvas || !stage) return;

      var ctx = canvas.getContext('2d');
      if (!ctx) return;

      var EDGES = ['edge-bottom-right', 'edge-left', 'edge-bottom-left', 'edge-right', 'edge-top'];
      var MOODS = ['wave', 'cup', 'book', 'music', 'nap'];
      var DUO_SCENES = [
        'share-headphones',
        'tea-toast',
        'read-together',
        'head-pat',
        'hug-lean',
        'umbrella-share',
        'nap-shoulder',
        'whisper-secret',
        'pass-cookie',
        'boop-nose',
        'blanket-fort',
        'star-gaze'
      ];
      var lastSceneIdx = -1;
      var SCENE_LINES = {
        'share-headphones': ['one song, two headphones ♪', 'lo-fi together...'],
        'tea-toast':        ['cheers to quiet nights', 'warm tea > loud parties'],
        'read-together':    ['shh, plot twist...', 'page 42 together'],
        'head-pat':         ['*gentle pat*', 'you are doing great'],
        'hug-lean':         ['safe corner ✓', 'quiet comfort'],
        'umbrella-share':   ['got you covered', 'rainy day duo'],
        'nap-shoulder':     ['shh... they are napping', 'guarding the nap'],
        'whisper-secret':   ['psst... cancelled plans', 'no one saw us'],
        'pass-cookie':      ['quiet snack break', 'saved one for you'],
        'boop-nose':        ['*boop*', 'hey!! too cute'],
        'blanket-fort':     ['blanket fort mode', 'world muted ✓'],
        'star-gaze':        ['just watching quietly', 'peaceful company']
      };
      var DAY_WISHES = [
        '<strong>Happy Introvert Day</strong>',
        'wishing you a quiet Jan 2',
        'happy recharging day ♥',
        'may your plans get cancelled',
        'zero small talk today ✓',
        'enjoy your peaceful corner',
        'cozy <strong>Introvert Day</strong> to you',
        'quiet minds, brightest worlds',
        'here is to soft, slow hours',
        'take the whole day for you',
        'happy <strong>World Introvert Day</strong>',
        'sending a silent high-five',
        'stay cozy, stay unbothered',
        'peace & warm drinks today',
        'hope your battery hits 100%',
        'no social battery needed today',
        'to every quiet dreamer — hi!',
        'celebrating stillness with you'
      ];
      var lastWishIdx = -1;
      function pickDayWish() {
        var idx = Math.floor(Math.random() * DAY_WISHES.length);
        if (idx === lastWishIdx) idx = (idx + 1) % DAY_WISHES.length;
        lastWishIdx = idx;
        return DAY_WISHES[idx];
      }
      var GREETINGS = [
        'hi...',
        'oh, hey!',
        'just checking in...',
        'is it quiet here?',
        'stay cozy today',
        'psst... happy jan 2',
        'back to my corner soon',
        'glad you are here (quietly)'
      ];
      var DUO_LINES = [
        'comfortable silence ✓',
        'same corner, zero talking',
        'two introverts, best vibe',
        'no small talk needed'
      ];
      var STARTLED_LINES = [
        'eep!',
        'oh! too close!',
        'hiding now...',
        'aaah, eye contact!',
        '*vanishes*'
      ];
      var MOOD_LINES = {
        wave:  ['hi... (quiet wave)', 'oh, hey there', '<strong>Happy Introvert Day</strong>'],
        cup:   ['sipping in peace...', 'warm tea, quiet tab', 'recharging...'],
        book:  ['shh, good chapter...', 'reading > small talk', 'one more page...'],
        music: ['headphones on, world off', 'lo-fi & peace ♪', 'vibing quietly...'],
        nap:   ['zzz...', 'power nap mode', 'do not disturb...']
      };

      var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var isMobile = window.innerWidth <= 768;
      var dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
      var W = window.innerWidth;
      var H = window.innerHeight;
      var active = true;
      var paused = document.hidden;
      var rafId = null;
      var lastTs = performance.now();
      var timers = [];
      var visitTimers = [];

      var SPLIT_SCENES = ['paper-plane', 'wave-across', 'heart-toss', 'separate-cozy', 'hide-tag'];
      var lastSplitIdx = -1;
      var OPPOSITE_PAIRS = [
        ['edge-bottom-left', 'edge-bottom-right'],
        ['edge-bottom-right', 'edge-bottom-left'],
        ['edge-left', 'edge-right'],
        ['edge-right', 'edge-left']
      ];
      var farEdge = 'edge-bottom-left';
      var farState = 'hidden';
      var missiles = []; // paper planes / floating hearts flying across screen

      function setFarEdge(edge) {
        if (!farBuddy) return;
        for (var i = 0; i < EDGES.length; i++) farBuddy.classList.remove(EDGES[i]);
        farEdge = edge;
        farBuddy.classList.add(edge);
      }
      function setFarPose(pose) {
        if (!farBuddy) return;
        farBuddy.classList.remove('is-hidden', 'is-peek', 'is-out');
        farBuddy.classList.add('is-' + pose);
        farState = pose;
      }
      function setFarMood(mood) {
        if (!farBuddy) return;
        farBuddy.classList.remove('mood-cup', 'mood-music');
        if (mood) farBuddy.classList.add('mood-' + mood);
      }
      function showFarBubble(htmlText, durationMs) {
        if (!farBubble || !farBuddy || !active) return;
        var r = farBuddy.getBoundingClientRect();
        var bx = r.left + r.width * 0.5;
        var by = r.top - 36;
        if (farEdge === 'edge-left') { bx = r.right + 76; by = r.top + 8; }
        if (farEdge === 'edge-right') { bx = r.left - 76; by = r.top + 8; }
        bx = Math.max(92, Math.min(W - 92, bx));
        by = Math.max(14, Math.min(H - 42, by));
        farBubble.style.left = bx + 'px';
        farBubble.style.top = by + 'px';
        farBubble.innerHTML = htmlText;
        farBubble.classList.add('is-visible');
        scheduleVisit(function () {
          if (farBubble) farBubble.classList.remove('is-visible');
        }, durationMs || 2600);
      }
      function hideFarBuddy() {
        if (farBubble) farBubble.classList.remove('is-visible');
        if (farBuddy) {
          farBuddy.classList.remove('is-blushing');
          setFarMood(null);
          setFarPose('hidden');
        }
      }
      function launchArc(fromEl, toEl, kind) {
        if (!fromEl || !toEl || reducedMotion) return;
        var r1 = fromEl.getBoundingClientRect();
        var r2 = toEl.getBoundingClientRect();
        missiles.push({
          x1: r1.left + r1.width * 0.5,
          y1: r1.top + r1.height * 0.35,
          x2: r2.left + r2.width * 0.5,
          y2: r2.top + r2.height * 0.35,
          t: 0,
          dur: kind === 'plane' ? 1.9 : 2.3,
          arc: Math.min(180, Math.max(70, Math.abs(r2.left - r1.left) * 0.28)),
          kind: kind
        });
      }

      var currentEdge = EDGES[0];
      var currentMood = null;
      var hasPartner = false;
      var state = 'hidden'; // hidden | peek | out | startled
      var edgeIdx = 0;
      var firstVisit = true;
      var lastGreetIdx = -1;
      var floatTimer = null;

      function clearVisitTimers() {
        for (var i = 0; i < visitTimers.length; i++) clearTimeout(visitTimers[i]);
        visitTimers = [];
        if (floatTimer) { clearInterval(floatTimer); floatTimer = null; }
      }
      function scheduleVisit(fn, ms) {
        var id = setTimeout(fn, ms);
        visitTimers.push(id);
        return id;
      }

      // Inherit host website font only (never colors/theme)
      var FALLBACK_FONT = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
      function detectHostFont() {
        try {
          var raw = (window.getComputedStyle(document.body).fontFamily || '').trim();
          var low = raw.toLowerCase();
          if (raw && low !== 'inherit' && low !== 'initial' && low !== 'unset' && low !== 'revert' && bubble) {
            bubble.style.fontFamily = raw + ', ' + FALLBACK_FONT;
          }
        } catch (e) {}
      }
      detectHostFont();

      // Light/dark contrast detection
      var isLightBg = false;
      try {
        var bg = window.getComputedStyle(document.body).backgroundColor || '';
        var m = bg.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/);
        if (m && (m[4] === undefined || parseFloat(m[4]) > 0.25)) {
          isLightBg = ((0.299 * +m[1] + 0.587 * +m[2] + 0.114 * +m[3]) / 255) > 0.6;
        }
      } catch (e) {}

      function resize() {
        isMobile = window.innerWidth <= 768;
        dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
        W = window.innerWidth;
        H = window.innerHeight;
        canvas.width = Math.max(1, Math.floor(W * dpr));
        canvas.height = Math.max(1, Math.floor(H * dpr));
        canvas.style.width = W + 'px';
        canvas.style.height = H + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (state !== 'hidden') positionBubble();
      }
      resize();

      // Soft Web Audio API micro-sounds (gesture-safe)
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
      function playShyTone(startF, endF, dur, vol) {
        var ac = getAudioCtx();
        if (!ac || ac.state !== 'running') return;
        try {
          var now = ac.currentTime;
          var osc = ac.createOscillator();
          var gain = ac.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(startF, now);
          osc.frequency.exponentialRampToValueAtTime(endF, now + dur);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(vol || 0.018, now + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.04);
          osc.connect(gain);
          gain.connect(ac.destination);
          osc.start(now);
          osc.stop(now + dur + 0.06);
        } catch (e) {}
      }

      // Floating mini symbols (♪, ♥, ✦, z) above the creatures
      var glyphs = [];
      function spawnGlyph(text, color) {
        if (!stage || reducedMotion) return;
        var r = stage.getBoundingClientRect();
        glyphs.push({
          x: r.left + r.width * (0.3 + Math.random() * 0.4),
          y: r.top + 8,
          vx: (Math.random() - 0.5) * 20,
          vy: -(24 + Math.random() * 18),
          life: 1,
          text: text,
          color: color || '#f3c894'
        });
      }

      function positionBubble() {
        if (!bubble || !stage) return;
        var r = stage.getBoundingClientRect();
        var bx = r.left + r.width * 0.5;
        var by = r.top - 38;
        if (currentEdge === 'edge-top') by = r.bottom + 8;
        if (currentEdge === 'edge-left') { bx = r.right + 86; by = r.top + 10; }
        if (currentEdge === 'edge-right') { bx = r.left - 86; by = r.top + 10; }
        bx = Math.max(96, Math.min(W - 96, bx));
        by = Math.max(14, Math.min(H - 42, by));
        bubble.style.left = bx + 'px';
        bubble.style.top = by + 'px';
      }

      function showBubble(htmlText, durationMs) {
        if (!bubble || !active) return;
        bubble.innerHTML = htmlText;
        positionBubble();
        bubble.classList.add('is-visible');
        scheduleVisit(function () {
          if (bubble) bubble.classList.remove('is-visible');
        }, durationMs || 2800);
      }

      function hideBubble() {
        if (bubble) bubble.classList.remove('is-visible');
      }

      function pickGreeting() {
        var idx = Math.floor(Math.random() * GREETINGS.length);
        if (idx === lastGreetIdx) idx = (idx + 1) % GREETINGS.length;
        lastGreetIdx = idx;
        return GREETINGS[idx];
      }

      function clearEdgeStyles() {
        stage.style.left = '';
        stage.style.top = '';
        stage.style.right = '';
        stage.style.bottom = '';
        for (var i = 0; i < EDGES.length; i++) stage.classList.remove(EDGES[i]);
        stage.classList.remove('edge-element');
      }

      function setEdge(edge) {
        clearEdgeStyles();
        currentEdge = edge;
        stage.classList.add(edge);
      }

      // Safely pick a visible element on the host page to peek from behind
      function findPeekableElement() {
        try {
          var sel = 'article, img, figure, aside, [class*="card"], [class*="hero"], [class*="banner"], [class*="box"], section > div';
          var nodes = document.querySelectorAll(sel);
          var candidates = [];
          for (var i = 0; i < nodes.length && candidates.length < 24; i++) {
            var el = nodes[i];
            if (!el || root.contains(el)) continue;
            var r = el.getBoundingClientRect();
            if (r.width < 130 || r.width > W * 0.92 || r.height < 70 || r.height > H * 0.8) continue;
            if (r.top < 78 || r.top > H - 90 || r.left < 16 || r.right > W - 16) continue;
            var cs = window.getComputedStyle(el);
            if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity || '1') < 0.2) continue;
            candidates.push(r);
          }
          if (!candidates.length) return null;
          return candidates[Math.floor(Math.random() * candidates.length)];
        } catch (e) {
          return null;
        }
      }

      function placeOnElement(rect) {
        clearEdgeStyles();
        currentEdge = 'edge-element';
        stage.classList.add('edge-element');
        var px = Math.max(82, Math.min(W - 82, rect.left + rect.width * (0.25 + Math.random() * 0.5)));
        stage.style.left = Math.round(px) + 'px';
        stage.style.top = Math.round(rect.top + 8) + 'px';
      }

      function setMood(mood) {
        currentMood = mood;
        for (var i = 0; i < MOODS.length; i++) stage.classList.remove('mood-' + MOODS[i]);
        for (var s = 0; s < DUO_SCENES.length; s++) stage.classList.remove('scene-' + DUO_SCENES[s]);
        if (mood) stage.classList.add('mood-' + mood);
      }

      function setDuoScene(scene) {
        for (var i = 0; i < MOODS.length; i++) stage.classList.remove('mood-' + MOODS[i]);
        for (var s = 0; s < DUO_SCENES.length; s++) stage.classList.remove('scene-' + DUO_SCENES[s]);
        if (scene) stage.classList.add('scene-' + scene);
      }

      function pickDuoScene() {
        var idx = Math.floor(Math.random() * DUO_SCENES.length);
        if (idx === lastSceneIdx) idx = (idx + 1) % DUO_SCENES.length;
        lastSceneIdx = idx;
        return DUO_SCENES[idx];
      }

      function setPose(pose) {
        stage.classList.remove('is-hidden', 'is-peek', 'is-out');
        stage.classList.add('is-' + pose);
        state = pose;
      }

      function doBlink() {
        if (!active) return;
        if (eyes) eyes.classList.add('is-blink');
        if (hasPartner && pEyes) pEyes.classList.add('is-blink');
        timers.push(setTimeout(function () {
          if (eyes) eyes.classList.remove('is-blink');
          if (pEyes) pEyes.classList.remove('is-blink');
        }, 125));
      }

      function lookAround(dx, dy) {
        if (pupils) pupils.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';
        if (pPupils) pPupils.style.transform = 'translate(' + (dx * 0.85) + 'px, ' + (dy * 0.85) + 'px)';
      }

      function hideAndRest(delayMs, startled) {
        clearVisitTimers();
        hideBubble();
        hideFarBuddy();
        if (startled) {
          stage.classList.add('is-startled', 'is-blushing');
          spawnGlyph('!', '#f09b9b');
          showBubble(STARTLED_LINES[Math.floor(Math.random() * STARTLED_LINES.length)], 1050);
          playShyTone(520, 310, 0.16, 0.02);
        }
        setPose('hidden');
        setMood(null);
        lookAround(0, 0);
        scheduleVisit(function () {
          stage.classList.remove('is-startled', 'is-blushing');
        }, 380);

        // Occasional playful double-peek after getting startled
        if (startled && Math.random() < 0.45) {
          scheduleVisit(function () {
            if (!active || paused) return;
            setPose('peek');
            lookAround(0, -1);
            showBubble('still there?...', 1300);
            scheduleVisit(function () {
              hideBubble();
              setPose('hidden');
              scheduleVisit(runVisit, delayMs || 8500);
            }, 1450);
          }, 1900);
          return;
        }
        scheduleVisit(runVisit, delayMs || (8500 + Math.random() * 5500));
      }

      function runVisit() {
        if (!active || paused) {
          scheduleVisit(runVisit, 3000);
          return;
        }
        clearVisitTimers();
        hideBubble();
        hideFarBuddy();
        stage.classList.remove('is-startled', 'is-blushing');

        // Balanced variety: 30% opposite-sides distance scenes, 25% peeking from site element,
        // 25% side-by-side duo, 20% solo
        var roll = firstVisit ? 0.6 : Math.random();
        if (roll < 0.30) {
          runSplitVisit();
          return;
        }

        var useElement = !firstVisit && roll >= 0.30 && roll < 0.55;
        var targetRect = useElement ? findPeekableElement() : null;
        if (targetRect) {
          placeOnElement(targetRect);
        } else {
          var nextEdge = EDGES[edgeIdx % EDGES.length];
          edgeIdx++;
          setEdge(nextEdge);
        }
        hasPartner = firstVisit ? true : (roll >= 0.55 && roll < 0.80);
        stage.classList.toggle('with-partner', hasPartner);
        setMood(null);

        scheduleVisit(function () {
          if (!active || paused) return;
          setPose('peek');
          playShyTone(310, 420, 0.12, 0.012);
          lookAround(-2.5, 0);

          scheduleVisit(function () { lookAround(2.5, 0); doBlink(); }, 950);
          scheduleVisit(function () { lookAround(0, 0); }, 1850);

          var stayShy = !firstVisit && Math.random() < 0.18;
          if (stayShy) {
            scheduleVisit(function () {
              showBubble('nope, too busy...', 1500);
              scheduleVisit(function () { hideAndRest(7500 + Math.random() * 4500, false); }, 1600);
            }, 2200);
            return;
          }

          scheduleVisit(function () {
            if (!active || paused) return;
            setPose('out');
            var line;
            if (hasPartner) {
              var scene = firstVisit ? 'tea-toast' : pickDuoScene();
              setDuoScene(scene);
              if (firstVisit) {
                line = pickDayWish();
                firstVisit = false;
              } else {
                var sPool = SCENE_LINES[scene] || DUO_LINES;
                line = Math.random() < 0.35 ? pickDayWish() : sPool[Math.floor(Math.random() * sPool.length)];
              }
              if (scene === 'share-headphones') {
                floatTimer = setInterval(function () { spawnGlyph('♪', '#9cc4a9'); }, 900);
              } else if (scene === 'tea-toast') {
                floatTimer = setInterval(function () { spawnGlyph('~', '#f3c894'); }, 1050);
              } else if (scene === 'hug-lean' || scene === 'head-pat' || scene === 'pass-cookie') {
                floatTimer = setInterval(function () { spawnGlyph('♥', '#f0a6a6'); }, 1150);
              } else if (scene === 'star-gaze') {
                floatTimer = setInterval(function () { spawnGlyph('✦', '#fde68a'); }, 1000);
              } else if (scene === 'boop-nose') {
                scheduleVisit(function () { spawnGlyph('!', '#f09b9b'); }, 600);
              } else if (scene === 'whisper-secret') {
                floatTimer = setInterval(function () { spawnGlyph('…', '#e8bd8a'); }, 1100);
              }
            } else {
              var mood = MOODS[Math.floor(Math.random() * MOODS.length)];
              setMood(mood);
              var pool = MOOD_LINES[mood];
              line = Math.random() < 0.35 ? pickDayWish() : (Math.random() < 0.45 ? pickGreeting() : pool[Math.floor(Math.random() * pool.length)]);
              if (mood === 'music') {
                floatTimer = setInterval(function () { spawnGlyph('♪', '#9cc4a9'); }, 950);
              } else if (mood === 'cup') {
                floatTimer = setInterval(function () { spawnGlyph('~', '#f3c894'); }, 1100);
              } else if (mood === 'wave') {
                scheduleVisit(function () { spawnGlyph('✦', '#f3c894'); }, 700);
              }
            }
            scheduleVisit(function () {
              showBubble(line, 3300);
              if (hasPartner) spawnGlyph('♥', '#f0a6a6');
            }, 420);

            scheduleVisit(doBlink, 2400);
            scheduleVisit(doBlink, 4700);

            scheduleVisit(function () {
              if (state === 'out' || state === 'peek') {
                hideAndRest(9500 + Math.random() * 6000, false);
              }
            }, 6800);
          }, 2300);
        }, 80);
      }

      function runSplitVisit() {
        var pair = OPPOSITE_PAIRS[Math.floor(Math.random() * OPPOSITE_PAIRS.length)];
        var sIdx = Math.floor(Math.random() * SPLIT_SCENES.length);
        if (sIdx === lastSplitIdx) sIdx = (sIdx + 1) % SPLIT_SCENES.length;
        lastSplitIdx = sIdx;
        var scene = SPLIT_SCENES[sIdx];

        hasPartner = false;
        stage.classList.remove('with-partner');
        setEdge(pair[0]);
        setFarEdge(pair[1]);
        setMood(null);
        setFarMood(null);

        scheduleVisit(function () {
          if (!active || paused) return;
          setPose('out');
          playShyTone(320, 430, 0.12, 0.012);

          if (scene === 'hide-tag') {
            setMood('wave');
            showBubble('psst... come out?', 2000);
            scheduleVisit(function () {
              hideBubble();
              setPose('hidden');
              setFarPose('out');
              setFarMood('cup');
              showFarBubble('wait where did you go?', 2800);
              scheduleVisit(function () { hideAndRest(8500 + Math.random() * 5000, false); }, 3400);
            }, 2200);
            return;
          }

          scheduleVisit(function () {
            if (!active || paused) return;
            setFarPose('out');
            if (scene === 'paper-plane') {
              setMood('wave');
              showBubble('sending a quiet hi...', 2000);
              scheduleVisit(function () { launchArc(stage, farBuddy, 'plane'); }, 650);
              scheduleVisit(function () {
                if (farBuddy) farBuddy.classList.add('is-blushing');
                showFarBubble('caught it! ♥', 2500);
                playShyTone(440, 620, 0.15, 0.014);
              }, 2600);
            } else if (scene === 'heart-toss') {
              setMood('wave');
              showBubble('for your quiet day', 2000);
              scheduleVisit(function () { launchArc(stage, farBuddy, 'heart'); }, 700);
              scheduleVisit(function () {
                if (farBuddy) farBuddy.classList.add('is-blushing');
                showFarBubble('kept it safe ♥', 2500);
                playShyTone(480, 660, 0.14, 0.014);
              }, 3000);
            } else if (scene === 'wave-across') {
              setMood('wave');
              showBubble('hey over there...', 2300);
              scheduleVisit(function () {
                showFarBubble('hi from my corner!', 2500);
              }, 1100);
            } else {
              // separate-cozy: totally different moods on opposite sides
              setMood('book');
              setFarMood(Math.random() < 0.5 ? 'music' : 'cup');
              showBubble('my corner...', 2300);
              scheduleVisit(function () {
                showFarBubble(Math.random() < 0.5 ? 'your corner ♪' : pickDayWish(), 2600);
              }, 900);
            }
            scheduleVisit(doBlink, 2100);
            scheduleVisit(function () {
              hideAndRest(9000 + Math.random() * 5500, false);
            }, 6400);
          }, 700);
        }, 120);
      }

      timers.push(setTimeout(runVisit, 1400));

      // Ambient warm motes + whisper-soft windowpane rain
      var MOTE_COUNT = reducedMotion ? 8 : (isMobile ? 12 : 22);
      var motes = [];
      for (var i = 0; i < MOTE_COUNT; i++) {
        motes.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 7,
          vy: -(4 + Math.random() * 7),
          r: 1 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2,
          speed: 0.7 + Math.random() * 0.7
        });
      }

      var DROP_COUNT = reducedMotion ? 0 : (isMobile ? 10 : 18);
      var drops = [];
      function spawnDrop(randomY) {
        return {
          x: Math.random() * W,
          y: randomY ? Math.random() * H : -24 - Math.random() * 40,
          len: 14 + Math.random() * 24,
          speed: 36 + Math.random() * 44,
          alpha: 0.07 + Math.random() * 0.1
        };
      }
      for (var d = 0; d < DROP_COUNT; d++) drops.push(spawnDrop(true));

      // Shy proximity reaction (desktop)
      var lastMoveCheck = 0;
      function onPointerMove(e) {
        if (isMobile || state === 'hidden' || state === 'startled') return;
        var now = performance.now();
        if (now - lastMoveCheck < 90) return;
        lastMoveCheck = now;

        var r = stage.getBoundingClientRect();
        var cx = r.left + r.width * 0.5;
        var cy = r.top + r.height * 0.5;
        var dist = Math.hypot(e.clientX - cx, e.clientY - cy);

        if (dist < 300) {
          var dx = Math.max(-2.6, Math.min(2.6, (e.clientX - cx) * 0.015));
          var dy = Math.max(-2.0, Math.min(2.0, (e.clientY - cy) * 0.015));
          lookAround(dx, dy);
        }
        if (dist < 82) {
          state = 'startled';
          stage.classList.add('is-blushing');
          scheduleVisit(function () {
            hideAndRest(7500 + Math.random() * 4500, true);
          }, 180);
        }
      }

      function onStageTap(e) {
        e.stopPropagation();
        getAudioCtx();
        stage.classList.add('is-blushing');
        hideAndRest(7000 + Math.random() * 4000, true);
      }

      function onResize() { resize(); }
      function onScroll() {
        if (currentEdge === 'edge-element' && state !== 'hidden') {
          hideAndRest(6500 + Math.random() * 4000, false);
        }
      }
      function onVisibility() {
        paused = document.hidden;
        if (!paused && active) {
          lastTs = performance.now();
          if (!rafId) rafId = requestAnimationFrame(loop);
        }
      }

      function onFarTap(e) {
        e.stopPropagation();
        getAudioCtx();
        if (farBuddy) farBuddy.classList.add('is-blushing');
        showFarBubble('eep! *hides*', 1000);
        playShyTone(540, 340, 0.14, 0.018);
        scheduleVisit(function () { hideAndRest(7200 + Math.random() * 4000, false); }, 550);
      }

      stage.addEventListener('pointerdown', onStageTap);
      if (farBuddy) farBuddy.addEventListener('pointerdown', onFarTap);
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);

      var tClock = 0;
      function loop(ts) {
        if (!active) return;
        if (paused) { rafId = null; return; }

        var dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
        lastTs = ts;
        tClock += dt;

        ctx.clearRect(0, 0, W, H);

        // Whisper-soft windowpane raindrops
        for (var di = 0; di < drops.length; di++) {
          var dr = drops[di];
          dr.y += dr.speed * dt;
          dr.x -= dr.speed * 0.07 * dt;
          if (dr.y - dr.len > H + 12 || dr.x < -20) {
            drops[di] = spawnDrop(false);
            continue;
          }
          ctx.strokeStyle = isLightBg
            ? 'rgba(92, 108, 124, ' + dr.alpha + ')'
            : 'rgba(232, 206, 176, ' + dr.alpha + ')';
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(dr.x + dr.len * 0.07, dr.y - dr.len);
          ctx.lineTo(dr.x, dr.y);
          ctx.stroke();
        }

        // Gentle warm motes
        for (var i = 0; i < motes.length; i++) {
          var m = motes[i];
          if (!reducedMotion) {
            m.x += (m.vx + Math.sin(tClock * m.speed + m.phase) * 5) * dt;
            m.y += m.vy * dt;
            if (m.y < -10) { m.y = H + 10; m.x = Math.random() * W; }
            if (m.x < -10) m.x = W + 10;
            if (m.x > W + 10) m.x = -10;
          }
          var a = 0.16 + (Math.sin(tClock * m.speed + m.phase) + 1) * 0.14;
          ctx.fillStyle = isLightBg
            ? 'rgba(165, 112, 68, ' + a + ')'
            : 'rgba(244, 210, 166, ' + a + ')';
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Flying distance-interaction arcs (paper plane / heart)
        for (var mi = missiles.length - 1; mi >= 0; mi--) {
          var ms = missiles[mi];
          ms.t += dt / ms.dur;
          if (ms.t >= 1) { missiles.splice(mi, 1); continue; }
          var p = ms.t;
          var mx = ms.x1 + (ms.x2 - ms.x1) * p;
          var my = ms.y1 + (ms.y2 - ms.y1) * p - Math.sin(p * Math.PI) * ms.arc;
          ctx.save();
          ctx.translate(mx, my);
          if (ms.kind === 'plane') {
            var dir = ms.x2 >= ms.x1 ? 1 : -1;
            var slope = Math.cos(p * Math.PI) * -0.35 * dir;
            ctx.rotate(slope);
            ctx.scale(dir, 1);
            ctx.fillStyle = isLightBg ? '#f5efe6' : '#fef3e2';
            ctx.strokeStyle = isLightBg ? '#5c4b3c' : '#e8bd8a';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(10, 0);
            ctx.lineTo(-9, -6);
            ctx.lineTo(-5, 0);
            ctx.lineTo(-9, 6);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          } else {
            ctx.font = '700 16px ui-sans-serif, system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = '#f09b9b';
            ctx.fillText('♥', 0, 5);
          }
          ctx.restore();
        }

        // Floating mini glyphs (♪, ♥, ✦, ~, !)
        ctx.font = '700 13px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        for (var gi = glyphs.length - 1; gi >= 0; gi--) {
          var g = glyphs[gi];
          g.x += g.vx * dt;
          g.y += g.vy * dt;
          g.life -= dt * 0.72;
          if (g.life <= 0) { glyphs.splice(gi, 1); continue; }
          ctx.globalAlpha = Math.max(0, g.life);
          ctx.fillStyle = isLightBg && g.color === '#f3c894' ? '#b46928' : g.color;
          ctx.fillText(g.text, g.x, g.y);
        }
        ctx.globalAlpha = 1;

        rafId = requestAnimationFrame(loop);
      }

      rafId = requestAnimationFrame(loop);

      window.szfyCleanup = function () {
        active = false;
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        clearVisitTimers();
        for (var t = 0; t < timers.length; t++) clearTimeout(timers[t]);
        timers = [];
        stage.removeEventListener('pointerdown', onStageTap);
        if (farBuddy) farBuddy.removeEventListener('pointerdown', onFarTap);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('scroll', onScroll);
        document.removeEventListener('visibilitychange', onVisibility);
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
  window.SeazonifyController.injectVisualEffect(shyPeekBuddiesEffect);
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = shyPeekBuddiesEffect;
}
