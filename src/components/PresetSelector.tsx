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
  const [activeTab, setActiveTab] = useState<'general' | 'redes' | 'web' | 'inmobiliario'>('general');

  const filteredPresets = PRESETS.filter((p) => p.category === activeTab);

  return (
    <div className="p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Plantillas
        </h2>
        <button
          type="button"
          onClick={onCustomClick}
          className={`text-[11px] font-medium px-2 py-0.5 rounded-md border flex items-center gap-1 transition-colors cursor-pointer ${
            isCustom
              ? 'bg-blue-50 text-blue-700 border-blue-200'
              : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
          }`}
        >
          <SlidersHorizontal className="w-3 h-3" />
          <span>Manual</span>
        </button>
      </div>

      {/* Category tabs */}
      <div className="grid grid-cols-4 gap-1 bg-gray-100 p-1 rounded-lg">
        {(
          [
            { id: 'general', label: 'General' },
            { id: 'redes', label: 'Redes' },
            { id: 'web', label: 'Web' },
            { id: 'inmobiliario', label: 'Portales' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'bg-white text-gray-900 shadow-2xs font-semibold'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Compact presets list */}
      <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto pr-0.5">
        {filteredPresets.map((preset) => {
          const isSelected = selectedPresetId === preset.id && !isCustom;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelectPreset(preset)}
              title={preset.description}
              className={`text-left px-2.5 py-2 rounded-lg border transition-all cursor-pointer flex flex-col justify-between gap-1 ${
                isSelected
                  ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600/20'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/70'
              }`}
            >
              <div className="flex items-start justify-between gap-1">
                <span
                  className={`text-[11px] font-medium leading-tight line-clamp-1 ${
                    isSelected ? 'text-blue-900' : 'text-gray-800'
                  }`}
                >
                  {preset.name}
                </span>
                {isSelected && <Check className="w-3 h-3 text-blue-600 shrink-0 mt-0.5" />}
              </div>
              <div className="flex items-center justify-between gap-1">
                <span className="text-[11px] font-mono tabular-nums text-gray-500">
                  {preset.width}×{preset.height}
                </span>
                {preset.badge && (
                  <span
                    className={`text-[9px] font-mono px-1 py-0.2 rounded ${
                      preset.portal === 'idealista'
                        ? 'bg-rose-50 text-rose-700'
                        : preset.portal === 'fotocasa'
                        ? 'bg-sky-50 text-sky-700'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {preset.badge}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
