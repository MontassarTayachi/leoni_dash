import React from 'react';
import RankRow from './RankRow';

export default function TopDesignationsSection({ summary }) {
  const maxDesig = summary.top_desig[0]?.total || 1;

  return (
    <section className="block">
      <div className="sec-head">
        <h2><span className="idx">03</span> Top désignations & pièces les plus onéreuses</h2>
        <span className="sub">Classement par montant cumulé / prix unitaire</span>
      </div>
      <div className="grid2">
        <div className="panel">
          <div className="chart-title"><span>Top désignations — montant cumulé (€)</span></div>
          <div className="ranklist">
            {summary.top_desig.slice(0, 15).map((d, i) => (
              <RankRow key={d.name} name={d.name} total={d.total} maxTotal={maxDesig} i={i} />
            ))}
          </div>
        </div>
        <div className="panel">
          <div className="chart-title"><span>Top prix unitaires (€)</span></div>
          <table className="datatable" style={{ width: '100%' }}>
            <thead><tr><th>Désignation</th><th>Fournisseur</th><th className="num">Prix U.</th></tr></thead>
            <tbody>
              {summary.top_expensive.slice(0, 10).map((e, i) => (
                <tr key={i}>
                  <td>{e.desig}</td>
                  <td>{e.fourn}</td>
                  <td className="num">{e.prix.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} €</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}