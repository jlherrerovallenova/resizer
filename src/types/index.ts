export type OutputFormat =
  | 'image/jpeg'
  | 'image/png'
  | 'image/webp'
  | 'image/avif'
  | 'image/bmp'
  | 'image/x-icon'
  | 'image/svg+xml';

export type FitMode = 'contain' | 'cover' | 'stretch';

export interface Preset {
  id: string;
  name: string;
  category: 'general' | 'redes' | 'inmobiliario' | 'web';
  portal?: 'idealista' | 'fotocasa' | 'habitaclia' | 'pisos' | 'general';
  width: number;
  height: number;
  description: string;
  badge?: string;
  format?: OutputFormat;
  recommendedFit?: FitMode;
}

export interface ResizeOptions {
  width: number;
  height: number;
  keepAspectRatio: boolean;
  fitMode: FitMode;
  paddingColor: string; // 'transparent', '#ffffff', '#000000', custom hex
  paddingPercent: number; // 0-50%
  format: OutputFormat;
  quality: number; // 0.1 - 1.0
  sharpen: boolean; // unsharp mask filter
  maintainExactDimensions: boolean;
  maxFileSizeKB?: number; // optional target max file size
  rotation: 0 | 90 | 180 | 270;
  flipHorizontal: boolean;
  flipVertical: boolean;
}

export interface ImageItem {
  id: string;
  file: File;
  name: string;
  originalWidth: number;
  originalHeight: number;
  originalSize: number;
  originalFormat: string;
  previewUrl: string;
  processedUrl?: string;
  processedBlob?: Blob;
  processedWidth?: number;
  processedHeight?: number;
  processedSize?: number;
  isProcessing?: boolean;
  error?: string;
}
