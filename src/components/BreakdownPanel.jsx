import React from 'react';
import RankRow from './RankRow';

export default function BreakdownPanel({ title, data }) {
  const maxTotal = Math.max(...data.map((d) => d.total), 1);
  return (
    <div className="panel">
      <div className="chart-title"><span>{title}</span></div>
      <div className="ranklist">
        {data.map((d, i) => (
          <RankRow key={d.name} name={d.name} total={d.total} maxTotal={maxTotal} i={i} />
        ))}
      </div>
    </div>
  );
}