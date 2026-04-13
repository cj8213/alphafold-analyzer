import { useState } from 'react';
import { Pill, Search, Plus, X, ChevronDown } from 'lucide-react';
import { SelectedLigand } from '../../types';
import { LIGANDS, LIGAND_CATEGORIES, LigandDef } from '../../data/ligands';

interface Props {
  ligands: SelectedLigand[];
  onAdd: (ligand: SelectedLigand) => void;
  onRemove: (ccdCode: string) => void;
  onUpdateCopies: (ccdCode: string, copies: number) => void;
}

export default function LigandSection({ ligands, onAdd, onRemove, onUpdateCopies }: Props) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [customCcd, setCustomCcd] = useState('');
  const [showBrowser, setShowBrowser] = useState(false);

  const selectedCodes = new Set(ligands.map(l => l.ccdCode));

  const filtered = LIGANDS.filter(l => {
    const inCategory = category === 'All' || l.category === category;
    const inSearch =
      !search ||
      l.ccdCode.toLowerCase().includes(search.toLowerCase()) ||
      l.name.toLowerCase().includes(search.toLowerCase());
    return inCategory && inSearch;
  });

  function toggleLigand(lig: LigandDef) {
    if (selectedCodes.has(lig.ccdCode)) {
      onRemove(lig.ccdCode);
    } else {
      onAdd({ ccdCode: lig.ccdCode, name: lig.name, copies: 1 });
    }
  }

  function addCustom() {
    const code = customCcd.trim().toUpperCase();
    if (!code || selectedCodes.has(code)) return;
    onAdd({ ccdCode: code, name: code, copies: 1 });
    setCustomCcd('');
  }

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50">
        <div className="flex items-center gap-2.5">
          <Pill className="w-4 h-4 text-cyan-600" />
          <h2 className="font-semibold text-slate-800 text-sm">Ligands</h2>
          {ligands.length > 0 && (
            <span className="text-xs bg-cyan-100 text-cyan-700 px-2 py-0.5 rounded-full font-medium">
              {ligands.length}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => setShowBrowser(v => !v)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all text-xs font-medium text-slate-600 hover:text-cyan-700"
        >
          <Search className="w-3.5 h-3.5" />
          Browse
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showBrowser ? 'rotate-180' : ''}`} />
        </button>
      </div>

      <div className="p-5 space-y-4">
        {showBrowser && (
          <div className="rounded-xl border border-slate-200 overflow-hidden">
            <div className="flex flex-col sm:flex-row gap-2 p-3 bg-slate-50 border-b border-slate-100">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search by name or CCD code..."
                  className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-cyan-400 bg-white"
                />
              </div>
              <div className="relative">
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="appearance-none text-xs px-3 py-2 pr-7 rounded-lg border border-slate-200 bg-white outline-none focus:ring-2 focus:ring-cyan-400 text-slate-700"
                >
                  <option value="All">All Categories</option>
                  {LIGAND_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <ChevronDown className="w-3 h-3 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
              </div>
            </div>
            <div className="max-h-64 overflow-y-auto divide-y divide-slate-50">
              {filtered.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">No ligands match your search</p>
              ) : (
                filtered.map(lig => (
                  <button
                    key={lig.ccdCode}
                    type="button"
                    onClick={() => toggleLigand(lig)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                      selectedCodes.has(lig.ccdCode)
                        ? 'bg-cyan-50 hover:bg-cyan-100'
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    <span className={`shrink-0 w-12 text-center text-xs font-bold font-mono px-1.5 py-1 rounded-md border ${
                      selectedCodes.has(lig.ccdCode)
                        ? 'bg-cyan-100 border-cyan-300 text-cyan-700'
                        : 'bg-slate-100 border-slate-200 text-slate-600'
                    }`}>
                      {lig.ccdCode}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-800 truncate">{lig.name}</p>
                      <p className="text-xs text-slate-400 truncate">{lig.description}</p>
                    </div>
                    <span className="shrink-0 text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{lig.category}</span>
                    {selectedCodes.has(lig.ccdCode) && (
                      <span className="shrink-0 w-4 h-4 rounded-full bg-cyan-500 flex items-center justify-center">
                        <span className="text-white text-[9px] font-bold">✓</span>
                      </span>
                    )}
                  </button>
                ))
              )}
            </div>
          </div>
        )}

        <div className="flex gap-2">
          <input
            type="text"
            value={customCcd}
            onChange={e => setCustomCcd(e.target.value.toUpperCase())}
            onKeyDown={e => e.key === 'Enter' && addCustom()}
            placeholder="Custom CCD code (e.g. 7BU)"
            maxLength={10}
            className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-cyan-400 hover:border-slate-300 transition-all"
          />
          <button
            type="button"
            onClick={addCustom}
            disabled={!customCcd.trim()}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium transition-all"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>

        {ligands.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Selected Ligands</p>
            <div className="space-y-2">
              {ligands.map(lig => (
                <div key={lig.ccdCode} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-cyan-50 border border-cyan-100">
                  <span className="text-xs font-bold font-mono text-cyan-800 bg-cyan-100 border border-cyan-200 px-2 py-1 rounded-lg w-14 text-center shrink-0">
                    {lig.ccdCode}
                  </span>
                  <span className="flex-1 text-xs text-slate-700 truncate">{lig.name}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <label className="text-xs text-slate-500">×</label>
                    <input
                      type="number"
                      min={1}
                      max={999}
                      value={lig.copies}
                      onChange={e => onUpdateCopies(lig.ccdCode, Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-16 px-2 py-1 text-xs text-center rounded-lg border border-cyan-200 bg-white outline-none focus:ring-2 focus:ring-cyan-400"
                    />
                    <button
                      type="button"
                      onClick={() => onRemove(lig.ccdCode)}
                      className="p-1 rounded-lg hover:bg-red-100 text-slate-400 hover:text-red-500 transition-all"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {ligands.length === 0 && !showBrowser && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center mb-2">
              <Pill className="w-5 h-5 text-slate-300" />
            </div>
            <p className="text-sm text-slate-500 font-medium">No ligands selected</p>
            <p className="text-xs text-slate-400 mt-1">Browse the library or enter a CCD code directly</p>
          </div>
        )}
      </div>
    </section>
  );
}
