import React from 'react';
import { MapPin, Check, Building2 } from 'lucide-react';

interface PortalSimulatorProps {
  processedUrl?: string;
  logoWidth?: number;
  logoHeight?: number;
  portalName?: 'idealista' | 'fotocasa';
}

export const PortalSimulator: React.FC<PortalSimulatorProps> = ({
  processedUrl,
}) => {
  return (
    <div className="bg-[#FDFCF9] border border-[#E7E3D8] rounded-2xl p-5 shadow-[0_2px_12px_rgba(28,25,23,0.03)]">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#EFECE3]">
        <div className="flex items-center space-x-2">
          <Building2 className="w-4 h-4 text-[#C25E38]" />
          <div>
            <h3 className="font-serif text-base font-semibold text-[#1C1917] tracking-tight">
              Entorno de Integración en Portales
            </h3>
            <p className="text-xs text-[#78716C] mt-0.5">
              Inspección de legibilidad de marca sobre tarjetones de búsqueda
            </p>
          </div>
        </div>
        <span className="text-[11px] px-2.5 py-1 rounded-md bg-[#F6F4EE] text-[#57534E] border border-[#E7E3D8] font-mono">
          Maqueta de Producción
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Idealista Card Mockup */}
        <div className="bg-[#FAF9F5] rounded-xl p-4 border border-[#E7E3D8] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-[#EAE6DA] pb-2 mb-3">
              <span className="text-xs font-black tracking-tight text-[#C20E36]">
                idealista <span className="font-normal text-[11px] text-[#78716C]">/tools</span>
              </span>
              <span className="text-[10px] font-mono bg-[#FFFFFF] text-[#57534E] px-1.5 py-0.5 rounded border border-[#E7E3D8]">
                125 &times; 60 px
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-20 h-16 rounded-lg bg-[#EAE6DA] shrink-0 overflow-hidden relative flex items-center justify-center text-[10px] text-[#78716C] font-mono">
                1 / 18
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-[#1C1917] truncate">
                  Piso señorial en Almagro
                </div>
                <div className="text-[11px] text-[#78716C] flex items-center mt-0.5">
                  <MapPin className="w-3 h-3 mr-0.5 text-[#A8A29E]" />
                  <span>Chamberí, Madrid</span>
                </div>
                <div className="text-xs font-bold text-[#1C1917] mt-1 font-mono">
                  720.000 &euro;
                </div>
              </div>
            </div>
          </div>

          {/* Logo container */}
          <div className="mt-3.5 pt-2.5 border-t border-[#EAE6DA] flex items-center justify-between">
            <div className="flex items-center space-x-1 text-[11px] text-[#78716C]">
              <Check className="w-3 h-3 text-[#1C1917] stroke-[2.5]" />
              <span>Agencia Registrada</span>
            </div>

            <div className="w-[125px] h-[45px] bg-[#FFFFFF] border border-[#D8D4C8] rounded p-1 flex items-center justify-center shadow-2xs overflow-hidden">
              {processedUrl ? (
                <img
                  src={processedUrl}
                  alt="Logotipo"
                  className="max-w-full max-h-full object-contain"
                />
              ) : (
                <span className="text-[10px] text-[#A8A29E] font-mono">Espacio 125x60</span>
              )}
            </div>
          </div>
        </div>

        {/* Fotocasa Card Mockup */}
        <div className="bg-[#FAF9F5] rounded-xl p-4 border border-[#E7E3D8] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-[#EAE6DA] pb-2 mb-3">
              <span className="text-xs font-bold text-[#1C1917] tracking-tight">
                <span className="text-[#0284C7] font-black">foto</span>casa <span className="font-normal text-[11px] text-[#78716C]">pro</span>
              </span>
              <span className="text-[10px] font-mono bg-[#FFFFFF] text-[#57534E] px-1.5 py-0.5 rounded border border-[#E7E3D8]">
                160 &times; 80 px
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-20 h-16 rounded-lg bg-[#EAE6DA] shrink-0 overflow-hidden relative flex items-center justify-center text-[10px] text-[#78716C] font-mono">
                1 / 24
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-[#1C1917] truncate">
                  Ático con terraza panorámica
                </div>
                <div className="text-[11px] text-[#78716C] flex items-center mt-0.5">
                  <MapPin className="w-3 h-3 mr-0.5 text-[#A8A29E]" />
                  <span>Sarrià, Barcelona</span>
                </div>
                <div className="text-xs font-bold text-[#1C1917] mt-1 font-mono">
                  590.000 &euro;
                </div>
              </div>
            </div>
          </div>

          {/* Logo container */}
          <div className="mt-3.5 pt-2.5 border-t border-[#EAE6DA] flex items-center justify-between">
            <span className="text-[11px] text-[#78716C] truncate mr-2">
              Inmobiliaria Asociada
            </span>

            <div className="w-[120px] h-[40px] bg-[#FFFFFF] border border-[#D8D4C8] rounded p-1 flex items-center justify-center shadow-2xs overflow-hidden">
              {processedUrl ? (
                <img
                  src={processedUrl}
                  alt="Logotipo"
                  className="max-w-full max-h-full object-contain"
                />
              ) : (
                <span className="text-[10px] text-[#A8A29E] font-mono">Espacio 160x80</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
