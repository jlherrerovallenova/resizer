import React, { useState } from 'react';
import { Loader2, Copy, Check, Building2 } from 'lucide-react';
import { getExtension } from '../utils/resizer';
import { PortalSimulator } from './PortalSimulator';
import type { OutputFormat } from '../types';

type CanvasTab = 'result' | 'original' | 'portals';
type ZoomMode = 'fit' | 1 | 2 | 4;

interface PreviewInspectorProps {
  originalUrl?: string;
  originalWidth: number;
  originalHeight: number;
  processedUrl?: string;
  processedWidth?: number;
  processedHeight?: number;
  isProcessing?: boolean;
  outputFormat: OutputFormat;
  showPortalsTab?: boolean;
  activeTab?: CanvasTab;
  onTabChange?: (tab: CanvasTab) => void;
  onNotify?: (title: string, message?: string) => void;
}

export const PreviewInspector: React.FC<PreviewInspectorProps> = ({
  originalUrl,
  originalWidth,
  originalHeight,
  processedUrl,
  processedWidth,
  processedHeight,
  isProcessing,
  outputFormat,
  activeTab: controlledTab,
  onTabChange,
  onNotify,
}) => {
  const [internalTab, setInternalTab] = useState<CanvasTab>('result');
  const [zoom, setZoom] = useState<ZoomMode>('fit');
  const [copied, setCopied] = useState(false);

  const activeTab = controlledTab ?? internalTab;
  const setActiveTab = onTabChange ?? setInternalTab;

  const ext = getExtension(outputFormat);

  const handleCopyDimensions = () => {
    if (processedWidth && processedHeight) {
      navigator.clipboard.writeText(`${processedWidth}x${processedHeight}`);
      setCopied(true);
      onNotify?.('Dimensiones copiadas', `${processedWidth} × ${processedHeight} px`);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#F3F4F6]">
      {/* Canvas Top Toolbar */}
      <div className="h-11 px-4 bg-white border-b border-gray-200 flex items-center justify-between gap-3 shrink-0">
        {/* View switch */}
        <div className="flex items-center gap-1 bg-gray-100 p-0.5 rounded-lg">
          <button
            type="button"
            onClick={() => setActiveTab('result')}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              activeTab === 'result'
                ? 'bg-white text-gray-900 shadow-2xs font-semibold'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Resultado
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('original')}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              activeTab === 'original'
                ? 'bg-white text-gray-900 shadow-2xs font-semibold'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Original
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('portals')}
            className={`px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'portals'
                ? 'bg-white text-gray-900 shadow-2xs font-semibold'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Building2 className="w-3.5 h-3.5 text-blue-600" />
            <span>Portales</span>
          </button>
        </div>

        {/* Status + Zoom + Dimensions */}
        <div className="flex items-center gap-2">
          {isProcessing && (
            <span className="hidden sm:flex items-center gap-1.5 text-xs text-gray-500 mr-1">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
              <span>Procesando…</span>
            </span>
          )}

          {activeTab !== 'portals' && (
            <div className="flex items-center gap-0.5 bg-gray-100 p-0.5 rounded-lg">
              {(
                [
                  { id: 'fit', label: 'Ajustar' },
                  { id: 1, label: '100%' },
                  { id: 2, label: '200%' },
                  { id: 4, label: '400%' },
                ] as const
              ).map((z) => (
                <button
                  key={String(z.id)}
                  type="button"
                  onClick={() => setZoom(z.id)}
                  className={`px-2 py-1 rounded-md text-[11px] font-mono tabular-nums transition-colors cursor-pointer ${
                    zoom === z.id
                      ? 'bg-white text-gray-900 shadow-2xs font-semibold'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {z.label}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={handleCopyDimensions}
            className="hidden sm:flex items-center gap-1.5 h-7 px-2.5 rounded-md bg-gray-100 hover:bg-gray-200/80 text-gray-700 text-[11px] font-mono tabular-nums cursor-pointer transition-colors"
            title="Copiar dimensiones"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-gray-500" />}
            <span>
              {processedWidth || 0}×{processedHeight || 0} {ext.toUpperCase()}
            </span>
          </button>
        </div>
      </div>

      {/* Main Viewport */}
      {activeTab === 'portals' ? (
        <div className="flex-1 min-h-0 overflow-auto p-5 sm:p-6">
          <PortalSimulator processedUrl={processedUrl} />
        </div>
      ) : (
        <div className="flex-1 min-h-0 relative overflow-auto bg-transparency-grid flex items-center justify-center p-6 sm:p-8">
          {isProcessing && !processedUrl ? (
            <div className="flex flex-col items-center gap-2 text-gray-500">
              <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
              <span className="text-xs font-medium">Procesando imagen…</span>
            </div>
          ) : activeTab === 'original' ? (
            originalUrl ? (
              <img
                src={originalUrl}
                alt="Original"
                className={
                  zoom === 'fit'
                    ? 'max-w-full max-h-full object-contain shadow-md ring-1 ring-black/5 bg-white/0'
                    : 'max-w-none shadow-md ring-1 ring-black/5'
                }
                style={
                  zoom === 'fit'
                    ? undefined
                    : {
                        width: `${originalWidth * zoom}px`,
                        height: `${originalHeight * zoom}px`,
                        imageRendering: zoom > 1 ? 'pixelated' : 'auto',
                      }
                }
              />
            ) : null
          ) : processedUrl ? (
            <img
              src={processedUrl}
              alt="Resultado"
              className={
                zoom === 'fit'
                  ? 'max-w-full max-h-full object-contain shadow-md ring-1 ring-black/5'
                  : 'max-w-none shadow-md ring-1 ring-black/5'
              }
              style={
                zoom === 'fit'
                  ? undefined
                  : {
                      width: `${(processedWidth || 0) * zoom}px`,
                      height: `${(processedHeight || 0) * zoom}px`,
                      imageRendering: zoom > 1 ? 'pixelated' : 'auto',
                    }
              }
            />
          ) : (
            <div className="text-xs text-gray-400">Sin vista previa disponible</div>
          )}

          {/* Subtle bottom-right resolution pill */}
          <div className="fixed lg:absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-xs border border-gray-200 text-[11px] font-mono tabular-nums text-gray-700 shadow-xs pointer-events-none">
            {activeTab === 'original'
              ? `Original · ${originalWidth} × ${originalHeight} px`
              : `${processedWidth || 0} × ${processedHeight || 0} px · ${ext.toUpperCase()}`}
          </div>
        </div>
      )}
    </div>
  );
};
