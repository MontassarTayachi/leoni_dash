import * as XLSX from 'xlsx';

/**
 * Lit la feuille "Détails Total" du classeur PDR et retourne un tableau
 * d'OBJETS nommés (plutôt que des tableaux positionnels [0],[1],[2]...).
 *
 * Structure réelle de la feuille "Détails Total" (vérifiée sur le fichier) :
 *   - Ligne 1 (index 0) : titre fusionné "Consommation globale"
 *   - Ligne 2 (index 1) : en-têtes réels :
 *       [0]=Code (pas de nom), [1]=Désignation, [2]=Date, [3]=References,
 *       [4]=Technicien, [5]=Senior, [6]=Machines, [7]=Magasin, [8]=Qté,
 *       [9]=Prix U, [10]=Total, [11]=Fournisseur, [12]=SEG, [13]=CC,
 *       [14]=Famille, [15]=BENIFICIAIRE
 *   - Ligne 3+ (index 2+) : données
 *
 * Attention : "Famille" est à l'index 14, pas 13 (13 = "CC", des codes
 * numériques comme 4914/4915, sans rapport avec FDL/SERTISSAGE/...).
 */
export function parseDetailsSheet(workbook, sheetName = 'Détails Total') {
  const sheet = workbook.Sheets[sheetName];
  if (!sheet) {
    throw new Error(`La feuille "${sheetName}" est introuvable.`);
  }

  const rawRows = XLSX.utils.sheet_to_json(sheet, { header: 1 });
  if (rawRows.length < 3) {
    throw new Error('La feuille ne contient pas assez de données.');
  }

  // Try to detect column indexes from header row (ligne 1). Fall back to
  // previously hard-coded positions for compatibility with older files.
  const headerRow = rawRows[1].map((h) => (h == null ? '' : String(h).toLowerCase().trim()));

  function findIdx(candidates, fallback) {
    for (const c of candidates) {
      const idx = headerRow.indexOf(c);
      if (idx !== -1) return idx;
    }
    return fallback;
  }

  const COL = {
    designation: findIdx(['designation', 'désignation'], 1),
    date: findIdx(['date'], 2),
    technicien: findIdx(['technicien', 'technician'], 4),
    machine: findIdx(['machine', 'machines'], 6),
    qte: findIdx(['qté', 'qte', 'quantite', 'quantité'], 8),
    prixU: findIdx(['prix u', 'prixu', 'prix', 'prix unitaire'], 9),
    total: findIdx(['total', 'montant'], 10),
    fournisseur: findIdx(['fournisseur', 'supplier'], 11),
    famille: findIdx(['famille'], 14),
    // optional: norme / heures norme (various possible header names)
    norme: findIdx(['norme', 'norme heure', 'norme_heure', 'heures norme', 'heures_norme', 'heures', 'heures_normales'], -1),
  };

  const details = [];

  // Ligne 0 = titre, ligne 1 = en-têtes, données à partir de la ligne 2 (index).
  for (let i = 2; i < rawRows.length; i++) {
    const row = rawRows[i];
    if (!row || row.length === 0) continue;

    const designation = row[COL.designation] || '';
    if (!designation) continue; // ignore lignes vides / lignes de sous-total sans désignation

    // Date Excel (numéro de série) -> "YYYY-MM-DD"
    const dateRaw = row[COL.date];
    let dateStr = '';
    if (typeof dateRaw === 'number') {
      const d = new Date(Math.round((dateRaw - 25569) * 86400 * 1000));
      dateStr = d.toISOString().split('T')[0];
    } else if (dateRaw) {
      dateStr = String(dateRaw).replace(' 00:00:00', '');
    }

    const qte = parseFloat(row[COL.qte]) || 0;
    const prixU = parseFloat(row[COL.prixU]) || 0;
    const total = parseFloat(row[COL.total]) || 0;
    const normeVal = (COL.norme !== -1) ? parseFloat(row[COL.norme]) || 0 : 0;

    // Ignore les lignes de sous-total / lignes vides (ni quantité ni montant)
    if (total === 0 && qte === 0) continue;

    details.push({
      designation: String(designation).trim(),
      date: dateStr,
      technicien: String(row[COL.technicien] || '').trim(),
      machine: String(row[COL.machine] || '').trim(),
      qte,
      prixU,
      total,
      norme: normeVal,
      fournisseur: String(row[COL.fournisseur] || '').trim(),
      famille: String(row[COL.famille] || '').trim(),
    });
  }

  if (details.length === 0) {
    throw new Error('Aucune donnée valide trouvée dans la feuille "Détails Total".');
  }

  return details;
}

