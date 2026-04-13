export interface MetalDef {
  ccdCode: string;
  name: string;
  symbol: string;
  charge: string;
  description: string;
  color: string;
}

export const METALS: MetalDef[] = [
  { ccdCode: 'ZN', name: 'Zinc', symbol: 'Zn²⁺', charge: '+2', description: 'Structural and catalytic roles in metalloproteins', color: 'bg-blue-100 text-blue-800 border-blue-200' },
  { ccdCode: 'MG', name: 'Magnesium', symbol: 'Mg²⁺', charge: '+2', description: 'Cofactor for ATP-dependent enzymes and RNA', color: 'bg-green-100 text-green-800 border-green-200' },
  { ccdCode: 'CA', name: 'Calcium', symbol: 'Ca²⁺', charge: '+2', description: 'Signaling ion, calmodulin binding', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  { ccdCode: 'FE', name: 'Iron', symbol: 'Fe²⁺', charge: '+2', description: 'Iron-sulfur clusters, electron transfer', color: 'bg-orange-100 text-orange-800 border-orange-200' },
  { ccdCode: 'FE2', name: 'Iron(III)', symbol: 'Fe³⁺', charge: '+3', description: 'Oxidized iron in electron carriers', color: 'bg-red-100 text-red-800 border-red-200' },
  { ccdCode: 'MN', name: 'Manganese', symbol: 'Mn²⁺', charge: '+2', description: 'Antioxidant enzymes, photosystem II', color: 'bg-pink-100 text-pink-800 border-pink-200' },
  { ccdCode: 'CU', name: 'Copper', symbol: 'Cu²⁺', charge: '+2', description: 'Electron transfer, oxidases', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  { ccdCode: 'CU1', name: 'Copper(I)', symbol: 'Cu⁺', charge: '+1', description: 'Reduced copper in cupredoxins', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  { ccdCode: 'CO', name: 'Cobalt', symbol: 'Co²⁺', charge: '+2', description: 'Vitamin B12 center, nitrile hydratases', color: 'bg-teal-100 text-teal-800 border-teal-200' },
  { ccdCode: 'NI', name: 'Nickel', symbol: 'Ni²⁺', charge: '+2', description: 'Urease, hydrogenase active sites', color: 'bg-slate-100 text-slate-800 border-slate-200' },
  { ccdCode: 'NA', name: 'Sodium', symbol: 'Na⁺', charge: '+1', description: 'Osmotic balance, membrane potential', color: 'bg-cyan-100 text-cyan-800 border-cyan-200' },
  { ccdCode: 'K', name: 'Potassium', symbol: 'K⁺', charge: '+1', description: 'G-quadruplex stabilization, channels', color: 'bg-lime-100 text-lime-800 border-lime-200' },
  { ccdCode: 'CD', name: 'Cadmium', symbol: 'Cd²⁺', charge: '+2', description: 'Zinc site mimic in structural studies', color: 'bg-violet-100 text-violet-800 border-violet-200' },
  { ccdCode: 'PT', name: 'Platinum', symbol: 'Pt²⁺', charge: '+2', description: 'Heavy atom phasing, cisplatin analog', color: 'bg-gray-100 text-gray-800 border-gray-200' },
  { ccdCode: 'HG', name: 'Mercury', symbol: 'Hg²⁺', charge: '+2', description: 'Heavy atom derivative for phasing', color: 'bg-gray-200 text-gray-900 border-gray-300' },
  { ccdCode: 'SE', name: 'Selenium', symbol: 'Se', charge: '0', description: 'SeMet label for SAD/MAD phasing', color: 'bg-orange-100 text-orange-700 border-orange-200' },
];
