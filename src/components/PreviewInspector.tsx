import React, { useState } from 'react';
import {
  Download,
  Loader2,
  Copy,
  Check,
  Eye,
} from 'lucide-react';
import { formatBytes, getExtension } from '../utils/resizer';
import type { OutputFormat } from '../types';

interface PreviewInspectorProps {
  originalUrl?: string;
  originalWidth: number;
  originalHeight: number;
  originalSize: number;
  processedUrl?: string;
  processedWidth?: number;
  processedHeight?: number;
  processedSize?: number;
  isProcessing?: boolean;
  filename: string;
  outputFormat: OutputFormat;
  onDownload: () => void;
  onNotify?: (title: string, message?: string) => void;
}

export const PreviewInspector: React.FC<PreviewInspectorProps> = ({
  originalUrl,
  originalWidth,
  originalHeight,
  originalSize,
  processedUrl,
  processedWidth,
  processedHeight,
  processedSize,
  isProcessing,
  filename,
  outputFormat,
  onDownload,
  onNotify,
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [showOriginal, setShowOriginal] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const ext = getExtension(outputFormat);
  const baseName = filename.replace(/\.[^/.]+$/, '');
  const downloadName = `${baseName}_${processedWidth || 0}x${processedHeight || 0}.${ext}`;

  const savingsPct =
    originalSize && processedSize
      ? Math.round(((originalSize - processedSize) / originalSize) * 100)
      : 0;

  const handleCopyDimensions = () => {
    if (processedWidth && processedHeight) {
      navigator.clipboard.writeText(`${processedWidth}x${processedHeight}`);
      setCopied(true);
      if (onNotify) {
        onNotify('Dimensiones copiadas', `${processedWidth} × ${processedHeight} px al portapapeles`);
      }
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-[#FDFCF9] border border-[#E7E3D8] rounded-2xl p-5 shadow-[0_2px_12px_rgba(28,25,23,0.03)] flex flex-col justify-between h-full">
      <div>
        {/* Top Control Bar */}
        <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#EFECE3]">
          <div className="flex items-center space-x-2">
            <Eye className="w-4 h-4 text-[#C25E38]" />
            <h3 className="font-serif text-base font-semibold text-[#1C1917] tracking-tight">
              Atril de Calibración Visual
            </h3>
            {isProcessing && (
              <span className="flex items-center space-x-1 text-xs text-[#78716C]">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C25E38]" />
                <span>Submuestreando...</span>
              </span>
            )}
          </div>

          <div className="flex items-center space-x-1 bg-[#F6F4EE] p-1 rounded-xl border border-[#E7E3D8]">
            <span className="text-[11px] text-[#78716C] mr-1.5 ml-1 font-medium">Lupa:</span>
            {[1, 2, 4, 8].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setZoomLevel(lvl)}
                className={`px-2 py-0.5 rounded text-[11px] font-mono cursor-pointer transition-colors duration-150 ${
                  zoomLevel === lvl
                    ? 'bg-[#1C1917] text-[#F6F4EE] font-semibold shadow-2xs'
                    : 'text-[#78716C] hover:text-[#1C1917]'
                }`}
                title={`Aumento ${lvl * 100}%`}
              >
                {lvl}x
              </button>
            ))}
          </div>
        </div>

        {/* View mode toggle */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setShowOriginal(false)}
              className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer transition-all duration-150 ${
                !showOriginal
                  ? 'bg-[#1C1917] text-[#F6F4EE] shadow-2xs font-semibold'
                  : 'bg-[#FBF9F5] text-[#78716C] hover:text-[#1C1917] border border-[#E7E3D8]'
              }`}
            >
              Resultado Procesado
            </button>
            <button
              onClick={() => setShowOriginal(true)}
              className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer transition-all duration-150 ${
                showOriginal
                  ? 'bg-[#1C1917] text-[#F6F4EE] shadow-2xs font-semibold'
                  : 'bg-[#FBF9F5] text-[#78716C] hover:text-[#1C1917] border border-[#E7E3D8]'
              }`}
            >
              Imagen Original
            </button>
          </div>

          {/* Quick copy dimension button */}
          <button
            onClick={handleCopyDimensions}
            className="flex items-center space-x-1 text-[11px] text-[#78716C] hover:text-[#1C1917] px-2 py-1 rounded bg-[#F6F4EE] border border-[#E7E3D8] cursor-pointer transition-colors"
            title="Copiar dimensiones al portapapeles"
          >
            {copied ? <Check className="w-3 h-3 text-[#C25E38]" /> : <Copy className="w-3 h-3" />}
            <span className="font-mono">{processedWidth || 0} &times; {processedHeight || 0}</span>
          </button>
        </div>

        {/* Canvas Viewport Frame */}
        <div className="relative w-full h-64 sm:h-76 rounded-xl border border-[#E7E3D8] overflow-auto bg-transparency-grid flex items-center justify-center p-4">
          {isProcessing ? (
            <div className="flex flex-col items-center justify-center space-y-2 text-[#78716C]">
              <Loader2 className="w-6 h-6 animate-spin text-[#C25E38]" />
              <span className="text-xs">Aplicando interpolación de alta nitidez...</span>
            </div>
          ) : showOriginal ? (
            originalUrl ? (
              <div
                style={{
                  transform: `scale(${zoomLevel})`,
                  transformOrigin: 'center center',
                  transition: 'transform 0.15s ease-out',
                }}
                className="max-w-full max-h-full flex items-center justify-center"
              >
                <img
                  src={originalUrl}
                  alt="Original"
                  className="max-w-full max-h-full object-contain pointer-events-none"
                  style={{ imageRendering: zoomLevel > 2 ? 'pixelated' : 'auto' }}
                />
              </div>
            ) : null
          ) : processedUrl ? (
            <div
              style={{
                transform: `scale(${zoomLevel})`,
                transformOrigin: 'center center',
                transition: 'transform 0.15s ease-out',
              }}
              className="flex items-center justify-center shadow-xs"
            >
              <img
                src={processedUrl}
                alt="Procesado"
                className="object-contain pointer-events-none"
                style={{
                  width: `${processedWidth}px`,
                  height: `${processedHeight}px`,
                  imageRendering: zoomLevel > 2 ? 'pixelated' : 'auto',
                }}
              />
            </div>
          ) : (
            <div className="text-xs text-[#A8A29E]">Sin imagen disponible para calibrar</div>
          )}

          {/* Watermark badge on bottom right */}
          <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md bg-[#FDFCF9]/95 backdrop-blur-sm border border-[#E7E3D8] text-[10px] font-mono text-[#57534E] shadow-2xs">
            {showOriginal
              ? `${originalWidth} \u00D7 ${originalHeight} px`
              : `${processedWidth || 0} \u00D7 ${processedHeight || 0} px &middot; ${ext.toUpperCase()}`}
          </div>
        </div>
      </div>

      {/* Metrics and Action */}
      <div className="mt-4 pt-3 border-t border-[#EFECE3]">
        <div className="grid grid-cols-2 gap-2.5 mb-3.5 text-xs">
          <div className="bg-[#FBF9F5] p-3 rounded-xl border border-[#E7E3D8]">
            <span className="text-[#78716C] block text-[11px] mb-0.5 font-medium">Archivo Original</span>
            <span className="text-[#1C1917] font-mono font-medium">
              {originalWidth} &times; {originalHeight} px
            </span>
            <div className="text-[#78716C] font-mono text-[11px] mt-0.5">
              {formatBytes(originalSize)}
            </div>
          </div>

          <div className="bg-[#FBF9F5] p-3 rounded-xl border border-[#E7E3D8]">
            <div className="flex items-center justify-between">
              <span className="text-[#1C1917] block text-[11px] mb-0.5 font-semibold">Salida Optimizada</span>
              {savingsPct > 0 && (
                <span className="text-[10px] text-[#C25E38] bg-[#C25E38]/10 px-1.5 py-0.2 rounded font-mono font-semibold border border-[#C25E38]/20">
                  -{savingsPct}%
                </span>
              )}
            </div>
            <span className="text-[#1C1917] font-mono font-medium">
              {processedWidth || 0} &times; {processedHeight || 0} px
            </span>
            <div className="text-[#1C1917] font-mono text-[11px] font-medium mt-0.5">
              {formatBytes(processedSize || 0)}
            </div>
          </div>
        </div>

        <button
          onClick={onDownload}
          disabled={!processedUrl || isProcessing}
          className="w-full py-2.5 px-4 rounded-xl bg-[#1C1917] hover:bg-[#2E2A27] disabled:opacity-40 text-[#F6F4EE] font-medium text-xs transition-all duration-200 shadow-xs flex items-center justify-center space-x-2 cursor-pointer active:scale-[0.98]"
        >
          <Download className="w-3.5 h-3.5 text-[#C25E38]" />
          <span>Descargar {downloadName}</span>
        </button>
      </div>
    </div>
  );
};
