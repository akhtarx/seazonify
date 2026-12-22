// Seasonal Mystery Wheel Combo Effect for Seazonify Controller
// Compatible with SeazonifyController.injectComboEffect()

const seasonalMysteryWheelEffect = {
  name: "Seasonal Mystery Wheel",
  description: "Interactive spin-to-win seasonal lead & coupon popup with Shadow DOM isolation, email capture, customizable wheel prizes, floating launcher, and conversion tracking.",
  author: "Md Mim Akhtar",
  type: "combo",
  icon: "🎡",
  thumbnail: "https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/effects/combo/thumbnails/seasonal-mystery-wheel.webp",
  license: "https://seazonify.com/license",
  version: "1.0.0",
  created: "2026-12-22",
  category: "campaign",
  tags: ["spin-to-win", "wheel", "lead-capture", "coupon", "popup", "holiday", "campaign"],
  schema: [
    // Content
    { key: "badgeText", label: "Badge Label", type: "text", group: "Content", default: "SEASONAL GIFT" },
    { key: "headline", label: "Headline", type: "text", group: "Content", default: "Spin to Unlock Your Holiday Reward" },
    { key: "subtext", label: "Subtext", type: "text", group: "Content", default: "Enter your email and spin the wheel for an instant discount." },
    { key: "requireEmail", label: "Require Email Before Spin", type: "toggle", group: "Content", default: true },
    { key: "emailPlaceholder", label: "Email Placeholder", type: "text", group: "Content", default: "you@company.com" },
    { key: "webhookUrl", label: "Lead Webhook URL (Zapier / Make / API)", type: "url", group: "Content", default: "", placeholder: "https://hooks.zapier.com/... (Optional)" },
    { key: "privacyNote", label: "Privacy Micro-Note", type: "text", group: "Content", default: "No spam. Instant reward unlocked on spin." },
    { key: "spinButtonText", label: "Spin Button Text", type: "text", group: "Content", default: "Spin & Unlock" },
    { key: "wonHeadline", label: "Win Headline", type: "text", group: "Content", default: "You Unlocked:" },
    { key: "ctaText", label: "CTA Button Text", type: "text", group: "Content", default: "Claim Discount" },
    { key: "ctaUrl", label: "CTA Link", type: "url", group: "Content", default: "#pricing" },
    { key: "ctaNewTab", label: "Open CTA in New Tab", type: "toggle", group: "Content", default: false },
    // Prizes (4 to 8 slices)
    {
      key: "prizeCount",
      label: "Number of Slices",
      type: "select",
      group: "Prizes",
      options: [
        { label: "4 Slices", value: "4" },
        { label: "5 Slices", value: "5" },
        { label: "6 Slices", value: "6" },
        { label: "7 Slices", value: "7" },
        { label: "8 Slices", value: "8" },
      ],
      default: "6",
    },
    { key: "prize1Label", label: "Slice 1 Label", type: "text", group: "Prizes", default: "10% OFF" },
    { key: "prize1Code", label: "Slice 1 Coupon", type: "text", group: "Prizes", default: "SAVE10" },
    { key: "prize2Label", label: "Slice 2 Label", type: "text", group: "Prizes", default: "20% OFF" },
    { key: "prize2Code", label: "Slice 2 Coupon", type: "text", group: "Prizes", default: "VIP20" },
    { key: "prize3Label", label: "Slice 3 Label", type: "text", group: "Prizes", default: "FREE SHIP" },
    { key: "prize3Code", label: "Slice 3 Coupon", type: "text", group: "Prizes", default: "FREESHIP" },
    { key: "prize4Label", label: "Slice 4 Label", type: "text", group: "Prizes", default: "15% OFF" },
    { key: "prize4Code", label: "Slice 4 Coupon", type: "text", group: "Prizes", default: "GIFT15" },
    { key: "prize5Label", label: "Slice 5 Label", type: "text", group: "Prizes", default: "25% OFF" },
    { key: "prize5Code", label: "Slice 5 Coupon", type: "text", group: "Prizes", default: "FESTIVE25" },
    { key: "prize6Label", label: "Slice 6 Label", type: "text", group: "Prizes", default: "5% OFF" },
    { key: "prize6Code", label: "Slice 6 Coupon", type: "text", group: "Prizes", default: "WELCOME5" },
    { key: "prize7Label", label: "Slice 7 Label (7-8 slices)", type: "text", group: "Prizes", default: "30% OFF" },
    { key: "prize7Code", label: "Slice 7 Coupon (7-8 slices)", type: "text", group: "Prizes", default: "MEGA30" },
    { key: "prize8Label", label: "Slice 8 Label (8 slices)", type: "text", group: "Prizes", default: "BONUS GIFT" },
    { key: "prize8Code", label: "Slice 8 Coupon (8 slices)", type: "text", group: "Prizes", default: "BONUS" },
    // Trigger & Behavior
    {
      key: "triggerMode",
      label: "Open Trigger",
      type: "select",
      group: "Trigger & Layout",
      options: [
        { label: "Auto Open (After Delay)", value: "delay" },
        { label: "Exit Intent + Launcher", value: "exit" },
        { label: "Floating Launcher Only", value: "launcher" },
      ],
      default: "delay",
    },
    { key: "delaySeconds", label: "Auto-Open Delay (sec)", type: "number", group: "Trigger & Layout", min: 0, max: 30, step: 1, default: 1 },
    { key: "showLauncher", label: "Show Floating Launcher", type: "toggle", group: "Trigger & Layout", default: true },
    { key: "launcherText", label: "Launcher Label", type: "text", group: "Trigger & Layout", default: "Win a Gift" },
    {
      key: "launcherPosition",
      label: "Launcher Corner",
      type: "select",
      group: "Trigger & Layout",
      options: [
        { label: "Bottom Right", value: "bottom-right" },
        { label: "Bottom Left", value: "bottom-left" },
      ],
      default: "bottom-right",
    },
    {
      key: "dismissCooldown",
      label: "Re-show After Dismiss",
      type: "select",
      group: "Trigger & Layout",
      options: [
        { label: "This page only (re-show on reload)", value: "0" },
        { label: "Current browser session", value: "session" },
        { label: "24 hours", value: "24h" },
        { label: "7 days", value: "7d" },
        { label: "Never show again", value: "never" },
      ],
      default: "24h",
    },
    {
      key: "spinCooldown",
      label: "Spin Limit per Visitor",
      type: "select",
      group: "Trigger & Layout",
      options: [
        { label: "Once Ever (Per Browser)", value: "never" },
        { label: "Once Every 30 Days", value: "30d" },
        { label: "Once Every 7 Days", value: "7d" },
        { label: "Once Every 24 Hours", value: "24h" },
        { label: "Once Per Session", value: "session" },
        { label: "Unlimited (Testing Only)", value: "0" },
      ],
      default: "never",
    },
    { key: "limitByEmail", label: "Block Duplicate Emails", type: "toggle", group: "Trigger & Layout", default: true },
    // Colors & Styling
    { key: "bgColor", label: "Modal Background", type: "color", group: "Colors & Styling", default: "#0f172a" },
    { key: "textColor", label: "Text Color", type: "color", group: "Colors & Styling", default: "#ffffff" },
    { key: "subtextColor", label: "Subtext Color", type: "color", group: "Colors & Styling", default: "#cbd5e1" },
    { key: "accentColor", label: "Primary Accent", type: "color", group: "Colors & Styling", default: "#7c3aed" },
    { key: "secondaryColor", label: "Secondary Wheel Accent", type: "color", group: "Colors & Styling", default: "#f59e0b" },
    { key: "buttonTextColor", label: "Button Text Color", type: "color", group: "Colors & Styling", default: "#ffffff" },
    { key: "copyTextColor", label: "Copy Button Text", type: "color", group: "Colors & Styling", default: "#0f172a" },
    { key: "sliceAltColor", label: "Alternate Slice Color", type: "color", group: "Colors & Styling", default: "#182235" },
    { key: "wheelRimColor", label: "Wheel Rim Color", type: "color", group: "Colors & Styling", default: "#0b1220" },
    { key: "badgeBgColor", label: "Badge Background", type: "color", group: "Colors & Styling", default: "#1e293b" },
    { key: "giftBoxColor", label: "Side Gift Box Color", type: "color", group: "Colors & Styling", default: "#1e293b" },
    { key: "giftRibbonColor", label: "Gift Ribbon Highlight", type: "color", group: "Colors & Styling", default: "#fde68a" },
    {
      key: "cardPattern",
      label: "Card Pattern Design",
      type: "select",
      group: "Colors & Styling",
      options: [
        { label: "None (Solid)", value: "none" },
        { label: "Soft Dots", value: "dots" },
        { label: "Subtle Grid", value: "grid" },
        { label: "Diagonal Stripes", value: "diagonal" },
        { label: "Sparkle Stars", value: "stars" },
        { label: "Festive Confetti", value: "confetti" },
      ],
      default: "dots",
    },
    { key: "patternOpacity", label: "Pattern Opacity", type: "range", group: "Colors & Styling", min: 0, max: 40, step: 2, unit: "%", default: 12 },
    {
      key: "fontFamily",
      label: "Font Family",
      type: "select",
      group: "Colors & Styling",
      options: [
        { label: "Plus Jakarta Sans (Modern)", value: "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif" },
        { label: "Inter (Clean Sans)", value: "'Inter', system-ui, -apple-system, sans-serif" },
        { label: "Editorial Serif", value: "Georgia, 'Times New Roman', serif" },
        { label: "Monospace", value: "ui-monospace, SFMono-Regular, monospace" },
      ],
      default: "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif",
    },
    { key: "borderRadius", label: "Corner Radius", type: "range", group: "Colors & Styling", min: 8, max: 28, step: 2, unit: "px", default: 20 },
  ],
  defaultConfig: {
    badgeText: "SEASONAL GIFT",
    headline: "Spin to Unlock Your Holiday Reward",
    subtext: "Enter your email and spin the wheel for an instant discount.",
    requireEmail: true,
    emailPlaceholder: "you@company.com",
    webhookUrl: "",
    privacyNote: "No spam. Instant reward unlocked on spin.",
    spinButtonText: "Spin & Unlock",
    wonHeadline: "You Unlocked:",
    ctaText: "Claim Discount",
    ctaUrl: "#pricing",
    ctaNewTab: false,
    prizeCount: "6",
    prize1Label: "10% OFF",
    prize1Code: "SAVE10",
    prize2Label: "20% OFF",
    prize2Code: "VIP20",
    prize3Label: "FREE SHIP",
    prize3Code: "FREESHIP",
    prize4Label: "15% OFF",
    prize4Code: "GIFT15",
    prize5Label: "25% OFF",
    prize5Code: "FESTIVE25",
    prize6Label: "5% OFF",
    prize6Code: "WELCOME5",
    prize7Label: "30% OFF",
    prize7Code: "MEGA30",
    prize8Label: "BONUS GIFT",
    prize8Code: "BONUS",
    triggerMode: "delay",
    delaySeconds: 1,
    showLauncher: true,
    launcherText: "Win a Gift",
    launcherPosition: "bottom-right",
    dismissCooldown: "24h",
    spinCooldown: "never",
    limitByEmail: true,
    bgColor: "#0f172a",
    textColor: "#ffffff",
    subtextColor: "#cbd5e1",
    accentColor: "#7c3aed",
    secondaryColor: "#f59e0b",
    buttonTextColor: "#ffffff",
    copyTextColor: "#0f172a",
    sliceAltColor: "#182235",
    wheelRimColor: "#0b1220",
    badgeBgColor: "#1e293b",
    giftBoxColor: "#1e293b",
    giftRibbonColor: "#fde68a",
    cardPattern: "dots",
    patternOpacity: 12,
    fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif",
    borderRadius: 20,
  },
  css: "#szfy-mystery-wheel-host { position: fixed; inset: 0; z-index: 2147483640; pointer-events: none; }",
  html: "",
  js: `
    (function () {
      const defaults = {
        badgeText: "SEASONAL GIFT",
        headline: "Spin to Unlock Your Holiday Reward",
        subtext: "Enter your email and spin the wheel for an instant discount.",
        requireEmail: true,
        emailPlaceholder: "you@company.com",
        webhookUrl: "",
        privacyNote: "No spam. Instant reward unlocked on spin.",
        spinButtonText: "Spin & Unlock",
        wonHeadline: "You Unlocked:",
        ctaText: "Claim Discount",
        ctaUrl: "#pricing",
        ctaNewTab: false,
        prizeCount: "6",
        prize1Label: "10% OFF",
        prize1Code: "SAVE10",
        prize2Label: "20% OFF",
        prize2Code: "VIP20",
        prize3Label: "FREE SHIP",
        prize3Code: "FREESHIP",
        prize4Label: "15% OFF",
        prize4Code: "GIFT15",
        prize5Label: "25% OFF",
        prize5Code: "FESTIVE25",
        prize6Label: "5% OFF",
        prize6Code: "WELCOME5",
        prize7Label: "30% OFF",
        prize7Code: "MEGA30",
        prize8Label: "BONUS GIFT",
        prize8Code: "BONUS",
        triggerMode: "delay",
        delaySeconds: 1,
        showLauncher: true,
        launcherText: "Win a Gift",
        launcherPosition: "bottom-right",
        dismissCooldown: "24h",
        spinCooldown: "never",
        limitByEmail: true,
        bgColor: "#0f172a",
        textColor: "#ffffff",
        subtextColor: "#cbd5e1",
        accentColor: "#7c3aed",
        secondaryColor: "#f59e0b",
        buttonTextColor: "#ffffff",
        copyTextColor: "#0f172a",
        sliceAltColor: "#182235",
        wheelRimColor: "#0b1220",
        badgeBgColor: "#1e293b",
        giftBoxColor: "#1e293b",
        giftRibbonColor: "#fde68a",
        cardPattern: "dots",
        patternOpacity: 12,
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif",
        borderRadius: 20,
      };

      const overrides =
        window.SeazonifyController && typeof window.SeazonifyController.getComboConfig === "function"
          ? window.SeazonifyController.getComboConfig() || {}
          : {};
      const cfg = Object.assign({}, defaults, overrides);

      const track = function (eventType, meta) {
        try {
          if (window.SeazonifyController && typeof window.SeazonifyController.trackCampaignEvent === "function") {
            const details = Object.assign({ campaignName: "Seasonal Mystery Wheel" }, meta || {});
            if (!details.label) {
              details.label = details.prize || details.code || details.url || "";
            }
            window.SeazonifyController.trackCampaignEvent(eventType, details);
          }
        } catch {}
      };

      const allPrizes = [
        { label: cfg.prize1Label || "10% OFF", code: cfg.prize1Code || "SAVE10" },
        { label: cfg.prize2Label || "20% OFF", code: cfg.prize2Code || "VIP20" },
        { label: cfg.prize3Label || "FREE SHIP", code: cfg.prize3Code || "FREESHIP" },
        { label: cfg.prize4Label || "15% OFF", code: cfg.prize4Code || "GIFT15" },
        { label: cfg.prize5Label || "25% OFF", code: cfg.prize5Code || "FESTIVE25" },
        { label: cfg.prize6Label || "5% OFF", code: cfg.prize6Code || "WELCOME5" },
        { label: cfg.prize7Label || "30% OFF", code: cfg.prize7Code || "MEGA30" },
        { label: cfg.prize8Label || "BONUS GIFT", code: cfg.prize8Code || "BONUS" },
      ];
      const prizeCount = Math.min(8, Math.max(4, parseInt(cfg.prizeCount || "6", 10) || 6));
      const prizes = allPrizes.slice(0, prizeCount);
      const sliceAngle = 360 / prizes.length;

      const host = document.createElement("div");
      host.id = "szfy-mystery-wheel-host";
      host.style.cssText = "position:fixed;inset:0;z-index:2147483640;pointer-events:none;";
      document.body.appendChild(host);

      const shadow = host.attachShadow({ mode: "open" });

      const esc = function (v) {
        return String(v == null ? "" : v)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      };

      const submitLead = function (email, prizeObj) {
        if (!email) return;
        try {
          if (window.SeazonifyController && typeof window.SeazonifyController.submitCampaignLead === "function") {
            window.SeazonifyController.submitCampaignLead({
              source: "mystery-wheel",
              category: "spin-to-win",
              activityType: "spin_win",
              campaignName: "Seasonal Mystery Wheel",
              email: email,
              fields: {
                prize: prizeObj.label,
                couponCode: prizeObj.code,
              },
            });
          }
        } catch {}
        const payload = {
          email: email,
          prize: prizeObj.label,
          couponCode: prizeObj.code,
          campaign: "Seasonal Mystery Wheel",
          source: "mystery-wheel",
          category: "spin-to-win",
          activityType: "spin_win",
          pageUrl: window.location.href,
          timestamp: new Date().toISOString(),
        };
        try {
          window.dispatchEvent(new CustomEvent("szfy:wheel-lead", { detail: payload }));
        } catch {}
        const hook = String(cfg.webhookUrl || "").trim();
        if (hook && /^https?:\\/\\//i.test(hook)) {
          try {
            fetch(hook, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
              keepalive: true,
            }).catch(function () {
              try {
                fetch(hook, {
                  method: "POST",
                  mode: "no-cors",
                  body: JSON.stringify(payload),
                  keepalive: true,
                }).catch(function () {});
              } catch {}
            });
          } catch {}
        }
      };

      const safeUrl = function (raw) {
        const val = String(raw || "").trim();
        if (!val) return "#";
        if (val.startsWith("#") || val.startsWith("/")) return val;
        if (/^(https?:|mailto:|tel:)/i.test(val)) return val;
        return "#";
      };

      const patternKey = String(cfg.cardPattern || "dots");
      const patternAlpha = Math.min(40, Math.max(0, Number(cfg.patternOpacity == null ? 12 : cfg.patternOpacity))) / 100;
      const patternCssMap = {
        none: "none",
        dots: "radial-gradient(rgba(255,255,255,0.85) 1px, transparent 1px)",
        grid: "linear-gradient(rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.45) 1px, transparent 1px)",
        diagonal: "repeating-linear-gradient(-45deg, rgba(255,255,255,0.5) 0, rgba(255,255,255,0.5) 1px, transparent 1px, transparent 12px)",
        stars: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2736%27 height=%2736%27 viewBox=%270 0 36 36%27%3E%3Cpath d=%27M18 4l2.1 5.9L26 12l-5.9 2.1L18 20l-2.1-5.9L10 12l5.9-2.1z%27 fill=%27%23ffffff%27 fill-opacity=%270.7%27/%3E%3Ccircle cx=%275%27 cy=%2728%27 r=%271.3%27 fill=%27%23fde68a%27 fill-opacity=%270.75%27/%3E%3Ccircle cx=%2731%27 cy=%2726%27 r=%271%27 fill=%27%23ffffff%27 fill-opacity=%270.55%27/%3E%3C/svg%3E")',
        confetti: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2744%27 height=%2744%27 viewBox=%270 0 44 44%27%3E%3Crect x=%276%27 y=%278%27 width=%276%27 height=%272.5%27 rx=%271%27 transform=%27rotate(28 6 8)%27 fill=%27%23fde68a%27 fill-opacity=%270.8%27/%3E%3Crect x=%2728%27 y=%2712%27 width=%275%27 height=%272.5%27 rx=%271%27 transform=%27rotate(-35 28 12)%27 fill=%27%23a78bfa%27 fill-opacity=%270.8%27/%3E%3Ccircle cx=%2718%27 cy=%2728%27 r=%272%27 fill=%27%23ffffff%27 fill-opacity=%270.55%27/%3E%3Crect x=%2733%27 y=%2731%27 width=%276%27 height=%272.5%27 rx=%271%27 transform=%27rotate(18 33 31)%27 fill=%27%23fb7185%27 fill-opacity=%270.75%27/%3E%3Ccircle cx=%279%27 cy=%2736%27 r=%271.5%27 fill=%27%23a78bfa%27 fill-opacity=%270.65%27/%3E%3C/svg%3E")',
      };
      const patternSizeMap = {
        none: "auto",
        dots: "18px 18px",
        grid: "24px 24px",
        diagonal: "auto",
        stars: "36px 36px",
        confetti: "44px 44px",
      };
      const activePatternBg = patternCssMap[patternKey] || patternCssMap.dots;
      const activePatternSize = patternSizeMap[patternKey] || "18px 18px";

      const radius = Number(cfg.borderRadius || 20);
      const isLeft = cfg.launcherPosition === "bottom-left";
      const fontStack = cfg.fontFamily || "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif";
      const sliceAlt = cfg.sliceAltColor || "#182235";
      const sliceColors = [
        cfg.accentColor,
        sliceAlt,
        cfg.secondaryColor,
        "#263349",
      ];

      const polar = function (cx, cy, r, deg) {
        const rad = ((deg - 90) * Math.PI) / 180;
        return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
      };

      const slicePath = function (cx, cy, r, startDeg, endDeg) {
        const start = polar(cx, cy, r, endDeg);
        const end = polar(cx, cy, r, startDeg);
        const largeArc = endDeg - startDeg <= 180 ? "0" : "1";
        return ["M", cx, cy, "L", start.x, start.y, "A", r, r, 0, largeArc, 0, end.x, end.y, "Z"].join(" ");
      };

      const slicesMarkup = prizes
        .map(function (p, i) {
          const a0 = i * sliceAngle;
          const a1 = a0 + sliceAngle;
          const mid = a0 + sliceAngle / 2;
          const textPos = polar(120, 120, 74, mid);
          let fill = sliceColors[i % sliceColors.length];
          if (i === prizes.length - 1 && fill === sliceColors[0]) {
            fill = sliceAlt;
          }
          const isSec = fill === cfg.secondaryColor;
          const textFill = isSec ? (cfg.copyTextColor || "#0f172a") : (cfg.buttonTextColor || "#ffffff");
          const fontSize = prizes.length >= 7 ? "9" : "10";
          return (
            '<g>' +
            '<path d="' + slicePath(120, 120, 108, a0, a1) + '" fill="' + fill + '" stroke="rgba(255,255,255,0.16)" stroke-width="1.2"/>' +
            '<text x="' + textPos.x.toFixed(1) + '" y="' + textPos.y.toFixed(1) + '" fill="' + textFill + '" font-size="' + fontSize + '" font-weight="800" letter-spacing="0.03em" text-anchor="middle" dominant-baseline="middle" transform="rotate(' + (mid - 90) + " " + textPos.x.toFixed(1) + " " + textPos.y.toFixed(1) + ')">' +
            esc(String(p.label).slice(0, 12)) +
            "</text></g>"
          );
        })
        .join("");

      const pegDotsMarkup = Array.from({ length: 12 })
        .map(function (_, i) {
          const pt = polar(120, 120, 114, i * 30);
          const active = i % 2 === 0;
          return (
            '<circle cx="' +
            pt.x.toFixed(1) +
            '" cy="' +
            pt.y.toFixed(1) +
            '" r="' +
            (active ? "2.4" : "1.8") +
            '" fill="' +
            (active ? cfg.secondaryColor : "rgba(255,255,255,0.65)") +
            '"/>'
          );
        })
        .join("");

      const styleEl = document.createElement("style");
      styleEl.textContent = \`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap');
        * { box-sizing: border-box; font-family: \${fontStack}; }
        @keyframes szfyPopIn {
          from { opacity: 0; transform: translateY(10px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes szfyGiftBobL {
          0%, 100% { transform: translateY(0) rotate(-5deg) scale(1, 1); }
          12% { transform: translateY(2px) rotate(-5deg) scale(1.06, 0.93); }
          36% { transform: translateY(-12px) rotate(-2deg) scale(0.97, 1.04); }
          60% { transform: translateY(0) rotate(-5deg) scale(1.05, 0.94); }
          74% { transform: translateY(-3px) rotate(-4deg) scale(0.99, 1.01); }
          88% { transform: translateY(0) rotate(-5deg) scale(1, 1); }
        }
        @keyframes szfyGiftBobR {
          0%, 100% { transform: translateY(0) rotate(5deg) scale(1, 1); }
          12% { transform: translateY(2px) rotate(5deg) scale(1.06, 0.93); }
          36% { transform: translateY(-12px) rotate(2deg) scale(0.97, 1.04); }
          60% { transform: translateY(0) rotate(5deg) scale(1.05, 0.94); }
          74% { transform: translateY(-3px) rotate(4deg) scale(0.99, 1.01); }
          88% { transform: translateY(0) rotate(5deg) scale(1, 1); }
        }
        @keyframes szfyGiftJumpSpin {
          0%, 100% { transform: translateY(0) rotate(0deg) scale(1, 1); }
          8% { transform: translateY(2px) rotate(0deg) scale(1.09, 0.9); }
          30% { transform: translateY(-28px) rotate(165deg) scale(0.96, 1.05); }
          52% { transform: translateY(-32px) rotate(360deg) scale(1, 1); }
          74% { transform: translateY(0) rotate(360deg) scale(1.07, 0.92); }
          84% { transform: translateY(-6px) rotate(360deg) scale(0.99, 1.02); }
          93% { transform: translateY(0) rotate(360deg) scale(1, 1); }
        }
        @keyframes szfyShadowPulse {
          0%, 100% { transform: scaleX(1); opacity: 0.44; }
          44% { transform: scaleX(0.48); opacity: 0.14; }
          74% { transform: scaleX(1.08); opacity: 0.48; }
        }
        .szfy-launcher-wrap {
          position: fixed;
          bottom: 16px;
          \${isLeft ? "left: 16px;" : "right: 16px;"}
          pointer-events: auto;
          display: inline-flex;
          align-items: flex-end;
          justify-content: center;
          contain: layout style;
          z-index: 2;
        }
        .szfy-hide-launcher {
          display: inline-block;
          margin-top: 8px;
          padding: 2px 0;
          border: none;
          background: transparent;
          color: \${cfg.subtextColor || cfg.textColor};
          opacity: 0.62;
          font-size: 11px;
          font-weight: 500;
          cursor: pointer;
          text-decoration: underline;
          text-underline-offset: 2px;
          transition: opacity 0.15s ease;
        }
        .szfy-hide-launcher:hover { opacity: 1; }
        .szfy-launcher {
          position: relative;
          display: inline-flex;
          align-items: flex-end;
          justify-content: center;
          gap: 0;
          padding: 4px;
          border: none;
          background: transparent;
          cursor: pointer;
          outline: none;
          -webkit-tap-highlight-color: transparent;
        }
        .szfy-launcher:focus-visible {
          outline: 2px solid \${cfg.secondaryColor};
          outline-offset: 4px;
          border-radius: 12px;
        }
        .szfy-gift-stage {
          position: relative;
          width: 124px;
          height: 112px;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .szfy-launcher:hover .szfy-gift-stage {
          transform: scale(1.08);
        }
        .szfy-gift {
          position: absolute;
          bottom: 6px;
          transform-origin: center 70%;
          will-change: transform;
          filter: drop-shadow(0 10px 16px rgba(2, 6, 23, 0.44));
        }
        .szfy-gift-left {
          left: 14px;
          bottom: 12px;
          width: 42px;
          height: 42px;
          z-index: 1;
          animation: szfyGiftBobL 2.1s cubic-bezier(0.28, 0.84, 0.42, 1) infinite;
        }
        .szfy-gift-right {
          right: 14px;
          bottom: 12px;
          width: 42px;
          height: 42px;
          z-index: 1;
          animation: szfyGiftBobR 2.1s cubic-bezier(0.28, 0.84, 0.42, 1) infinite;
          animation-delay: -1.05s;
        }
        .szfy-gift-center {
          left: 50%;
          margin-left: -36px;
          width: 72px;
          height: 72px;
          z-index: 3;
          animation: szfyGiftJumpSpin 2.5s cubic-bezier(0.28, 0.84, 0.42, 1) infinite;
        }
        .szfy-gift-shadow {
          position: absolute;
          bottom: 1px;
          left: 50%;
          margin-left: -42px;
          width: 84px;
          height: 10px;
          border-radius: 999px;
          background: radial-gradient(ellipse at center, rgba(2, 6, 23, 0.55) 0%, transparent 72%);
          pointer-events: none;
          animation: szfyShadowPulse 2.5s ease-in-out infinite;
        }
        .szfy-overlay {
          position: fixed;
          inset: 0;
          pointer-events: auto;
          display: none;
          align-items: center;
          justify-content: center;
          padding: 12px;
          background: rgba(2, 6, 23, 0.66);
          backdrop-filter: blur(8px);
          overflow-y: auto;
        }
        .szfy-overlay.open { display: flex; }
        .szfy-modal {
          position: relative;
          width: 100%;
          max-width: 620px;
          border-radius: \${radius}px;
          background: radial-gradient(circle at 18% 22%, \${cfg.accentColor}30 0%, transparent 48%), \${cfg.bgColor};
          color: \${cfg.textColor};
          font-size: 14px;
          line-height: 1.4;
          letter-spacing: normal;
          font-style: normal;
          text-transform: none;
          text-decoration: none;
          -webkit-font-smoothing: antialiased;
          contain: layout style;
          border: 1px solid rgba(255,255,255,0.12);
          box-shadow: 0 28px 70px -16px rgba(2, 6, 23, 0.8), 0 0 0 1px rgba(255,255,255,0.06) inset;
          padding: 22px;
          display: grid;
          grid-template-columns: 212px minmax(0, 1fr);
          gap: 22px;
          align-items: center;
          overflow: hidden;
          animation: szfyPopIn 0.24s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .szfy-pattern-layer {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          background-image: \${activePatternBg};
          background-size: \${activePatternSize};
          opacity: \${patternKey === "none" ? 0 : patternAlpha};
          -webkit-mask-image: radial-gradient(ellipse at center, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 100%);
          mask-image: radial-gradient(ellipse at center, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 100%);
        }
        @media (max-width: 1024px) {
          .szfy-modal {
            max-width: 560px;
            grid-template-columns: 192px minmax(0, 1fr);
            gap: 18px;
            padding: 20px;
          }
          .szfy-wheel-wrap {
            width: 186px;
            height: 186px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .szfy-modal,
          .szfy-gift-left,
          .szfy-gift-right,
          .szfy-gift-center,
          .szfy-gift-shadow,
          .szfy-won.show {
            animation: none !important;
          }
          .szfy-wheel-svg {
            transition-duration: 0.01ms !important;
          }
        }
        .szfy-close {
          position: absolute;
          top: 10px;
          right: 10px;
          width: 28px;
          height: 28px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.06);
          color: \${cfg.textColor};
          cursor: pointer;
          font-size: 16px;
          line-height: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s ease;
          z-index: 6;
        }
        .szfy-close:hover { background: rgba(255,255,255,0.14); }
        .szfy-wheel-wrap {
          position: relative;
          width: 204px;
          height: 204px;
          margin: 0 auto;
          z-index: 2;
        }
        .szfy-pointer {
          position: absolute;
          top: -6px;
          left: 50%;
          transform: translateX(-50%);
          width: 16px;
          height: 21px;
          z-index: 5;
          filter: drop-shadow(0 3px 6px rgba(0,0,0,0.5));
        }
        .szfy-wheel-svg {
          width: 100%;
          height: 100%;
          transition: transform 4.1s cubic-bezier(0.12, 0.88, 0.18, 1);
          filter: drop-shadow(0 14px 26px rgba(2,6,23,0.48));
        }
        .szfy-body { position: relative; z-index: 2; min-width: 0; }
        .szfy-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 3px 9px;
          border-radius: 7px;
          background: \${cfg.badgeBgColor || "rgba(255,255,255,0.08)"};
          border: 1px solid rgba(255,255,255,0.1);
          color: \${cfg.secondaryColor};
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 8px;
        }
        .szfy-title {
          margin: 0 0 6px 0;
          font-size: clamp(17px, 2.4vw, 20px);
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -0.025em;
        }
        .szfy-sub {
          margin: 0 0 13px 0;
          font-size: 12.5px;
          color: \${cfg.subtextColor || cfg.textColor};
          opacity: 0.9;
          line-height: 1.45;
        }
        .szfy-form { display: flex; flex-direction: column; gap: 8px; }
        .szfy-input {
          width: 100%;
          height: 39px;
          border-radius: 9px;
          border: 1px solid rgba(255,255,255,0.16);
          background: rgba(255,255,255,0.06);
          color: \${cfg.textColor};
          padding: 0 12px;
          font-size: 13px;
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }
        .szfy-input::placeholder { color: rgba(255,255,255,0.45); }
        .szfy-input:focus {
          border-color: \${cfg.accentColor};
          box-shadow: 0 0 0 3px \${cfg.accentColor}33;
        }
        .szfy-btn {
          width: 100%;
          height: 39px;
          border: none;
          border-radius: 9px;
          background: \${cfg.accentColor};
          color: \${cfg.buttonTextColor || "#ffffff"};
          font-size: 13px;
          font-weight: 700;
          letter-spacing: -0.01em;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 20px -8px \${cfg.accentColor}99;
          transition: transform 0.15s ease, filter 0.15s ease;
        }
        .szfy-btn:hover:not(:disabled) { filter: brightness(1.08); transform: translateY(-1px); }
        .szfy-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .szfy-note { font-size: 10.5px; color: \${cfg.subtextColor || cfg.textColor}; opacity: 0.72; margin-top: 1px; line-height: 1.35; }
        .szfy-error { font-size: 11px; color: #fda4af; min-height: 12px; }
        .szfy-won { display: none; flex-direction: column; gap: 9px; }
        .szfy-won.show { display: flex; animation: szfyPopIn 0.24s ease; }
        .szfy-won-label {
          font-size: 13.5px;
          font-weight: 700;
          color: \${cfg.secondaryColor};
        }
        .szfy-code-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 8px 11px;
          border-radius: 9px;
          border: 1px dashed \${cfg.secondaryColor};
          background: rgba(255,255,255,0.05);
        }
        .szfy-code {
          font-family: ui-monospace, SFMono-Regular, monospace;
          font-size: 13.5px;
          font-weight: 800;
          letter-spacing: 0.08em;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .szfy-copy {
          border: none;
          border-radius: 7px;
          background: \${cfg.secondaryColor};
          color: \${cfg.copyTextColor || "#0f172a"};
          font-size: 11px;
          font-weight: 800;
          padding: 5px 10px;
          cursor: pointer;
          flex-shrink: 0;
          transition: filter 0.15s ease;
        }
        .szfy-copy:hover { filter: brightness(1.06); }
        @media (max-width: 640px) {
          .szfy-launcher-wrap {
            bottom: 12px;
            \${isLeft ? "left: 10px;" : "right: 10px;"}
          }
          .szfy-gift-stage {
            width: 102px;
            height: 94px;
          }
          .szfy-gift-left { left: 10px; bottom: 10px; width: 34px; height: 34px; }
          .szfy-gift-right { right: 10px; bottom: 10px; width: 34px; height: 34px; }
          .szfy-gift-center { width: 60px; height: 60px; margin-left: -30px; }
          .szfy-modal {
            grid-template-columns: 1fr;
            max-width: 332px;
            padding: 18px 16px 16px;
            gap: 12px;
            text-align: center;
          }
          .szfy-wheel-wrap {
            width: 164px;
            height: 164px;
          }
          .szfy-title { font-size: 17px; }
          .szfy-sub { font-size: 12px; margin-bottom: 10px; }
          .szfy-input, .szfy-btn { height: 37px; font-size: 12.5px; }
          .szfy-badge { margin-bottom: 6px; }
        }
        @media (max-height: 520px) {
          .szfy-modal {
            max-height: calc(100dvh - 20px);
            overflow-y: auto;
            padding: 14px 16px;
            gap: 14px;
          }
          .szfy-wheel-wrap {
            width: 142px;
            height: 142px;
          }
          .szfy-sub { margin-bottom: 8px; }
        }
      \`;

      const buildGiftSvg = function (idPrefix, cls, boxLight, boxMid, boxDark, ribLight, ribDark) {
        const gTop = idPrefix + "-top";
        const gLeft = idPrefix + "-left";
        const gRight = idPrefix + "-right";
        const gRib = idPrefix + "-rib";
        return (
          '<svg class="szfy-gift ' + cls + '" viewBox="0 0 80 80" aria-hidden="true">' +
          "<defs>" +
          '<linearGradient id="' + gTop + '" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="' + boxLight + '"/>' +
          '<stop offset="100%" stop-color="' + boxMid + '"/>' +
          "</linearGradient>" +
          '<linearGradient id="' + gLeft + '" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="' + boxMid + '"/>' +
          '<stop offset="100%" stop-color="' + boxDark + '"/>' +
          "</linearGradient>" +
          '<linearGradient id="' + gRight + '" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="' + boxDark + '"/>' +
          '<stop offset="100%" stop-color="#090d16"/>' +
          "</linearGradient>" +
          '<linearGradient id="' + gRib + '" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="' + ribLight + '"/>' +
          '<stop offset="100%" stop-color="' + ribDark + '"/>' +
          "</linearGradient>" +
          "</defs>" +
          // Box body - left lit face & right shaded face (3D isometric)
          '<polygon points="12,38 40,51 40,73 12,60" fill="url(#' + gLeft + ')" />' +
          '<polygon points="68,38 40,51 40,73 68,60" fill="url(#' + gRight + ')" opacity="0.92" />' +
          '<polygon points="68,38 40,51 40,73 68,60" fill="' + boxDark + '" opacity="0.48" />' +
          // Vertical ribbons on body
          '<polygon points="22,42.5 29,45.8 29,67.8 22,64.5" fill="url(#' + gRib + ')" />' +
          '<polygon points="51,45.8 58,42.5 58,64.5 51,67.8" fill="' + ribDark + '" />' +
          // Cast shadow under lid overhang
          '<polygon points="12,38 40,51 68,38 68,42 40,55 12,42" fill="rgba(2,6,23,0.34)" />' +
          // Lid top diamond & sides
          '<polygon points="9,30 40,44 40,52 9,38" fill="url(#' + gLeft + ')" />' +
          '<polygon points="71,30 40,44 40,52 71,38" fill="' + boxDark + '" />' +
          '<polygon points="40,17 71,30 40,44 9,30" fill="url(#' + gTop + ')" />' +
          // Lid top rim highlight
          '<polyline points="9,30 40,44 71,30" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.2" />' +
          // Cross ribbons on lid top & sides
          '<polygon points="21,25 28,22 59,35.5 52,38.8" fill="url(#' + gRib + ')" />' +
          '<polygon points="52,22 59,25 28,38.8 21,35.5" fill="url(#' + gRib + ')" />' +
          '<polygon points="21,35.5 28,38.8 28,46.8 21,43.5" fill="' + ribLight + '" />' +
          '<polygon points="52,38.8 59,35.5 59,43.5 52,46.8" fill="' + ribDark + '" />' +
          // Sculpted satin bow loops
          '<path d="M40 28 C30 14, 17 16, 20 25 C22 30, 33 30, 40 29 Z" fill="url(#' + gRib + ')" stroke="rgba(255,255,255,0.38)" stroke-width="0.9"/>' +
          '<path d="M40 28 C50 14, 63 16, 60 25 C58 30, 47 30, 40 29 Z" fill="url(#' + gRib + ')" stroke="rgba(255,255,255,0.3)" stroke-width="0.9"/>' +
          '<path d="M38 27 C31 19, 23 20, 24 24 C25 26, 33 27, 38 27 Z" fill="' + ribDark + '" opacity="0.45"/>' +
          '<path d="M42 27 C49 19, 57 20, 56 24 C55 26, 47 27, 42 27 Z" fill="' + ribDark + '" opacity="0.45"/>' +
          // Bow center knot with glossy highlight
          '<ellipse cx="40" cy="28" rx="5.5" ry="4.5" fill="' + ribLight + '" stroke="' + ribDark + '" stroke-width="0.8"/>' +
          '<ellipse cx="38.5" cy="26.5" rx="2" ry="1.1" fill="#ffffff" opacity="0.65"/>' +
          "</svg>"
        );
      };

      const launcherMarkup = cfg.showLauncher
        ? '<div class="szfy-launcher-wrap">' +
          '<button type="button" class="szfy-launcher" aria-label="' + esc(cfg.launcherText || "Win a Gift") + '" title="' + esc(cfg.launcherText || "Win a Gift") + '">' +
          '<span class="szfy-gift-stage">' +
          '<span class="szfy-gift-shadow"></span>' +
          buildGiftSvg("szfy-gl", "szfy-gift-left", "#475569", cfg.giftBoxColor || "#1e293b", "#0f172a", cfg.giftRibbonColor || "#fde68a", "#d97706") +
          buildGiftSvg("szfy-gr", "szfy-gift-right", "#a78bfa", cfg.accentColor, "#4c1d95", cfg.giftRibbonColor || "#fef08a", "#ca8a04") +
          buildGiftSvg("szfy-gc", "szfy-gift-center", "#fcd34d", cfg.secondaryColor, "#b45309", "#a78bfa", "#5b21b6") +
          "</span></button></div>"
        : "";

      const root = document.createElement("div");
      root.innerHTML = \`
        \${launcherMarkup}
        <div class="szfy-overlay" role="dialog" aria-modal="true">
          <div class="szfy-modal">
            <div class="szfy-pattern-layer" aria-hidden="true"></div>
            <button type="button" class="szfy-close" aria-label="Close" data-szfy-track="dismiss" data-szfy-label="modal_close">×</button>
            <div class="szfy-wheel-wrap">
              <svg class="szfy-pointer" viewBox="0 0 20 26" aria-hidden="true">
                <path d="M10 25L2 6C0.8 3.2 2.9 0 6 0H14C17.1 0 19.2 3.2 18 6L10 25Z" fill="\${cfg.secondaryColor}" stroke="#ffffff" stroke-width="1.5"/>
              </svg>
              <svg class="szfy-wheel-svg" viewBox="0 0 240 240">
                <circle cx="120" cy="120" r="117" fill="\${cfg.wheelRimColor || "#0b1220"}" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
                \${pegDotsMarkup}
                \${slicesMarkup}
                <circle cx="120" cy="120" r="22" fill="\${cfg.bgColor}" stroke="rgba(255,255,255,0.85)" stroke-width="2.5"/>
                <circle cx="120" cy="120" r="8" fill="\${cfg.secondaryColor}"/>
              </svg>
            </div>
            <div class="szfy-body">
              <span class="szfy-badge">\${esc(cfg.badgeText)}</span>
              <h3 class="szfy-title">\${esc(cfg.headline)}</h3>
              <p class="szfy-sub">\${esc(cfg.subtext)}</p>
              <form class="szfy-form">
                \${cfg.requireEmail ? '<input type="email" class="szfy-input" placeholder="' + esc(cfg.emailPlaceholder) + '" />' : ""}
                <button type="submit" class="szfy-btn">\${esc(cfg.spinButtonText)}</button>
                \${cfg.privacyNote ? '<div class="szfy-note">' + esc(cfg.privacyNote) + "</div>" : ""}
                <div class="szfy-error"></div>
              </form>
              <div class="szfy-won">
                <div class="szfy-won-label">\${esc(cfg.wonHeadline)} <span class="szfy-prize-name"></span></div>
                <div class="szfy-code-row">
                  <span class="szfy-code"></span>
                  <button type="button" class="szfy-copy" data-szfy-track="copy" data-szfy-label="coupon_code">Copy</button>
                </div>
                <a class="szfy-btn szfy-cta" href="\${esc(safeUrl(cfg.ctaUrl))}" data-szfy-track="click" data-szfy-label="cta_button" \${cfg.ctaNewTab ? 'target="_blank" rel="noopener noreferrer"' : ""}>\${esc(cfg.ctaText)}</a>
              </div>
              \${cfg.showLauncher ? '<button type="button" class="szfy-hide-launcher">Hide gift icon</button>' : ""}
            </div>
          </div>
        </div>
      \`;

      shadow.appendChild(styleEl);
      shadow.appendChild(root);

      const overlayEl = shadow.querySelector(".szfy-overlay");
      const launcherWrapEl = shadow.querySelector(".szfy-launcher-wrap");
      const hideLauncherEl = shadow.querySelector(".szfy-hide-launcher");
      const launcherEl = shadow.querySelector(".szfy-launcher");
      const closeEl = shadow.querySelector(".szfy-close");
      const formEl = shadow.querySelector(".szfy-form");
      const inputEl = shadow.querySelector(".szfy-input");
      const spinBtn = shadow.querySelector(".szfy-form .szfy-btn");
      const errEl = shadow.querySelector(".szfy-error");
      const wheelSvg = shadow.querySelector(".szfy-wheel-svg");
      const wonEl = shadow.querySelector(".szfy-won");
      const prizeNameEl = shadow.querySelector(".szfy-prize-name");
      const codeEl = shadow.querySelector(".szfy-code");
      const copyBtn = shadow.querySelector(".szfy-copy");
      const ctaEl = shadow.querySelector(".szfy-cta");

      const SPIN_STORE_KEY = "szfy_mystery_wheel_spin_v1";
      const EMAIL_STORE_KEY = "szfy_mystery_wheel_emails_v1";
      const DISMISS_STORE_KEY = "szfy_mystery_wheel_dismiss_v1";
      const LAUNCHER_HIDE_KEY = "szfy_mystery_wheel_launcher_hide_v1";

      const getCooldownMs = function (mode) {
        if (mode === "24h") return 24 * 60 * 60 * 1000;
        if (mode === "7d") return 7 * 24 * 60 * 60 * 1000;
        if (mode === "30d") return 30 * 24 * 60 * 60 * 1000;
        return 0;
      };

      const readStored = function (key, useSession) {
        try {
          const store = useSession ? window.sessionStorage : window.localStorage;
          const raw = store.getItem(key);
          return raw ? JSON.parse(raw) : null;
        } catch {
          return null;
        }
      };

      const writeStored = function (key, value, useSession) {
        try {
          const store = useSession ? window.sessionStorage : window.localStorage;
          store.setItem(key, JSON.stringify(value));
        } catch {}
      };

      const getActiveSpinState = function () {
        const mode = String(cfg.spinCooldown || "never");
        if (mode === "0") return null;
        const useSession = mode === "session";
        const saved = readStored(SPIN_STORE_KEY, useSession);
        if (!saved || !saved.prize) return null;
        if (saved.expiresAt && Date.now() > saved.expiresAt) {
          try {
            (useSession ? window.sessionStorage : window.localStorage).removeItem(SPIN_STORE_KEY);
          } catch {}
          return null;
        }
        return saved;
      };

      const saveSpinState = function (prizeObj) {
        const mode = String(cfg.spinCooldown || "never");
        if (mode === "0") return;
        const useSession = mode === "session";
        const ms = getCooldownMs(mode);
        writeStored(
          SPIN_STORE_KEY,
          {
            prize: prizeObj,
            spunAt: Date.now(),
            expiresAt: mode === "never" || useSession ? 0 : Date.now() + ms,
          },
          useSession
        );
      };

      const isEmailUsed = function (email) {
        if (!cfg.limitByEmail || !email) return false;
        const list = readStored(EMAIL_STORE_KEY, false);
        return Array.isArray(list) && list.indexOf(email.toLowerCase()) !== -1;
      };

      const markEmailUsed = function (email) {
        if (!cfg.limitByEmail || !email) return;
        const normalized = email.toLowerCase();
        const list = readStored(EMAIL_STORE_KEY, false);
        const next = Array.isArray(list) ? list : [];
        if (next.indexOf(normalized) === -1) {
          next.push(normalized);
          writeStored(EMAIL_STORE_KEY, next.slice(-50), false);
        }
      };

      const isDismissed = function () {
        const mode = String(cfg.dismissCooldown || "24h");
        if (mode === "0") return false;
        const useSession = mode === "session";
        const saved = readStored(DISMISS_STORE_KEY, useSession);
        if (!saved) return false;
        if (saved.expiresAt && Date.now() > saved.expiresAt) {
          try {
            (useSession ? window.sessionStorage : window.localStorage).removeItem(DISMISS_STORE_KEY);
          } catch {}
          return false;
        }
        return true;
      };

      const saveDismissState = function (key) {
        const storeKey = key || DISMISS_STORE_KEY;
        const mode = String(cfg.dismissCooldown || "24h");
        if (mode === "0") return;
        const useSession = mode === "session";
        const ms = getCooldownMs(mode);
        writeStored(
          storeKey,
          {
            dismissedAt: Date.now(),
            expiresAt: mode === "never" || useSession ? 0 : Date.now() + ms,
          },
          useSession
        );
      };

      const isLauncherHidden = function () {
        const mode = String(cfg.dismissCooldown || "24h");
        if (mode === "0") return false;
        const useSession = mode === "session";
        const saved = readStored(LAUNCHER_HIDE_KEY, useSession);
        if (!saved) return false;
        if (saved.expiresAt && Date.now() > saved.expiresAt) {
          try {
            (useSession ? window.sessionStorage : window.localStorage).removeItem(LAUNCHER_HIDE_KEY);
          } catch {}
          return false;
        }
        return true;
      };

      let spinning = false;
      let spun = false;
      let currentDeg = 0;
      let delayTimer = null;
      let spinTimer = null;

      const showWonState = function (prizeObj) {
        spun = true;
        formEl.style.display = "none";
        prizeNameEl.textContent = prizeObj.label;
        codeEl.textContent = prizeObj.code;
        wonEl.classList.add("show");
      };

      // Restore previous win so a returning visitor sees their code instead of spinning again
      const priorSpin = getActiveSpinState();
      if (priorSpin && priorSpin.prize) {
        showWonState(priorSpin.prize);
      }

      if (launcherWrapEl && isLauncherHidden()) {
        launcherWrapEl.style.display = "none";
      }

      const openModal = function () {
        if (!overlayEl.classList.contains("open")) {
          overlayEl.classList.add("open");
          track("open");
        }
      };

      const closeModal = function (dismissed) {
        overlayEl.classList.remove("open");
        if (dismissed) {
          saveDismissState();
          if (window.SeazonifyController && typeof window.SeazonifyController.dismissComboEffect === "function") {
            window.SeazonifyController.dismissComboEffect(cfg.dismissCooldown);
          }
        }
      };

      const onKeyDown = function (e) {
        if (e.key === "Escape" && overlayEl.classList.contains("open")) {
          closeModal(true);
        }
      };
      document.addEventListener("keydown", onKeyDown);

      if (launcherEl) launcherEl.onclick = openModal;
      if (hideLauncherEl) {
        hideLauncherEl.onclick = function () {
          if (launcherWrapEl) launcherWrapEl.style.display = "none";
          saveDismissState(LAUNCHER_HIDE_KEY);
          track("launcher_dismiss");
          closeModal(true);
        };
      }
      if (closeEl) closeEl.onclick = function () { closeModal(true); };
      overlayEl.onclick = function (e) { if (e.target === overlayEl) closeModal(true); };

      formEl.onsubmit = function (e) {
        e.preventDefault();
        if (spinning || spun) return;
        const email = inputEl ? String(inputEl.value || "").trim().toLowerCase() : "";
        if (cfg.requireEmail && (!email || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email))) {
          errEl.textContent = "Please enter a valid email address.";
          return;
        }
        if (email && isEmailUsed(email)) {
          errEl.textContent = "This email has already claimed a spin.";
          return;
        }
        errEl.textContent = "";
        spinning = true;
        spinBtn.disabled = true;
        if (email) track("lead", { label: "email_entered" });

        const winIdx = Math.floor(Math.random() * prizes.length);
        const prizeObj = prizes[winIdx];
        if (email) {
          markEmailUsed(email);
          submitLead(email, prizeObj);
        }
        saveSpinState(prizeObj);
        const sliceCenter = winIdx * sliceAngle + sliceAngle / 2;
        const targetOffset = 360 - sliceCenter;
        currentDeg = (currentDeg - (currentDeg % 360)) + 360 * 5 + targetOffset;
        wheelSvg.style.transform = "rotate(" + currentDeg + "deg)";
        track("spin", { prize: prizeObj.label });

        spinTimer = setTimeout(function () {
          spinning = false;
          showWonState(prizeObj);
        }, 4150);
      };

      if (copyBtn) {
        copyBtn.onclick = function () {
          const code = codeEl.textContent || "";
          if (navigator.clipboard) navigator.clipboard.writeText(code).catch(function () {});
          copyBtn.textContent = "Copied!";
          track("copy", { code: code });
          setTimeout(function () { copyBtn.textContent = "Copy"; }, 1800);
        };
      }

      if (ctaEl) {
        ctaEl.onclick = function () {
          track("cta_click", { url: cfg.ctaUrl });
        };
      }

      const onMouseLeave = function (e) {
        if (e.clientY <= 0 && !spun && !isDismissed()) openModal();
      };

      if (cfg.triggerMode === "delay") {
        if (!spun && !isDismissed()) {
          delayTimer = setTimeout(openModal, Math.max(0, Number(cfg.delaySeconds || 1)) * 1000);
        }
      } else if (cfg.triggerMode === "exit") {
        document.addEventListener("mouseleave", onMouseLeave);
      }

      window.szfyComboCleanup = function () {
        if (delayTimer) clearTimeout(delayTimer);
        if (spinTimer) clearTimeout(spinTimer);
        document.removeEventListener("mouseleave", onMouseLeave);
        document.removeEventListener("keydown", onKeyDown);
        if (host && host.parentNode) host.parentNode.removeChild(host);
      };
    })();
  `,
};

if (typeof window !== "undefined" && window.SeazonifyController && typeof window.SeazonifyController.injectComboEffect === "function") {
  window.SeazonifyController.injectComboEffect(seasonalMysteryWheelEffect);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = seasonalMysteryWheelEffect;
}
