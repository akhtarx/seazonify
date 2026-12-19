// Christmas Inspiration Effect for Seazonify Controller
// Compatible with SeazonifyController.injectAudioEffect()
// Usage: SeazonifyController.injectAudioEffect(christmasInspirationEffect);

const christmasInspirationEffect = {
    name: "Christmas Inspiration",
    description: "Warm, uplifting holiday music with gentle bells and strings to inspire a joyful Christmas atmosphere.",
    type: "audio",
    author: "Md Mim Akhtar",
    icon: "🎄",
    thumbnail: "https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/effects/audio/thumbnails/christmas-inspiration.webp",
    url: "https://cdn.jsdelivr.net/gh/akhtarx/seazonify@main/assets/effects/audio/assets/mp3/asset-1797688749056.mp3",
    version: "1.0.0",
    license: "https://seazonify.com/license",
    created: "2026-12-19",
    category: "celebration",
    tags: ["christmas", "holiday", "inspiration", "festive", "bells", "warm", "winter"],
    loop: true,
    volume: 0.45
};

// Auto-inject if SeazonifyController is available
if (typeof window !== 'undefined' && window.SeazonifyController && typeof window.SeazonifyController.injectAudioEffect === 'function') {
    window.SeazonifyController.injectAudioEffect(christmasInspirationEffect);
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = christmasInspirationEffect;
}
