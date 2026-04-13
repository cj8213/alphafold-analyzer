export type SequenceType = 'protein' | 'dna' | 'rna';

export interface SequenceEntry {
  internalId: string;
  type: SequenceType;
  sequence: string;
  copies: number;
  label: string;
}

export interface SelectedLigand {
  ccdCode: string;
  name: string;
  copies: number;
}

export interface SelectedMetal {
  ccdCode: string;
  name: string;
  copies: number;
}

export interface FormData {
  jobName: string;
  modelSeeds: string;
  sequences: SequenceEntry[];
  ligands: SelectedLigand[];
  metals: SelectedMetal[];
}

export interface ValidationError {
  id: string;
  message: string;
}

export type AF3EntityId = string | string[];

export interface AF3ProteinEntity {
  protein: { id: AF3EntityId; sequence: string };
}

export interface AF3DNAEntity {
  dna: { id: AF3EntityId; sequence: string };
}

export interface AF3RNAEntity {
  rna: { id: AF3EntityId; sequence: string };
}

export interface AF3LigandEntity {
  ligand: { id: AF3EntityId; ccdCodes: string[] };
}

export type AF3Entity =
  | AF3ProteinEntity
  | AF3DNAEntity
  | AF3RNAEntity
  | AF3LigandEntity;

export interface AF3Json {
  name: string;
  sequences: AF3Entity[];
  modelSeeds: number[];
  dialect: 'alphafold3';
  version: 1;
}
