import React from 'react';
import type { ResizeOptions, OutputFormat } from '../types';
import {
  Lock,
  Unlock,
  Maximize2,
  Crop,
  Move,
  Sliders,
  Sparkles,
} from 'lucide-react';

interface ResizeControlsProps {
  options: ResizeOptions;
  onChange: (options: ResizeOptions) => void;
  originalWidth: number;
  originalHeight: number;
}

export const ResizeControls: React.FC<ResizeControlsProps> = ({
  options,
  onChange,
  originalWidth,
  originalHeight,
}) => {
  const handleWidthChange = (val: number) => {
    const newWidth = Math.max(1, val);
    if (options.keepAspectRatio && originalWidth > 0 && originalHeight > 0) {
      const ratio = originalHeight / originalWidth;
      const newHeight = Math.max(1, Math.round(newWidth * ratio));
      onChange({ ...options, width: newWidth, height: newHeight });
    } else {
      onChange({ ...options, width: newWidth });
    }
  };

  const handleHeightChange = (val: number) => {
    const newHeight = Math.max(1, val);
    if (options.keepAspectRatio && originalWidth > 0 && originalHeight > 0) {
      const ratio = originalWidth / originalHeight;
      const newWidth = Math.max(1, Math.round(newHeight * ratio));
      onChange({ ...options, width: newWidth, height: newHeight });
    } else {
      onChange({ ...options, height: newHeight });
    }
  };

  const applyScalePercentage = (pct: number) => {
    if (originalWidth > 0 && originalHeight > 0) {
      const newW = Math.max(1, Math.round((originalWidth * pct) / 100));
      const newH = Math.max(1, Math.round((originalHeight * pct) / 100));
      onChange({ ...options, width: newW, height: newH });
    }
  };

  return (
    <div className="bg-[#FDFCF9] border border-[#E7E3D8] rounded-2xl p-5 shadow-[0_2px_12px_rgba(28,25,23,0.03)] space-y-5">
      {/* Dimension controls */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <label className="text-xs font-semibold text-[#1C1917] flex items-center space-x-1.5">
            <Sliders className="w-3.5 h-3.5 text-[#C25E38]" />
            <span>Calibración de Dimensiones</span>
          </label>
          <div className="flex items-center space-x-1">
            {[25, 50, 75, 100].map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => applyScalePercentage(pct)}
                className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#F6F4EE] hover:bg-[#EFECE3] text-[#57534E] border border-[#E7E3D8] cursor-pointer transition-colors"
                title={`Ajustar al ${pct}% del tamaño original`}
              >
                {pct}%
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-[1fr,auto,1fr] gap-2.5 items-center">
          <div>
            <div className="text-[11px] text-[#78716C] mb-1 flex justify-between">
              <span>Anchura</span>
              <span className="font-mono text-[#A8A29E]">px</span>
            </div>
            <input
              type="number"
              min="1"
              max="10000"
              value={options.width || ''}
              onChange={(e) => handleWidthChange(parseInt(e.target.value) || 1)}
              className="w-full bg-[#FBF9F5] border border-[#D8D4C8] focus:border-[#1C1917] focus:bg-[#FFFFFF] rounded-xl px-3 py-2 text-[#1C1917] font-mono text-sm focus:outline-none transition-colors"
            />
          </div>

          <div className="pt-5">
            <button
              type="button"
              onClick={() => onChange({ ...options, keepAspectRatio: !options.keepAspectRatio })}
              className={`p-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                options.keepAspectRatio
                  ? 'bg-[#1C1917] text-[#F6F4EE] border-[#1C1917] shadow-2xs'
                  : 'bg-[#F6F4EE] text-[#78716C] border-[#E7E3D8] hover:text-[#1C1917]'
              }`}
              title={options.keepAspectRatio ? 'Proporción fijada (bloqueada)' : 'Proporción libre'}
            >
              {options.keepAspectRatio ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div>
            <div className="text-[11px] text-[#78716C] mb-1 flex justify-between">
              <span>Altura</span>
              <span className="font-mono text-[#A8A29E]">px</span>
            </div>
            <input
              type="number"
              min="1"
              max="10000"
              value={options.height || ''}
              onChange={(e) => handleHeightChange(parseInt(e.target.value) || 1)}
              className="w-full bg-[#FBF9F5] border border-[#D8D4C8] focus:border-[#1C1917] focus:bg-[#FFFFFF] rounded-xl px-3 py-2 text-[#1C1917] font-mono text-sm focus:outline-none transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Composition mode */}
      <div>
        <label className="text-xs font-semibold text-[#1C1917] block mb-2">
          Composición y Encuadre
        </label>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => onChange({ ...options, fitMode: 'contain' })}
            className={`p-2.5 rounded-xl border text-xs font-medium flex flex-col items-center justify-center space-y-1 transition-all duration-200 cursor-pointer ${
              options.fitMode === 'contain'
                ? 'border-[#1C1917] bg-[#1C1917] text-[#F6F4EE] shadow-2xs'
                : 'border-[#E7E3D8] bg-[#FBF9F5] text-[#57534E] hover:text-[#1C1917] hover:bg-[#F6F4EE]'
            }`}
          >
            <Move className="w-3.5 h-3.5" />
            <span>Contener (Logo)</span>
          </button>

          <button
            type="button"
            onClick={() => onChange({ ...options, fitMode: 'cover' })}
            className={`p-2.5 rounded-xl border text-xs font-medium flex flex-col items-center justify-center space-y-1 transition-all duration-200 cursor-pointer ${
              options.fitMode === 'cover'
                ? 'border-[#1C1917] bg-[#1C1917] text-[#F6F4EE] shadow-2xs'
                : 'border-[#E7E3D8] bg-[#FBF9F5] text-[#57534E] hover:text-[#1C1917] hover:bg-[#F6F4EE]'
            }`}
          >
            <Crop className="w-3.5 h-3.5" />
            <span>Recortar (Cover)</span>
          </button>

          <button
            type="button"
            onClick={() => onChange({ ...options, fitMode: 'stretch' })}
            className={`p-2.5 rounded-xl border text-xs font-medium flex flex-col items-center justify-center space-y-1 transition-all duration-200 cursor-pointer ${
              options.fitMode === 'stretch'
                ? 'border-[#1C1917] bg-[#1C1917] text-[#F6F4EE] shadow-2xs'
                : 'border-[#E7E3D8] bg-[#FBF9F5] text-[#57534E] hover:text-[#1C1917] hover:bg-[#F6F4EE]'
            }`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Estirar</span>
          </button>
        </div>
      </div>

      {/* Safety padding and canvas color */}
      {options.fitMode === 'contain' && (
        <div className="bg-[#FBF9F5] border border-[#E7E3D8] rounded-xl p-3.5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#44403C] font-medium">Margen interior de seguridad:</span>
            <span className="font-mono text-[#C25E38] font-bold">{options.paddingPercent}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="30"
            step="1"
            value={options.paddingPercent}
            onChange={(e) => onChange({ ...options, paddingPercent: parseInt(e.target.value) || 0 })}
            className="w-full cursor-pointer"
          />

          {/* Background color choice */}
          <div>
            <div className="text-[11px] font-medium text-[#78716C] mb-1.5">
              Fondo del contenedor
            </div>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => onChange({ ...options, paddingColor: 'transparent' })}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium border flex items-center justify-center space-x-1.5 cursor-pointer transition-all duration-200 ${
                  options.paddingColor === 'transparent'
                    ? 'border-[#1C1917] bg-[#FFFFFF] text-[#1C1917] shadow-2xs font-semibold'
                    : 'border-[#E7E3D8] bg-[#FBF9F5] text-[#78716C] hover:text-[#1C1917]'
                }`}
              >
                <div className="w-3.5 h-3.5 rounded border border-[#D8D4C8] bg-transparency-grid" />
                <span>Transparente</span>
              </button>

              <button
                type="button"
                onClick={() => onChange({ ...options, paddingColor: '#ffffff' })}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium border flex items-center justify-center space-x-1.5 cursor-pointer transition-all duration-200 ${
                  options.paddingColor === '#ffffff'
                    ? 'border-[#1C1917] bg-[#FFFFFF] text-[#1C1917] shadow-2xs font-semibold'
                    : 'border-[#E7E3D8] bg-[#FBF9F5] text-[#78716C] hover:text-[#1C1917]'
                }`}
              >
                <div className="w-3.5 h-3.5 rounded border border-[#D8D4C8] bg-white" />
                <span>Blanco Puro</span>
              </button>

              <div className="flex items-center space-x-1 bg-[#FFFFFF] border border-[#E7E3D8] rounded-lg px-2 py-1">
                <input
                  type="color"
                  value={options.paddingColor === 'transparent' ? '#ffffff' : options.paddingColor}
                  onChange={(e) => onChange({ ...options, paddingColor: e.target.value })}
                  className="w-4 h-4 rounded cursor-pointer bg-transparent border-0"
                  title="Color corporativo a medida"
                />
                <span className="text-[11px] font-mono text-[#78716C]">
                  {options.paddingColor === 'transparent' ? 'Color' : options.paddingColor}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Target export format */}
      <div>
        <label className="text-xs font-semibold text-[#1C1917] block mb-2">
          Formato de Salida
        </label>

        <div className="grid grid-cols-4 gap-1.5">
          {(
            [
              { format: 'image/png', label: 'PNG', note: 'Transparente' },
              { format: 'image/jpeg', label: 'JPG', note: 'Universal' },
              { format: 'image/webp', label: 'WebP', note: 'Ultraligero' },
              { format: 'image/avif', label: 'AVIF', note: 'Next-Gen' },
              { format: 'image/x-icon', label: 'ICO', note: 'Favicon' },
              { format: 'image/svg+xml', label: 'SVG', note: 'Embed Wrap' },
              { format: 'image/bmp', label: 'BMP', note: 'Bitmap' },
            ] as const
          ).map((item) => {
            const isSelected = options.format === item.format;
            return (
              <button
                key={item.format}
                type="button"
                onClick={() => onChange({ ...options, format: item.format as OutputFormat })}
                className={`py-2 px-1 rounded-xl border text-center transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-[#1C1917] bg-[#1C1917] text-[#F6F4EE] shadow-2xs'
                    : 'border-[#E7E3D8] bg-[#FBF9F5] text-[#57534E] hover:text-[#1C1917] hover:bg-[#F6F4EE]'
                }`}
              >
                <div className="text-xs font-bold leading-tight">{item.label}</div>
                <div className={`text-[9px] leading-tight mt-0.5 ${isSelected ? 'text-[#D8D4C8]' : 'text-[#A8A29E]'}`}>
                  {item.note}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Compression & Unsharp mask filter */}
      <div className="space-y-3.5 pt-1 border-t border-[#EFECE3]">
        {options.format !== 'image/png' && options.format !== 'image/x-icon' && options.format !== 'image/svg+xml' && (
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-[#57534E] font-medium">Factor de compresión:</span>
              <span className="font-mono text-[#1C1917] font-semibold">{Math.round(options.quality * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.05"
              value={options.quality}
              onChange={(e) => onChange({ ...options, quality: parseFloat(e.target.value) || 0.9 })}
              className="w-full cursor-pointer"
            />
          </div>
        )}

        {/* Max file size cap */}
        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-[#57534E] font-medium">Límite de peso en KB (opcional):</span>
            <span className="text-xs font-mono text-[#78716C]">
              {options.maxFileSizeKB ? `${options.maxFileSizeKB} KB` : 'Sin restricción'}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="number"
              placeholder="Ej: 80"
              min="5"
              max="10000"
              value={options.maxFileSizeKB || ''}
              onChange={(e) =>
                onChange({
                  ...options,
                  maxFileSizeKB: e.target.value ? parseInt(e.target.value) : undefined,
                })
              }
              className="w-full bg-[#FBF9F5] border border-[#D8D4C8] focus:border-[#1C1917] rounded-xl px-3 py-1.5 text-[#1C1917] font-mono text-xs focus:outline-none"
            />
            {options.maxFileSizeKB && (
              <button
                type="button"
                onClick={() => onChange({ ...options, maxFileSizeKB: undefined })}
                className="text-xs text-[#78716C] hover:text-[#1C1917] px-2 py-1 rounded bg-[#EFECE3] cursor-pointer"
              >
                Borrar
              </button>
            )}
          </div>
        </div>

        {/* Super-Sampling & Unsharp mask toggle */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-[#FBF9F5] border border-[#E7E3D8]">
          <div className="pr-3">
            <div className="text-xs font-semibold text-[#1C1917] flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#C25E38]" />
              <span>Submuestreo progresivo y nitidez adaptativa</span>
            </div>
            <div className="text-[11px] text-[#78716C] mt-0.5">
              Previene el emborronamiento de textos pequeños al escalar a 125&times;60 px
            </div>
          </div>
          <button
            type="button"
            onClick={() => onChange({ ...options, sharpen: !options.sharpen })}
            className={`w-9 h-5 flex items-center rounded-full p-0.5 cursor-pointer transition-colors duration-200 ease-in-out shrink-0 ${
              options.sharpen ? 'bg-[#C25E38]' : 'bg-[#D8D4C8]'
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform duration-200 ease-in-out ${
                options.sharpen ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
