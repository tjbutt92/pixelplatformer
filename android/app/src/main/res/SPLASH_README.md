# Pixel Platformer - Android Splash Screen Guide

This document provides instructions for creating and configuring splash screen assets for the Pixel Platformer Android app.

## Requirements

The splash screen must:
- Match the game's pixel art visual style
- Display during app initialization (2 seconds)
- Be provided in all required Android density sizes for both portrait and landscape orientations

**Validates: Requirements 8.3, 8.7, 9.4**

---

## Current Configuration

The splash screen is configured in `capacitor.config.ts`:

```typescript
plugins: {
  SplashScreen: {
    launchShowDuration: 2000,    // Display for 2 seconds
    launchAutoHide: true,        // Auto-hide when app is ready
    backgroundColor: '#222222',  // Dark gray background matching game theme
    androidScaleType: 'CENTER_CROP',  // Scale to fill screen
    showSpinner: false,          // No loading spinner
  },
}
```

---

## Required Splash Screen Sizes

### Portrait Orientation (Primary)

| Directory | Size (px) | Density |
|-----------|-----------|---------|
| `drawable-port-mdpi/` | 320×480 | 1x |
| `drawable-port-hdpi/` | 480×800 | 1.5x |
| `drawable-port-xhdpi/` | 720×1280 | 2x |
| `drawable-port-xxhdpi/` | 1080×1920 | 3x |
| `drawable-port-xxxhdpi/` | 1440×2560 | 4x |

### Landscape Orientation

| Directory | Size (px) | Density |
|-----------|-----------|---------|
| `drawable-land-mdpi/` | 480×320 | 1x |
| `drawable-land-hdpi/` | 800×480 | 1.5x |
| `drawable-land-xhdpi/` | 1280×720 | 2x |
| `drawable-land-xxhdpi/` | 1920×1080 | 3x |
| `drawable-land-xxxhdpi/` | 2560×1440 | 4x |

---

## Design Guidelines

1. **Use pixel art graphics** - Maintain crisp, blocky pixels
2. **Use nearest-neighbor scaling** - Never use bilinear interpolation
3. **Keep it simple** - The splash screen is only visible for 2 seconds
4. **Center the main artwork** - Account for different screen aspect ratios
5. **Background color**: `#222222` (dark gray) - matches the configured backgroundColor

---

## How to Replace Placeholder Images

1. Create your splash screen artwork at the highest resolution (1440×2560 px for portrait)
2. Scale down using nearest-neighbor interpolation to preserve pixel art
3. Export as PNG files named `splash.png`
4. Copy to each directory, replacing the existing placeholder files
5. Run `npx cap sync android` to sync changes

---

## Verification Checklist

- [ ] All portrait directories contain `splash.png` at correct dimensions
- [ ] All landscape directories contain `splash.png` at correct dimensions
- [ ] Pixel art style is preserved (no blurring)
- [ ] Splash screen displays correctly on various device sizes
- [ ] Splash screen displays for approximately 2 seconds
