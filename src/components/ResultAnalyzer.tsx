import React, { useState, useEffect } from 'react';
import { AlertCircle, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface PlddtData {
  index: number;
  plddt: number;
}

interface Props {
  resultJson: any;
}

export default function ResultAnalyzer({ resultJson }: Props) {
  const [data, setData] = useState<PlddtData[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!resultJson) {
      setData(null);
      setError(null);
      return;
    }

    const plddtArray = resultJson.atom_plddt || resultJson.plddt;

    if (!plddtArray || !Array.isArray(plddtArray)) {
      setError('Could not find atom_plddt or plddt array in the JSON file.');
      setData(null);
      return;
    }

    const formattedData = plddtArray.map((score: number, index: number) => ({
      index: index + 1,
      plddt: score,
    }));

    setData(formattedData);
    setError(null);
  }, [resultJson]);

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-5 space-y-4">
      <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
        <Activity className="w-5 h-5 text-indigo-600" />
        <h2 className="font-semibold text-slate-800 text-sm">Result Analyzer</h2>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-xl border border-red-200 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      {data && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold text-slate-600 uppercase tracking-wide">pLDDT Scores (Confidence)</h3>
            <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
              <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 bg-emerald-400 rounded-sm"></div> &ge; 50 (Confident)</span>
              <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 bg-red-500 rounded-sm"></div> &lt; 50 (Potential Hallucination)</span>
            </div>
          </div>
          <div className="h-64 w-full bg-slate-50 rounded-xl border border-slate-100 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="index" tick={{ fontSize: 10, fill: '#64748b' }} minTickGap={30} tickLine={false} axisLine={{ stroke: '#cbd5e1' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#64748b' }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', fontSize: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [value.toFixed(2), 'pLDDT']}
                  labelFormatter={(label) => `Atom / Residue: ${label}`}
                  cursor={{ fill: '#f1f5f9' }}
                />
                <Bar dataKey="plddt" isAnimationActive={false}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.plddt < 50 ? '#ef4444' : '#34d399'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </section>
  );
}