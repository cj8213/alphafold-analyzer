import { Briefcase, Shuffle } from 'lucide-react';

interface Props {
  jobName: string;
  modelSeeds: string;
  onChange: (field: 'jobName' | 'modelSeeds', value: string) => void;
  errors: Record<string, string>;
}

export default function JobSettings({ jobName, modelSeeds, onChange, errors }: Props) {
  function randomSeed() {
    const seed = Math.floor(Math.random() * 1_000_000);
    const current = modelSeeds.trim();
    onChange('modelSeeds', current ? `${current}, ${seed}` : String(seed));
  }

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-slate-100 bg-slate-50">
        <Briefcase className="w-4 h-4 text-cyan-600" />
        <h2 className="font-semibold text-slate-800 text-sm">Job Settings</h2>
      </div>
      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
            Job Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={jobName}
            onChange={e => onChange('jobName', e.target.value)}
            placeholder="e.g. kinase_ATP_complex"
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 transition-all outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent ${
              errors.jobName ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          />
          {errors.jobName && (
            <p className="text-xs text-red-500 mt-1.5">{errors.jobName}</p>
          )}
          <p className="text-xs text-slate-400 mt-1.5">Used as the file name and JSON "name" field.</p>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
            Model Seeds
            <span className="ml-1 font-normal text-slate-400 normal-case">(optional, comma-separated)</span>
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={modelSeeds}
              onChange={e => onChange('modelSeeds', e.target.value)}
              placeholder="e.g. 42, 1337"
              className={`flex-1 px-3.5 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 transition-all outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent ${
                errors.modelSeeds ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            />
            <button
              type="button"
              onClick={randomSeed}
              title="Add random seed"
              className="flex items-center justify-center px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all text-slate-500 hover:text-cyan-600"
            >
              <Shuffle className="w-4 h-4" />
            </button>
          </div>
          {errors.modelSeeds && (
            <p className="text-xs text-red-500 mt-1.5">{errors.modelSeeds}</p>
          )}
          <p className="text-xs text-slate-400 mt-1.5">Leave empty to let AlphaFold 3 choose seeds automatically.</p>
        </div>
      </div>
    </section>
  );
}
