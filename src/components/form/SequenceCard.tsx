import { Trash2, ChevronDown, Info } from 'lucide-react';
import { SequenceEntry, SequenceType } from '../../types';
import { validateSequenceStr, cleanSequence } from '../../utils/validate';

interface Props {
  entry: SequenceEntry;
  index: number;
  chainLabel: string;
  onChange: (id: string, field: keyof SequenceEntry, value: string | number) => void;
  onRemove: (id: string) => void;
}

const TYPE_COLORS: Record<SequenceType, string> = {
  protein: 'bg-cyan-50 border-cyan-200 text-cyan-700',
  dna: 'bg-emerald-50 border-emerald-200 text-emerald-700',
  rna: 'bg-amber-50 border-amber-200 text-amber-700',
};

const TYPE_PLACEHOLDERS: Record<SequenceType, string> = {
  protein: `>chain_A (optional header)\nMKLVVVGAGGVGKSALTIQLIQNHFVDEYDPTIEDSYRKQVVIDGETCLLDILDTAGQEEYSAMRDQYMRTGEGFLCVFAINNTKSFEDIHHQYREQLAKAMADE...`,
  dna: `>strand_1 (optional header)\nATCGATCGATCGATCG...`,
  rna: `>rna_1 (optional header)\nAUCGAUCGAUCGAUCG...`,
};

export default function SequenceCard({ entry, index, chainLabel, onChange, onRemove }: Props) {
  const clean = cleanSequence(entry.sequence);
  const error = entry.sequence.trim() ? validateSequenceStr(entry.sequence, entry.type) : null;
  const residueCount = clean.length;

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden group transition-shadow hover:shadow-md">
      <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 border-b border-slate-100">
        <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-slate-200 text-slate-700 text-xs font-bold font-mono shrink-0">
          {chainLabel}
        </span>
        <span className="text-xs text-slate-400">Chain {index + 1}</span>

        <div className="relative ml-auto">
          <select
            value={entry.type}
            onChange={e => onChange(entry.internalId, 'type', e.target.value)}
            className={`appearance-none text-xs font-semibold px-3 py-1.5 pr-7 rounded-lg border cursor-pointer outline-none focus:ring-2 focus:ring-cyan-400 ${TYPE_COLORS[entry.type]}`}
          >
            <option value="protein">Protein</option>
            <option value="dna">DNA</option>
            <option value="rna">RNA</option>
          </select>
          <ChevronDown className="w-3 h-3 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none opacity-60" />
        </div>

        <div className="flex items-center gap-1.5">
          <label className="text-xs text-slate-500 shrink-0">Copies</label>
          <input
            type="number"
            min={1}
            max={99}
            value={entry.copies}
            onChange={e => onChange(entry.internalId, 'copies', Math.max(1, parseInt(e.target.value) || 1))}
            className="w-14 px-2 py-1.5 text-xs text-center rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>

        <button
          type="button"
          onClick={() => onRemove(entry.internalId)}
          className="p-1.5 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all"
          title="Remove chain"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4">
        <textarea
          value={entry.sequence}
          onChange={e => onChange(entry.internalId, 'sequence', e.target.value)}
          placeholder={TYPE_PLACEHOLDERS[entry.type]}
          rows={5}
          spellCheck={false}
          className={`w-full px-3.5 py-3 rounded-xl border text-sm font-mono text-slate-800 placeholder-slate-300 resize-y transition-all outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent leading-relaxed ${
            error ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50 hover:border-slate-300'
          }`}
        />
        <div className="flex items-start justify-between mt-2 gap-3">
          {error ? (
            <p className="text-xs text-red-500 flex items-center gap-1">
              <Info className="w-3.5 h-3.5 shrink-0" />
              {error}
            </p>
          ) : residueCount > 0 ? (
            <p className="text-xs text-emerald-600 font-medium">
              {residueCount.toLocaleString()} {entry.type === 'protein' ? 'residues' : 'bases'} detected
            </p>
          ) : (
            <p className="text-xs text-slate-400">Paste FASTA or raw sequence (header line optional)</p>
          )}
        </div>
      </div>
    </div>
  );
}
