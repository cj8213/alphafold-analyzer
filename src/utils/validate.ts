import { FormData, ValidationError, SequenceType } from '../types';

const PROTEIN_RE = /^[ACDEFGHIKLMNPQRSTVWXYBZUO]+$/i;
const DNA_RE = /^[ATCGNRYMKSWHBVD]+$/i;
const RNA_RE = /^[AUCGNRYMKSWHBVD]+$/i;

export function cleanSequence(raw: string): string {
  return raw.replace(/\s+/g, '').replace(/^>.*$/gm, '').replace(/\s/g, '');
}

function sequencePattern(type: SequenceType): RegExp {
  if (type === 'protein') return PROTEIN_RE;
  if (type === 'dna') return DNA_RE;
  return RNA_RE;
}

export function validateSequenceStr(sequence: string, type: SequenceType): string | null {
  const clean = cleanSequence(sequence);
  if (!clean) return 'Sequence cannot be empty.';
  if (clean.length < 2) return 'Sequence is too short (minimum 2 residues).';
  if (!sequencePattern(type).test(clean)) {
    const labels: Record<SequenceType, string> = {
      protein: 'amino acid (ACDEFGHIKLMNPQRSTVWXY...)',
      dna: 'DNA nucleotide (ATCGN...)',
      rna: 'RNA nucleotide (AUCGN...)',
    };
    return `Contains invalid characters for ${type}. Expected ${labels[type]}.`;
  }
  return null;
}

export function validateForm(form: FormData): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!form.jobName.trim()) {
    errors.push({ id: 'jobName', message: 'Job name is required.' });
  } else if (!/^[\w\s\-\.]+$/.test(form.jobName)) {
    errors.push({ id: 'jobName', message: 'Job name contains invalid characters.' });
  }

  if (form.sequences.length === 0 && form.ligands.length === 0 && form.metals.length === 0) {
    errors.push({ id: 'empty', message: 'Add at least one sequence, ligand, or metal ion.' });
  }

  form.sequences.forEach((seq, i) => {
    const err = validateSequenceStr(seq.sequence, seq.type);
    if (err) errors.push({ id: `seq-${seq.internalId}`, message: `Chain ${i + 1} (${seq.type}): ${err}` });
    if (seq.copies < 1 || seq.copies > 99) {
      errors.push({ id: `seq-copies-${seq.internalId}`, message: `Chain ${i + 1}: copies must be between 1 and 99.` });
    }
  });

  form.ligands.forEach((lig) => {
    if (lig.copies < 1 || lig.copies > 999) {
      errors.push({ id: `lig-${lig.ccdCode}`, message: `Ligand ${lig.ccdCode}: copies must be between 1 and 999.` });
    }
  });

  form.metals.forEach((metal) => {
    if (metal.copies < 1 || metal.copies > 999) {
      errors.push({ id: `metal-${metal.ccdCode}`, message: `Metal ${metal.ccdCode}: copies must be between 1 and 999.` });
    }
  });

  if (form.modelSeeds.trim()) {
    const parts = form.modelSeeds.split(',');
    parts.forEach((p, i) => {
      const n = Number(p.trim());
      if (!p.trim()) return;
      if (!Number.isInteger(n) || isNaN(n)) {
        errors.push({ id: `seed-${i}`, message: `Model seed "${p.trim()}" is not a valid integer.` });
      }
    });
  }

  return errors;
}
