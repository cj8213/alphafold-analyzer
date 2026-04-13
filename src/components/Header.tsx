import { Dna, FileJson } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-slate-900 border-b border-slate-700 shadow-lg">
      <div className="max-w-screen-2xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30">
            <Dna className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight leading-none">
              AlphaFold 3
              <span className="text-cyan-400 ml-1.5">Input Generator</span>
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">Build validated JSON input files for structure prediction</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-lg">
          <FileJson className="w-3.5 h-3.5 text-cyan-400" />
          <span>dialect: alphafold3 &nbsp;·&nbsp; version: 1</span>
        </div>
      </div>
    </header>
  );
}
