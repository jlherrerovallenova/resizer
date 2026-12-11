import { useState, useEffect, useCallback, useRef } from 'react';
import JSZip from 'jszip';
import { Download, Loader2 } from 'lucide-react';
import { Header } from './components/Header';
import { Dropzone } from './components/Dropzone';
import { PresetSelector } from './components/PresetSelector';
import { ResizeControls } from './components/ResizeControls';
import { PreviewInspector } from './components/PreviewInspector';
import { BatchList } from './components/BatchList';
import { RealEstatePackModal } from './components/RealEstatePackModal';
import { ToastContainer, type ToastMessage } from './components/Toast';
import type { ImageItem, ResizeOptions, Preset } from './types';
import { processImage, loadImage, getExtension, formatBytes } from './utils/resizer';

export function App() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [activeImageId, setActiveImageId] = useState<string>('');
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>('fhd-1080p');
  const [isCustom, setIsCustom] = useState<boolean>(false);
  const [isPackModalOpen, setIsPackModalOpen] = useState<boolean>(false);
  const [canvasTab, setCanvasTab] = useState<'result' | 'original' | 'portals'>('result');
  const [isProcessingAll, setIsProcessingAll] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const headerFileInputRef = useRef<HTMLInputElement>(null);

  const addToast = useCallback((title: string, message?: string, type: 'success' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const [options, setOptions] = useState<ResizeOptions>({
    width: 1920,
    height: 1080,
    keepAspectRatio: true,
    fitMode: 'cover',
    paddingColor: 'transparent',
    paddingPercent: 0,
    format: 'image/jpeg',
    quality: 0.9,
    sharpen: false,
    maintainExactDimensions: true,
    rotation: 0,
    flipHorizontal: false,
    flipVertical: false,
  });

  const activeImage = images.find((img) => img.id === activeImageId);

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
    options.rotation,
    options.flipHorizontal,
    options.flipVertical,
  ]);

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
          originalFormat: file.type || 'image/jpeg',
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
        files.length === 1 ? 'Imagen cargada' : `${files.length} imágenes cargadas`,
        `${newItems[0].originalWidth} × ${newItems[0].originalHeight} px`
      );
    }
  };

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

    if (preset.category === 'inmobiliario') {
      setCanvasTab('portals');
    }

    addToast('Plantilla aplicada', `${preset.name} (${preset.width}×${preset.height} px)`, 'info');
  };

  const handleCustomClick = () => {
    setSelectedPresetId(null);
    setIsCustom(true);
  };

  const handleRemoveImage = (id: string) => {
    setImages((prev) => {
      const filtered = prev.filter((img) => img.id !== id);
      if (activeImageId === id) {
        setActiveImageId(filtered.length > 0 ? filtered[0].id : '');
      }
      return filtered;
    });
  };

  const handleClearAll = () => {
    setImages([]);
    setActiveImageId('');
    setCanvasTab('result');
  };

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

    addToast('Imagen exportada', filename);
  };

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
    link.download = `Resizer_Lote_${options.width}x${options.height}.${ext}.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setIsProcessingAll(false);
    addToast('Lote exportado', `${images.length} imágenes descargadas en ZIP`);
  };

  const ext = getExtension(options.format);
  const savingsPct =
    activeImage?.originalSize && activeImage?.processedSize
      ? Math.round(((activeImage.originalSize - activeImage.processedSize) / activeImage.originalSize) * 100)
      : 0;

  return (
    <div className="min-h-screen lg:h-screen bg-[#F3F4F6] text-gray-900 flex flex-col lg:overflow-hidden">
      <input
        ref={headerFileInputRef}
        type="file"
        accept="image/*,.svg,.ico,.bmp,.webp,.avif"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            handleFilesSelected(Array.from(e.target.files));
            e.target.value = '';
          }
        }}
      />

      <Header
        onOpenPackModal={() => setIsPackModalOpen(true)}
        onAddFilesClick={() => headerFileInputRef.current?.click()}
        onDownloadPrimary={images.length > 1 ? handleDownloadAllZip : handleDownloadSingle}
        hasImages={images.length > 0}
        imageCount={images.length}
        activeFilename={activeImage?.name}
        targetSummary={
          activeImage
            ? `${activeImage.processedWidth || options.width}×${activeImage.processedHeight || options.height} ${ext.toUpperCase()}`
            : undefined
        }
        isProcessing={activeImage?.isProcessing || isProcessingAll}
      />

      {images.length === 0 ? (
        <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
          <Dropzone onFilesSelected={handleFilesSelected} />
        </main>
      ) : (
        <main className="flex-1 min-h-0 flex flex-col lg:flex-row">
          {/* Left / Center Stage: Canvas + Filmstrip */}
          <section className="flex-1 min-w-0 min-h-[420px] lg:min-h-0 flex flex-col">
            <PreviewInspector
              originalUrl={activeImage?.previewUrl}
              originalWidth={activeImage?.originalWidth || 0}
              originalHeight={activeImage?.originalHeight || 0}
              processedUrl={activeImage?.processedUrl}
              processedWidth={activeImage?.processedWidth}
              processedHeight={activeImage?.processedHeight}
              isProcessing={activeImage?.isProcessing}
              outputFormat={options.format}
              activeTab={canvasTab}
              onTabChange={setCanvasTab}
              onNotify={addToast}
            />

            <BatchList
              items={images}
              activeId={activeImageId}
              onSelect={(id) => setActiveImageId(id)}
              onRemove={handleRemoveImage}
              onClearAll={handleClearAll}
              onDownloadAllZip={handleDownloadAllZip}
              onFilesSelected={handleFilesSelected}
              isProcessingAll={isProcessingAll}
            />
          </section>

          {/* Right Inspector Sidebar */}
          <aside className="w-full lg:w-[370px] xl:w-[390px] bg-white border-t lg:border-t-0 lg:border-l border-gray-200 flex flex-col shrink-0 lg:h-full">
            <div className="flex-1 overflow-y-auto divide-y divide-gray-200">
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

            {/* Sticky Export Summary & Primary CTA */}
            <div className="border-t border-gray-200 bg-gray-50 p-4 space-y-3 shrink-0">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-white border border-gray-200 rounded-lg px-2.5 py-2">
                  <div className="text-[10px] font-medium text-gray-500">Original</div>
                  <div className="font-mono tabular-nums font-medium text-gray-900 mt-0.5">
                    {activeImage?.originalWidth || 0}×{activeImage?.originalHeight || 0}
                  </div>
                  <div className="text-[11px] font-mono tabular-nums text-gray-500">
                    {formatBytes(activeImage?.originalSize || 0)}
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg px-2.5 py-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-medium text-gray-500">Salida</span>
                    {savingsPct > 0 && (
                      <span className="text-[10px] font-mono font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded">
                        -{savingsPct}%
                      </span>
                    )}
                  </div>
                  <div className="font-mono tabular-nums font-semibold text-gray-900 mt-0.5">
                    {activeImage?.processedWidth || 0}×{activeImage?.processedHeight || 0}
                  </div>
                  <div className="text-[11px] font-mono tabular-nums text-gray-700 font-medium">
                    {formatBytes(activeImage?.processedSize || 0)}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownloadSingle}
                disabled={!activeImage?.processedUrl || activeImage?.isProcessing}
                className="w-full h-10 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
              >
                {activeImage?.isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Procesando…</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>
                      Descargar {ext.toUpperCase()} ({activeImage?.processedWidth || options.width}×{activeImage?.processedHeight || options.height})
                    </span>
                  </>
                )}
              </button>
            </div>
          </aside>
        </main>
      )}

      <RealEstatePackModal
        isOpen={isPackModalOpen}
        onClose={() => setIsPackModalOpen(false)}
        activeImage={activeImage}
        onNotify={addToast}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
