import React from 'react';
import { Package, Download, Plus, Loader2 } from 'lucide-react';

interface HeaderProps {
  onOpenPackModal: () => void;
  onAddFilesClick?: () => void;
  onDownloadPrimary?: () => void;
  hasImages: boolean;
  imageCount: number;
  activeFilename?: string;
  targetSummary?: string;
  isProcessing?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenPackModal,
  onAddFilesClick,
  onDownloadPrimary,
  hasImages,
  imageCount,
  activeFilename,
  targetSummary,
  isProcessing,
}) => {
  return (
    <header className="h-14 border-b border-gray-200 bg-white sticky top-0 z-40 shrink-0">
      <div className="h-full px-4 sm:px-5 flex items-center justify-between gap-4">
        {/* Brand & Active File Context */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gray-900 text-white flex items-center justify-center shadow-xs">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <rect width="16" height="16" x="4" y="4" rx="2" />
                <path d="M9 4v16" />
                <path d="M4 9h16" />
              </svg>
            </div>
            <span className="text-[15px] font-semibold tracking-tight text-gray-900">
              Resizer
            </span>
          </div>

          {hasImages && activeFilename && (
            <>
              <span className="text-gray-300 hidden sm:inline">/</span>
              <div className="hidden sm:flex items-center gap-2 min-w-0">
                <span
                  className="text-xs font-medium text-gray-700 truncate max-w-[200px] lg:max-w-[260px]"
                  title={activeFilename}
                >
                  {activeFilename}
                </span>
                {targetSummary && (
                  <span className="text-[11px] font-mono tabular-nums text-gray-500 bg-gray-100 px-2 py-0.5 rounded-md border border-gray-200/80 shrink-0">
                    {targetSummary}
                  </span>
                )}
              </div>
            </>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {hasImages && onAddFilesClick && (
            <button
              type="button"
              onClick={onAddFilesClick}
              className="h-8 px-3 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-gray-500" />
              <span className="hidden sm:inline">Añadir</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenPackModal}
            disabled={!hasImages}
            className={`h-8 px-3 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors ${
              hasImages
                ? 'border-gray-200 bg-white hover:bg-gray-50 text-gray-700 cursor-pointer'
                : 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
            }`}
            title="Generar archivo ZIP con las medidas oficiales de Idealista, Fotocasa y Web"
          >
            <Package className="w-3.5 h-3.5 text-blue-600" />
            <span className="hidden md:inline">Pack Portales</span>
            <span className="text-[10px] font-mono px-1 py-0.2 rounded bg-gray-100 text-gray-500 border border-gray-200">
              ZIP
            </span>
          </button>

          {hasImages && onDownloadPrimary && (
            <button
              type="button"
              onClick={onDownloadPrimary}
              disabled={isProcessing}
              className="h-8 px-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              {isProcessing ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{imageCount > 1 ? `Exportar (${imageCount})` : 'Exportar'}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
