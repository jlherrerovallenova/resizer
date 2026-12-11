import React, { useState } from 'react';
import JSZip from 'jszip';
import { X, Package, Check, Download, Loader2 } from 'lucide-react';
import { PRESETS, REAL_ESTATE_PACK_PRESETS } from '../utils/presets';
import { processImage } from '../utils/resizer';
import type { ImageItem } from '../types';

interface RealEstatePackModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeImage?: ImageItem;
  onNotify?: (title: string, message?: string) => void;
}

export const RealEstatePackModal: React.FC<RealEstatePackModalProps> = ({
  isOpen,
  onClose,
  activeImage,
  onNotify,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completedItems, setCompletedItems] = useState<string[]>([]);
  const [paddingColor, setPaddingColor] = useState<'transparent' | '#ffffff' | string>('transparent');

  if (!isOpen) return null;

  const handleGeneratePack = async () => {
    if (!activeImage) return;

    setIsGenerating(true);
    setProgress(0);
    setCompletedItems([]);

    const zip = new JSZip();
    const folderIdealista = zip.folder('01_Idealista');
    const folderFotocasa = zip.folder('02_Fotocasa');
    const folderOtros = zip.folder('03_Otros_Portales');
    const folderWeb = zip.folder('04_Web_Favicons');

    const total = REAL_ESTATE_PACK_PRESETS.length;

    for (let i = 0; i < total; i++) {
      const item = REAL_ESTATE_PACK_PRESETS[i];
      const preset = PRESETS.find((p) => p.id === item.presetId);

      if (preset) {
        const result = await processImage(activeImage.file, {
          width: preset.width,
          height: preset.height,
          keepAspectRatio: true,
          fitMode: preset.recommendedFit || 'contain',
          paddingColor,
          paddingPercent: 6,
          format: 'image/png',
          quality: 0.95,
          sharpen: true,
          maintainExactDimensions: true,
          rotation: 0,
          flipHorizontal: false,
          flipVertical: false,
        });

        if (item.presetId.startsWith('idealista')) {
          folderIdealista?.file(item.filename, result.blob);
        } else if (item.presetId.startsWith('fotocasa')) {
          folderFotocasa?.file(item.filename, result.blob);
        } else if (item.presetId.includes('favicon') || item.presetId.includes('apple')) {
          folderWeb?.file(item.filename, result.blob);
        } else {
          folderOtros?.file(item.filename, result.blob);
        }
      }

      setCompletedItems((prev) => [...prev, item.label]);
      setProgress(Math.round(((i + 1) / total) * 100));
    }

    const readmeContent = `PACK DE LOGOTIPOS PARA PORTALES INMOBILIARIOS
Archivo origen: ${activeImage.name}
Generado con Resizer

01. IDEALISTA (idealista/tools)
- logo_idealista_125x60.png
- logo_idealista_retina_250x120.png
- logo_idealista_ultra_375x180.png

02. FOTOCASA (Fotocasa Pro)
- logo_fotocasa_parrilla_160x80.png
- logo_fotocasa_ficha_300x100.png
- logo_fotocasa_pro_400x150.png

03. OTROS PORTALES
- Habitaclia (200x100 px)
- Pisos.com (240x120 px)

04. WEB & FAVICONS
- favicon_32x32.png
- apple_touch_icon_180x180.png
`;

    zip.file('LEEME_GUIA_PORTALES.txt', readmeContent);

    const content = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(content);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Pack_Inmobiliario_${activeImage.name.replace(/\.[^/.]+$/, '')}.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setIsGenerating(false);
    onNotify?.('Pack generado', 'El archivo .zip se ha descargado correctamente.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/40 backdrop-blur-xs animate-fade-in">
      <div className="bg-white border border-gray-200 rounded-xl max-w-lg w-full p-5 shadow-xl relative">
        <button
          type="button"
          onClick={onClose}
          disabled={isGenerating}
          className="absolute top-4 right-4 p-1 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-3 mb-4">
          <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
            <Package className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-gray-900">
              Exportar Pack Portales Inmobiliarios
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Genera un ZIP con todas las medidas oficiales para Idealista, Fotocasa, Habitaclia, Pisos.com y Web.
            </p>
          </div>
        </div>

        <div className="mb-4 bg-gray-50 p-3 rounded-lg border border-gray-200">
          <label className="text-xs font-medium text-gray-700 block mb-2">
            Fondo de los logotipos
          </label>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => setPaddingColor('transparent')}
              className={`h-8 px-2.5 rounded-lg border flex items-center justify-center gap-2 cursor-pointer ${
                paddingColor === 'transparent'
                  ? 'border-blue-600 bg-white text-gray-900 font-medium shadow-2xs'
                  : 'border-gray-200 bg-white text-gray-600'
              }`}
            >
              <span className="w-3.5 h-3.5 rounded-xs bg-transparency-grid border border-gray-300" />
              <span>Transparente (PNG)</span>
            </button>

            <button
              type="button"
              onClick={() => setPaddingColor('#ffffff')}
              className={`h-8 px-2.5 rounded-lg border flex items-center justify-center gap-2 cursor-pointer ${
                paddingColor === '#ffffff'
                  ? 'border-blue-600 bg-white text-gray-900 font-medium shadow-2xs'
                  : 'border-gray-200 bg-white text-gray-600'
              }`}
            >
              <span className="w-3.5 h-3.5 rounded-xs bg-white border border-gray-300" />
              <span>Blanco sólido</span>
            </button>
          </div>
        </div>

        <div className="space-y-1 max-h-52 overflow-y-auto mb-4 pr-1">
          {REAL_ESTATE_PACK_PRESETS.map((item) => {
            const isDone = completedItems.includes(item.label);
            return (
              <div
                key={item.presetId}
                className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs border ${
                  isDone
                    ? 'bg-emerald-50/60 border-emerald-200 text-gray-900'
                    : 'bg-white border-gray-100 text-gray-600'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Check
                    className={`w-3.5 h-3.5 ${
                      isDone ? 'text-emerald-600 stroke-[2.5]' : 'text-gray-300'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                <span className="font-mono text-[10px] text-gray-400">{item.filename}</span>
              </div>
            );
          })}
        </div>

        {isGenerating && (
          <div className="mb-4">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span className="flex items-center gap-1.5">
                <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
                <span>Generando archivos…</span>
              </span>
              <span className="font-mono tabular-nums text-gray-900 font-semibold">{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            disabled={isGenerating}
            className="h-9 px-3.5 rounded-lg text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleGeneratePack}
            disabled={isGenerating || !activeImage}
            className="h-9 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-semibold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Generando…</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Descargar ZIP</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
