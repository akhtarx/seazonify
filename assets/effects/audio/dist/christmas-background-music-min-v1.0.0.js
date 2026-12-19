const christmasBackgroundEffect = {
name: "Christmas Background Music",
description: "Cozy, subtle Christmas background music crafted for effortless festive browsing without distraction.",
type: "audio",
author: "Md Mim Akhtar",
icon: "🎶",
thumbnail: "https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/effects/audio/thumbnails/christmas-background-music.webp",
url: "https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/effects/audio/assets/mp3/asset-1797688838011.mp3",
version: "1.0.0",
license: "https://seazonify.com/license",
created: "2026-12-19",
category: "celebration",
tags: ["christmas", "holiday", "background", "cozy", "ambient", "festive", "winter"],
loop: true,
volume: 0.40
};
if (typeof window !== 'undefined' && window.SeazonifyController && typeof window.SeazonifyController.injectAudioEffect === 'function') {
window.SeazonifyController.injectAudioEffect(christmasBackgroundEffect);
}
if (typeof module !== 'undefined' && module.exports) {
module.exports = christmasBackgroundEffect;
}