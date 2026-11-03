export type OutputFormat = 'image/png' | 'image/jpeg' | 'image/webp' | 'image/avif' | 'image/bmp' | 'image/x-icon' | 'image/svg+xml';

export type FitMode = 'contain' | 'cover' | 'stretch';

export interface Preset {
  id: string;
  name: string;
  category: 'inmobiliario' | 'redes' | 'web' | 'personalizado';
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
  sharpen: boolean; // apply gentle unsharp mask for tiny logo text
  maintainExactDimensions: boolean;
  maxFileSizeKB?: number; // optional target max file size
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
