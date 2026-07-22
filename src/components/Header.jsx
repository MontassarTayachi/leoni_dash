import React from 'react';
import { colorFor, ATELIERS } from '../constants';

export default function Header({ dateMin, dateMax, nbLignes }) {
  return (
    <header className="top">
      <div className="brandrow">
        <div className="brand">
          <div className="mark">
            <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
          </div>
          <div>
            <div className="leoni-name">LEONI</div>
            <h1>PDR Control — Faisceaux Électriques</h1>
            <div className="tag">Suivi consommation pièces de rechange · Atelier Sertissage / FDL / Coupe / Préparation</div>
          </div>
        </div>
        <div className="meta">
          SOURCE : SUIVI JOURNALIER PDR<br />
          PÉRIODE : <b>{dateMin} → {dateMax}</b><br />
          NOMBRE DE LIGNES : <b>{nbLignes}</b>
        </div>
      </div>
      <div className="wirestrip">
        {ATELIERS.map((l, i) => (
          <div key={l} className="seg" style={{ background: colorFor(i) }}>{l}</div>
        ))}
      </div>
    </header>
  );
}