import React, { useState } from 'react';
import { PRESETS } from '../utils/presets';
import type { Preset } from '../types';
import { SlidersHorizontal, Check } from 'lucide-react';

interface PresetSelectorProps {
  selectedPresetId: string | null;
  onSelectPreset: (preset: Preset) => void;
  onCustomClick: () => void;
  isCustom: boolean;
}

export const PresetSelector: React.FC<PresetSelectorProps> = ({
  selectedPresetId,
  onSelectPreset,
  onCustomClick,
  isCustom,
}) => {
  const [activeTab, setActiveTab] = useState<'inmobiliario' | 'web' | 'redes'>('inmobiliario');

  const filteredPresets = PRESETS.filter(p => p.category === activeTab);

  return (
    <div className="bg-[#FDFCF9] border border-[#E7E3D8] rounded-2xl p-5 shadow-[0_2px_12px_rgba(28,25,23,0.03)]">
      {/* Header with Serif title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-[#EFECE3]">
        <div>
          <h2 className="font-serif text-base font-semibold text-[#1C1917] tracking-tight">
            Plantillas Oficiales Homologadas
          </h2>
          <p className="text-xs text-[#78716C] mt-0.5">
            Formatos ajustados a los requerimientos técnicos de cada plataforma
          </p>
        </div>

        {/* Tab segmented control */}
        <div className="flex items-center space-x-1 bg-[#F6F4EE] p-1 rounded-xl border border-[#E7E3D8]">
          {(
            [
              { id: 'inmobiliario', label: 'Portales Inmobiliarios' },
              { id: 'web', label: 'Web & Favicon' },
              { id: 'redes', label: 'Redes' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#FDFCF9] text-[#1C1917] shadow-2xs font-semibold'
                  : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Preset cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[300px] overflow-y-auto pr-1">
        {filteredPresets.map((preset) => {
          const isSelected = selectedPresetId === preset.id && !isCustom;
          return (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className={`text-left p-3.5 rounded-xl border transition-all duration-200 relative flex flex-col justify-between cursor-pointer group ${
                isSelected
                  ? 'border-[#1C1917] bg-[#F7F4EB] shadow-[0_2px_8px_rgba(28,25,23,0.06)]'
                  : 'border-[#E7E3D8] bg-[#FDFCF9] hover:border-[#B6B0A2] hover:bg-[#FAF9F5]'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="font-medium text-xs text-[#1C1917] line-clamp-1 group-hover:text-[#C25E38] transition-colors">
                  {preset.name}
                </span>
                {preset.badge && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-medium tracking-tight shrink-0 ${
                    preset.portal === 'idealista'
                      ? 'bg-[#C20E36]/10 text-[#C20E36] border border-[#C20E36]/20'
                      : preset.portal === 'fotocasa'
                      ? 'bg-[#0284C7]/10 text-[#0284C7] border border-[#0284C7]/20'
                      : 'bg-[#EFECE3] text-[#57534E] border border-[#E7E3D8]'
                  }`}>
                    {preset.badge}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between text-xs pt-1.5 border-t border-[#EFECE3]">
                <span className="font-mono text-[#1C1917] font-semibold text-[11px]">
                  {preset.width} &times; {preset.height} px
                </span>
                {isSelected && (
                  <span className="flex items-center space-x-1 text-[#C25E38] text-[11px] font-semibold">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>Activo</span>
                  </span>
                )}
              </div>
            </button>
          );
        })}

        {/* Custom manual card */}
        <button
          onClick={onCustomClick}
          className={`text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between group ${
            isCustom
              ? 'border-[#1C1917] bg-[#F7F4EB] shadow-[0_2px_8px_rgba(28,25,23,0.06)]'
              : 'border-[#E7E3D8] bg-[#FDFCF9] hover:border-[#B6B0A2] hover:bg-[#FAF9F5]'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium text-xs text-[#1C1917] flex items-center space-x-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C25E38]" />
              <span>Dimensiones Libres</span>
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#EFECE3] text-[#57534E] border border-[#E7E3D8] font-mono">
              Manual
            </span>
          </div>
          <div className="text-[11px] text-[#78716C] mt-2 pt-1.5 border-t border-[#EFECE3]">
            Configura anchura, altura o proporción personalizada
          </div>
        </button>
      </div>
    </div>
  );
};
