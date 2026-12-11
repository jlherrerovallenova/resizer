import React from 'react';
import type { ResizeOptions, OutputFormat } from '../types';
import {
  Lock,
  Unlock,
  Maximize2,
  Crop,
  Move,
  RotateCw,
  FlipHorizontal,
  FlipVertical,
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

  const handleRotate = () => {
    const nextRotation = ((options.rotation + 90) % 360) as 0 | 90 | 180 | 270;
    onChange({
      ...options,
      rotation: nextRotation,
      width: options.height,
      height: options.width,
    });
  };

  const applyAspectRatio = (ratioW: number, ratioH: number) => {
    const newHeight = Math.max(1, Math.round((options.width * ratioH) / ratioW));
    onChange({
      ...options,
      height: newHeight,
      keepAspectRatio: true,
    });
  };

  return (
    <div className="divide-y divide-gray-100">
      {/* 1. Dimensiones */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Dimensiones
          </h2>
          <div className="flex items-center gap-1">
            {[25, 50, 75, 100, 150].map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => applyScalePercentage(pct)}
                className="px-1.5 py-0.5 rounded text-[10px] font-mono tabular-nums bg-gray-100 hover:bg-gray-200 text-gray-600 cursor-pointer transition-colors"
                title={`Escalar al ${pct}% del original`}
              >
                {pct}%
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] gap-2 items-end">
          <div>
            <label className="block text-[11px] font-medium text-gray-500 mb-1">
              Ancho (px)
            </label>
            <input
              type="number"
              min="1"
              max="15000"
              value={options.width || ''}
              onChange={(e) => handleWidthChange(parseInt(e.target.value) || 1)}
              className="w-full h-9 bg-gray-50 border border-gray-200 focus:border-blue-600 focus:bg-white rounded-lg px-2.5 text-gray-900 font-mono text-sm tabular-nums focus:outline-none transition-colors"
            />
          </div>

          <button
            type="button"
            onClick={() => onChange({ ...options, keepAspectRatio: !options.keepAspectRatio })}
            className={`h-9 w-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
              options.keepAspectRatio
                ? 'bg-blue-50 text-blue-600 border-blue-200'
                : 'bg-white text-gray-400 border-gray-200 hover:text-gray-700'
            }`}
            title={options.keepAspectRatio ? 'Proporción bloqueada' : 'Proporción libre'}
          >
            {options.keepAspectRatio ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
          </button>

          <div>
            <label className="block text-[11px] font-medium text-gray-500 mb-1">
              Alto (px)
            </label>
            <input
              type="number"
              min="1"
              max="15000"
              value={options.height || ''}
              onChange={(e) => handleHeightChange(parseInt(e.target.value) || 1)}
              className="w-full h-9 bg-gray-50 border border-gray-200 focus:border-blue-600 focus:bg-white rounded-lg px-2.5 text-gray-900 font-mono text-sm tabular-nums focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5 pt-0.5">
          <span className="text-[10px] font-mono uppercase text-gray-400 mr-0.5">Ratio</span>
          {[
            { label: '16:9', w: 16, h: 9 },
            { label: '4:3', w: 4, h: 3 },
            { label: '1:1', w: 1, h: 1 },
            { label: '3:2', w: 3, h: 2 },
            { label: '9:16', w: 9, h: 16 },
          ].map((r) => (
            <button
              key={r.label}
              type="button"
              onClick={() => applyAspectRatio(r.w, r.h)}
              className="px-2 py-0.5 rounded text-[11px] font-mono bg-white hover:bg-gray-100 text-gray-600 border border-gray-200 cursor-pointer transition-colors"
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Ajuste y Transformación */}
      <div className="p-4 space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Encuadre y Orientación
        </h2>

        <div className="grid grid-cols-3 gap-1.5">
          {[
            { id: 'contain', label: 'Ajustar', icon: Move },
            { id: 'cover', label: 'Recortar', icon: Crop },
            { id: 'stretch', label: 'Estirar', icon: Maximize2 },
          ].map((mode) => {
            const Icon = mode.icon;
            const active = options.fitMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => onChange({ ...options, fitMode: mode.id as ResizeOptions['fitMode'] })}
                className={`py-2 px-2 rounded-lg border text-xs font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  active
                    ? 'border-blue-600 bg-blue-50 text-blue-700 font-semibold'
                    : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>

        {options.fitMode === 'contain' && (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600 font-medium">Margen interior</span>
              <span className="font-mono tabular-nums text-blue-600 font-semibold">
                {options.paddingPercent}%
              </span>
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

            <div className="flex items-center gap-1.5 pt-0.5">
              <button
                type="button"
                onClick={() => onChange({ ...options, paddingColor: 'transparent' })}
                className={`flex-1 py-1.5 px-2 rounded-md text-[11px] font-medium border flex items-center justify-center gap-1.5 cursor-pointer ${
                  options.paddingColor === 'transparent'
                    ? 'border-blue-600 bg-white text-gray-900 shadow-2xs'
                    : 'border-gray-200 bg-white text-gray-600'
                }`}
              >
                <span className="w-3 h-3 rounded-xs border border-gray-300 bg-transparency-grid" />
                <span>Transp.</span>
              </button>

              <button
                type="button"
                onClick={() => onChange({ ...options, paddingColor: '#ffffff' })}
                className={`flex-1 py-1.5 px-2 rounded-md text-[11px] font-medium border flex items-center justify-center gap-1.5 cursor-pointer ${
                  options.paddingColor === '#ffffff'
                    ? 'border-blue-600 bg-white text-gray-900 shadow-2xs'
                    : 'border-gray-200 bg-white text-gray-600'
                }`}
              >
                <span className="w-3 h-3 rounded-xs border border-gray-300 bg-white" />
                <span>Blanco</span>
              </button>

              <label
                className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-md px-2 py-1 cursor-pointer"
                title="Color personalizado"
              >
                <input
                  type="color"
                  value={options.paddingColor === 'transparent' ? '#ffffff' : options.paddingColor}
                  onChange={(e) => onChange({ ...options, paddingColor: e.target.value })}
                  className="w-4 h-4 rounded cursor-pointer bg-transparent border-0 p-0"
                />
                <span className="text-[11px] font-mono text-gray-500">
                  {options.paddingColor === 'transparent' ? 'Color' : options.paddingColor}
                </span>
              </label>
            </div>
          </div>
        )}

        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={handleRotate}
            className="h-8 px-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            title="Rotar 90 grados"
          >
            <RotateCw className="w-3.5 h-3.5 text-gray-500" />
            <span>Rotar{options.rotation > 0 ? ` ${options.rotation}°` : ''}</span>
          </button>

          <button
            type="button"
            onClick={() => onChange({ ...options, flipHorizontal: !options.flipHorizontal })}
            className={`h-8 px-2 rounded-lg border text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              options.flipHorizontal
                ? 'border-blue-600 bg-blue-50 text-blue-700'
                : 'border-gray-200 bg-white hover:bg-gray-50 text-gray-700'
            }`}
          >
            <FlipHorizontal className="w-3.5 h-3.5" />
            <span>Voltear H</span>
          </button>

          <button
            type="button"
            onClick={() => onChange({ ...options, flipVertical: !options.flipVertical })}
            className={`h-8 px-2 rounded-lg border text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              options.flipVertical
                ? 'border-blue-600 bg-blue-50 text-blue-700'
                : 'border-gray-200 bg-white hover:bg-gray-50 text-gray-700'
            }`}
          >
            <FlipVertical className="w-3.5 h-3.5" />
            <span>Voltear V</span>
          </button>
        </div>
      </div>

      {/* 3. Formato y Compresión */}
      <div className="p-4 space-y-3.5">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Formato de Salida
        </h2>

        <div className="grid grid-cols-4 gap-1.5">
          {(
            [
              { format: 'image/jpeg', label: 'JPG' },
              { format: 'image/png', label: 'PNG' },
              { format: 'image/webp', label: 'WebP' },
              { format: 'image/avif', label: 'AVIF' },
              { format: 'image/x-icon', label: 'ICO' },
              { format: 'image/svg+xml', label: 'SVG' },
              { format: 'image/bmp', label: 'BMP' },
            ] as const
          ).map((item) => {
            const isSelected = options.format === item.format;
            return (
              <button
                key={item.format}
                type="button"
                onClick={() => onChange({ ...options, format: item.format as OutputFormat })}
                className={`h-8 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'border-blue-600 bg-blue-600 text-white shadow-2xs'
                    : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {options.format !== 'image/png' &&
          options.format !== 'image/x-icon' &&
          options.format !== 'image/svg+xml' && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-600 font-medium">Calidad</span>
                <span className="font-mono tabular-nums text-gray-900 font-semibold">
                  {Math.round(options.quality * 100)}%
                </span>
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

        <div className="flex items-center justify-between gap-2">
          <label className="text-xs text-gray-600 font-medium shrink-0">
            Peso máx. (KB)
          </label>
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              placeholder="Sin límite"
              min="5"
              max="25000"
              value={options.maxFileSizeKB || ''}
              onChange={(e) =>
                onChange({
                  ...options,
                  maxFileSizeKB: e.target.value ? parseInt(e.target.value) : undefined,
                })
              }
              className="w-28 h-8 bg-gray-50 border border-gray-200 focus:border-blue-600 focus:bg-white rounded-lg px-2.5 text-gray-900 font-mono text-xs text-right focus:outline-none"
            />
            {options.maxFileSizeKB && (
              <button
                type="button"
                onClick={() => onChange({ ...options, maxFileSizeKB: undefined })}
                className="h-8 px-2 text-xs text-gray-500 hover:text-gray-900 bg-gray-100 rounded-lg cursor-pointer"
              >
                ×
              </button>
            )}
          </div>
        </div>

        <label className="flex items-center justify-between pt-1 cursor-pointer select-none">
          <div>
            <div className="text-xs font-medium text-gray-800">Nitidez al reducir</div>
            <div className="text-[11px] text-gray-500">Mejora bordes en miniaturas y logos</div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={options.sharpen}
            onClick={() => onChange({ ...options, sharpen: !options.sharpen })}
            className={`w-9 h-5 flex items-center rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
              options.sharpen ? 'bg-blue-600' : 'bg-gray-300'
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                options.sharpen ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </button>
        </label>
      </div>
    </div>
  );
};
