import React from 'react';
import type { ImageItem } from '../types';
import { formatBytes } from '../utils/resizer';
import { Trash2, Archive, Film } from 'lucide-react';

interface BatchListProps {
  items: ImageItem[];
  activeId: string;
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onDownloadAllZip: () => void;
  isProcessingAll?: boolean;
}

export const BatchList: React.FC<BatchListProps> = ({
  items,
  activeId,
  onSelect,
  onRemove,
  onClearAll,
  onDownloadAllZip,
  isProcessingAll,
}) => {
  if (items.length === 0) return null;

  return (
    <div className="bg-[#FDFCF9] border border-[#E7E3D8] rounded-2xl p-4 shadow-[0_2px_12px_rgba(28,25,23,0.03)]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Film className="w-3.5 h-3.5 text-[#C25E38]" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
            Tira de Archivos ({items.length})
          </h3>
        </div>

        <div className="flex items-center space-x-2">
          {items.length > 1 && (
            <button
              onClick={onDownloadAllZip}
              disabled={isProcessingAll}
              className="flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-[#1C1917] text-[#F6F4EE] hover:bg-[#2E2A27] shadow-2xs transition-all duration-150 cursor-pointer active:scale-[0.98]"
            >
              <Archive className="w-3.5 h-3.5 text-[#C25E38]" />
              <span>Descargar Lote (.zip)</span>
            </button>
          )}

          <button
            onClick={onClearAll}
            className="text-xs text-[#78716C] hover:text-[#1C1917] px-2 py-1 rounded transition-colors cursor-pointer"
          >
            Limpiar tira
          </button>
        </div>
      </div>

      <div className="flex items-center space-x-2.5 overflow-x-auto pb-1">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <div
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={`group shrink-0 w-46 p-2 rounded-xl border transition-all duration-200 cursor-pointer relative flex flex-col justify-between ${
                isActive
                  ? 'border-[#1C1917] bg-[#F7F4EB] shadow-[0_2px_8px_rgba(28,25,23,0.06)]'
                  : 'border-[#E7E3D8] bg-[#FDFCF9] hover:border-[#B6B0A2] hover:bg-[#FAF9F5]'
              }`}
            >
              <div className="flex items-center space-x-2.5 mb-2">
                <div className="w-9 h-9 rounded-lg bg-transparency-grid border border-[#E7E3D8] flex items-center justify-center overflow-hidden shrink-0">
                  <img
                    src={item.processedUrl || item.previewUrl}
                    alt={item.name}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-medium text-[#1C1917] truncate" title={item.name}>
                    {item.name}
                  </div>
                  <div className="text-[10px] text-[#78716C] font-mono">
                    {item.originalWidth} &times; {item.originalHeight} px
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] pt-1 border-t border-[#EFECE3]">
                <span className="text-[#A8A29E] font-mono">
                  {formatBytes(item.processedSize || item.originalSize)}
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemove(item.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-0.5 text-[#A8A29E] hover:text-[#1C1917] rounded transition-all cursor-pointer"
                  title="Eliminar de la lista"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
