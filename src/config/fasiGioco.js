// Le 5 fasi di un turno giocatore dell'11a edizione, stesso ordine/id usati dal filtro stratagemmi in
// RegoleEsercito/ (fasiStratagemmi.js, che le ri-esporta), dall'indicatore "Fase" sul tavolo
// (IndicatoriTavolo/) e dalla Checklist fase (ChecklistFase/).
export const FASI = [
  { id: 'command', nome: 'Comando', simbolo: '📣' },
  { id: 'movement', nome: 'Movimento', simbolo: '🏃' },
  { id: 'shooting', nome: 'Tiro', simbolo: '🎯' },
  { id: 'charge', nome: 'Carica', simbolo: '⚡' },
  { id: 'fight', nome: 'Mischia', simbolo: '⚔️' },
];

// "Any phase": vale in tutte le fasi (solo per il filtro stratagemmi, non è una fase vera e propria).
export const FASE_QUALSIASI = { id: 'any', nome: 'Qualsiasi fase', simbolo: '✱' };
