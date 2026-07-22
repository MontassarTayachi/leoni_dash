import React from 'react';
import { fmtEUR } from '../utils/format';
import { colorFor } from '../constants';

export default function RankRow({ name, total, maxTotal, i }) {
  const pct = maxTotal ? (total / maxTotal) * 100 : 0;
  return (
    <div className="rankrow">
      <div className="rname" title={name}>{name}</div>
      <div className="rbar-bg">
        <div className="rbar" style={{ width: `${pct}%`, background: colorFor(i) }}></div>
      </div>
      <div className="rval">{fmtEUR(total)}</div>
    </div>
  );
}