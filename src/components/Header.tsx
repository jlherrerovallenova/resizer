import React from 'react';
import { Package, Compass } from 'lucide-react';

interface HeaderProps {
  onOpenPackModal: () => void;
  hasImages: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onOpenPackModal, hasImages }) => {
  return (
    <header className="border-b border-[#E7E3D8] bg-[#FDFCF9]/95 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand identity */}
        <div className="flex items-center space-x-3.5">
          <div className="w-9 h-9 rounded-xl bg-[#1C1917] text-[#F6F4EE] flex items-center justify-center font-serif text-base italic shadow-[0_1px_3px_rgba(28,25,23,0.1)] border border-[#38332E]">
            R
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <h1 className="font-serif text-lg font-semibold tracking-tight text-[#1C1917]">
                Resizer Atelier
              </h1>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#9C9484] hidden sm:inline">
                Redimensionador &middot; Conversor Universal
              </span>
            </div>
            <p className="text-[11px] text-[#78716C] -mt-0.5 hidden md:block">
              Escalado de cualquier imagen, cambio de formatos (WebP, JPG, PNG, AVIF, ICO) y optimización
            </p>
          </div>
        </div>

        {/* Actions & Tools */}
        <div className="flex items-center space-x-3">
          <div className="hidden lg:flex items-center space-x-1.5 text-xs text-[#78716C] px-2.5 py-1 rounded-lg bg-[#F6F4EE] border border-[#E7E3D8]">
            <Compass className="w-3.5 h-3.5 text-[#C25E38]" />
            <span className="font-mono text-[11px]">Procesamiento 100% Local en GPU</span>
          </div>

          {/* Secondary Specialized Feature */}
          <button
            onClick={onOpenPackModal}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer ${
              hasImages
                ? 'bg-[#F6F4EE] hover:bg-[#EFECE3] text-[#1C1917] border border-[#D8D4C8] shadow-2xs active:scale-[0.98]'
                : 'bg-[#F6F4EE] text-[#A8A29E] border border-[#E7E3D8] hover:text-[#1C1917]'
            }`}
            title="Herramienta especializada: Genera en 1 clic el pack para Idealista, Fotocasa y portales"
          >
            <Package className="w-3.5 h-3.5 text-[#C25E38]" />
            <span>Pack Inmobiliario</span>
            <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-[#EFECE3] text-[#78716C] border border-[#D8D4C8]">
              ZIP
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
