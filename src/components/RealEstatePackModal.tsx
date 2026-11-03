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

    const readmeContent = `DOSSIER DE LOGOTIPOS PARA PORTALES INMOBILIARIOS
Agencia / Archivo: ${activeImage.name}
Generado con Resizer Atelier

---
01. IDEALISTA (idealista/tools)
- logo_idealista_125x60.png: Medida oficial obligatoria mínima para listados y tarjetones de inmuebles.
- logo_idealista_retina_250x120.png: Resolución 2x recomendada para pantallas Retina y dispositivos móviles.
- logo_idealista_ultra_375x180.png: Máxima definición recomendada para la ficha corporativa.
* Procedimiento de subida: Acceder a idealista/tools -> Configuración (menú sup. der.) -> Empresa -> Cambiar logotipo.

02. FOTOCASA (Fotocasa Pro)
- logo_fotocasa_parrilla_160x80.png: Medida horizontal para parrilla de resultados y anuncios destacados.
- logo_fotocasa_ficha_300x100.png: Logotipo de barra lateral y ficha de inmueble.
- logo_fotocasa_pro_400x150.png: Logotipo en alta definición para el Microsite de agencia.
* Procedimiento de subida: Acceder a Fotocasa Pro -> Configuración de Agencia / Perfil -> Imagen corporativa.

03. OTROS PORTALES
- Habitaclia (200x100 px)
- Pisos.com (240x120 px)

04. WEB & FAVICONS
- favicon_32x32.png: Pestañas de navegadores web de escritorio.
- apple_touch_icon_180x180.png: Acceso directo en pantalla de inicio de smartphones.

Todos los archivos han sido procesados con submuestreo progresivo por potencias
de dos y filtro de micro-contraste adaptativo para garantizar la legibilidad en pantallas de cualquier densidad.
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

    if (onNotify) {
      onNotify('Pack generado con éxito', 'El archivo .zip ha sido descargado en tu equipo.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1917]/50 backdrop-blur-xs animate-fade-in">
      <div className="bg-[#FDFCF9] border border-[#E7E3D8] rounded-2xl max-w-lg w-full p-6 shadow-[0_20px_48px_rgba(28,25,23,0.16)] relative">
        <button
          onClick={onClose}
          disabled={isGenerating}
          className="absolute top-4 right-4 p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] hover:bg-[#F6F4EE] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start space-x-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#F6F4EE] border border-[#E7E3D8] flex items-center justify-center text-[#C25E38] shrink-0">
            <Package className="w-5 h-5 stroke-[1.75]" />
          </div>
          <div>
            <h2 className="font-serif text-lg font-semibold text-[#1C1917] tracking-tight">
              Exportar Dossier Completo de Portales
            </h2>
            <p className="text-xs text-[#78716C] mt-0.5">
              Genera todos los archivos clasificados para Idealista, Fotocasa y web en un archivo comprimido .zip.
            </p>
          </div>
        </div>

        {/* Background preference */}
        <div className="mb-4 bg-[#FBF9F5] p-3 rounded-xl border border-[#E7E3D8]">
          <label className="text-xs font-medium text-[#1C1917] block mb-2">
            Fondo de exportación para los logotipos:
          </label>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => setPaddingColor('transparent')}
              className={`p-2 rounded-lg border flex items-center justify-center space-x-2 cursor-pointer transition-all duration-150 ${
                paddingColor === 'transparent'
                  ? 'border-[#1C1917] bg-[#FFFFFF] text-[#1C1917] shadow-2xs font-medium'
                  : 'border-[#E7E3D8] bg-[#FBF9F5] text-[#78716C]'
              }`}
            >
              <div className="w-3.5 h-3.5 rounded bg-transparency-grid border border-[#D8D4C8]" />
              <span>Transparente (PNG)</span>
            </button>

            <button
              type="button"
              onClick={() => setPaddingColor('#ffffff')}
              className={`p-2 rounded-lg border flex items-center justify-center space-x-2 cursor-pointer transition-all duration-150 ${
                paddingColor === '#ffffff'
                  ? 'border-[#1C1917] bg-[#FFFFFF] text-[#1C1917] shadow-2xs font-medium'
                  : 'border-[#E7E3D8] bg-[#FBF9F5] text-[#78716C]'
              }`}
            >
              <div className="w-3.5 h-3.5 rounded bg-white border border-[#D8D4C8]" />
              <span>Fondo Blanco Puro</span>
            </button>
          </div>
        </div>

        {/* Checklist */}
        <div className="space-y-1.5 max-h-52 overflow-y-auto mb-5 pr-1">
          {REAL_ESTATE_PACK_PRESETS.map((item) => {
            const isDone = completedItems.includes(item.label);
            return (
              <div
                key={item.presetId}
                className={`flex items-center justify-between p-2 rounded-lg text-xs border transition-colors ${
                  isDone
                    ? 'bg-[#F7F4EB] border-[#C25E38]/30 text-[#1C1917]'
                    : 'bg-[#FFFFFF] border-[#EFECE3] text-[#78716C]'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Check
                    className={`w-3.5 h-3.5 ${
                      isDone ? 'text-[#C25E38] stroke-[2.5]' : 'text-[#D8D4C8]'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                <span className="font-mono text-[10px] text-[#A8A29E]">{item.filename}</span>
              </div>
            );
          })}
        </div>

        {/* Progress bar */}
        {isGenerating && (
          <div className="mb-4">
            <div className="flex justify-between text-xs text-[#78716C] mb-1">
              <span className="flex items-center space-x-1.5">
                <Loader2 className="w-3 h-3 animate-spin text-[#C25E38]" />
                <span>Generando archivos de alta resolución...</span>
              </span>
              <span className="font-mono text-[#1C1917] font-semibold">{progress}%</span>
            </div>
            <div className="w-full bg-[#EAE6DA] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#C25E38] h-full transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end space-x-2 pt-2 border-t border-[#EFECE3]">
          <button
            type="button"
            onClick={onClose}
            disabled={isGenerating}
            className="px-3.5 py-2 rounded-lg text-xs font-medium text-[#78716C] hover:text-[#1C1917] transition-colors cursor-pointer"
          >
            Cerrar
          </button>
          <button
            type="button"
            onClick={handleGeneratePack}
            disabled={isGenerating || !activeImage}
            className="px-4 py-2 rounded-xl bg-[#1C1917] hover:bg-[#2E2A27] disabled:opacity-40 text-[#F6F4EE] font-medium text-xs flex items-center space-x-2 shadow-xs cursor-pointer transition-all duration-200 active:scale-[0.98]"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C25E38]" />
                <span>Procesando...</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5 text-[#C25E38]" />
                <span>Descargar Archivo ZIP</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
