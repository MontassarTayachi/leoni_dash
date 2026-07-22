export const fmtEUR = (v) => `${v.toLocaleString('fr-FR', { maximumFractionDigits: 0 })} €`;
export const fmtNum = (v) => v.toLocaleString('fr-FR');