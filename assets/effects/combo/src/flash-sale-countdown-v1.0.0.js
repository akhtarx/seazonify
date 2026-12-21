// Flash Sale Countdown Combo Effect for Seazonify Controller
// Compatible with SeazonifyController.injectComboEffect()

const flashSaleCountdownEffect = {
  name: "Flash Sale Countdown",
  description: "High-converting flash sale urgency timer with fixed or evergreen per-visitor countdown, coupon copy, CTA, header-safe push, and bar or floating-card layouts.",
  author: "Md Mim Akhtar",
  type: "combo",
  icon: "⏳",
  thumbnail: "https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/effects/combo/thumbnails/flash-sale-countdown.webp",
  license: "https://seazonify.com/license",
  version: "1.0.0",
  created: "2026-12-21",
  category: "campaign",
  tags: ["flash-sale", "countdown", "timer", "urgency", "evergreen", "promo", "campaign"],
  schema: [
    // Content
    { key: "badgeText", label: "Badge Label", type: "text", group: "Content", default: "FLASH SALE" },
    { key: "text", label: "Headline", type: "text", group: "Content", default: "Save 40% Before the Timer Runs Out" },
    { key: "subtext", label: "Subtext (Optional)", type: "text", group: "Content", default: "", placeholder: "Limited time offer on all plans" },
    {
      key: "timerMode",
      label: "Countdown Mode",
      type: "select",
      group: "Content",
      options: [
        { label: "Fixed End Date & Time", value: "fixed" },
        { label: "Evergreen (Per-Visitor Timer)", value: "evergreen" },
      ],
      default: "fixed",
    },
    { key: "endDate", label: "Fixed End Date & Time", type: "datetime-local", group: "Content", default: "2026-12-31T23:59" },
    { key: "evergreenMinutes", label: "Evergreen Duration (Minutes)", type: "number", group: "Content", min: 5, max: 10080, step: 5, default: 120 },
    { key: "evergreenLoop", label: "Restart Evergreen Timer on Expiry", type: "toggle", group: "Content", default: false },
    { key: "coupon", label: "Coupon Code", type: "text", group: "Content", default: "FLASH40", placeholder: "Optional" },
    { key: "copiedText", label: "Copied Feedback Text", type: "text", group: "Content", default: "Copied!" },
    { key: "ctaText", label: "Button Text", type: "text", group: "Content", default: "Claim Offer" },
    { key: "ctaUrl", label: "Button Link", type: "url", group: "Content", default: "#pricing" },
    { key: "ctaNewTab", label: "Open Button Link in New Tab", type: "toggle", group: "Content", default: false },
    { key: "expiredText", label: "Expired Message", type: "text", group: "Content", default: "This Flash Sale Has Ended" },
    { key: "dayLabel", label: "Days Label", type: "text", group: "Content", default: "Days" },
    { key: "hourLabel", label: "Hours Label", type: "text", group: "Content", default: "Hrs" },
    { key: "minLabel", label: "Minutes Label", type: "text", group: "Content", default: "Min" },
    { key: "secLabel", label: "Seconds Label", type: "text", group: "Content", default: "Sec" },
    // Colors & Typography
    { key: "bgColor", label: "Background Color", type: "color", group: "Colors & Typography", default: "#ffffff" },
    { key: "useGradient", label: "Use Background Gradient", type: "toggle", group: "Colors & Typography", default: true },
    { key: "bgGradientEnd", label: "Gradient End Color", type: "color", group: "Colors & Typography", default: "#ffe4e6" },
    { key: "gradientAngle", label: "Gradient Angle", type: "range", group: "Colors & Typography", min: 0, max: 360, step: 15, unit: "deg", default: 120 },
    { key: "textColor", label: "Headline Color", type: "color", group: "Colors & Typography", default: "#0f172a" },
    { key: "subtextColor", label: "Subtext Color", type: "color", group: "Colors & Typography", default: "#475569" },
    { key: "accentColor", label: "Button & Accent Color", type: "color", group: "Colors & Typography", default: "#e11d48" },
    { key: "accentHoverColor", label: "Button Hover Color", type: "color", group: "Colors & Typography", default: "#be123c" },
    { key: "buttonTextColor", label: "Button Text Color", type: "color", group: "Colors & Typography", default: "#ffffff" },
    { key: "timerBgColor", label: "Timer Box Background", type: "color", group: "Colors & Typography", default: "#e11d48" },
    { key: "timerTextColor", label: "Timer Number Color", type: "color", group: "Colors & Typography", default: "#ffffff" },
    { key: "timerLabelColor", label: "Timer Label Color", type: "color", group: "Colors & Typography", default: "#ffe4e6" },
    { key: "timerBorderColor", label: "Timer Box Border Color", type: "color", group: "Colors & Typography", default: "#be123c" },
    { key: "timerBorderWidth", label: "Timer Box Border Width", type: "range", group: "Colors & Typography", min: 0, max: 3, step: 1, unit: "px", default: 0 },
    { key: "urgentColor", label: "Urgent (<1h) Highlight Color", type: "color", group: "Colors & Typography", default: "#dc2626" },
    { key: "badgeBgColor", label: "Badge Background", type: "color", group: "Colors & Typography", default: "#e11d48" },
    { key: "badgeTextColor", label: "Badge Text Color", type: "color", group: "Colors & Typography", default: "#ffffff" },
    { key: "couponBgColor", label: "Coupon Background", type: "color", group: "Colors & Typography", default: "#f8fafc" },
    { key: "couponHoverBgColor", label: "Coupon Hover Background", type: "color", group: "Colors & Typography", default: "#ffe4e6" },
    { key: "closeColor", label: "Close Button Color", type: "color", group: "Colors & Typography", default: "#64748b" },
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
    {
      key: "fontWeight",
      label: "Headline Weight",
      type: "select",
      group: "Colors & Typography",
      options: [
        { label: "Medium (500)", value: "500" },
        { label: "Semibold (600)", value: "600" },
        { label: "Bold (700)", value: "700" },
        { label: "Extra Bold (800)", value: "800" },
      ],
      default: "600",
    },
    {
      key: "textAlign",
      label: "Text Alignment",
      type: "select",
      group: "Colors & Typography",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
      ],
      default: "left",
    },
    // Borders & Effects
    { key: "showBorder", label: "Show Border", type: "toggle", group: "Borders & Effects", default: true },
    { key: "borderColor", label: "Border Color", type: "color", group: "Borders & Effects", default: "#fecdd3" },
    { key: "borderWidth", label: "Border Width", type: "range", group: "Borders & Effects", min: 0, max: 6, step: 1, unit: "px", default: 1 },
    { key: "couponBorderColor", label: "Coupon Border Color", type: "color", group: "Borders & Effects", default: "#fda4af" },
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
    { key: "buttonBorderColor", label: "Button Border Color", type: "color", group: "Borders & Effects", default: "#be123c" },
    { key: "buttonBorderWidth", label: "Button Border Width", type: "range", group: "Borders & Effects", min: 0, max: 4, step: 1, unit: "px", default: 0 },
    { key: "showShadow", label: "Drop Shadow", type: "toggle", group: "Borders & Effects", default: true },
    { key: "showPulse", label: "Live Lightning Icon", type: "toggle", group: "Borders & Effects", default: true },
    { key: "showShimmer", label: "Enable Shimmer Sweep", type: "toggle", group: "Borders & Effects", default: true },
    { key: "shimmerColor", label: "Shimmer Color", type: "color", group: "Borders & Effects", default: "#e11d48" },
    { key: "shimmerOpacity", label: "Shimmer Opacity", type: "range", group: "Borders & Effects", min: 2, max: 40, step: 2, unit: "%", default: 10 },
    { key: "showAccentStrip", label: "Show Accent Strip", type: "toggle", group: "Borders & Effects", default: true },
    // Layout & Spacing
    {
      key: "layout",
      label: "Display Layout",
      type: "select",
      group: "Layout & Spacing",
      options: [
        { label: "Top / Bottom Bar", value: "bar" },
        { label: "Floating Corner Card", value: "card" },
      ],
      default: "bar",
    },
    {
      key: "barPosition",
      label: "Bar Position",
      type: "select",
      group: "Layout & Spacing",
      options: [
        { label: "Top of Page", value: "top" },
        { label: "Bottom of Screen", value: "bottom" },
      ],
      default: "top",
    },
    {
      key: "cardPosition",
      label: "Floating Card Corner",
      type: "select",
      group: "Layout & Spacing",
      options: [
        { label: "Bottom Right", value: "bottom-right" },
        { label: "Bottom Left", value: "bottom-left" },
        { label: "Top Right", value: "top-right" },
        { label: "Top Left", value: "top-left" },
      ],
      default: "bottom-right",
    },
    { key: "cardWidth", label: "Card Max Width", type: "range", group: "Layout & Spacing", min: 280, max: 520, step: 10, unit: "px", default: 370 },
    { key: "cardOffset", label: "Card Edge Offset", type: "range", group: "Layout & Spacing", min: 8, max: 48, step: 2, unit: "px", default: 20 },
    { key: "showDays", label: "Show Days Box", type: "toggle", group: "Layout & Spacing", default: true },
    { key: "showSeconds", label: "Show Seconds Box", type: "toggle", group: "Layout & Spacing", default: true },
    { key: "showSeparators", label: "Show Colon Separators", type: "toggle", group: "Layout & Spacing", default: true },
    { key: "hideWhenExpired", label: "Auto-Hide When Timer Expires", type: "toggle", group: "Layout & Spacing", default: false },
    { key: "pushPage", label: "Push Site Down (Top Bar)", type: "toggle", group: "Layout & Spacing", default: true },
    { key: "pageGap", label: "Extra Gap Below Bar", type: "range", group: "Layout & Spacing", min: 0, max: 32, step: 2, unit: "px", default: 0 },
    { key: "marginTop", label: "Edge Margin (Bar)", type: "range", group: "Layout & Spacing", min: 0, max: 24, step: 1, unit: "px", default: 0 },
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
    { key: "paddingY", label: "Vertical Padding", type: "range", group: "Layout & Spacing", min: 6, max: 28, step: 1, unit: "px", default: 11 },
    { key: "paddingX", label: "Horizontal Padding", type: "range", group: "Layout & Spacing", min: 10, max: 36, step: 2, unit: "px", default: 18 },
    { key: "gap", label: "Element Gap", type: "range", group: "Layout & Spacing", min: 6, max: 24, step: 1, unit: "px", default: 12 },
    { key: "timerRadius", label: "Timer Box Radius", type: "range", group: "Layout & Spacing", min: 0, max: 16, step: 1, unit: "px", default: 10 },
    { key: "badgeRadius", label: "Badge Corner Radius", type: "range", group: "Layout & Spacing", min: 2, max: 32, step: 2, unit: "px", default: 32 },
    { key: "couponRadius", label: "Coupon Corner Radius", type: "range", group: "Layout & Spacing", min: 0, max: 24, step: 1, unit: "px", default: 8 },
    { key: "buttonRadius", label: "Button Corner Radius", type: "range", group: "Layout & Spacing", min: 0, max: 24, step: 1, unit: "px", default: 10 },
    { key: "cardRadius", label: "Card Corner Radius", type: "range", group: "Layout & Spacing", min: 6, max: 28, step: 1, unit: "px", default: 18 },
  ],
  defaultConfig: {
    badgeText: "FLASH SALE",
    text: "Save 40% Before the Timer Runs Out",
    subtext: "",
    timerMode: "fixed",
    endDate: "2026-12-31T23:59",
    evergreenMinutes: 120,
    evergreenLoop: false,
    coupon: "FLASH40",
    copiedText: "Copied!",
    ctaText: "Claim Offer",
    ctaUrl: "#pricing",
    ctaNewTab: false,
    expiredText: "This Flash Sale Has Ended",
    dayLabel: "Days",
    hourLabel: "Hrs",
    minLabel: "Min",
    secLabel: "Sec",
    bgColor: "#ffffff",
    useGradient: true,
    bgGradientEnd: "#ffe4e6",
    gradientAngle: 120,
    textColor: "#0f172a",
    subtextColor: "#475569",
    accentColor: "#e11d48",
    accentHoverColor: "#be123c",
    buttonTextColor: "#ffffff",
    timerBgColor: "#e11d48",
    timerTextColor: "#ffffff",
    timerLabelColor: "#ffe4e6",
    timerBorderColor: "#be123c",
    timerBorderWidth: 0,
    urgentColor: "#dc2626",
    badgeBgColor: "#e11d48",
    badgeTextColor: "#ffffff",
    couponBgColor: "#f8fafc",
    couponHoverBgColor: "#ffe4e6",
    closeColor: "#64748b",
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: 13,
    fontWeight: "600",
    textAlign: "left",
    showBorder: true,
    borderColor: "#fecdd3",
    borderWidth: 1,
    couponBorderColor: "#fda4af",
    couponBorderStyle: "dashed",
    buttonBorderColor: "#be123c",
    buttonBorderWidth: 0,
    showShadow: true,
    showPulse: true,
    showShimmer: true,
    shimmerColor: "#e11d48",
    shimmerOpacity: 10,
    showAccentStrip: true,
    layout: "bar",
    barPosition: "top",
    cardPosition: "bottom-right",
    cardWidth: 370,
    cardOffset: 20,
    showDays: true,
    showSeconds: true,
    showSeparators: true,
    hideWhenExpired: false,
    pushPage: true,
    pageGap: 0,
    marginTop: 0,
    showClose: true,
    dismissCooldown: "24h",
    paddingY: 11,
    paddingX: 18,
    gap: 12,
    timerRadius: 10,
    badgeRadius: 32,
    couponRadius: 8,
    buttonRadius: 10,
    cardRadius: 18,
  },
  css: `
    .szfy-fsc-wrap {
      position: fixed;
      z-index: 2147483640;
      display: flex;
      align-items: center;
      justify-content: center;
      line-height: 1.4;
      box-shadow: 0 10px 28px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(225, 29, 72, 0.06);
      box-sizing: border-box;
      overflow: hidden;
      contain: layout style;
      letter-spacing: normal;
      font-style: normal;
      text-transform: none;
      text-decoration: none;
      -webkit-font-smoothing: antialiased;
      animation: szfy-fsc-enter 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    @keyframes szfy-fsc-enter {
      from { opacity: 0; transform: translateY(-8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .szfy-fsc-wrap.szfy-fsc-bar {
      top: 0;
      left: 0;
      right: 0;
    }
    .szfy-fsc-inner {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: inherit;
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
    }
    .szfy-fsc-card .szfy-fsc-inner {
      flex-direction: column;
      align-items: stretch;
      max-width: none;
    }
    .szfy-fsc-wrap.szfy-fsc-bar.szfy-fsc-bar-bottom {
      top: auto;
      bottom: 0;
      animation-name: szfy-fsc-enter-bottom;
    }
    @keyframes szfy-fsc-enter-bottom {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .szfy-fsc-wrap.szfy-fsc-card {
      width: min(var(--szfy-card-width, 370px), calc(100vw - 24px));
      flex-direction: column;
      align-items: stretch;
      animation-name: szfy-fsc-card-enter;
    }
    @keyframes szfy-fsc-card-enter {
      from { opacity: 0; transform: translateY(14px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .szfy-fsc-wrap.szfy-fsc-card.szfy-fsc-br { bottom: var(--szfy-card-offset, 20px); right: var(--szfy-card-offset, 20px); }
    .szfy-fsc-wrap.szfy-fsc-card.szfy-fsc-bl { bottom: var(--szfy-card-offset, 20px); left: var(--szfy-card-offset, 20px); }
    .szfy-fsc-wrap.szfy-fsc-card.szfy-fsc-tr { top: var(--szfy-card-offset, 20px); right: var(--szfy-card-offset, 20px); }
    .szfy-fsc-wrap.szfy-fsc-card.szfy-fsc-tl { top: var(--szfy-card-offset, 20px); left: var(--szfy-card-offset, 20px); }
    .szfy-fsc-wrap.szfy-fsc-no-shadow {
      box-shadow: none !important;
    }

    .szfy-fsc-wrap::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, transparent 0%, var(--szfy-shimmer, rgba(225, 29, 72, 0.1)) 50%, transparent 100%);
      transform: translateX(-100%);
      will-change: transform;
      animation: szfy-fsc-shimmer var(--szfy-shimmer-speed, 3.2s) ease-in-out infinite;
      pointer-events: none;
    }
    .szfy-fsc-wrap.szfy-fsc-no-shimmer::before {
      display: none;
    }
    @keyframes szfy-fsc-shimmer {
      0%, 35% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }
    .szfy-fsc-wrap::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: var(--szfy-accent, #7c3aed);
      opacity: 0.9;
      pointer-events: none;
    }
    .szfy-fsc-wrap.szfy-fsc-no-strip::after {
      display: none;
    }

    .szfy-fsc-head {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .szfy-fsc-card .szfy-fsc-head {
      padding-right: 26px;
    }
    .szfy-fsc-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      white-space: nowrap;
    }
    .szfy-fsc-dot {
      width: 11px;
      height: 11px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      will-change: transform, opacity;
      animation: szfy-fsc-pulse 1.5s ease-in-out infinite;
    }
    .szfy-fsc-dot svg {
      width: 100%;
      height: 100%;
      display: block;
    }
    @keyframes szfy-fsc-pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(0.75); }
    }
    .szfy-fsc-text-group {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }
    .szfy-fsc-text {
      font-weight: 600;
    }
    .szfy-fsc-subtext {
      font-size: 0.86em;
      opacity: 0.88;
      line-height: 1.3;
    }
    .szfy-fsc-timer {
      position: relative;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .szfy-fsc-card .szfy-fsc-timer {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 8px;
    }
    .szfy-fsc-card .szfy-fsc-timer.szfy-fsc-cols-3 {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .szfy-fsc-card .szfy-fsc-timer.szfy-fsc-cols-2 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .szfy-fsc-unit {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 32px;
      min-width: 38px;
      padding: 0 7px;
      box-sizing: border-box;
      border-radius: 10px;
      background: var(--szfy-timer-bg, #e11d48);
      color: var(--szfy-timer-text, #ffffff);
      border: none;
      box-shadow: 0 1px 2px rgba(15, 23, 42, 0.06);
      transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
    }
    .szfy-fsc-card .szfy-fsc-unit {
      height: auto;
      padding: 8px 6px;
    }
    .szfy-fsc-urgent .szfy-fsc-unit {
      box-shadow: 0 0 0 1.5px var(--szfy-urgent, #dc2626);
    }
    .szfy-fsc-urgent .szfy-fsc-num {
      color: var(--szfy-urgent, #ef4444);
    }
    .szfy-fsc-sep {
      font-weight: 700;
      opacity: 0.55;
      font-size: 12px;
      user-select: none;
    }
    .szfy-fsc-card .szfy-fsc-sep,
    .szfy-fsc-timer.szfy-fsc-no-sep .szfy-fsc-sep {
      display: none !important;
    }
    .szfy-fsc-num {
      font-family: ui-monospace, SFMono-Regular, monospace;
      font-size: 12px;
      font-weight: 800;
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }
    .szfy-fsc-card .szfy-fsc-num {
      font-size: 16px;
    }
    .szfy-fsc-lbl {
      font-size: 8px;
      line-height: 1;
      color: var(--szfy-timer-label, #ffe4e6);
      text-transform: uppercase;
      letter-spacing: 0.04em;
      margin-top: 2px;
    }
    .szfy-fsc-actions {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .szfy-fsc-card .szfy-fsc-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .szfy-fsc-card .szfy-fsc-actions.szfy-fsc-single-action {
      grid-template-columns: 1fr;
    }
    .szfy-fsc-coupon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      height: 32px;
      padding: 0 12px;
      box-sizing: border-box;
      border-radius: 8px;
      border: 1px dashed var(--szfy-coupon-border, #fda4af);
      background: var(--szfy-coupon-bg, #f8fafc);
      color: inherit;
      font-family: ui-monospace, SFMono-Regular, monospace;
      font-size: 12px;
      font-weight: 700;
      line-height: 1;
      letter-spacing: 0.03em;
      cursor: pointer;
      text-align: center;
      white-space: nowrap;
      transition: background 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
    }
    .szfy-fsc-coupon svg {
      width: 12px;
      height: 12px;
      flex-shrink: 0;
      opacity: 0.72;
    }
    .szfy-fsc-coupon:hover {
      background: var(--szfy-coupon-hover-bg, #ffe4e6);
      transform: translateY(-1px);
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);
    }
    .szfy-fsc-cta {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 32px;
      padding: 0 15px;
      box-sizing: border-box;
      color: var(--szfy-btn-text, #ffffff);
      background: var(--szfy-accent, #e11d48);
      font-weight: 700;
      font-size: 12px;
      line-height: 1;
      letter-spacing: 0.01em;
      text-decoration: none;
      text-align: center;
      white-space: nowrap;
      box-shadow: 0 4px 14px rgba(225, 29, 72, 0.24);
      transition: background 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
    }
    .szfy-fsc-cta:hover {
      background: var(--szfy-accent-hover, #be123c) !important;
      transform: translateY(-1px);
      box-shadow: 0 6px 18px rgba(225, 29, 72, 0.3);
    }
    .szfy-fsc-close {
      position: absolute;
      z-index: 2;
      right: 10px;
      top: 10px;
      width: 26px;
      height: 26px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 999px;
      background: transparent;
      border: none;
      color: inherit;
      opacity: 0.65;
      cursor: pointer;
      padding: 0;
      transition: opacity 0.15s ease, background 0.15s ease;
    }
    .szfy-fsc-close svg {
      width: 14px;
      height: 14px;
    }
    .szfy-fsc-bar .szfy-fsc-close {
      top: 50%;
      transform: translateY(-50%);
    }
    .szfy-fsc-close:hover {
      opacity: 1;
      background: rgba(15, 23, 42, 0.08);
    }
    @media (prefers-reduced-motion: reduce) {
      .szfy-fsc-wrap, .szfy-fsc-wrap::before, .szfy-fsc-dot {
        animation: none !important;
        transition: none !important;
      }
    }
    @media (max-width: 1024px) {
      .szfy-fsc-wrap.szfy-fsc-bar {
        padding: 8px 38px 8px 14px !important;
        gap: 8px !important;
      }
      .szfy-fsc-bar .szfy-fsc-inner {
        justify-content: space-between;
        gap: 6px 10px;
      }
      .szfy-fsc-bar .szfy-fsc-head {
        flex: 1 1 auto;
        min-width: 220px;
        gap: 6px;
      }
      .szfy-fsc-bar .szfy-fsc-badge {
        padding: 2px 7px;
        font-size: 9.5px;
      }
      .szfy-fsc-bar .szfy-fsc-text {
        font-size: 12.5px;
        line-height: 1.3;
      }
      .szfy-fsc-bar .szfy-fsc-timer {
        gap: 4px;
      }
      .szfy-fsc-bar .szfy-fsc-unit {
        height: 29px;
        min-width: 34px;
        padding: 0 6px;
        border-radius: 8px !important;
      }
      .szfy-fsc-bar .szfy-fsc-num {
        font-size: 11.5px;
      }
      .szfy-fsc-bar .szfy-fsc-lbl {
        font-size: 7.5px;
      }
      .szfy-fsc-bar .szfy-fsc-actions {
        margin-left: auto;
        gap: 6px;
        flex-wrap: nowrap;
      }
      .szfy-fsc-bar .szfy-fsc-coupon,
      .szfy-fsc-bar .szfy-fsc-cta {
        height: 29px;
        padding: 0 11px;
        font-size: 11.5px;
      }
      .szfy-fsc-wrap.szfy-fsc-card {
        width: min(var(--szfy-card-width, 340px), calc(100vw - 24px));
        padding: 14px !important;
        gap: 10px !important;
      }
      .szfy-fsc-wrap.szfy-fsc-card.szfy-fsc-br,
      .szfy-fsc-wrap.szfy-fsc-card.szfy-fsc-bl { bottom: 14px; }
      .szfy-fsc-wrap.szfy-fsc-card.szfy-fsc-tr,
      .szfy-fsc-wrap.szfy-fsc-card.szfy-fsc-tl { top: 14px; }
      .szfy-fsc-wrap.szfy-fsc-card.szfy-fsc-br,
      .szfy-fsc-wrap.szfy-fsc-card.szfy-fsc-tr { right: 14px; }
      .szfy-fsc-wrap.szfy-fsc-card.szfy-fsc-bl,
      .szfy-fsc-wrap.szfy-fsc-card.szfy-fsc-tl { left: 14px; }
    }
    @media (max-width: 640px) {
      .szfy-fsc-wrap.szfy-fsc-bar {
        padding: 7px 34px 7px 10px !important;
        gap: 6px !important;
      }
      .szfy-fsc-bar .szfy-fsc-inner {
        justify-content: space-between;
        gap: 6px 8px;
      }
      .szfy-fsc-bar .szfy-fsc-head {
        flex: 1 1 100%;
        flex-wrap: nowrap;
        gap: 6px;
        min-width: 0;
      }
      .szfy-fsc-bar .szfy-fsc-badge {
        padding: 2px 6px;
        font-size: 9px;
        gap: 4px;
        flex-shrink: 0;
      }
      .szfy-fsc-bar .szfy-fsc-dot {
        width: 9px;
        height: 9px;
      }
      .szfy-fsc-bar .szfy-fsc-text {
        font-size: 12px;
        line-height: 1.25;
        display: -webkit-box;
        -webkit-line-clamp: 1;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .szfy-fsc-bar .szfy-fsc-subtext {
        display: none !important;
      }
      .szfy-fsc-bar .szfy-fsc-timer {
        gap: 3px;
      }
      .szfy-fsc-bar .szfy-fsc-unit {
        height: 26px;
        min-width: 28px;
        padding: 0 4px;
        border-radius: 6px !important;
      }
      .szfy-fsc-bar .szfy-fsc-num {
        font-size: 10.5px;
      }
      .szfy-fsc-bar .szfy-fsc-lbl {
        font-size: 7px;
        margin-top: 1px;
      }
      .szfy-fsc-bar .szfy-fsc-sep {
        display: none !important;
      }
      .szfy-fsc-bar .szfy-fsc-actions {
        margin-left: auto;
        gap: 5px;
        flex-wrap: nowrap;
      }
      .szfy-fsc-bar .szfy-fsc-coupon,
      .szfy-fsc-bar .szfy-fsc-cta {
        height: 26px;
        padding: 0 9px;
        font-size: 11px;
      }
      .szfy-fsc-bar .szfy-fsc-coupon {
        gap: 4px;
      }
      .szfy-fsc-bar .szfy-fsc-coupon svg {
        width: 10px;
        height: 10px;
      }
      .szfy-fsc-bar .szfy-fsc-close {
        top: 6px;
        right: 6px;
        transform: none;
        width: 24px;
        height: 24px;
      }
      .szfy-fsc-wrap.szfy-fsc-card {
        left: 10px !important;
        right: 10px !important;
        width: auto !important;
        max-width: none !important;
        padding: 12px 14px !important;
        gap: 9px !important;
      }
      .szfy-fsc-wrap.szfy-fsc-card.szfy-fsc-br,
      .szfy-fsc-wrap.szfy-fsc-card.szfy-fsc-bl {
        bottom: 10px !important;
      }
      .szfy-fsc-wrap.szfy-fsc-card.szfy-fsc-tr,
      .szfy-fsc-wrap.szfy-fsc-card.szfy-fsc-tl {
        top: 10px !important;
      }
      .szfy-fsc-card .szfy-fsc-timer {
        gap: 6px;
      }
      .szfy-fsc-card .szfy-fsc-unit {
        padding: 6px 4px;
      }
      .szfy-fsc-card .szfy-fsc-num {
        font-size: 14px;
      }
      .szfy-fsc-card .szfy-fsc-actions {
        gap: 6px;
      }
      .szfy-fsc-card .szfy-fsc-coupon,
      .szfy-fsc-card .szfy-fsc-cta {
        height: 34px;
        padding: 0 12px;
        font-size: 12px;
      }
    }
  `,
  html: `
    <div class="szfy-fsc-wrap" id="szfy-fsc-wrap">
      <div class="szfy-fsc-inner">
        <div class="szfy-fsc-head" id="szfy-fsc-head">
          <span class="szfy-fsc-badge" id="szfy-fsc-badge" style="display:none">
            <span class="szfy-fsc-dot" id="szfy-fsc-dot" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/></svg></span>
            <span id="szfy-fsc-badge-text"></span>
          </span>
          <div class="szfy-fsc-text-group">
            <span class="szfy-fsc-text" id="szfy-fsc-text"></span>
            <span class="szfy-fsc-subtext" id="szfy-fsc-subtext" style="display:none"></span>
          </div>
        </div>
        <div class="szfy-fsc-timer" id="szfy-fsc-timer">
          <div class="szfy-fsc-unit" id="szfy-fsc-d-unit"><span class="szfy-fsc-num" id="szfy-fsc-d">00</span><span class="szfy-fsc-lbl" id="szfy-fsc-d-lbl">Days</span></div>
          <span class="szfy-fsc-sep" id="szfy-fsc-d-sep" aria-hidden="true">:</span>
          <div class="szfy-fsc-unit"><span class="szfy-fsc-num" id="szfy-fsc-h">00</span><span class="szfy-fsc-lbl" id="szfy-fsc-h-lbl">Hrs</span></div>
          <span class="szfy-fsc-sep" aria-hidden="true">:</span>
          <div class="szfy-fsc-unit"><span class="szfy-fsc-num" id="szfy-fsc-m">00</span><span class="szfy-fsc-lbl" id="szfy-fsc-m-lbl">Min</span></div>
          <span class="szfy-fsc-sep" id="szfy-fsc-s-sep" aria-hidden="true">:</span>
          <div class="szfy-fsc-unit" id="szfy-fsc-s-unit"><span class="szfy-fsc-num" id="szfy-fsc-s">00</span><span class="szfy-fsc-lbl" id="szfy-fsc-s-lbl">Sec</span></div>
        </div>
        <div class="szfy-fsc-actions" id="szfy-fsc-actions">
          <button type="button" class="szfy-fsc-coupon" id="szfy-fsc-coupon" data-szfy-track="copy" style="display:none">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
            <span id="szfy-fsc-coupon-text"></span>
          </button>
          <a class="szfy-fsc-cta" id="szfy-fsc-cta" data-szfy-track="click" style="display:none"></a>
        </div>
      </div>
      <button type="button" class="szfy-fsc-close" id="szfy-fsc-close" data-szfy-track="dismiss" data-szfy-label="Close Countdown" aria-label="Close countdown">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg>
      </button>
    </div>
  `,
  js: `
    (function () {
      const defaults = {
        badgeText: "FLASH SALE",
        text: "Save 40% Before the Timer Runs Out",
        subtext: "",
        timerMode: "fixed",
        endDate: "2026-12-31T23:59",
        evergreenMinutes: 120,
        evergreenLoop: false,
        coupon: "FLASH40",
        copiedText: "Copied!",
        ctaText: "Claim Offer",
        ctaUrl: "#pricing",
        ctaNewTab: false,
        expiredText: "This Flash Sale Has Ended",
        dayLabel: "Days",
        hourLabel: "Hrs",
        minLabel: "Min",
        secLabel: "Sec",
        bgColor: "#ffffff",
        useGradient: true,
        bgGradientEnd: "#ffe4e6",
        gradientAngle: 120,
        textColor: "#0f172a",
        subtextColor: "#475569",
        accentColor: "#e11d48",
        accentHoverColor: "#be123c",
        buttonTextColor: "#ffffff",
        timerBgColor: "#e11d48",
        timerTextColor: "#ffffff",
        timerLabelColor: "#ffe4e6",
        timerBorderColor: "#be123c",
        timerBorderWidth: 0,
        urgentColor: "#dc2626",
        badgeBgColor: "#e11d48",
        badgeTextColor: "#ffffff",
        couponBgColor: "#f8fafc",
        couponHoverBgColor: "#ffe4e6",
        closeColor: "#64748b",
        fontFamily: "'Inter', system-ui, sans-serif",
        fontSize: 13,
        fontWeight: "600",
        textAlign: "left",
        showBorder: true,
        borderColor: "#fecdd3",
        borderWidth: 1,
        couponBorderColor: "#fda4af",
        couponBorderStyle: "dashed",
        buttonBorderColor: "#be123c",
        buttonBorderWidth: 0,
        showShadow: true,
        showPulse: true,
        showShimmer: true,
        shimmerColor: "#e11d48",
        shimmerOpacity: 10,
        showAccentStrip: true,
        layout: "bar",
        barPosition: "top",
        cardPosition: "bottom-right",
        cardWidth: 370,
        cardOffset: 20,
        showDays: true,
        showSeconds: true,
        showSeparators: true,
        hideWhenExpired: false,
        pushPage: true,
        pageGap: 0,
        marginTop: 0,
        showClose: true,
        dismissCooldown: "24h",
        paddingY: 11,
        paddingX: 18,
        gap: 12,
        timerRadius: 10,
        badgeRadius: 32,
        couponRadius: 8,
        buttonRadius: 10,
        cardRadius: 18
      };

      const userCfg = (window.SeazonifyController && typeof window.SeazonifyController.getComboConfig === 'function')
        ? window.SeazonifyController.getComboConfig()
        : {};
      const cfg = Object.assign({}, defaults, userCfg);

      const comboRoot = (window.SeazonifyController && typeof window.SeazonifyController.getComboRoot === 'function')
        ? window.SeazonifyController.getComboRoot()
        : document;

      const wrap = comboRoot.getElementById('szfy-fsc-wrap');
      const headEl = comboRoot.getElementById('szfy-fsc-head');
      const badgeEl = comboRoot.getElementById('szfy-fsc-badge');
      const badgeTextEl = comboRoot.getElementById('szfy-fsc-badge-text');
      const dotEl = comboRoot.getElementById('szfy-fsc-dot');
      const textEl = comboRoot.getElementById('szfy-fsc-text');
      const subtextEl = comboRoot.getElementById('szfy-fsc-subtext');
      const timerEl = comboRoot.getElementById('szfy-fsc-timer');
      const dUnitEl = comboRoot.getElementById('szfy-fsc-d-unit');
      const dSepEl = comboRoot.getElementById('szfy-fsc-d-sep');
      const sUnitEl = comboRoot.getElementById('szfy-fsc-s-unit');
      const sSepEl = comboRoot.getElementById('szfy-fsc-s-sep');
      const dEl = comboRoot.getElementById('szfy-fsc-d');
      const hEl = comboRoot.getElementById('szfy-fsc-h');
      const mEl = comboRoot.getElementById('szfy-fsc-m');
      const sEl = comboRoot.getElementById('szfy-fsc-s');
      const dLblEl = comboRoot.getElementById('szfy-fsc-d-lbl');
      const hLblEl = comboRoot.getElementById('szfy-fsc-h-lbl');
      const mLblEl = comboRoot.getElementById('szfy-fsc-m-lbl');
      const sLblEl = comboRoot.getElementById('szfy-fsc-s-lbl');
      const actionsEl = comboRoot.getElementById('szfy-fsc-actions');
      const couponEl = comboRoot.getElementById('szfy-fsc-coupon');
      const ctaEl = comboRoot.getElementById('szfy-fsc-cta');
      const closeEl = comboRoot.getElementById('szfy-fsc-close');
      if (!wrap || !textEl) return;

      const sanitizeUrl = function (raw) {
        const val = String(raw || '').trim();
        if (!val) return '';
        if (val.charAt(0) === '#' || val.charAt(0) === '/') return val;
        if (/^(https?:|mailto:|tel:)/i.test(val)) return val;
        return '#';
      };

      const isCard = cfg.layout === 'card';
      const isBottomBar = !isCard && cfg.barPosition === 'bottom';
      wrap.classList.toggle('szfy-fsc-card', isCard);
      wrap.classList.toggle('szfy-fsc-bar', !isCard);
      wrap.classList.toggle('szfy-fsc-bar-bottom', isBottomBar);
      wrap.classList.toggle('szfy-fsc-no-shimmer', cfg.showShimmer === false);
      wrap.classList.toggle('szfy-fsc-no-strip', cfg.showAccentStrip === false);
      wrap.classList.toggle('szfy-fsc-no-shadow', cfg.showShadow === false);
      if (isCard) {
        const pos = cfg.cardPosition || defaults.cardPosition;
        wrap.classList.toggle('szfy-fsc-bl', pos === 'bottom-left');
        wrap.classList.toggle('szfy-fsc-tr', pos === 'top-right');
        wrap.classList.toggle('szfy-fsc-tl', pos === 'top-left');
        wrap.classList.toggle('szfy-fsc-br', pos !== 'bottom-left' && pos !== 'top-right' && pos !== 'top-left');
      }

      const bgStart = cfg.bgColor || defaults.bgColor;
      if (cfg.useGradient && cfg.bgGradientEnd) {
        const angle = Number(cfg.gradientAngle);
        wrap.style.background = 'linear-gradient(' + (Number.isNaN(angle) ? 135 : angle) + 'deg, ' + bgStart + ', ' + cfg.bgGradientEnd + ')';
      } else {
        wrap.style.background = bgStart;
      }
      wrap.style.color = cfg.textColor || defaults.textColor;
      wrap.style.fontFamily = cfg.fontFamily || defaults.fontFamily;
      wrap.style.fontSize = (Number(cfg.fontSize) || defaults.fontSize) + 'px';
      wrap.style.gap = (Number(cfg.gap) >= 0 ? Number(cfg.gap) : defaults.gap) + 'px';
      const hexToRgba = function (hex, alpha) {
        const clean = String(hex || '').replace('#', '').trim();
        if (clean.length === 3) {
          const r = parseInt(clean[0] + clean[0], 16);
          const g = parseInt(clean[1] + clean[1], 16);
          const b = parseInt(clean[2] + clean[2], 16);
          if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
            return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
          }
        } else if (clean.length === 6) {
          const r = parseInt(clean.slice(0, 2), 16);
          const g = parseInt(clean.slice(2, 4), 16);
          const b = parseInt(clean.slice(4, 6), 16);
          if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
            return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
          }
        }
        return 'rgba(225,29,72,' + alpha + ')';
      };
      const shimmerAlpha = Math.max(0.02, Math.min(0.4, (Number(cfg.shimmerOpacity) || defaults.shimmerOpacity) / 100));
      wrap.style.setProperty('--szfy-shimmer', hexToRgba(cfg.shimmerColor || defaults.shimmerColor, shimmerAlpha));
      wrap.style.setProperty('--szfy-accent', cfg.accentColor || defaults.accentColor);
      wrap.style.setProperty('--szfy-accent-hover', cfg.accentHoverColor || defaults.accentHoverColor);
      wrap.style.setProperty('--szfy-btn-text', cfg.buttonTextColor || defaults.buttonTextColor);
      wrap.style.setProperty('--szfy-timer-bg', cfg.timerBgColor || defaults.timerBgColor);
      wrap.style.setProperty('--szfy-timer-text', cfg.timerTextColor || defaults.timerTextColor);
      wrap.style.setProperty('--szfy-timer-label', cfg.timerLabelColor || defaults.timerLabelColor);
      wrap.style.setProperty('--szfy-timer-border', cfg.timerBorderColor || defaults.timerBorderColor);
      wrap.style.setProperty('--szfy-urgent', cfg.urgentColor || defaults.urgentColor);
      wrap.style.setProperty('--szfy-coupon-bg', cfg.couponBgColor || defaults.couponBgColor);
      wrap.style.setProperty('--szfy-coupon-hover-bg', cfg.couponHoverBgColor || defaults.couponHoverBgColor);
      wrap.style.setProperty('--szfy-coupon-border', cfg.couponBorderColor || defaults.couponBorderColor);
      wrap.style.setProperty('--szfy-card-width', (Number(cfg.cardWidth) >= 240 ? Number(cfg.cardWidth) : defaults.cardWidth) + 'px');
      wrap.style.setProperty('--szfy-card-offset', (Number(cfg.cardOffset) >= 0 ? Number(cfg.cardOffset) : defaults.cardOffset) + 'px');

      const padY = Number(cfg.paddingY) >= 0 ? Number(cfg.paddingY) : defaults.paddingY;
      const padX = Number(cfg.paddingX) >= 0 ? Number(cfg.paddingX) : defaults.paddingX;
      const borderW = cfg.showBorder === false ? 0 : (Number(cfg.borderWidth) >= 0 ? Number(cfg.borderWidth) : defaults.borderWidth);
      const bColor = cfg.borderColor || defaults.borderColor;
      if (isCard) {
        wrap.style.border = borderW > 0 ? (borderW + 'px solid ' + bColor) : 'none';
        wrap.style.borderRadius = (Number(cfg.cardRadius) >= 0 ? Number(cfg.cardRadius) : defaults.cardRadius) + 'px';
        wrap.style.padding = Math.max(padY, 12) + 'px ' + Math.max(padX, 14) + 'px';
      } else {
        const edgeOffset = (Number(cfg.marginTop) >= 0 ? Number(cfg.marginTop) : 0) + 'px';
        if (isBottomBar) {
          wrap.style.bottom = edgeOffset;
          wrap.style.borderTop = borderW > 0 ? (borderW + 'px solid ' + bColor) : 'none';
        } else {
          wrap.style.top = edgeOffset;
          wrap.style.borderBottom = borderW > 0 ? (borderW + 'px solid ' + bColor) : 'none';
        }
        wrap.style.padding = padY + 'px ' + Math.max(padX, 38) + 'px ' + padY + 'px ' + padX + 'px';
      }

      if (headEl) {
        const align = cfg.textAlign || defaults.textAlign;
        headEl.style.textAlign = align;
        headEl.style.justifyContent = align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start';
      }

      if (cfg.badgeText && badgeEl && badgeTextEl) {
        badgeEl.style.display = '';
        badgeEl.style.background = cfg.badgeBgColor || defaults.badgeBgColor;
        badgeEl.style.color = cfg.badgeTextColor || defaults.badgeTextColor;
        badgeEl.style.borderRadius = (Number(cfg.badgeRadius) >= 0 ? Number(cfg.badgeRadius) : defaults.badgeRadius) + 'px';
        badgeTextEl.textContent = cfg.badgeText;
        if (dotEl) dotEl.style.display = cfg.showPulse === false ? 'none' : '';
      }

      textEl.textContent = cfg.text || '';
      textEl.style.fontWeight = cfg.fontWeight || defaults.fontWeight;
      if (subtextEl) {
        if (cfg.subtext) {
          subtextEl.style.display = '';
          subtextEl.textContent = cfg.subtext;
          subtextEl.style.color = cfg.subtextColor || defaults.subtextColor;
        } else {
          subtextEl.style.display = 'none';
        }
      }

      const tRadius = (Number(cfg.timerRadius) >= 0 ? Number(cfg.timerRadius) : defaults.timerRadius) + 'px';
      const tBorderW = Number(cfg.timerBorderWidth) >= 0 ? Number(cfg.timerBorderWidth) : defaults.timerBorderWidth;
      const tBorderVal = tBorderW > 0 ? (tBorderW + 'px solid ' + (cfg.timerBorderColor || defaults.timerBorderColor)) : 'none';
      const unitEls = comboRoot.querySelectorAll('.szfy-fsc-unit');
      for (let u = 0; u < unitEls.length; u++) {
        unitEls[u].style.borderRadius = tRadius;
        unitEls[u].style.border = tBorderVal;
      }
      if (dLblEl) dLblEl.textContent = cfg.dayLabel || defaults.dayLabel;
      if (hLblEl) hLblEl.textContent = cfg.hourLabel || defaults.hourLabel;
      if (mLblEl) mLblEl.textContent = cfg.minLabel || defaults.minLabel;
      if (sLblEl) sLblEl.textContent = cfg.secLabel || defaults.secLabel;

      const hasCoupon = Boolean(cfg.coupon && couponEl);
      const safeCtaUrl = sanitizeUrl(cfg.ctaUrl);
      const hasCta = Boolean(cfg.ctaText && safeCtaUrl && ctaEl);
      if (actionsEl) {
        actionsEl.classList.toggle('szfy-fsc-single-action', !(hasCoupon && hasCta));
        if (!hasCoupon && !hasCta) actionsEl.style.display = 'none';
      }

      if (hasCoupon) {
        const couponTextEl = comboRoot.getElementById('szfy-fsc-coupon-text') || couponEl;
        couponEl.style.display = '';
        couponTextEl.textContent = cfg.coupon;
        couponEl.setAttribute('data-szfy-label', cfg.coupon);
        couponEl.style.borderRadius = (Number(cfg.couponRadius) >= 0 ? Number(cfg.couponRadius) : defaults.couponRadius) + 'px';
        const cStyle = cfg.couponBorderStyle || defaults.couponBorderStyle;
        couponEl.style.borderStyle = cStyle;
        couponEl.style.borderWidth = cStyle === 'none' ? '0px' : '1px';
        couponEl.style.borderColor = cfg.couponBorderColor || defaults.couponBorderColor;
        couponEl.onclick = function () {
          try { navigator.clipboard.writeText(cfg.coupon); } catch {}
          const old = couponTextEl.textContent;
          couponTextEl.textContent = cfg.copiedText || defaults.copiedText;
          setTimeout(function () { couponTextEl.textContent = old; }, 1500);
        };
      }

      if (hasCta) {
        ctaEl.style.display = '';
        ctaEl.textContent = cfg.ctaText;
        ctaEl.setAttribute('data-szfy-label', cfg.ctaText);
        ctaEl.href = safeCtaUrl;
        if (cfg.ctaNewTab) {
          ctaEl.target = '_blank';
          ctaEl.rel = 'noopener noreferrer';
        }
        ctaEl.style.background = cfg.accentColor || defaults.accentColor;
        ctaEl.style.color = cfg.buttonTextColor || defaults.buttonTextColor;
        ctaEl.style.borderRadius = (Number(cfg.buttonRadius) >= 0 ? Number(cfg.buttonRadius) : defaults.buttonRadius) + 'px';
        const btnBW = Number(cfg.buttonBorderWidth) >= 0 ? Number(cfg.buttonBorderWidth) : defaults.buttonBorderWidth;
        ctaEl.style.border = btnBW > 0 ? (btnBW + 'px solid ' + (cfg.buttonBorderColor || defaults.buttonBorderColor)) : 'none';
      }

      if (closeEl) {
        closeEl.style.color = cfg.closeColor || defaults.closeColor;
      }

      const showDays = cfg.showDays !== false;
      const showSeconds = cfg.showSeconds !== false;
      if (dUnitEl) dUnitEl.style.display = showDays ? '' : 'none';
      if (dSepEl) dSepEl.style.display = showDays ? '' : 'none';
      if (sUnitEl) sUnitEl.style.display = showSeconds ? '' : 'none';
      if (sSepEl) sSepEl.style.display = showSeconds ? '' : 'none';
      if (timerEl) {
        timerEl.classList.toggle('szfy-fsc-no-sep', cfg.showSeparators === false);
        const visibleUnits = (showDays ? 1 : 0) + 2 + (showSeconds ? 1 : 0);
        timerEl.classList.toggle('szfy-fsc-cols-3', visibleUnits === 3);
        timerEl.classList.toggle('szfy-fsc-cols-2', visibleUnits === 2);
      }

      // Resolve target timestamp (Fixed vs Evergreen per-visitor)
      let targetMs = NaN;
      if (cfg.timerMode === 'evergreen') {
        const mins = Math.max(1, Number(cfg.evergreenMinutes) || defaults.evergreenMinutes);
        const egKey = 'szfy_fsc_eg_' + mins;
        try {
          const saved = parseInt(localStorage.getItem(egKey) || '', 10);
          if (!Number.isNaN(saved) && saved > Date.now() - 86400000) {
            targetMs = saved;
          } else {
            targetMs = Date.now() + mins * 60 * 1000;
            localStorage.setItem(egKey, String(targetMs));
          }
        } catch {
          targetMs = Date.now() + mins * 60 * 1000;
        }
      } else {
        targetMs = Date.parse(cfg.endDate || '');
        if (Number.isNaN(targetMs)) {
          targetMs = Date.now() + 48 * 60 * 60 * 1000;
        }
      }

      const pad2 = (n) => String(Math.max(0, n)).padStart(2, '0');
      let timerId = null;

      const prevBodyPad = document.body ? document.body.style.paddingTop : '';
      let baseBodyPad = null;
      let lastAppliedGap = -1;
      let gapRafId = 0;
      const shiftedTopNodes = new Map();
      const postPreviewGap = function (gapPx) {
        try {
          if (window.parent && window.parent !== window) {
            window.parent.postMessage({ seazonifyComboGap: gapPx }, '*');
          }
        } catch {}
      };

      const restoreBodyGap = function () {
        if (gapRafId) { cancelAnimationFrame(gapRafId); gapRafId = 0; }
        lastAppliedGap = -1;
        if (document.body) document.body.style.paddingTop = prevBodyPad;
        baseBodyPad = null;
        shiftedTopNodes.forEach(function (saved, el) {
          if (el && el.style) el.style.top = saved.inlineTop;
        });
        shiftedTopNodes.clear();
        postPreviewGap(0);
      };

      const syncBodyGap = function () {
        gapRafId = 0;
        if (!isCard && !isBottomBar && cfg.pushPage !== false && wrap.parentNode && document.body && wrap.style.display !== 'none') {
          const rectH = wrap.getBoundingClientRect().height;
          const h = rectH > 0 ? Math.floor(rectH * 100) / 100 : (wrap.offsetHeight || 0);
          if (!h) return;
          const extraGap = Number(cfg.pageGap) >= 0 ? Number(cfg.pageGap) : defaults.pageGap;
          const totalGap = h + (Number(cfg.marginTop) || 0) + extraGap;

          if (totalGap !== lastAppliedGap) {
            lastAppliedGap = totalGap;
            if (baseBodyPad === null) {
              const c = parseFloat(window.getComputedStyle(document.body).paddingTop);
              baseBodyPad = Number.isNaN(c) ? 0 : c;
            }
            document.body.style.paddingTop = (baseBodyPad + totalGap) + 'px';
            postPreviewGap(totalGap);
          }

          try {
            const headerCandidates = document.querySelectorAll('header, nav, [data-sticky], .sticky, .fixed');
            for (let i = 0; i < headerCandidates.length; i++) {
              const el = headerCandidates[i];
              if (!el || el === wrap || wrap.contains(el) || el.id === 'szfy-combo' || (typeof el.className === 'string' && el.className.indexOf('szfy-') !== -1)) continue;
              if (!shiftedTopNodes.has(el)) {
                const cs = window.getComputedStyle(el);
                if (cs.position === 'fixed' || cs.position === 'sticky') {
                  const topVal = parseFloat(cs.top);
                  if (!Number.isNaN(topVal) && topVal <= 8) {
                    shiftedTopNodes.set(el, { inlineTop: el.style.top, baseTop: topVal });
                    el.style.top = (topVal + totalGap) + 'px';
                  }
                }
              } else {
                const saved = shiftedTopNodes.get(el);
                const nextTop = (saved.baseTop + totalGap) + 'px';
                if (el.style.top !== nextTop) el.style.top = nextTop;
              }
            }
          } catch {}
        }
      };

      const scheduleGapSync = function () {
        if (gapRafId) return;
        gapRafId = requestAnimationFrame(syncBodyGap);
      };

      let lastSec = -1;
      const tick = function () {
        if (document.hidden && lastSec !== -1) return;
        let diff = targetMs - Date.now();
        if (diff <= 0) {
          if (cfg.timerMode === 'evergreen' && cfg.evergreenLoop) {
            const mins = Math.max(1, Number(cfg.evergreenMinutes) || defaults.evergreenMinutes);
            targetMs = Date.now() + mins * 60 * 1000;
            try { localStorage.setItem('szfy_fsc_eg_' + mins, String(targetMs)); } catch {}
            diff = targetMs - Date.now();
          } else {
            if (timerId) { clearInterval(timerId); timerId = null; }
            if (cfg.hideWhenExpired) {
              wrap.style.display = 'none';
              restoreBodyGap();
              return;
            }
            if (dEl) dEl.textContent = '00';
            if (hEl) hEl.textContent = '00';
            if (mEl) mEl.textContent = '00';
            if (sEl) sEl.textContent = '00';
            if (cfg.expiredText && textEl) textEl.textContent = cfg.expiredText;
            if (timerEl) timerEl.style.opacity = '0.55';
            return;
          }
        }
        const totalSec = Math.floor(diff / 1000);
        if (totalSec === lastSec) return;
        lastSec = totalSec;
        const days = Math.floor(totalSec / 86400);
        const hrs = showDays ? Math.floor((totalSec % 86400) / 3600) : Math.floor(totalSec / 3600);
        const mins = Math.floor((totalSec % 3600) / 60);
        const secs = totalSec % 60;
        if (dEl) dEl.textContent = pad2(days);
        if (hEl) hEl.textContent = pad2(hrs);
        if (mEl) mEl.textContent = pad2(mins);
        if (sEl) sEl.textContent = pad2(secs);
        if (timerEl) timerEl.classList.toggle('szfy-fsc-urgent', totalSec < 3600);
      };

      tick();
      timerId = setInterval(tick, 1000);
      document.addEventListener('visibilitychange', tick);

      let resizeObs = null;
      let domObs = null;
      let domObsTimer = null;
      if (!isCard && !isBottomBar && cfg.pushPage !== false) {
        scheduleGapSync();
        window.addEventListener('resize', scheduleGapSync, { passive: true });
        if (document.readyState !== 'complete') {
          window.addEventListener('load', scheduleGapSync);
        }
        if (typeof ResizeObserver !== 'undefined') {
          try {
            resizeObs = new ResizeObserver(scheduleGapSync);
            resizeObs.observe(wrap);
          } catch {}
        }
        if (typeof MutationObserver !== 'undefined' && document.body) {
          try {
            domObs = new MutationObserver(scheduleGapSync);
            domObs.observe(document.body, { childList: true, subtree: true });
            domObsTimer = setTimeout(function () {
              if (domObs) { domObs.disconnect(); domObs = null; }
            }, 4000);
          } catch {}
        }
      } else {
        postPreviewGap(0);
      }

      const cleanup = function () {
        if (timerId) { clearInterval(timerId); timerId = null; }
        if (resizeObs) { try { resizeObs.disconnect(); } catch {} resizeObs = null; }
        if (domObs) { try { domObs.disconnect(); } catch {} domObs = null; }
        if (domObsTimer) { clearTimeout(domObsTimer); domObsTimer = null; }
        window.removeEventListener('resize', scheduleGapSync);
        window.removeEventListener('load', scheduleGapSync);
        document.removeEventListener('visibilitychange', tick);
        restoreBodyGap();
        if (wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap);
      };

      if (closeEl) {
        if (cfg.showClose === false) {
          closeEl.style.display = 'none';
        } else {
          closeEl.onclick = function () {
            wrap.style.display = 'none';
            if (window.SeazonifyController && typeof window.SeazonifyController.dismissComboEffect === 'function') {
              window.SeazonifyController.dismissComboEffect(cfg.dismissCooldown);
            }
            setTimeout(cleanup, 0);
          };
        }
      }

      window.szfyComboCleanup = cleanup;
    })();
  `,
};

if (typeof window !== 'undefined' && window.SeazonifyController && typeof window.SeazonifyController.injectComboEffect === 'function') {
  window.SeazonifyController.injectComboEffect(flashSaleCountdownEffect);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = flashSaleCountdownEffect;
}
