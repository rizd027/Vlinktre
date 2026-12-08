/**
 * Color utility functions for VLinktree Detailed Color Picker
 */

// HEX to RGB
export const hexToRgb = (hex) => {
    let r = 0, g = 0, b = 0;
    const h = hex.replace('#', '');
    if (h.length === 3) {
        r = parseInt(h[0] + h[0], 16);
        g = parseInt(h[1] + h[1], 16);
        b = parseInt(h[2] + h[2], 16);
    } else if (h.length === 6) {
        r = parseInt(h.substring(0, 2), 16);
        g = parseInt(h.substring(2, 4), 16);
        b = parseInt(h.substring(4, 6), 16);
    }
    return { r, g, b };
};

// RGB to HEX
export const rgbToHex = (r, g, b) => {
    const toHex = (n) => {
        const h = Math.max(0, Math.min(255, n)).toString(16);
        return h.length === 1 ? '0' + h : h;
    };
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
};

// RGB to HSV (Hue, Saturation, Value)
export const rgbToHsv = (r, g, b) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, v = max;
    const d = max - min;
    s = max === 0 ? 0 : d / max;

    if (max === min) {
        h = 0; // achromatic
    } else {
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
            default: break;
        }
        h /= 6;
    }
    return { h: h * 360, s: s * 100, v: v * 100 };
};

// HSV to RGB
export const hsvToRgb = (h, s, v) => {
    h /= 360; s /= 100; v /= 100;
    let r, g, b;
    const i = Math.floor(h * 6);
    const f = h * 6 - i;
    const p = v * (1 - s);
    const q = v * (1 - f * s);
    const t = v * (1 - (1 - f) * s);

    switch (i % 6) {
        case 0: r = v, g = t, b = p; break;
        case 1: r = q, g = v, b = p; break;
        case 2: r = p, g = v, b = t; break;
        case 3: r = p, g = q, b = v; break;
        case 4: r = t, g = p, b = v; break;
        case 5: r = v, g = p, b = q; break;
        default: break;
    }
    return {
        r: Math.round(r * 255),
        g: Math.round(g * 255),
        b: Math.round(b * 255)
    };
};

export const isValidHex = (hex) => {
    return /^#([A-Fa-f0-9]{3}){1,2}$/.test(hex);
};

// WCAG relative luminance (0 = black, 1 = white)
export const getRelativeLuminance = (color) => {
    if (!color || typeof color !== 'string') return 0;
    const hexMatch = color.match(/#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})\b/);
    if (!hexMatch) return 0;
    const { r, g, b } = hexToRgb(hexMatch[0]);
    const [rs, gs, bs] = [r, g, b].map((c) => {
        const s = c / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
};

export const isLightColor = (color, threshold = 0.42) => {
    if (!color || typeof color !== 'string') return false;
    const hexMatches = color.match(/#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})\b/g);
    if (!hexMatches || hexMatches.length === 0) return false;
    const avgLuminance =
        hexMatches.reduce((sum, h) => sum + getRelativeLuminance(h), 0) / hexMatches.length;
    return avgLuminance > threshold;
};

export const getContrastTextColor = (bgColor, lightColor = '#ffffff', darkColor = '#0f172a') => {
    return isLightColor(bgColor) ? darkColor : lightColor;
};

export const isThemeLight = (theme) => {
    if (!theme) return false;
    const style = theme.wallpaperStyle || 'fill';
    if (style === 'fill') return isLightColor(theme.bg);
    if (style === 'gradient') {
        const lum1 = getRelativeLuminance(theme.gradientColor1 || '#FF512F');
        const lum2 = getRelativeLuminance(theme.gradientColor2 || '#DD2476');
        return (lum1 + lum2) / 2 > 0.42;
    }
    if (style === 'blur') return isLightColor(theme.blurColor);
    if (style === 'pattern') return isLightColor(theme.patternBackgroundColor);
    return isLightColor(theme.bg);
};
