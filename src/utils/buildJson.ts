import { FormData, AF3Json, AF3Entity, AF3EntityId } from '../types';
import { generateChainIds } from './chainIds';
import { cleanSequence } from './validate';

function toId(ids: string[]): AF3EntityId {
  return ids.length === 1 ? ids[0] : ids;
}

export function buildAlphaFold3Json(form: FormData): AF3Json {
  const sequences: AF3Entity[] = [];
  let chainIndex = 0;

  for (const seq of form.sequences) {
    const ids = generateChainIds(seq.copies, chainIndex);
    chainIndex += seq.copies;
    const id = toId(ids);
    const clean = cleanSequence(seq.sequence).toUpperCase();

    if (seq.type === 'protein') sequences.push({ protein: { id, sequence: clean } });
    else if (seq.type === 'dna') sequences.push({ dna: { id, sequence: clean } });
    else sequences.push({ rna: { id, sequence: clean } });
  }

  for (const ligand of form.ligands) {
    const ids = generateChainIds(ligand.copies, chainIndex);
    chainIndex += ligand.copies;
    sequences.push({ ligand: { id: toId(ids), ccdCodes: [ligand.ccdCode] } });
  }

  for (const metal of form.metals) {
    const ids = generateChainIds(metal.copies, chainIndex);
    chainIndex += metal.copies;
    sequences.push({ ligand: { id: toId(ids), ccdCodes: [metal.ccdCode] } });
  }

  const modelSeeds = form.modelSeeds
    .split(',')
    .map(s => s.trim())
    .filter(s => s !== '')
    .map(Number)
    .filter(n => Number.isInteger(n) && !isNaN(n));

  return {
    name: form.jobName.trim() || 'alphafold3_prediction',
    sequences,
    modelSeeds,
    dialect: 'alphafold3',
    version: 1,
  };
}

export function downloadJson(json: AF3Json, filename: string): void {
  const blob = new Blob([JSON.stringify(json, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.json') ? filename : `${filename}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
