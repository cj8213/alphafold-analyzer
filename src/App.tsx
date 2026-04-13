import { useState, useMemo } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { nanoid } from './utils/nanoid';
import Header from './components/Header';
import JobSettings from './components/form/JobSettings';
import SequenceSection from './components/form/SequenceSection';
import LigandSection from './components/form/LigandSection';
import MetalSection from './components/form/MetalSection';
import JsonOutput from './components/output/JsonOutput';
import AnalyzerDashboard from './components/AnalyzerDashboard';
import { FormData, SequenceEntry, SequenceType, SelectedLigand, ValidationError } from './types';
import { validateForm } from './utils/validate';
import { buildAlphaFold3Json } from './utils/buildJson';

const DEFAULT_FORM: FormData = {
  jobName: '',
  modelSeeds: '',
  sequences: [],
  ligands: [],
  metals: [],
};

export default function App() {
  const [form, setForm] = useState<FormData>(DEFAULT_FORM);

  function updateField(field: 'jobName' | 'modelSeeds', value: string) {
    setForm(f => ({ ...f, [field]: value }));
  }

  function addSequence(type: SequenceType) {
    const entry: SequenceEntry = {
      internalId: nanoid(),
      type,
      sequence: '',
      copies: 1,
      label: '',
    };
    setForm(f => ({ ...f, sequences: [...f.sequences, entry] }));
  }

  function updateSequence(id: string, field: keyof SequenceEntry, value: string | number) {
    setForm(f => ({
      ...f,
      sequences: f.sequences.map(s => s.internalId === id ? { ...s, [field]: value } : s),
    }));
  }

  function removeSequence(id: string) {
    setForm(f => ({ ...f, sequences: f.sequences.filter(s => s.internalId !== id) }));
  }

  function addLigand(ligand: SelectedLigand) {
    setForm(f => ({ ...f, ligands: [...f.ligands, ligand] }));
  }

  function removeLigand(ccdCode: string) {
    setForm(f => ({ ...f, ligands: f.ligands.filter(l => l.ccdCode !== ccdCode) }));
  }

  function updateLigandCopies(ccdCode: string, copies: number) {
    setForm(f => ({
      ...f,
      ligands: f.ligands.map(l => l.ccdCode === ccdCode ? { ...l, copies } : l),
    }));
  }

  function toggleMetal(ccdCode: string, name: string) {
    setForm(f => {
      const exists = f.metals.some(m => m.ccdCode === ccdCode);
      return {
        ...f,
        metals: exists
          ? f.metals.filter(m => m.ccdCode !== ccdCode)
          : [...f.metals, { ccdCode, name, copies: 1 }],
      };
    });
  }

  function updateMetalCopies(ccdCode: string, copies: number) {
    setForm(f => ({
      ...f,
      metals: f.metals.map(m => m.ccdCode === ccdCode ? { ...m, copies } : m),
    }));
  }

  const errors: ValidationError[] = useMemo(() => validateForm(form), [form]);
  const isValid = errors.length === 0;
  const json = useMemo(() => buildAlphaFold3Json(form), [form]);

  const errorMap = useMemo(() => {
    const map: Record<string, string> = {};
    errors.forEach(e => { map[e.id] = e.message; });
    return map;
  }, [errors]);

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <Header />

      <main className="flex-1 max-w-screen-2xl mx-auto w-full px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_500px] gap-6 items-start">
          <div className="space-y-5">
            <JobSettings
              jobName={form.jobName}
              modelSeeds={form.modelSeeds}
              onChange={updateField}
              errors={errorMap}
            />

            <SequenceSection
              sequences={form.sequences}
              chainOffset={0}
              onAdd={addSequence}
              onChange={updateSequence}
              onRemove={removeSequence}
            />

            <LigandSection
              ligands={form.ligands}
              onAdd={addLigand}
              onRemove={removeLigand}
              onUpdateCopies={updateLigandCopies}
            />

            <MetalSection
              metals={form.metals}
              onToggle={toggleMetal}
              onUpdateCopies={updateMetalCopies}
            />
          </div>

          <div className="xl:sticky xl:top-6 min-h-[600px] xl:max-h-[calc(100vh-5rem)] flex flex-col">
            <JsonOutput json={json} errors={errors} isValid={isValid} />
          </div>
        </div>

        <AnalyzerDashboard />
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 px-6 text-center mt-6">
        <p className="text-xs text-slate-400">
          Generates JSON input files compatible with the{' '}
          <span className="font-semibold text-slate-500">AlphaFold 3</span>
          {' '}local prediction pipeline · dialect: alphafold3 · version: 1
        </p>
      </footer>
      <Analytics />
    </div>
  );
}
