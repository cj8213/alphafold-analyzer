import { Plus, Dna } from 'lucide-react';
import { SequenceEntry, SequenceType } from '../../types';
import { indexToChainId } from '../../utils/chainIds';
import SequenceCard from './SequenceCard';

interface Props {
  sequences: SequenceEntry[];
  chainOffset: number;
  onAdd: (type: SequenceType) => void;
  onChange: (id: string, field: keyof SequenceEntry, value: string | number) => void;
  onRemove: (id: string) => void;
}

export default function SequenceSection({ sequences, chainOffset, onAdd, onChange, onRemove }: Props) {
  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50">
        <div className="flex items-center gap-2.5">
          <Dna className="w-4 h-4 text-cyan-600" />
          <h2 className="font-semibold text-slate-800 text-sm">Sequences</h2>
          {sequences.length > 0 && (
            <span className="text-xs bg-cyan-100 text-cyan-700 px-2 py-0.5 rounded-full font-medium">
              {sequences.length}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {(['protein', 'dna', 'rna'] as SequenceType[]).map(type => (
            <button
              key={type}
              type="button"
              onClick={() => onAdd(type)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all text-xs font-medium text-slate-600 hover:text-cyan-700"
            >
              <Plus className="w-3.5 h-3.5" />
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 space-y-4">
        {sequences.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mb-3">
              <Dna className="w-6 h-6 text-slate-300" />
            </div>
            <p className="text-sm text-slate-500 font-medium">No sequences added yet</p>
            <p className="text-xs text-slate-400 mt-1">Add protein, DNA, or RNA chains using the buttons above</p>
          </div>
        ) : (
          (() => {
            let runningIdx = chainOffset;
            return sequences.map((seq, i) => {
              const startId = indexToChainId(runningIdx);
              const chainLabel =
                seq.copies > 1
                  ? `${startId}–${indexToChainId(runningIdx + seq.copies - 1)}`
                  : startId;
              runningIdx += seq.copies;
              return (
                <SequenceCard
                  key={seq.internalId}
                  entry={seq}
                  index={i}
                  chainLabel={chainLabel}
                  onChange={onChange}
                  onRemove={onRemove}
                />
              );
            });
          })()
        )}
      </div>
    </section>
  );
}
