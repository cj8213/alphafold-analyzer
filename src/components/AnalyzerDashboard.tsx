import React, { useState } from 'react';
import { Upload, AlertCircle, FileJson } from 'lucide-react';
import ResultAnalyzer from './ResultAnalyzer';
import ChainAnalyzer from './ChainAnalyzer';

export default function AnalyzerDashboard() {
  const [resultJson, setResultJson] = useState<any | null>(null);
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const processFile = (file: File) => {
    setFileName(file.name);
    setGlobalError(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const json = JSON.parse(content);

        if (!json || typeof json !== 'object') {
          setGlobalError('The file does not contain a valid JSON object.');
          setResultJson(null);
          return;
        }
        setResultJson(json);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unknown error';
        setGlobalError(`Failed to parse file: ${msg}`);
        setResultJson(null);
      }
    };

    reader.onerror = () => {
      setGlobalError('Failed to read the file. It might be corrupted or locked.');
      setResultJson(null);
    };

    reader.readAsText(file);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) processFile(file);
  };

  return (
    <div className="mt-6 space-y-6">
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-5">
        <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4 mb-4">
          <FileJson className="w-5 h-5 text-indigo-600" />
          <h2 className="font-semibold text-slate-800 text-sm">Global Result Analyzers</h2>
        </div>

        <div 
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
          onDrop={(e) => { e.preventDefault(); setIsDragging(false); const file = e.dataTransfer.files?.[0]; if (file) processFile(file); }}
          className={`flex items-center gap-4 p-4 rounded-xl border-2 border-dashed transition-colors ${
            isDragging ? 'border-indigo-400 bg-indigo-50' : 'border-slate-200 bg-slate-50'
          }`}
        >
          <label className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-xl cursor-pointer transition-colors font-medium text-xs border border-indigo-200">
            <Upload className="w-4 h-4" />
            Browse Result JSON
            <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
          </label>
          <span className="text-xs text-slate-400 font-medium hidden sm:inline">or drag & drop JSON here</span>
          {fileName && <span className="text-xs text-slate-500 font-mono truncate max-w-[200px] ml-auto">{fileName}</span>}
        </div>

        {globalError && (
          <div className="mt-4 flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-xl border border-red-200 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {globalError}
          </div>
        )}
      </section>

      {resultJson && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <ResultAnalyzer resultJson={resultJson} />
          <ChainAnalyzer resultJson={resultJson} />
        </div>
      )}
    </div>
  );
}