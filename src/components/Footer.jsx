import React from 'react';

export default function Footer() {
  return (
    <footer>
      <span>Tableau de bord LEONI — généré automatiquement à partir du fichier "Suivi journalier PDR.xlsx" — usine de fabrication de faisceaux électriques.</span>
      <span>Développé par Jlassy ESIem</span>
      <span>Généré le {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
    </footer>
  );
}