import React, { useRef, useState, useEffect } from 'react';
import { Upload, Plus, Layers } from 'lucide-react';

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

  const loadDemoLogo = async () => {
    const svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600" viewBox="0 0 1200 600">
      <g transform="translate(140, 140)">
        <path d="M160 30 L40 140 L70 140 L70 290 L250 290 L250 140 L280 140 Z" fill="none" stroke="#1c1917" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"/>
        <line x1="160" y1="180" x2="160" y2="290" stroke="#1c1917" stroke-width="16" stroke-linecap="round"/>
        <circle cx="250" cy="80" r="22" fill="#c25e38" />
      </g>
      <text x="470" y="245" font-family="'Newsreader', Georgia, serif" font-weight="600" font-size="74" fill="#1c1917" letter-spacing="1">
        Áurea Living
      </text>
      <text x="475" y="315" font-family="'Plus Jakarta Sans', sans-serif" font-weight="600" font-size="26" fill="#c25e38" letter-spacing="10">
        PROPIEDADES SELECTAS
      </text>
      <text x="475" y="360" font-family="'Plus Jakarta Sans', sans-serif" font-weight="400" font-size="18" fill="#78716c" letter-spacing="4">
        MADRID &middot; BARCELONA &middot; VALENCIA
      </text>
    </svg>`;

    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    const file = new File([blob], 'logo_aurea_living.svg', { type: 'image/svg+xml' });
    onFilesSelected([file]);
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
          <span>Añadir otra imagen o logotipo al taller</span>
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
        {/* Architectural registration crosshairs at corners */}
        <div className="absolute top-3 left-3 text-[10px] font-mono text-[#D8D4C8] select-none pointer-events-none">+</div>
        <div className="absolute top-3 right-3 text-[10px] font-mono text-[#D8D4C8] select-none pointer-events-none">+</div>
        <div className="absolute bottom-3 left-3 text-[10px] font-mono text-[#D8D4C8] select-none pointer-events-none">+</div>
        <div className="absolute bottom-3 right-3 text-[10px] font-mono text-[#D8D4C8] select-none pointer-events-none">+</div>

        <div className="flex flex-col items-center max-w-md">
          <div className="w-13 h-13 mb-4 rounded-2xl bg-[#F6F4EE] border border-[#E7E3D8] flex items-center justify-center text-[#1C1917] shadow-xs">
            <Upload className="w-5 h-5 stroke-[1.75] text-[#C25E38]" />
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] mb-1.5 tracking-tight">
            Deposita aquí tu archivo maestro o logotipo
          </h3>
          <p className="text-xs text-[#78716C] mb-6 leading-relaxed">
            Acepta vectores y mapas de bits de cualquier resolución: SVG, PNG, JPG, WebP, AVIF o ICO.
            También puedes pulsar <kbd className="px-1.5 py-0.5 rounded bg-[#EFECE3] text-[#44403C] text-[11px] border border-[#D8D4C8] font-mono">Ctrl + V</kbd>.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              type="button"
              className="px-5 py-2.5 rounded-xl bg-[#1C1917] hover:bg-[#2E2A27] text-[#F6F4EE] font-medium text-xs transition-all duration-200 shadow-xs cursor-pointer active:scale-[0.98]"
            >
              Explorar archivos locales
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                loadDemoLogo();
              }}
              className="px-4 py-2.5 rounded-xl bg-[#F6F4EE] hover:bg-[#EFECE3] text-[#44403C] font-medium text-xs transition-all duration-200 border border-[#D8D4C8] flex items-center space-x-2 cursor-pointer shadow-2xs"
            >
              <Layers className="w-3.5 h-3.5 text-[#C25E38]" />
              <span>Cargar muestra editorial</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
