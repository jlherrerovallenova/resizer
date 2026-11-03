import React, { useRef, useState, useEffect } from 'react';
import { Upload, Plus, Image as ImageIcon } from 'lucide-react';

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
      const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/') || /\.(png|jpe?g|webp|avif|svg|bmp|ico|gif)$/i.test(f.name));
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

    const sky = ctx.createLinearGradient(0, 0, 0, 1000);
    sky.addColorStop(0, '#E8DFD1');
    sky.addColorStop(0.5, '#F3ECE1');
    sky.addColorStop(1, '#FFFDF8');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 2400, 1600);

    ctx.fillStyle = 'rgba(217, 119, 74, 0.25)';
    ctx.beginPath();
    ctx.arc(1700, 480, 220, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#292524';
    ctx.beginPath();
    ctx.moveTo(300, 1600);
    ctx.lineTo(300, 700);
    ctx.lineTo(1300, 400);
    ctx.lineTo(1300, 1600);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#C25E38';
    ctx.beginPath();
    ctx.moveTo(1100, 1600);
    ctx.lineTo(1100, 600);
    ctx.lineTo(2100, 850);
    ctx.lineTo(2100, 1600);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#E7E3D8';
    for (let x = 450; x < 1200; x += 160) {
      for (let y = 800; y < 1450; y += 140) {
        ctx.fillRect(x, y, 90, 60);
      }
    }

    ctx.fillStyle = '#FDFCF9';
    ctx.font = '600 52px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Fotografía de Prueba · Arquitectura & Luz', 120, 180);
    ctx.font = '400 28px "JetBrains Mono", monospace';
    ctx.fillStyle = '#78716C';
    ctx.fillText('Resolución original: 2400 × 1600 px · Formato JPG', 120, 230);

    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], 'foto_muestra_arquitectura_2400x1600.jpg', { type: 'image/jpeg' });
        onFilesSelected([file]);
      }
    }, 'image/jpeg', 0.95);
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
          onClick={() => inputRef.current?.click()}
          className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl border border-dashed border-[#D8D4C8] bg-[#FDFCF9] hover:bg-[#F6F4EE] hover:border-[#1C1917] text-[#57534E] text-xs font-medium transition-all duration-200 cursor-pointer shadow-[0_1px_2px_rgba(28,25,23,0.03)]"
        >
          <Plus className="w-3.5 h-3.5 text-[#C25E38]" />
          <span>Añadir más fotos o imágenes a la cola</span>
        </button>
      </div>
    );
  }

  return (
    <div className="w-full">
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
        className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 p-8 sm:p-14 text-center flex flex-col items-center justify-center bg-[#FDFCF9] shadow-[0_2px_12px_rgba(28,25,23,0.04)] ${
          isDragging
            ? 'border-[#C25E38] bg-[#F7F4EB] scale-[1.005]'
            : 'border-[#D8D4C8] hover:border-[#A8A29E] hover:bg-[#FAF9F5]'
        }`}
      >
        <div className="flex flex-col items-center max-w-lg">
          <div className="w-14 h-14 mb-4 rounded-2xl bg-[#F6F4EE] border border-[#E7E3D8] flex items-center justify-center text-[#1C1917] shadow-xs">
            <Upload className="w-6 h-6 stroke-[1.75] text-[#C25E38]" />
          </div>

          <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mb-1.5 tracking-tight">
            Arrastra cualquier foto o imagen aquí
          </h3>
          <p className="text-xs text-[#78716C] mb-6 leading-relaxed max-w-md">
            Redimensiona a cualquier resolución, cambia el formato (WebP, JPG, PNG, AVIF, ICO) y optimiza el peso de tus archivos.
            Admite procesamiento individual o en lote. Pega también con <kbd className="px-1.5 py-0.5 rounded bg-[#EFECE3] text-[#44403C] text-[11px] border border-[#D8D4C8] font-mono">Ctrl + V</kbd>.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              type="button"
              className="px-5 py-2.5 rounded-xl bg-[#1C1917] hover:bg-[#2E2A27] text-[#F6F4EE] font-medium text-xs transition-all duration-200 shadow-xs cursor-pointer active:scale-[0.98]"
            >
              Seleccionar imágenes del ordenador
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                loadDemoPhoto();
              }}
              className="px-4 py-2.5 rounded-xl bg-[#F6F4EE] hover:bg-[#EFECE3] text-[#44403C] font-medium text-xs transition-all duration-200 border border-[#D8D4C8] flex items-center space-x-2 cursor-pointer shadow-2xs"
            >
              <ImageIcon className="w-3.5 h-3.5 text-[#C25E38]" />
              <span>Cargar foto de muestra</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
