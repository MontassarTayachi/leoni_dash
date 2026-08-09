import React from 'react';
import { Bar } from 'react-chartjs-2';
import { LEONI_COLORS } from '../constants';
import { fmtEUR } from '../utils/format';

export default function MonthlyTrendChart({ months, grandTotal }) {
  if (months.length === 0) return null;

  const hasNorme = months.some((m) => m.total_norme && m.total_norme > 0);

  // If norme data exists, plot ratio €/norme-heure per month, otherwise plot consumption €.
  const labels = months.map((m) => m.title);
  const dataset = hasNorme
    ? {
        label: 'Ratio €/norme-heure',
        data: months.map((m) => Number((m.total_norme > 0 ? m.total_cons / m.total_norme : 0).toFixed(2))),
        backgroundColor: LEONI_COLORS[3],
        borderRadius: 2,
      }
    : {
        label: 'Consommation €',
        data: months.map((m) => Math.round(m.total_cons)),
        backgroundColor: LEONI_COLORS[3],
        borderRadius: 2,
      };

  const totalNorme = months.reduce((s, m) => s + (m.total_norme || 0), 0);
  const overallRatio = totalNorme > 0 ? (grandTotal / totalNorme).toFixed(2) : null;

  return (
    <section className="block">
      <div className="sec-head">
        <h2><span className="idx">01</span> Tendance mensuelle — {hasNorme ? 'Ratio €/norme-heure' : 'Consommation'}</h2>
        <span className="sub">{months.length} mois</span>
      </div>
      <div className="panel">
        <div className="chart-title">
          <span>{hasNorme ? 'Ratio €/norme-heure par mois' : 'Consommation € par mois'}</span>
          <span className="tot">Total: {fmtEUR(grandTotal)}{overallRatio ? ` — Ratio: ${overallRatio} €/norme-heure` : ''}</span>
        </div>
        <div className="chart-wrap">
          <Bar
            data={{
              labels,
              datasets: [dataset],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: {
                x: { ticks: { maxRotation: 70, minRotation: 70, font: { size: 9 } }, grid: { display: false } },
                y: { position: 'left', title: { display: true, text: hasNorme ? '€ / norme-heure' : '€', font: { size: 10 } } },
              },
            }}
          />
        </div>
      </div>
    </section>
  );
}