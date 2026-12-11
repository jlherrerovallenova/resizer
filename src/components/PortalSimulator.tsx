import React from 'react';
import { MapPin, Check } from 'lucide-react';

interface PortalSimulatorProps {
  processedUrl?: string;
}

export const PortalSimulator: React.FC<PortalSimulatorProps> = ({ processedUrl }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-900">
            Vista previa en portales inmobiliarios
          </h3>
          <p className="text-xs text-gray-500">
            Comprueba la legibilidad del logotipo sobre las tarjetas reales de búsqueda
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Idealista */}
        <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-2.5 mb-3">
              <span className="text-xs font-bold tracking-tight text-[#D91B5C]">
                idealista <span className="font-normal text-[11px] text-gray-400">/tools</span>
              </span>
              <span className="text-[10px] font-mono bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                125 × 60 px
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-24 h-16 rounded-lg bg-gray-100 border border-gray-200 shrink-0 flex items-center justify-center text-[11px] text-gray-400 font-mono">
                1 / 18
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-gray-900 truncate">
                  Piso exterior en Almagro
                </div>
                <div className="text-[11px] text-gray-500 flex items-center mt-0.5">
                  <MapPin className="w-3 h-3 mr-1 text-gray-400" />
                  <span>Chamberí, Madrid</span>
                </div>
                <div className="text-xs font-bold text-gray-900 mt-1 font-mono">
                  720.000 &euro;
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-1 text-[11px] text-gray-500">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>Agencia verificada</span>
            </div>

            <div className="w-[125px] h-[45px] bg-white border border-gray-200 rounded p-1 flex items-center justify-center overflow-hidden">
              {processedUrl ? (
                <img
                  src={processedUrl}
                  alt="Logotipo Idealista"
                  className="max-w-full max-h-full object-contain"
                />
              ) : (
                <span className="text-[10px] text-gray-400 font-mono">125×60</span>
              )}
            </div>
          </div>
        </div>

        {/* Fotocasa */}
        <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-2.5 mb-3">
              <span className="text-xs font-bold text-gray-900 tracking-tight">
                <span className="text-[#0284C7] font-extrabold">foto</span>casa{' '}
                <span className="font-normal text-[11px] text-gray-400">pro</span>
              </span>
              <span className="text-[10px] font-mono bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                160 × 80 px
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-24 h-16 rounded-lg bg-gray-100 border border-gray-200 shrink-0 flex items-center justify-center text-[11px] text-gray-400 font-mono">
                1 / 24
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-gray-900 truncate">
                  Ático con terraza en Sarrià
                </div>
                <div className="text-[11px] text-gray-500 flex items-center mt-0.5">
                  <MapPin className="w-3 h-3 mr-1 text-gray-400" />
                  <span>Sarrià, Barcelona</span>
                </div>
                <div className="text-xs font-bold text-gray-900 mt-1 font-mono">
                  590.000 &euro;
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
            <span className="text-[11px] text-gray-500 truncate mr-2">
              Inmobiliaria asociada
            </span>

            <div className="w-[120px] h-[40px] bg-white border border-gray-200 rounded p-1 flex items-center justify-center overflow-hidden">
              {processedUrl ? (
                <img
                  src={processedUrl}
                  alt="Logotipo Fotocasa"
                  className="max-w-full max-h-full object-contain"
                />
              ) : (
                <span className="text-[10px] text-gray-400 font-mono">160×80</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
