import React, { useRef, useState, useEffect } from 'react';
import { Upload, Plus, Image as ImageIcon, ShieldCheck, Layers, Sliders } from 'lucide-react';

interface DropzoneProps {
  onFilesSelected: (files: File[]) => void;
  compact?: boolean;
}

export const Dropzone: React.FC<DropzoneProps> = ({ onFilesSelected, compact = false }) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      const files: File[] = [];
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/')) {
          const file = items[i].getAsFile();
          if (file) files.push(file);
        }
      }
      if (files.length > 0) {
        onFilesSelected(files);
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [onFilesSelected]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files = Array.from(e.dataTransfer.files).filter(
        (f) => f.type.startsWith('image/') || /\.(png|jpe?g|webp|avif|svg|bmp|ico|gif)$/i.test(f.name)
      );
      if (files.length > 0) {
        onFilesSelected(files);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFilesSelected(Array.from(e.target.files));
      e.target.value = '';
    }
  };

  const loadDemoPhoto = async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 2400;
    canvas.height = 1600;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sky = ctx.createLinearGradient(0, 0, 0, 1600);
    sky.addColorStop(0, '#0F172A');
    sky.addColorStop(0.55, '#1E293B');
    sky.addColorStop(1, '#334155');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 2400, 1600);

    ctx.fillStyle = 'rgba(59, 130, 246, 0.22)';
    ctx.beginPath();
    ctx.arc(1780, 440, 260, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0B1120';
    ctx.beginPath();
    ctx.moveTo(260, 1600);
    ctx.lineTo(260, 680);
    ctx.lineTo(1260, 380);
    ctx.lineTo(1260, 1600);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#2563EB';
    ctx.beginPath();
    ctx.moveTo(1120, 1600);
    ctx.lineTo(1120, 580);
    ctx.lineTo(2120, 840);
    ctx.lineTo(2120, 1600);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(248, 250, 252, 0.85)';
    for (let x = 400; x < 1160; x += 150) {
      for (let y = 780; y < 1450; y += 130) {
        ctx.fillRect(x, y, 82, 54);
      }
    }

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '600 50px Inter, system-ui, sans-serif';
    ctx.fillText('Muestra · Fotografía 2400 × 1600 px', 120, 175);
    ctx.font = '400 28px "JetBrains Mono", monospace';
    ctx.fillStyle = '#94A3B8';
    ctx.fillText('JPEG · Lista para redimensionar y optimizar', 120, 228);

    canvas.toBlob(
      (blob) => {
        if (blob) {
          const file = new File([blob], 'muestra_2400x1600.jpg', { type: 'image/jpeg' });
          onFilesSelected([file]);
        }
      },
      'image/jpeg',
      0.95
    );
  };

  if (compact) {
    return (
      <div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*,.svg,.ico,.bmp,.webp,.avif"
          multiple
          className="hidden"
          onChange={handleChange}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="h-14 px-3 rounded-lg border border-dashed border-gray-300 bg-gray-50 hover:bg-blue-50/50 hover:border-blue-400 text-gray-600 hover:text-blue-700 text-xs font-medium flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer shrink-0"
          title="Añadir más imágenes"
        >
          <Plus className="w-4 h-4" />
          <span className="text-[11px]">Añadir</span>
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <input
        ref={inputRef}
        type="file"
        accept="image/*,.svg,.ico,.bmp,.webp,.avif"
        multiple
        className="hidden"
        onChange={handleChange}
      />

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-150 bg-white p-10 sm:p-14 text-center flex flex-col items-center justify-center shadow-xs ${
          isDragging
            ? 'border-blue-500 bg-blue-50/40 ring-4 ring-blue-500/10'
            : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50/40'
        }`}
      >
        <div className="w-12 h-12 mb-4 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
          <Upload className="w-5 h-5" />
        </div>

        <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 tracking-tight">
          Sube o arrastra tus imágenes
        </h1>
        <p className="mt-2 text-sm text-gray-500 max-w-md">
          Redimensiona, recorta y convierte formatos al instante. Compatible con procesamiento por lotes y{' '}
          <kbd className="px-1.5 py-0.5 rounded bg-gray-100 text-gray-700 text-xs border border-gray-200 font-mono">
            Ctrl+V
          </kbd>
          .
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            className="h-10 px-5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors shadow-xs cursor-pointer"
          >
            Seleccionar archivos
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              loadDemoPhoto();
            }}
            className="h-10 px-4 rounded-lg bg-white hover:bg-gray-50 text-gray-700 font-medium text-sm border border-gray-300 flex items-center gap-2 transition-colors cursor-pointer"
          >
            <ImageIcon className="w-4 h-4 text-gray-500" />
            <span>Probar con imagen de ejemplo</span>
          </button>
        </div>

        <div className="mt-6 pt-5 border-t border-gray-100 w-full flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-500">
          <span className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-gray-400" />
            JPG, PNG, WebP, AVIF, ICO, SVG, BMP
          </span>
          <span className="flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-gray-400" />
            Límite por KB y plantillas para portales
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Procesado 100 % local en tu navegador
          </span>
        </div>
      </div>
    </div>
  );
};
