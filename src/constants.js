// Palette bleue LEONI (bleu corporate, du plus foncé au plus clair)
export const LEONI_COLORS = ['#0a2540', '#0f3d68', '#155a94', '#1a75bf', '#4d94d9', '#80b3e6', '#b3d6f0'];
export const colorFor = (i) => LEONI_COLORS[i % LEONI_COLORS.length];

// Colonnes triables du journal des mouvements, dans l'ordre d'affichage des <th>.
// key   = clé de l'objet "détail" (voir utils/excelParser.js)
// label = libellé affiché dans l'en-tête de colonne
export const COLUMNS = [
  { key: 'date',        label: 'Date' },
  { key: 'designation', label: 'Désignation' },
  { key: 'fournisseur', label: 'Fournisseur' },
  { key: 'famille',     label: 'Famille' },
  { key: 'machine',     label: 'Machine' },
  { key: 'technicien',  label: 'Technicien' },
  { key: 'qte',         label: 'Qté' },
  { key: 'prixU',       label: 'Prix U.' },
  { key: 'total',       label: 'Total €' },
];

export const ATELIERS = ['SERTISSAGE', 'FDL', 'COUPE', 'LAME', 'PREPARATION', 'MONTAGE'];