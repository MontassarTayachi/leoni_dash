import React from 'react';
import { COLUMNS, colorFor } from '../constants';

export default function MovementsTable({
  rows,
  totalCount,
  sortKey,
  sortDir,
  onSort,
  page,
  totalPages,
  onPageChange,
}) {
  return (
    <section className="block">
      <div className="sec-head">
        <h2><span className="idx">04</span> Journal des mouvements — détail complet</h2>
        <span className="sub">{totalCount} lignes au total · triable et filtrable</span>
      </div>
      <div className="panel">
        <div className="tablewrap">
          <table className="datatable">
            <thead>
              <tr>
                {COLUMNS.map((col, i) => (
                  <th
                    key={col.key}
                    onClick={() => onSort(col.key)}
                    className={i >= 6 ? 'num' : ''}
                    aria-sort={sortKey === col.key ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
                  >
                    {col.label}{sortKey === col.key ? (sortDir === 'asc' ? ' ▲' : ' ▼') : ''}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((d, i) => (
                <tr key={i}>
                  <td>{d.date}</td>
                  <td title={d.designation}>{d.designation.length > 34 ? `${d.designation.slice(0, 34)}…` : d.designation}</td>
                  <td>{d.fournisseur}</td>
                  <td>
                    <span
                      className="famtag"
                      style={{
                        background: `${colorFor((d.famille.charCodeAt(0) || 0) % 6)}22`,
                        color: colorFor((d.famille.charCodeAt(0) || 0) % 6),
                      }}
                    >
                      {d.famille}
                    </span>
                  </td>
                  <td>{d.machine}</td>
                  <td>{d.technicien}</td>
                  <td className="num">{d.qte}</td>
                  <td className="num">{d.prixU.toLocaleString('fr-FR', { maximumFractionDigits: 2 })}</td>
                  <td className="num">{d.total.toLocaleString('fr-FR', { maximumFractionDigits: 2 })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="tablefoot">
          <span>Page {page}/{totalPages} — {totalCount} lignes</span>
          <div className="pager">
            <button disabled={page <= 1} onClick={() => onPageChange(1)}>« Début</button>
            <button disabled={page <= 1} onClick={() => onPageChange(page - 1)}>‹ Préc.</button>
            <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>Suiv. ›</button>
            <button disabled={page >= totalPages} onClick={() => onPageChange(totalPages)}>Fin »</button>
          </div>
        </div>
      </div>
    </section>
  );
}