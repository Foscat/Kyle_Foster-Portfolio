/**
 * @file renderedIconContrast.ts
 * @description Measures visible SVG artwork against the pixels actually painted behind it.
 * @module playwright/utils/renderedIconContrast
 */
import type { Locator, Page } from "@playwright/test";

/**
 * Samples each icon's rendered pixels before and after temporarily hiding its
 * artwork. This includes gradients, translucent layers, and interaction paint.
 * @param page - Active browser page at a stable viewport and interaction state.
 * @param icons - Visible custom-element artwork within the viewport.
 * @returns Contrast measurements, artwork dimensions, and loaded-SVG evidence.
 */
export async function measureRenderedIcons(page: Page, icons: Locator) {
  const targets = await icons.evaluateAll((elements) =>
    elements.map((element) => {
      const rect = element.getBoundingClientRect();
      const owner = element.closest("button, a, [role=button], [role=tab], summary");
      const artwork = element.shadowRoot?.querySelector("svg");
      const artworkRect = artwork?.getBoundingClientRect();
      return {
        name: element.getAttribute("name"),
        label: owner?.getAttribute("aria-label") || owner?.textContent?.trim() || "",
        loaded: Boolean(artwork),
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
        artworkWidth: artworkRect?.width ?? 0,
        artworkHeight: artworkRect?.height ?? 0,
      };
    })
  );
  const visible = await page.screenshot({ scale: "css", animations: "disabled" });
  const previous = await icons.evaluateAll((elements) =>
    elements.map((element) => {
      const style = (element as HTMLElement).style;
      const previous = {
        value: style.getPropertyValue("opacity"),
        priority: style.getPropertyPriority("opacity"),
      };
      style.setProperty("opacity", "0", "important");
      return previous;
    })
  );
  let backing: Buffer;
  try {
    backing = await page.screenshot({ scale: "css", animations: "disabled" });
  } finally {
    await icons.evaluateAll((elements, previous) => {
      elements.forEach((element, index) => {
        const style = (element as HTMLElement).style;
        const saved = previous[index];
        if (saved.value) style.setProperty("opacity", saved.value, saved.priority);
        else style.removeProperty("opacity");
      });
    }, previous);
  }

  return page.evaluate(
    async ({ visible, backing, targets }) => {
      /**
       * Decode a browser screenshot into RGBA pixels.
       * @param encoded - Base64 PNG.
       * @returns The screenshot's raster data.
       */
      async function decode(encoded: string) {
        const bytes = Uint8Array.from(atob(encoded), (character) => character.charCodeAt(0));
        const bitmap = await createImageBitmap(new Blob([bytes], { type: "image/png" }));
        const canvas = document.createElement("canvas");
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        const context = canvas.getContext("2d", { willReadFrequently: true })!;
        context.drawImage(bitmap, 0, 0);
        bitmap.close();
        return context.getImageData(0, 0, canvas.width, canvas.height);
      }
      const [painted, background] = await Promise.all([decode(visible), decode(backing)]);
      const luminance = (data: Uint8ClampedArray, offset: number) =>
        [0.2126, 0.7152, 0.0722].reduce((total, weight, index) => {
          const channel = data[offset + index] / 255;
          const linear = channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
          return total + weight * linear;
        }, 0);

      return targets.map((target) => {
        let peakContrast = 1;
        let inkPixels = 0;
        let legiblePixels = 0;
        const endX = Math.min(painted.width, Math.ceil(target.x + target.width));
        const endY = Math.min(painted.height, Math.ceil(target.y + target.height));
        for (let y = Math.max(0, Math.floor(target.y)); y < endY; y++) {
          for (let x = Math.max(0, Math.floor(target.x)); x < endX; x++) {
            const offset = (y * painted.width + x) * 4;
            const difference = Math.max(
              ...[0, 1, 2].map((index) =>
                Math.abs(painted.data[offset + index] - background.data[offset + index])
              )
            );
            if (difference < 8) continue;
            inkPixels++;
            const foreground = luminance(painted.data, offset);
            const underneath = luminance(background.data, offset);
            const ratio =
              (Math.max(foreground, underneath) + 0.05) / (Math.min(foreground, underneath) + 0.05);
            peakContrast = Math.max(peakContrast, ratio);
            if (ratio >= 3) legiblePixels++;
          }
        }
        return { ...target, peakContrast, inkPixels, legiblePixels };
      });
    },
    { visible: visible.toString("base64"), backing: backing.toString("base64"), targets }
  );
}
