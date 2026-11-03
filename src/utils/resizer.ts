import type { OutputFormat, ResizeOptions } from '../types';

/**
 * Loads an image File or Blob into an HTMLImageElement
 */
export function loadImage(fileOrBlob: File | Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(fileOrBlob);
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(new Error(`Error al cargar la imagen: ${err}`));
    };
    img.src = url;
  });
}

/**
 * High-quality progressive step-down downscaling
 * Avoids browser aliasing / blurry text when reducing high-res images
 */
function progressiveDownsample(
  source: HTMLImageElement | HTMLCanvasElement,
  targetWidth: number,
  targetHeight: number
): HTMLCanvasElement {
  let curWidth = source instanceof HTMLImageElement ? source.naturalWidth : source.width;
  let curHeight = source instanceof HTMLImageElement ? source.naturalHeight : source.height;

  if (curWidth <= targetWidth * 2 && curHeight <= targetHeight * 2) {
    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(source, 0, 0, targetWidth, targetHeight);
    }
    return canvas;
  }

  let intermediateCanvas = document.createElement('canvas');
  intermediateCanvas.width = curWidth;
  intermediateCanvas.height = curHeight;
  let ctx = intermediateCanvas.getContext('2d');
  if (ctx) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(source, 0, 0, curWidth, curHeight);
  }

  while (curWidth * 0.5 >= targetWidth && curHeight * 0.5 >= targetHeight) {
    curWidth = Math.floor(curWidth * 0.5);
    curHeight = Math.floor(curHeight * 0.5);

    const nextCanvas = document.createElement('canvas');
    nextCanvas.width = curWidth;
    nextCanvas.height = curHeight;
    const nextCtx = nextCanvas.getContext('2d');
    if (nextCtx) {
      nextCtx.imageSmoothingEnabled = true;
      nextCtx.imageSmoothingQuality = 'high';
      nextCtx.drawImage(intermediateCanvas, 0, 0, curWidth, curHeight);
    }
    intermediateCanvas = nextCanvas;
  }

  const finalCanvas = document.createElement('canvas');
  finalCanvas.width = targetWidth;
  finalCanvas.height = targetHeight;
  const finalCtx = finalCanvas.getContext('2d');
  if (finalCtx) {
    finalCtx.imageSmoothingEnabled = true;
    finalCtx.imageSmoothingQuality = 'high';
    finalCtx.drawImage(intermediateCanvas, 0, 0, targetWidth, targetHeight);
  }

  return finalCanvas;
}

/**
 * Applies a gentle unsharp mask to enhance small texts and edges
 */
function applySharpen(ctx: CanvasRenderingContext2D, width: number, height: number, amount: number = 0.22) {
  try {
    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;
    const copy = new Uint8ClampedArray(data);

    const w = width;
    const h = height;

    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = (y * w + x) * 4;

        for (let c = 0; c < 3; c++) {
          const val = copy[idx + c];
          const top = copy[((y - 1) * w + x) * 4 + c];
          const btm = copy[((y + 1) * w + x) * 4 + c];
          const left = copy[(y * w + (x - 1)) * 4 + c];
          const right = copy[(y * w + (x + 1)) * 4 + c];

          const sharpened = val * 5 - (top + btm + left + right);
          data[idx + c] = Math.min(255, Math.max(0, val + (sharpened - val) * amount));
        }
      }
    }
    ctx.putImageData(imgData, 0, 0);
  } catch (e) {
    console.warn('Filtro de nitidez no aplicable:', e);
  }
}

/**
 * Generates an oriented/flipped canvas from source
 */
function getTransformedSource(
  img: HTMLImageElement,
  rotation: 0 | 90 | 180 | 270,
  flipH: boolean,
  flipV: boolean
): HTMLCanvasElement {
  const isSideways = rotation === 90 || rotation === 270;
  const srcW = img.naturalWidth || img.width;
  const srcH = img.naturalHeight || img.height;
  const outW = isSideways ? srcH : srcW;
  const outH = isSideways ? srcW : srcH;

  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  ctx.save();
  ctx.translate(outW / 2, outH / 2);
  if (rotation !== 0) {
    ctx.rotate((rotation * Math.PI) / 180);
  }
  ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
  ctx.drawImage(img, -srcW / 2, -srcH / 2);
  ctx.restore();

  return canvas;
}

/**
 * Builds a valid binary .ICO file from an image/png blob
 */
async function createIcoBlob(pngBlob: Blob, width: number, height: number): Promise<Blob> {
  const pngBuffer = await pngBlob.arrayBuffer();
  const pngBytes = new Uint8Array(pngBuffer);

  const header = new Uint8Array(6);
  header[0] = 0; header[1] = 0;
  header[2] = 1; header[3] = 0;
  header[4] = 1; header[5] = 0;

  const entry = new Uint8Array(16);
  entry[0] = width >= 256 ? 0 : width;
  entry[1] = height >= 256 ? 0 : height;
  entry[2] = 0;
  entry[3] = 0;
  entry[4] = 1; entry[5] = 0;
  entry[6] = 32; entry[7] = 0;

  const size = pngBytes.length;
  entry[8] = size & 0xff;
  entry[9] = (size >> 8) & 0xff;
  entry[10] = (size >> 16) & 0xff;
  entry[11] = (size >> 24) & 0xff;

  const offset = 6 + 16;
  entry[12] = offset & 0xff;
  entry[13] = (offset >> 8) & 0xff;
  entry[14] = (offset >> 16) & 0xff;
  entry[15] = (offset >> 24) & 0xff;

  return new Blob([header, entry, pngBytes], { type: 'image/x-icon' });
}

/**
 * Creates an SVG wrapper for raster images
 */
