import { Color } from "cints-core";

function colorToRgb(color: Color): [number, number, number] {
    if (typeof color === "string") {
      // Named colors
      const namedColors: Record<string, [number, number, number]> = {
        black: [0, 0, 0],
        white: [255, 255, 255],
        red: [255, 0, 0],
        green: [0, 128, 0],
        blue: [0, 0, 255],
        yellow: [255, 255, 0],
        cyan: [0, 255, 255],
        magenta: [255, 0, 255],
        gray: [128, 128, 128],
        grey: [128, 128, 128],
        orange: [255, 165, 0],
        pink: [255, 192, 203],
        purple: [128, 0, 128],
        brown: [165, 42, 42],
        lime: [0, 255, 0],
        olive: [128, 128, 0],
        navy: [0, 0, 128],
        teal: [0, 128, 128],
        maroon: [128, 0, 0],
        silver: [192, 192, 192],
        gold: [255, 215, 0],
        indigo: [75, 0, 130],
        violet: [238, 130, 238],
      };
      if (Object.keys(namedColors).includes(color)) return namedColors[color];
      
      // Hex colors
      if (color.startsWith("#")) {
        let hex = color.slice(1);
        if (hex.length === 3) hex = hex.split("").map(c => c + c).join("");
        const r = parseInt(hex.slice(0, 2), 16);
        const g = parseInt(hex.slice(2, 4), 16);
        const b = parseInt(hex.slice(4, 6), 16);
        return [r, g, b];
      }
  
      // rgb(r,g,b)
      const rgbMatch = color.match(/rgb\((\d+),(\d+),(\d+)\)/);
      if (rgbMatch) {
        return [Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3])];
      }
  
      // rgba(r,g,b,a)
      const rgbaMatch = color.match(/rgba\((\d+),(\d+),(\d+),([0-9.]+)\)/);
      if (rgbaMatch) {
        return [Number(rgbaMatch[1]), Number(rgbaMatch[2]), Number(rgbaMatch[3])];
      }
    }
  
    // fallback to black
    return [0, 0, 0];
  }
  
  // Determine if color is light or dark
  function isLightColor(rgb: [number, number, number]): boolean {
    const [r, g, b] = rgb;
    // Perceived luminance formula
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5;
  }
  
  // Main function: given background, return good foreground
  export function getForegroundColor(bg: Color): string {
    const rgb = colorToRgb(bg);
    return isLightColor(rgb) ? "#222222" : "#ffffff";
  }