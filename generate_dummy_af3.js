import fs from 'fs';
import path from 'path';

const NUM_ATOMS = 5000;
const MIN_SCORE = 10;
const MAX_SCORE = 100;

// Generate an array of 5,000 random floats between 10 and 100
const atom_plddt = Array.from({ length: NUM_ATOMS }, () => {
  const score = Math.random() * (MAX_SCORE - MIN_SCORE) + MIN_SCORE;
  return parseFloat(score.toFixed(2));
});

// Generate matching chain IDs (2000 for A, 2000 for B, 1000 for C)
const atom_chain_ids = Array.from({ length: NUM_ATOMS }, (_, i) => {
  if (i < 2000) return "A";
  if (i < 4000) return "B";
  return "C";
});

const dummyOutput = {
  name: "dummy_5000_atoms_test",
  atom_plddt: atom_plddt,
  atom_chain_ids: atom_chain_ids
};

const outputPath = path.join(import.meta.dirname, 'dummy_af3_output.json');

fs.writeFileSync(outputPath, JSON.stringify(dummyOutput, null, 2));

console.log(`✅ Successfully generated ${outputPath} with ${NUM_ATOMS} atom_plddt and atom_chain_ids values.`);