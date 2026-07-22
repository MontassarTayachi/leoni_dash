import React from 'react';

export function LoadingScreen({ inline = false }) {
  const inner = (
    <div style={{ textAlign: 'center' }}>
      <h2 className="status-title">Chargement des données...</h2>
      <div className="spinner" />
      <p className="status-text">Lecture du fichier Excel...</p>
    </div>
  );
  if (inline) {
    return <div className="status-screen" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '320px' }}>{inner}</div>;
  }
  return <div className="wrap status-screen">{inner}</div>;
}

export function ErrorScreen({ message, inline = false }) {
  const inner = (
    <div>
      <h2 className="status-title status-title--error">Erreur de chargement</h2>
      <p className="status-text">{message}</p>
      <div className="status-hint">
        <p><strong>Conseils :</strong></p>
        <ul>
          <li>Placez votre fichier Excel dans <code>public/data/</code></li>
          <li>Le fichier doit contenir une feuille nommée <b>"Détails Total"</b></li>
        </ul>
      </div>
    </div>
  );
  if (inline) {
    return <div className="status-screen" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '320px' }}>{inner}</div>;
  }
  return <div className="wrap status-screen">{inner}</div>;
}

export function EmptyScreen({ inline = false }) {
  const inner = (
    <div>
      <h2 className="status-title">Aucune donnée trouvée</h2>
      <p className="status-text">Le fichier Excel est vide ou n'a pas de données dans un format reconnaissable.</p>
    </div>
  );
  if (inline) {
    return <div className="status-screen" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '320px' }}>{inner}</div>;
  }
  return <div className="wrap status-screen">{inner}</div>;
}