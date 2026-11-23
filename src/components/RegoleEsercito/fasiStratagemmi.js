// Fasi e turni degli stratagemmi (colonne `fase` e `turno` di stratagemmi.csv, in inglese): servono al filtro per
// fase in cima al gruppo Stratagemmi e ai simboli accanto al nome di ogni stratagemma. FASI/FASE_QUALSIASI sono
// condivise con l'indicatore "Fase" del tavolo (IndicatoriTavolo) e la Checklist fase, quindi vivono in
// src/config/fasiGioco.js; qui sono solo ri-esportate per non toccare gli import già in giro.
import { FASI, FASE_QUALSIASI } from '../../config/fasiGioco';
export { FASI, FASE_QUALSIASI };

const FASE_PER_ID = new Map([...FASI, FASE_QUALSIASI].map((f) => [f.id, f]));

// "Shooting or Fight phase" → [fase tiro, fase mischia]. Testo non riconosciuto → nessuna fase.
export function fasiStratagemma(testo) {
  return String(testo ?? '')
    .replace(/\s*phase$/i, '')
    .split(/\s+or\s+/i)
    .map((nome) => FASE_PER_ID.get(nome.trim().toLowerCase()))
    .filter(Boolean);
}

// Lo stratagemma si può usare nella fase scelta nel filtro? 'tutto' = nessun filtro; "Any phase" vale sempre.
export function valeInFase(stratagemma, idFase) {
  if (idFase === 'tutto') return true;
  const fasi = fasiStratagemma(stratagemma.fase);
  return fasi.some((f) => f.id === idFase || f.id === 'any');
}

// 'proprio' = turno del giocatore a cui appartiene l'esercito, 'avversario', 'qualsiasi'.
export function tipoTurno(testo) {
  const t = String(testo ?? '');
  if (/^your/i.test(t)) return 'proprio';
  if (/^opponent/i.test(t)) return 'avversario';
  if (/^either/i.test(t)) return 'qualsiasi';
  return null;
}

// Lo stratagemma si può usare nel turno indicato? `turnoProprio` = true se è il turno dell'esercito a cui
// appartiene lo stratagemma, false se è il turno dell'avversario. "Either player's turn" o testo non
// riconosciuto vale sempre.
export function valeInTurno(stratagemma, turnoProprio) {
  const tipo = tipoTurno(stratagemma.turno);
  if (!tipo || tipo === 'qualsiasi') return true;
  return tipo === 'proprio' ? turnoProprio : !turnoProprio;
}
