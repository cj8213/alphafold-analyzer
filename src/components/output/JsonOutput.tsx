import { useState } from 'react';
import { Copy, Download, CheckCircle2, AlertCircle, FileJson, ChevronRight } from 'lucide-react';
import { AF3Json } from '../../types';
import { ValidationError } from '../../types';
import { downloadJson } from '../../utils/buildJson';

interface Props {
  json: AF3Json;
  errors: ValidationError[];
  isValid: boolean;
}

function highlight(jsonStr: string): string {
  return jsonStr
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
      match => {
        if (/^"/.test(match)) {
          if (/:$/.test(match)) return `<span class="json-key">${match}</span>`;
          return `<span class="json-string">${match}</span>`;
        }
        if (/true|false/.test(match)) return `<span class="json-bool">${match}</span>`;
        if (/null/.test(match)) return `<span class="json-null">${match}</span>`;
        return `<span class="json-number">${match}</span>`;
      }
    );
}

export default function JsonOutput({ json, errors, isValid }: Props) {
  const [copied, setCopied] = useState(false);

  const jsonStr = JSON.stringify(json, null, 2);

  function handleCopy() {
    navigator.clipboard.writeText(jsonStr).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handleDownload() {
    if (!isValid) return;
    downloadJson(json, json.name || 'alphafold3_input');
  }

  const entityCount = json.sequences.length;

  return (
    <div className="flex flex-col gap-4 h-full">
      <div className={`rounded-2xl border-2 p-4 transition-all ${
        isValid
          ? 'border-emerald-200 bg-emerald-50'
          : errors.length > 0
          ? 'border-red-200 bg-red-50'
          : 'border-slate-200 bg-slate-50'
      }`}>
        <div className="flex items-start gap-3">
          {isValid ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          )}
          <div className="flex-1 min-w-0">
            <p className={`text-sm font-semibold ${isValid ? 'text-emerald-800' : 'text-red-700'}`}>
              {isValid ? 'Valid AlphaFold 3 Input' : `${errors.length} validation error${errors.length !== 1 ? 's' : ''}`}
            </p>
            {isValid ? (
              <p className="text-xs text-emerald-600 mt-0.5">
                {entityCount} entit{entityCount !== 1 ? 'ies' : 'y'} · ready to download
              </p>
            ) : (
              <ul className="mt-2 space-y-1">
                {errors.map(err => (
                  <li key={err.id} className="flex items-start gap-1.5 text-xs text-red-600">
                    <ChevronRight className="w-3 h-3 shrink-0 mt-0.5" />
                    {err.message}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-900">
          <div className="flex items-center gap-2">
            <FileJson className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono text-slate-300">
              {(json.name || 'output').replace(/[^a-z0-9_\-]/gi, '_')}.json
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all bg-slate-700 hover:bg-slate-600 text-slate-200 hover:text-white"
            >
              {copied ? (
                <><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Copied</>
              ) : (
                <><Copy className="w-3.5 h-3.5" /> Copy</>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              disabled={!isValid}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed text-white"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-auto bg-slate-950 p-4">
          <style>{`
            .json-key { color: #7dd3fc; }
            .json-string { color: #86efac; }
            .json-number { color: #fbbf24; }
            .json-bool { color: #f472b6; }
            .json-null { color: #94a3b8; }
          `}</style>
          <pre
            className="text-xs font-mono leading-relaxed text-slate-300 whitespace-pre"
            dangerouslySetInnerHTML={{ __html: highlight(jsonStr) }}
          />
        </div>
      </div>
    </div>
  );
}
