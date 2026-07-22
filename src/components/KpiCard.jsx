import React from 'react';

export default function KpiCard({ label, val, sub, cls }) {
  return (
    <div className={`kpi ${cls || ''}`}>
      <div className="k-label">{label}</div>
      <div className="k-val">{val}</div>
      <div className="k-sub">{sub}</div>
    </div>
  );
}