import React from 'react';
import type { ImageItem } from '../types';
import { formatBytes } from '../utils/resizer';
import { Trash2, Archive, X } from 'lucide-react';
import { Dropzone } from './Dropzone';

interface BatchListProps {
  items: ImageItem[];
  activeId: string;
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onDownloadAllZip: () => void;
  onFilesSelected: (files: File[]) => void;
  isProcessingAll?: boolean;
}

export const BatchList: React.FC<BatchListProps> = ({
  items,
  activeId,
  onSelect,
  onRemove,
  onClearAll,
  onDownloadAllZip,
  onFilesSelected,
  isProcessingAll,
}) => {
  if (items.length === 0) return null;

  return (
    <div className="border-t border-gray-200 bg-white px-4 py-2.5 shrink-0">
      <div className="flex items-center justify-between gap-3 mb-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
          Cola de archivos ({items.length})
        </span>

        <div className="flex items-center gap-2">
          {items.length > 1 && (
            <button
              type="button"
              onClick={onDownloadAllZip}
              disabled={isProcessingAll}
              className="h-7 px-2.5 rounded-md text-xs font-medium bg-gray-900 hover:bg-gray-800 disabled:opacity-50 text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Archive className="w-3.5 h-3.5" />
              <span>{isProcessingAll ? 'Generando ZIP…' : 'Descargar lote (.zip)'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClearAll}
            className="h-7 px-2 rounded-md text-xs text-gray-500 hover:text-gray-900 hover:bg-gray-100 flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3 h-3" />
            <span>Vaciar</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
        <Dropzone onFilesSelected={onFilesSelected} compact />

        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <div
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={`group shrink-0 w-48 h-14 px-2 rounded-lg border transition-all cursor-pointer relative flex items-center gap-2.5 ${
                isActive
                  ? 'border-blue-600 bg-blue-50/50 ring-1 ring-blue-600/20'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="w-10 h-10 rounded-md bg-transparency-grid border border-gray-200 flex items-center justify-center overflow-hidden shrink-0">
                <img
                  src={item.processedUrl || item.previewUrl}
                  alt={item.name}
                  className="max-w-full max-h-full object-contain"
                />
              </div>

              <div className="min-w-0 flex-1 pr-4">
                <div className="text-xs font-medium text-gray-900 truncate" title={item.name}>
                  {item.name}
                </div>
                <div className="text-[10px] font-mono tabular-nums text-gray-500">
                  {item.originalWidth}×{item.originalHeight} · {formatBytes(item.processedSize || item.originalSize)}
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(item.id);
                }}
                className="opacity-0 group-hover:opacity-100 absolute top-1.5 right-1.5 p-0.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded transition-all cursor-pointer"
                title="Quitar archivo"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
