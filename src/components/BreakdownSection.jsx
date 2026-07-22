import React from 'react';
import BreakdownPanel from './BreakdownPanel';

export default function BreakdownSection({ summary }) {
  return (
    <section className="block">
      <div className="sec-head">
        <h2><span className="idx">02</span> Répartition de la consommation</h2>
        <span className="sub">Sur la période détaillée ({summary.date_min} → {summary.date_max})</span>
      </div>
      <div className="grid4">
        <BreakdownPanel title="Fournisseurs" data={summary.top_fourn} />
        <BreakdownPanel title="Familles" data={summary.top_famille} />
        <BreakdownPanel title="Machines" data={summary.top_machine} />
        <BreakdownPanel title="Techniciens" data={summary.top_tech} />
      </div>
    </section>
  );
}