async function createSvgBlob(dataUrl: string, width: number, height: number): Promise<Blob> {
  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <image width="${width}" height="${height}" href="${dataUrl}" />
</svg>`;
  return new Blob([svgContent], { type: 'image/svg+xml' });
}

/**
 * Main resize & convert processing function for ANY image
 */
export async function processImage(
  imageSource: HTMLImageElement | File | Blob,
  options: ResizeOptions
): Promise<{ blob: Blob; url: string; width: number; height: number; size: number }> {
  const img = imageSource instanceof HTMLImageElement ? imageSource : await loadImage(imageSource);

  // Apply rotation and flips if any
  const rotatedSource = getTransformedSource(
    img,
    options.rotation || 0,
    options.flipHorizontal || false,
    options.flipVertical || false
  );

  const origWidth = rotatedSource.width;
  const origHeight = rotatedSource.height;

  let targetWidth = Math.max(1, Math.round(options.width));
  let targetHeight = Math.max(1, Math.round(options.height));

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('No se pudo inicializar el contexto Canvas 2D');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const isJpg = options.format === 'image/jpeg';
  const hasPaddingColor = options.paddingColor && options.paddingColor !== 'transparent';

  if (hasPaddingColor || isJpg) {
    ctx.fillStyle = hasPaddingColor ? options.paddingColor : '#ffffff';
    ctx.fillRect(0, 0, targetWidth, targetHeight);
  } else {
    ctx.clearRect(0, 0, targetWidth, targetHeight);
  }

  let drawX = 0;
  let drawY = 0;
  let drawW = targetWidth;
  let drawH = targetHeight;

  if (options.fitMode === 'stretch') {
    const scaledCanvas = progressiveDownsample(rotatedSource, targetWidth, targetHeight);
    ctx.drawImage(scaledCanvas, 0, 0, targetWidth, targetHeight);
  } else if (options.fitMode === 'cover') {
    const srcRatio = origWidth / origHeight;
    const tgtRatio = targetWidth / targetHeight;

    let sWidth = origWidth;
    let sHeight = origHeight;
    let sX = 0;
    let sY = 0;

    if (srcRatio > tgtRatio) {
      sWidth = origHeight * tgtRatio;
      sX = (origWidth - sWidth) / 2;
    } else {
      sHeight = origWidth / tgtRatio;
      sY = (origHeight - sHeight) / 2;
    }

    const cropCanvas = document.createElement('canvas');
    cropCanvas.width = sWidth;
    cropCanvas.height = sHeight;
    const cropCtx = cropCanvas.getContext('2d');
    if (cropCtx) {
      cropCtx.drawImage(rotatedSource, sX, sY, sWidth, sHeight, 0, 0, sWidth, sHeight);
    }

    const scaled = progressiveDownsample(cropCanvas, targetWidth, targetHeight);
    ctx.drawImage(scaled, 0, 0, targetWidth, targetHeight);
  } else {
    // 'contain'
    const paddingMultiplier = 1 - (options.paddingPercent || 0) * 0.02;
    const availableW = targetWidth * Math.max(0.2, paddingMultiplier);
    const availableH = targetHeight * Math.max(0.2, paddingMultiplier);

    const ratio = Math.min(availableW / origWidth, availableH / origHeight);
    drawW = Math.max(1, Math.round(origWidth * ratio));
    drawH = Math.max(1, Math.round(origHeight * ratio));
    drawX = Math.round((targetWidth - drawW) / 2);
    drawY = Math.round((targetHeight - drawH) / 2);

    const scaled = progressiveDownsample(rotatedSource, drawW, drawH);
    ctx.drawImage(scaled, drawX, drawY, drawW, drawH);
  }

  if (options.sharpen) {
    applySharpen(ctx, targetWidth, targetHeight, 0.22);
  }

  let finalBlob: Blob;

  if (options.format === 'image/x-icon') {
    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Fallo al exportar PNG para ICO'))), 'image/png');
    });
    finalBlob = await createIcoBlob(pngBlob, targetWidth, targetHeight);
  } else if (options.format === 'image/svg+xml') {
    const dataUrl = canvas.toDataURL('image/png');
    finalBlob = await createSvgBlob(dataUrl, targetWidth, targetHeight);
  } else {
    let currentQuality = Math.max(0.1, Math.min(1.0, options.quality));

    const exportToBlob = (q: number) =>
      new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error(`Fallo al exportar formato ${options.format}`))),
          options.format,
          q
        );
      });

    finalBlob = await exportToBlob(currentQuality);

    if (options.maxFileSizeKB && options.maxFileSizeKB > 0 && options.format !== 'image/png') {
      const maxBytes = options.maxFileSizeKB * 1024;
      let attempts = 0;
      while (finalBlob.size > maxBytes && currentQuality > 0.15 && attempts < 8) {
        currentQuality = Math.max(0.1, currentQuality - 0.12);
        finalBlob = await exportToBlob(currentQuality);
        attempts++;
      }
    }
  }

  const url = URL.createObjectURL(finalBlob);

  return {
    blob: finalBlob,
    url,
    width: targetWidth,
    height: targetHeight,
    size: finalBlob.size
  };
}

export function formatBytes(bytes: number, decimals: number = 1): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

export function getExtension(format: OutputFormat): string {
  switch (format) {
    case 'image/jpeg': return 'jpg';
    case 'image/png': return 'png';
    case 'image/webp': return 'webp';
    case 'image/avif': return 'avif';
    case 'image/x-icon': return 'ico';
    case 'image/svg+xml': return 'svg';
    case 'image/bmp': return 'bmp';
    default: return 'jpg';
  }
}
