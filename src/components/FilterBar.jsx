import React, { useRef } from 'react';

export default function FilterBar({ resultCount, onFilter, onReset }) {
  const inputRef = useRef(null);

  return (
    <div className="filterbar">
      <span className="flabel">Filtrer détail :</span>
      <input
        ref={inputRef}
        type="text"
        placeholder="Rechercher code / désignation / machine / technicien…"
        style={{ minWidth: '260px' }}
        onChange={onFilter}
      />
      <button
        onClick={() => {
          if (inputRef.current) inputRef.current.value = '';
          onReset();
        }}
      >
        Réinitialiser
      </button>
      <span className="flabel" style={{ marginLeft: 'auto' }}>{resultCount} résultats</span>
    </div>
  );
}