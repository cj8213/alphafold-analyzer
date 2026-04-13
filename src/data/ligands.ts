export interface LigandDef {
  ccdCode: string;
  name: string;
  description: string;
  category: string;
}

export const LIGANDS: LigandDef[] = [
  // Adenine nucleotides
  { ccdCode: 'ATP', name: 'Adenosine Triphosphate', description: 'Primary cellular energy currency', category: 'Nucleotide' },
  { ccdCode: 'ADP', name: 'Adenosine Diphosphate', description: 'ATP hydrolysis product', category: 'Nucleotide' },
  { ccdCode: 'AMP', name: 'Adenosine Monophosphate', description: 'Adenosine 5-monophosphate', category: 'Nucleotide' },
  { ccdCode: 'ANP', name: 'ATP Analog (AMPPNP)', description: 'Non-hydrolyzable ATP analog', category: 'Nucleotide' },
  { ccdCode: 'APC', name: 'ATP Analog (AMPPCP)', description: 'Non-hydrolyzable ATP analog', category: 'Nucleotide' },

  // Guanine nucleotides
  { ccdCode: 'GTP', name: 'Guanosine Triphosphate', description: 'G-protein signaling nucleotide', category: 'Nucleotide' },
  { ccdCode: 'GDP', name: 'Guanosine Diphosphate', description: 'GTP hydrolysis product', category: 'Nucleotide' },
  { ccdCode: 'GMP', name: 'Guanosine Monophosphate', description: 'Guanosine 5-monophosphate', category: 'Nucleotide' },
  { ccdCode: 'GNP', name: 'GTP Analog (GMPPNP)', description: 'Non-hydrolyzable GTP analog', category: 'Nucleotide' },

  // Other nucleotides
  { ccdCode: 'CTP', name: 'Cytidine Triphosphate', description: 'Pyrimidine nucleoside triphosphate', category: 'Nucleotide' },
  { ccdCode: 'UTP', name: 'Uridine Triphosphate', description: 'Uridine 5-triphosphate', category: 'Nucleotide' },
  { ccdCode: 'TTP', name: 'Thymidine Triphosphate', description: 'dTTP – DNA synthesis substrate', category: 'Nucleotide' },

  // Coenzymes
  { ccdCode: 'NAD', name: 'NAD+', description: 'Nicotinamide adenine dinucleotide (oxidized)', category: 'Coenzyme' },
  { ccdCode: 'NAI', name: 'NADH', description: 'Nicotinamide adenine dinucleotide (reduced)', category: 'Coenzyme' },
  { ccdCode: 'NDP', name: 'NADP+', description: 'Nicotinamide adenine dinucleotide phosphate', category: 'Coenzyme' },
  { ccdCode: 'FAD', name: 'Flavin Adenine Dinucleotide', description: 'Redox cofactor (oxidized)', category: 'Coenzyme' },
  { ccdCode: 'FMN', name: 'Flavin Mononucleotide', description: 'Riboflavin phosphate cofactor', category: 'Coenzyme' },
  { ccdCode: 'COA', name: 'Coenzyme A', description: 'Acyl group carrier coenzyme', category: 'Coenzyme' },
  { ccdCode: 'SAM', name: 'S-Adenosyl-L-Methionine', description: 'Methyl group donor', category: 'Coenzyme' },
  { ccdCode: 'SAH', name: 'S-Adenosyl-L-Homocysteine', description: 'SAM methylation product', category: 'Coenzyme' },
  { ccdCode: 'PLP', name: 'Pyridoxal-5-Phosphate', description: 'Vitamin B6 cofactor', category: 'Coenzyme' },
  { ccdCode: 'TPP', name: 'Thiamine Pyrophosphate', description: 'Vitamin B1 cofactor', category: 'Coenzyme' },
  { ccdCode: 'BTN', name: 'Biotin', description: 'Vitamin H – carboxylase cofactor', category: 'Coenzyme' },

  // Heme / porphyrin
  { ccdCode: 'HEM', name: 'Heme B', description: 'Iron-porphyrin oxygen carrier', category: 'Heme' },
  { ccdCode: 'HEA', name: 'Heme A', description: 'Cytochrome oxidase heme', category: 'Heme' },
  { ccdCode: 'HEB', name: 'Heme B (alt)', description: 'Protoheme IX', category: 'Heme' },
  { ccdCode: 'SRM', name: 'Sirohydrochlorin', description: 'Sulfite reductase cofactor', category: 'Heme' },

  // Sugars
  { ccdCode: 'GLC', name: 'Glucose', description: 'α-D-Glucose', category: 'Sugar' },
  { ccdCode: 'GAL', name: 'Galactose', description: 'β-D-Galactose', category: 'Sugar' },
  { ccdCode: 'MAN', name: 'Mannose', description: 'α-D-Mannose', category: 'Sugar' },
  { ccdCode: 'FUC', name: 'Fucose', description: 'L-Fucose', category: 'Sugar' },
  { ccdCode: 'NAG', name: 'N-Acetylglucosamine', description: 'GlcNAc – glycoprotein sugar', category: 'Sugar' },
  { ccdCode: 'NDG', name: 'N-Acetyl-D-Glucosamine', description: 'NAG variant', category: 'Sugar' },
  { ccdCode: 'SIA', name: 'Sialic Acid', description: 'N-Acetylneuraminic acid', category: 'Sugar' },
  { ccdCode: 'FRU', name: 'Fructose', description: 'β-D-Fructose', category: 'Sugar' },

  // Lipids / fatty acids
  { ccdCode: 'PLM', name: 'Palmitate', description: 'Palmitic acid (C16:0)', category: 'Lipid' },
  { ccdCode: 'OLA', name: 'Oleic Acid', description: 'Oleate (C18:1)', category: 'Lipid' },
  { ccdCode: 'PO4', name: 'Phosphate', description: 'Inorganic phosphate', category: 'Small Molecule' },
  { ccdCode: 'SO4', name: 'Sulfate', description: 'Inorganic sulfate', category: 'Small Molecule' },
  { ccdCode: 'GOL', name: 'Glycerol', description: 'Common cryoprotectant / ligand', category: 'Small Molecule' },
  { ccdCode: 'EDO', name: 'Ethylene Glycol', description: '1,2-Ethanediol', category: 'Small Molecule' },
  { ccdCode: 'ACE', name: 'Acetate', description: 'Acetic acid anion', category: 'Small Molecule' },
  { ccdCode: 'MES', name: 'MES Buffer', description: '2-Morpholinoethanesulfonic acid', category: 'Small Molecule' },

  // Retinoids / vitamins
  { ccdCode: 'RET', name: 'Retinal', description: 'Vitamin A aldehyde – rhodopsin chromophore', category: 'Vitamin' },
  { ccdCode: 'REA', name: 'Retinoic Acid', description: 'Vitamin A acid', category: 'Vitamin' },

  // Drug-like
  { ccdCode: 'STU', name: 'Staurosporine', description: 'Broad-spectrum kinase inhibitor', category: 'Inhibitor' },
  { ccdCode: 'SKF', name: 'Gefitinib', description: 'EGFR kinase inhibitor', category: 'Inhibitor' },
];

export const LIGAND_CATEGORIES = [...new Set(LIGANDS.map(l => l.category))].sort();
