import React from 'react';
import { Bar } from 'react-chartjs-2';
import { LEONI_COLORS } from '../constants';
import { fmtEUR } from '../utils/format';

export default function MonthlyTrendChart({ months, grandTotal }) {
  if (months.length === 0) return null;

  return (
    <section className="block">
      <div className="sec-head">
        <h2><span className="idx">01</span> Tendance mensuelle — Consommation</h2>
        <span className="sub">{months.length} mois</span>
      </div>
      <div className="panel">
        <div className="chart-title">
          <span>Consommation € par mois</span>
          <span className="tot">Total: {fmtEUR(grandTotal)}</span>
        </div>
        <div className="chart-wrap">
          <Bar
            data={{
              labels: months.map((m) => m.title),
              datasets: [
                {
                  label: 'Consommation €',
                  data: months.map((m) => Math.round(m.total_cons)),
                  backgroundColor: LEONI_COLORS[3],
                  borderRadius: 2,
                },
              ],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: {
                x: { ticks: { maxRotation: 70, minRotation: 70, font: { size: 9 } }, grid: { display: false } },
                y: { position: 'left', title: { display: true, text: '€', font: { size: 10 } } },
              },
            }}
          />
        </div>
      </div>
    </section>
  );
}