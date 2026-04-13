import { Atom, X } from 'lucide-react';
import { SelectedMetal } from '../../types';
import { METALS } from '../../data/metals';

interface Props {
  metals: SelectedMetal[];
  onToggle: (ccdCode: string, name: string) => void;
  onUpdateCopies: (ccdCode: string, copies: number) => void;
}

export default function MetalSection({ metals, onToggle, onUpdateCopies }: Props) {
  const selectedCodes = new Set(metals.map(m => m.ccdCode));

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50">
        <div className="flex items-center gap-2.5">
          <Atom className="w-4 h-4 text-cyan-600" />
          <h2 className="font-semibold text-slate-800 text-sm">Metal Ions</h2>
          {metals.length > 0 && (
            <span className="text-xs bg-cyan-100 text-cyan-700 px-2 py-0.5 rounded-full font-medium">
              {metals.length}
            </span>
          )}
        </div>
        <p className="text-xs text-slate-400">Click to select / deselect</p>
      </div>

      <div className="p-5 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {METALS.map(metal => {
            const selected = selectedCodes.has(metal.ccdCode);
            return (
              <button
                key={metal.ccdCode}
                type="button"
                onClick={() => onToggle(metal.ccdCode, metal.name)}
                title={metal.description}
                className={`relative flex flex-col items-center gap-1 px-3 py-3 rounded-xl border-2 transition-all text-center group ${
                  selected
                    ? 'border-cyan-400 bg-cyan-50 shadow-sm shadow-cyan-100'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded-md border ${metal.color}`}>
                  {metal.ccdCode}
                </span>
                <span className="text-xs font-semibold text-slate-700">{metal.name}</span>
                <span className="text-xs text-slate-400">{metal.symbol}</span>
                {selected && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-cyan-500 flex items-center justify-center">
                    <span className="text-white text-[9px] font-bold">✓</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {metals.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Selected Metal Ions</p>
            <div className="space-y-2">
              {metals.map(metal => {
                const def = METALS.find(m => m.ccdCode === metal.ccdCode);
                return (
                  <div key={metal.ccdCode} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-cyan-50 border border-cyan-100">
                    <span className={`text-xs font-bold font-mono px-2 py-1 rounded-lg border shrink-0 w-14 text-center ${def?.color ?? 'bg-slate-100 border-slate-200 text-slate-700'}`}>
                      {metal.ccdCode}
                    </span>
                    <span className="flex-1 text-xs text-slate-700">{metal.name}</span>
                    <div className="flex items-center gap-2 shrink-0">
                      <label className="text-xs text-slate-500">×</label>
                      <input
                        type="number"
                        min={1}
                        max={999}
                        value={metal.copies}
                        onChange={e => onUpdateCopies(metal.ccdCode, Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-16 px-2 py-1 text-xs text-center rounded-lg border border-cyan-200 bg-white outline-none focus:ring-2 focus:ring-cyan-400"
                      />
                      <button
                        type="button"
                        onClick={() => onToggle(metal.ccdCode, metal.name)}
                        className="p-1 rounded-lg hover:bg-red-100 text-slate-400 hover:text-red-500 transition-all"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