/** Classe une liste de détails par une clé (fournisseur, famille, machine, ...) et somme les totaux. */
function rankBy(details, getKey, limit) {
  const map = {};
  details.forEach((d) => {
    const key = getKey(d);
    if (!key) return;
    if (!map[key]) map[key] = { total: 0, count: 0 };
    map[key].total += d.total;
    map[key].count += 1;
  });
  return Object.entries(map)
    .map(([name, v]) => ({ name, total: v.total, count: v.count }))
    .sort((a, b) => b.total - a.total)
    .slice(0, limit);
}

export function calculateSummary(details) {
  const grand_total = details.reduce((sum, d) => sum + d.total, 0);
  const total_qte = details.reduce((sum, d) => sum + d.qte, 0);
  const total_norme = details.reduce((sum, d) => sum + (d.norme || 0), 0);
  const nb_transactions = details.length;

  const dates = details.map((d) => d.date).filter(Boolean).sort();
  const date_min = dates.length > 0 ? dates[0] : '';
  const date_max = dates.length > 0 ? dates[dates.length - 1] : '';

  const fournisseurs = new Set(details.map((d) => d.fournisseur).filter(Boolean));
  const machines = new Set(details.map((d) => d.machine).filter(Boolean));
  const techniciens = new Set(details.map((d) => d.technicien).filter(Boolean));

  const top_fourn = rankBy(details, (d) => d.fournisseur, 10);
  const top_famille = rankBy(details, (d) => d.famille, 10);
  const top_desig = rankBy(details, (d) => d.designation, 15);
  const top_machine = rankBy(details, (d) => d.machine, 10);
  const top_tech = rankBy(details, (d) => d.technicien, 10);

  const top_expensive = details
    .filter((d) => d.prixU > 0)
    .sort((a, b) => b.prixU - a.prixU)
    .slice(0, 10)
    .map((d) => ({ desig: d.designation, fourn: d.fournisseur, prix: d.prixU }));

  return {
    top_fourn,
    top_famille,
    top_desig,
    top_machine,
    top_tech,
    top_expensive,
    grand_total,
    total_qte,
    total_norme,
    nb_transactions,
    date_min,
    date_max,
    nb_fourn: fournisseurs.size,
    nb_machines: machines.size,
    nb_tech: techniciens.size,
  };
}

export function extractMonthlyData(details) {
  const monthlyMap = {};

  details.forEach((d) => {
    if (!d.date) return;
    const parts = d.date.split('-');
    if (parts.length < 2) return;

    const monthYear = `${parts[0]}-${parts[1]}`;
    const label = new Date(d.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long' });

    if (!monthlyMap[monthYear]) {
      monthlyMap[monthYear] = { title: label, total_cons: 0, total_norme: 0 };
    }
    monthlyMap[monthYear].total_cons += d.total;
    monthlyMap[monthYear].total_norme += (d.norme || 0);
  });

  return Object.keys(monthlyMap)
    .sort()
    .map((key) => {
      const item = monthlyMap[key];
      return {
        title: item.title,
        total_cons: item.total_cons,
        total_norme: item.total_norme,
        ratio_norme: item.total_norme > 0 ? item.total_cons / item.total_norme : 0,
      };
    });
}