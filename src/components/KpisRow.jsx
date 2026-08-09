import React from 'react';
import KpiCard from './KpiCard';
import { fmtEUR, fmtNum } from '../utils/format';

export default function KpisRow({ summary }) {
  const avgRatio = summary.total_norme ? summary.grand_total / summary.total_norme : (summary.total_qte ? summary.grand_total / summary.total_qte : 0);

  return (
    <div className="kpis">
      <KpiCard label="Consommation totale" val={fmtEUR(summary.grand_total)} sub={`${summary.nb_transactions} transactions`} cls="accent-leoni" />
      <KpiCard label="Quantité totale" val={fmtNum(summary.total_qte)} sub="pièces sorties" />
      <KpiCard label="Ratio €/norme-heure" val={`${avgRatio.toFixed(2)} €`} sub="coût PDR par norme-heure" cls="accent-leoni" />
      <KpiCard label="Mouvements détaillés" val={fmtNum(summary.nb_transactions)} sub={`${summary.date_min} → ${summary.date_max}`} />
      <KpiCard label="Fournisseurs actifs" val={summary.nb_fourn} sub="sur la période détail" cls="accent-leoni" />
      <KpiCard label="Machines concernées" val={fmtNum(summary.nb_machines)} sub="points de consommation" cls="accent-leoni" />
    </div>
  );
}