import { useState, useEffect, useCallback } from 'react';
import JSZip from 'jszip';
import { Header } from './components/Header';
import { Dropzone } from './components/Dropzone';
import { PresetSelector } from './components/PresetSelector';
import { ResizeControls } from './components/ResizeControls';
import { PreviewInspector } from './components/PreviewInspector';
import { PortalSimulator } from './components/PortalSimulator';
import { BatchList } from './components/BatchList';
import { RealEstatePackModal } from './components/RealEstatePackModal';
import { ToastContainer, type ToastMessage } from './components/Toast';
import type { ImageItem, ResizeOptions, Preset } from './types';
import { processImage, loadImage, getExtension } from './utils/resizer';
import {
  Package,
  BookOpen,
} from 'lucide-react';

export function App() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [activeImageId, setActiveImageId] = useState<string>('');
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>('idealista-min');
  const [isCustom, setIsCustom] = useState<boolean>(false);
  const [isPackModalOpen, setIsPackModalOpen] = useState<boolean>(false);
  const [isProcessingAll, setIsProcessingAll] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Add toast helper
  const addToast = useCallback((title: string, message?: string, type: 'success' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Resize settings (defaults tailored for Idealista logo 125x60)
  const [options, setOptions] = useState<ResizeOptions>({
    width: 125,
    height: 60,
    keepAspectRatio: true,
    fitMode: 'contain',
    paddingColor: 'transparent',
    paddingPercent: 6,
    format: 'image/png',
    quality: 0.95,
    sharpen: true,
    maintainExactDimensions: true,
  });

  const activeImage = images.find((img) => img.id === activeImageId);

  // Reprocess image helper
  const reprocessImage = useCallback(
    async (item: ImageItem, currentOptions: ResizeOptions): Promise<ImageItem> => {
      try {
        const result = await processImage(item.file, currentOptions);
        return {
          ...item,
          processedUrl: result.url,
          processedBlob: result.blob,
          processedWidth: result.width,
          processedHeight: result.height,
          processedSize: result.size,
          isProcessing: false,
          error: undefined,
        };
      } catch (err: any) {
        console.error('Error procesando imagen:', err);
        return {
          ...item,
          isProcessing: false,
          error: err.message || 'Error al procesar la imagen',
        };
      }
    },
    []
  );

  // Debounced auto-reprocess
  useEffect(() => {
    if (!activeImage) return;

    let isMounted = true;

    setImages((prev) =>
      prev.map((img) => (img.id === activeImageId ? { ...img, isProcessing: true } : img))
    );

    const debounceTimer = setTimeout(async () => {
      const updated = await reprocessImage(activeImage, options);
      if (isMounted) {
        setImages((prev) => prev.map((img) => (img.id === activeImageId ? updated : img)));
      }
    }, 150);

    return () => {
      isMounted = false;
      clearTimeout(debounceTimer);
    };
  }, [
    activeImageId,
    options.width,
    options.height,
    options.fitMode,
    options.paddingColor,
    options.paddingPercent,
    options.format,
    options.quality,
    options.sharpen,
    options.maxFileSizeKB,
  ]);

  // Handle file selection
  const handleFilesSelected = async (files: File[]) => {
    const newItems: ImageItem[] = [];

    for (const file of files) {
      try {
        const img = await loadImage(file);
        const id = Math.random().toString(36).substring(2, 9);
        const previewUrl = URL.createObjectURL(file);

        newItems.push({
          id,
          file,
          name: file.name,
          originalWidth: img.naturalWidth || img.width,
          originalHeight: img.naturalHeight || img.height,
          originalSize: file.size,
          originalFormat: file.type || 'image/png',
          previewUrl,
          isProcessing: true,
        });
      } catch (err) {
        console.error('Error al precargar archivo:', err);
      }
    }

    if (newItems.length > 0) {
      setImages((prev) => [...prev, ...newItems]);
      if (!activeImageId) {
        setActiveImageId(newItems[0].id);
      }
      addToast(
        files.length === 1 ? 'Archivo cargado' : `${files.length} archivos cargados`,
        'Listos para calibrar y exportar'
      );
    }
  };

  // Preset Selection
  const handleSelectPreset = (preset: Preset) => {
    setSelectedPresetId(preset.id);
    setIsCustom(false);
    setOptions((prev) => ({
      ...prev,
      width: preset.width,
      height: preset.height,
      format: preset.format || prev.format,
      fitMode: preset.recommendedFit || prev.fitMode,
      keepAspectRatio: preset.recommendedFit === 'contain',
    }));
    addToast('Plantilla aplicada', `${preset.name} (${preset.width} × ${preset.height} px)`, 'info');
  };

  const handleCustomClick = () => {
    setSelectedPresetId(null);
    setIsCustom(true);
  };

  // Remove single image
  const handleRemoveImage = (id: string) => {
    setImages((prev) => {
      const filtered = prev.filter((img) => img.id !== id);
      if (activeImageId === id) {
        setActiveImageId(filtered.length > 0 ? filtered[0].id : '');
      }
      return filtered;
    });
  };

  // Clear all images
  const handleClearAll = () => {
    setImages([]);
    setActiveImageId('');
  };

  // Download single image
  const handleDownloadSingle = () => {
    if (!activeImage || !activeImage.processedBlob) return;
    const ext = getExtension(options.format);
    const baseName = activeImage.name.replace(/\.[^/.]+$/, '');
    const filename = `${baseName}_${activeImage.processedWidth}x${activeImage.processedHeight}.${ext}`;

    const link = document.createElement('a');
    link.href = activeImage.processedUrl || '';
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    addToast('Descarga iniciada', filename);
  };

  // Download batch zip
  const handleDownloadAllZip = async () => {
    if (images.length === 0) return;
    setIsProcessingAll(true);

    const zip = new JSZip();
    const ext = getExtension(options.format);

    for (const item of images) {
      const result = await processImage(item.file, options);
      const baseName = item.name.replace(/\.[^/.]+$/, '');
      zip.file(`${baseName}_${result.width}x${result.height}.${ext}`, result.blob);
    }

    const content = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(content);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Lote_Redimensionado_${options.width}x${options.height}.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setIsProcessingAll(false);
    addToast('Lote descargado', `Lote completo con ${images.length} imágenes en formato ZIP`);
  };

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#1C1917] flex flex-col selection:bg-[#C25E38] selection:text-white">
      <Header
        onOpenPackModal={() => setIsPackModalOpen(true)}
        hasImages={images.length > 0}
      />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 w-full space-y-6">
        {/* Asymmetric Editorial Hero Notice */}
        <div className="bg-[#FDFCF9] border border-[#E7E3D8] rounded-2xl p-6 shadow-[0_2px_12px_rgba(28,25,23,0.03)] flex flex-col md:flex-row items-start md:items-center justify-between gap-5 relative overflow-hidden">
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2.5">
              <span className="font-serif italic text-base font-medium text-[#C25E38]">
                Protocolo de Calidad
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[#F6F4EE] text-[#57534E] border border-[#E7E3D8]">
                idealista/tools &middot; Fotocasa Pro
              </span>
            </div>
            <p className="text-xs text-[#57534E] max-w-3xl leading-relaxed">
              Idealista requiere logotipos horizontales en tarjetón de al menos <strong>125 &times; 60 px</strong>.
              Fotocasa emplea especificaciones apaisadas para la parrilla de resultados (<strong>160 &times; 80 px</strong>) y microsites (<strong>400 &times; 150 px</strong>).
              El motor ejecuta un submuestreo progresivo por potencias para mantener la nitidez tipográfica sin halos ni pixelado.
            </p>
          </div>

          {images.length > 0 && (
            <button
              onClick={() => setIsPackModalOpen(true)}
              className="shrink-0 px-4 py-2.5 rounded-xl bg-[#1C1917] hover:bg-[#2E2A27] text-[#F6F4EE] font-medium text-xs flex items-center space-x-2 shadow-xs cursor-pointer transition-all duration-200 active:scale-[0.98]"
            >
              <Package className="w-3.5 h-3.5 text-[#C25E38]" />
              <span>Generar Dossier (.zip)</span>
            </button>
          )}
        </div>

        {/* Empty state or workspace */}
        {images.length === 0 ? (
          <Dropzone onFilesSelected={handleFilesSelected} />
        ) : (
          <div className="space-y-6">
            <div className="space-y-3">
              <BatchList
                items={images}
                activeId={activeImageId}
                onSelect={(id) => setActiveImageId(id)}
                onRemove={handleRemoveImage}
                onClearAll={handleClearAll}
                onDownloadAllZip={handleDownloadAllZip}
                isProcessingAll={isProcessingAll}
              />
              <Dropzone onFilesSelected={handleFilesSelected} compact />
            </div>

            {/* Asymmetric 2-Column Creative Workbench */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Preset Selector & Controls (5 Cols) */}
              <div className="lg:col-span-5 space-y-6">
                <PresetSelector
                  selectedPresetId={selectedPresetId}
                  onSelectPreset={handleSelectPreset}
                  onCustomClick={handleCustomClick}
                  isCustom={isCustom}
                />

                <ResizeControls
                  options={options}
                  onChange={setOptions}
                  originalWidth={activeImage?.originalWidth || 0}
                  originalHeight={activeImage?.originalHeight || 0}
                />
              </div>

              {/* Right Column: Preview Inspector & Portal Simulator (7 Cols) */}
              <div className="lg:col-span-7 space-y-6">
                <PreviewInspector
                  originalUrl={activeImage?.previewUrl}
                  originalWidth={activeImage?.originalWidth || 0}
                  originalHeight={activeImage?.originalHeight || 0}
                  originalSize={activeImage?.originalSize || 0}
                  processedUrl={activeImage?.processedUrl}
                  processedWidth={activeImage?.processedWidth}
                  processedHeight={activeImage?.processedHeight}
                  processedSize={activeImage?.processedSize}
                  isProcessing={activeImage?.isProcessing}
                  filename={activeImage?.name || 'logo.png'}
                  outputFormat={options.format}
                  onDownload={handleDownloadSingle}
                  onNotify={addToast}
                />

                <PortalSimulator
                  processedUrl={activeImage?.processedUrl}
                  logoWidth={activeImage?.processedWidth}
                  logoHeight={activeImage?.processedHeight}
                  portalName="idealista"
                />
              </div>
            </div>
          </div>
        )}

        {/* Criterios Técnicos para Logotipos Inmobiliarios */}
        <section className="bg-[#FDFCF9] border border-[#E7E3D8] rounded-2xl p-6 text-xs text-[#57534E] space-y-4 shadow-[0_2px_12px_rgba(28,25,23,0.02)]">
          <div className="flex items-center space-x-2 text-[#1C1917] font-semibold text-sm">
            <BookOpen className="w-4 h-4 text-[#C25E38]" />
            <span className="font-serif text-base tracking-tight">Directrices Técnicas para Identidad Inmobiliaria</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            <div className="bg-[#FBF9F5] p-4 rounded-xl border border-[#E7E3D8] space-y-1.5">
              <span className="text-[#1C1917] font-semibold block text-xs">
                1. Fondo Transparente o Contenedor Sólido
              </span>
              <p className="leading-relaxed text-[#78716C]">
                En Idealista el fondo del tarjetón es blanco. Si el logotipo tiene tipografía blanca o clara, debe exportarse con fondo blanco puro o corporativo para evitar que las letras se vuelvan invisibles.
              </p>
            </div>

            <div className="bg-[#FBF9F5] p-4 rounded-xl border border-[#E7E3D8] space-y-1.5">
              <span className="text-[#1C1917] font-semibold block text-xs">
                2. Política Estricta sobre Fotografías
              </span>
              <p className="leading-relaxed text-[#78716C]">
                Fotocasa e Idealista penalizan o rechazan los anuncios cuyas fotos contengan marcas de agua o sellos comerciales sobreimpresos. El logotipo debe cargarse únicamente en el apartado corporativo de empresa.
              </p>
            </div>

            <div className="bg-[#FBF9F5] p-4 rounded-xl border border-[#E7E3D8] space-y-1.5">
              <span className="text-[#1C1917] font-semibold block text-xs">
                3. Submuestreo por Potencias
              </span>
              <p className="leading-relaxed text-[#78716C]">
                La reducción en cascada previene la pérdida de contraste en caracteres de menos de 4 píxeles de altura, manteniendo identificable la marca de la agencia incluso en pantallas móviles.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E7E3D8] bg-[#FDFCF9] py-4 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#78716C] gap-2">
          <div className="flex items-center space-x-2">
            <span className="font-serif font-semibold text-[#1C1917]">Atelier Resizer</span>
            <span>&middot;</span>
            <span>Edición y Calibración Gráfica Profesional</span>
          </div>
          <div className="font-mono text-[11px] text-[#A8A29E]">
            Procesamiento 100% local en navegador &middot; Privado y confidencial
          </div>
        </div>
      </footer>

      {/* Pack Inmobiliario Modal */}
      <RealEstatePackModal
        isOpen={isPackModalOpen}
        onClose={() => setIsPackModalOpen(false)}
        activeImage={activeImage}
        onNotify={addToast}
      />

      {/* Toast Notification Container */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
