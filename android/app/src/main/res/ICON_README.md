# Pixel Platformer - Android Launcher Icon Guide

This document provides instructions for generating launcher icons for the Pixel Platformer Android app.

## Requirements

The app requires launcher icons that:
- Match the game's pixel art visual style
- Are provided in all required Android density sizes
- Include adaptive icon layers for Android 8.0+ (API 26+)

**Validates: Requirements 8.1, 8.2**

---

## Required Icon Sizes

Android requires launcher icons in multiple sizes to support different screen densities:

| Directory | Size (px) | Density | DPI |
|-----------|-----------|---------|-----|
| `mipmap-mdpi/` | 48×48 | 1x (baseline) | ~160 |
| `mipmap-hdpi/` | 72×72 | 1.5x | ~240 |
| `mipmap-xhdpi/` | 96×96 | 2x | ~320 |
| `mipmap-xxhdpi/` | 144×144 | 3x | ~480 |
| `mipmap-xxxhdpi/` | 192×192 | 4x | ~640 |

### Files to Generate

For each density directory, you need to create:

1. **`ic_launcher.png`** - Standard launcher icon
2. **`ic_launcher_round.png`** - Round launcher icon (for devices that use circular icons)
3. **`ic_launcher_foreground.png`** - Foreground layer for adaptive icons (108×108dp, see below)

---

## Adaptive Icons (Android 8.0+)

Android 8.0 (API 26) introduced adaptive icons, which consist of two layers:
- **Foreground layer**: Contains the icon artwork
- **Background layer**: A solid color or pattern behind the foreground

### Adaptive Icon Specifications

| Layer | Size | Safe Zone |
|-------|------|-----------|
| Full canvas | 108×108 dp | - |
| Safe zone (visible area) | 66×66 dp | Center of canvas |
| Masked area | 72×72 dp | Varies by device |

**Important**: The foreground artwork should be centered within the 66×66 dp safe zone to ensure it's visible on all device shapes (circle, squircle, rounded square, etc.).

### Current Adaptive Icon Configuration

The adaptive icon XML files are already configured in:
- `mipmap-anydpi-v26/ic_launcher.xml`
- `mipmap-anydpi-v26/ic_launcher_round.xml`

These reference:
- **Background**: `@color/ic_launcher_background` (defined in `values/ic_launcher_background.xml`)
- **Foreground**: `@mipmap/ic_launcher_foreground`

### Foreground Layer Sizes

| Directory | Foreground Size (px) |
|-----------|---------------------|
| `mipmap-mdpi/` | 108×108 |
| `mipmap-hdpi/` | 162×162 |
| `mipmap-xhdpi/` | 216×216 |
| `mipmap-xxhdpi/` | 324×324 |
| `mipmap-xxxhdpi/` | 432×432 |

---

## How to Generate Icons

### Option 1: Android Studio Image Asset Studio (Recommended)

1. Open the project in Android Studio
2. Right-click on `app/src/main/res` → **New** → **Image Asset**
3. Select **Launcher Icons (Adaptive and Legacy)**
4. Configure the icon:
   - **Foreground Layer**: Select your source image (512×512 px recommended)
   - **Background Layer**: Choose a solid color matching the game's theme
   - **Scaling**: Adjust to fit within the safe zone
5. Click **Next** and then **Finish**

Android Studio will automatically generate all required sizes and formats.

### Option 2: Android Asset Studio (Online Tool)

Use the free online tool: https://romannurik.github.io/AndroidAssetStudio/icons-launcher.html

1. Upload your source icon (512×512 px PNG recommended)
2. Configure padding and background color
3. Download the generated ZIP file
4. Extract and copy files to the appropriate `mipmap-*` directories

### Option 3: Manual Creation

If creating icons manually:

1. **Create source artwork** at 512×512 px (or larger) in pixel art style
2. **Export at each required size** using nearest-neighbor scaling to preserve pixel art crispness
3. **Create foreground layers** at 108dp base size with artwork centered in 66dp safe zone
4. **Place files** in the corresponding `mipmap-*` directories

---

## Design Guidelines for Pixel Platformer

To match the game's visual style:

### Color Palette
- Use colors from the game's existing palette
- Consider the player character or a recognizable game element as the icon subject
- Background color should complement the foreground artwork

### Pixel Art Style
- Maintain crisp pixel edges (use nearest-neighbor scaling, not bilinear)
- Keep the design simple and recognizable at small sizes
- Avoid anti-aliasing that would blur pixel edges

### Suggested Icon Concepts
- Player character sprite
- Pixel/health pickup item
- Game logo or stylized "PP" text
- Platform with character silhouette

---

## Updating the Background Color

To change the adaptive icon background color:

1. Edit `values/ic_launcher_background.xml`:
   ```xml
   <?xml version="1.0" encoding="utf-8"?>
   <resources>
       <color name="ic_launcher_background">#YOUR_HEX_COLOR</color>
   </resources>
   ```

2. Or replace `drawable/ic_launcher_background.xml` with a custom vector or image

---

## Verification Checklist

After generating icons, verify:

- [ ] All 5 density directories contain `ic_launcher.png`
- [ ] All 5 density directories contain `ic_launcher_round.png`
- [ ] All 5 density directories contain `ic_launcher_foreground.png`
- [ ] Icons display correctly on Android 7.x devices (legacy icons)
- [ ] Icons display correctly on Android 8.0+ devices (adaptive icons)
- [ ] Pixel art style is preserved (no blurring)
- [ ] Icon is recognizable at 48×48 px size

---

## Current File Structure

```
android/app/src/main/res/
├── drawable/
│   └── ic_launcher_background.xml    # Vector background for adaptive icon
├── mipmap-anydpi-v26/
│   ├── ic_launcher.xml               # Adaptive icon definition
│   └── ic_launcher_round.xml         # Round adaptive icon definition
├── mipmap-mdpi/
│   ├── ic_launcher.png               # 48×48 px
│   ├── ic_launcher_round.png         # 48×48 px
│   └── ic_launcher_foreground.png    # 108×108 px
├── mipmap-hdpi/
│   ├── ic_launcher.png               # 72×72 px
│   ├── ic_launcher_round.png         # 72×72 px
│   └── ic_launcher_foreground.png    # 162×162 px
├── mipmap-xhdpi/
│   ├── ic_launcher.png               # 96×96 px
│   ├── ic_launcher_round.png         # 96×96 px
│   └── ic_launcher_foreground.png    # 216×216 px
├── mipmap-xxhdpi/
│   ├── ic_launcher.png               # 144×144 px
│   ├── ic_launcher_round.png         # 144×144 px
│   └── ic_launcher_foreground.png    # 324×324 px
├── mipmap-xxxhdpi/
│   ├── ic_launcher.png               # 192×192 px
│   ├── ic_launcher_round.png         # 192×192 px
│   └── ic_launcher_foreground.png    # 432×432 px
└── values/
    └── ic_launcher_background.xml    # Background color definition
```

---

## Additional Resources

- [Android Adaptive Icons Documentation](https://developer.android.com/develop/ui/views/launch/icon_design_adaptive)
- [Material Design Icon Guidelines](https://m3.material.io/styles/icons/overview)
- [Android Asset Studio](https://romannurik.github.io/AndroidAssetStudio/)
- [Figma Android Icon Template](https://www.figma.com/community/file/857303226040719059)
