import { useEffect, useMemo, useState } from 'react';
import { FASI } from '../../config/fasiGioco';
import { CHECKLIST_FASE } from '../../config/checklistFase';
import { useIndicatori } from '../../contexts/IndicatoriContext';
import { useRegoleEsercito } from '../../contexts/RegoleEsercitoContext';
import Modale from '../Modale/Modale';
import {
  abilitaFazione,
  caricaDatiRegoleSeNecessario,
  contenutoDistaccamento,
  datiRegoleCaricati,
  distaccamentiFazione,
  erroreCaricamentoRegole,
  stratagemmiComuni,
  useVersioneDatiRegole,
} from '../RegoleEsercito/csvRegoleEsercito';
import { valeInFase, valeInTurno } from '../RegoleEsercito/fasiStratagemmi';
import { useFazioneEsercito } from '../RegoleEsercito/useRegoleGiocatore';
import { Regola, Stratagemma } from '../RegoleEsercito/VociRegole';
import styles from './ChecklistFase.module.css';

const COLORE_GIOCATORE_ID = { blu: 'blu', rosso: 'rosso' };
const NOME_GIOCATORE = { blu: 'Blu', rosso: 'Rosso' };

// Tasto "Checklist fase": apre (via Modale) un promemoria di cosa si può fare nella fase di turno in corso
// (Comando/Movimento/Tiro/Carica/Mischia, le stesse di FASI, in src/config/fasiGioco.js) — la stessa fase
// mostrata e cambiabile con ◀/▶ vicino al Turno/Tocca a in IndicatoriTavolo, qui solo letta (i pulsanti di
// fase nella finestra agiscono comunque sullo stesso indicatore condiviso, `impostaFase`). Due schede, una
// per il giocatore di turno e una per l'altro, mostrano: un elenco generico scritto a mano
// (src/config/checklistFase.js, diverso per le due schede) più, per l'esercito di quella scheda, gli
// stratagemmi usabili in quella fase/turno (dati e componenti riusati da RegoleEsercito/) e le sue abilità
// d'esercito come riferimento. Si apre/chiude anche col tasto P, ignorato se il focus è su un campo di
// input/textarea/select/contentEditable.
function ChecklistFase() {
  const [aperto, setAperto] = useState(false);
  const [scheda, setScheda] = useState('attivo'); // 'attivo' | 'reattivo'
  const { indicatori, impostaFase } = useIndicatori();

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target.isContentEditable) return;
      if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        setAperto((a) => !a);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (aperto) caricaDatiRegoleSeNecessario().catch(() => {});
  }, [aperto]);

  const faseId = indicatori.fase.valore;
  const fase = FASI.find((f) => f.id === faseId) ?? FASI[0];
  const idAttivo = indicatori.giocatoreAttivo.valore;
  const idReattivo = idAttivo === 'blu' ? 'rosso' : 'blu';
  const esercitoScheda = scheda === 'attivo' ? idAttivo : idReattivo;

  return (
    <>
      <button type="button" className={styles.pulsante} onClick={() => setAperto(true)} title="Checklist di cosa si può fare in ciascuna fase (tasto P)">
        📋 Checklist fase
      </button>
      <Modale titolo="Checklist fase" aperto={aperto} onChiudi={() => setAperto(false)}>
        <div className={styles.fasi} role="group" aria-label="Fase di gioco">
          {FASI.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`${styles.faseBtn} ${f.id === faseId ? styles.faseAttiva : ''}`}
              aria-pressed={f.id === faseId}
              onClick={() => impostaFase(f.id)}
            >
              <span aria-hidden="true">{f.simbolo}</span> {f.nome}
            </button>
          ))}
        </div>
        <p className={styles.contesto}>
          Round {indicatori.turno.valore} · Tocca a: <strong>{NOME_GIOCATORE[idAttivo]}</strong>
        </p>

        <div className={styles.tabs} role="tablist" aria-label="Giocatore">
          <button
            type="button"
            role="tab"
            aria-selected={scheda === 'attivo'}
            className={`${styles.tabBtn} ${scheda === 'attivo' ? styles.tabAttiva : ''}`}
            onClick={() => setScheda('attivo')}
          >
            Giocatore di turno <span className={styles[`colore_${COLORE_GIOCATORE_ID[idAttivo]}`]}>({NOME_GIOCATORE[idAttivo]})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={scheda === 'reattivo'}
            className={`${styles.tabBtn} ${scheda === 'reattivo' ? styles.tabAttiva : ''}`}
            onClick={() => setScheda('reattivo')}
          >
            Giocatore non di turno <span className={styles[`colore_${COLORE_GIOCATORE_ID[idReattivo]}`]}>({NOME_GIOCATORE[idReattivo]})</span>
          </button>
        </div>

        <ul className={styles.checklist}>
          {(CHECKLIST_FASE[faseId]?.[scheda] ?? []).map((voce, i) => (
            <li key={i}>{voce}</li>
          ))}
        </ul>

        <SezioneEsercito esercitoId={esercitoScheda} fase={fase} turnoProprio={scheda === 'attivo'} />
      </Modale>
    </>
  );
}

function SezioneEsercito({ esercitoId, fase, turnoProprio }) {
  const { stato } = useRegoleEsercito();
  const versioneRegole = useVersioneDatiRegole();
  const { codice } = useFazioneEsercito(esercitoId);
  const idDistaccamenti = stato[esercitoId].distaccamenti;

  /* eslint-disable react-hooks/exhaustive-deps */
  const scelti = useMemo(
    () => distaccamentiFazione(codice).filter((d) => idDistaccamenti.includes(d.id)),
    [codice, idDistaccamenti, versioneRegole],
  );
  const abilita = useMemo(() => abilitaFazione(codice), [codice, versioneRegole]);
  const comuni = useMemo(() => stratagemmiComuni(), [versioneRegole]);
  /* eslint-enable react-hooks/exhaustive-deps */

  const stratagemmi = [
    ...scelti.flatMap((d) => contenutoDistaccamento(d.id).stratagemmi.map((s) => ({ ...s, origine: d.nome }))),
    ...comuni.map((s) => ({ ...s, origine: 'Core' })),
  ].filter((s) => valeInFase(s, fase.id) && valeInTurno(s, turnoProprio));

  const errore = erroreCaricamentoRegole();
  const nienteDati = comuni.length === 0;

  return (
    <section className={styles.esercito}>
      <h4 className={`${styles.titoloEsercito} ${styles[`colore_${COLORE_GIOCATORE_ID[esercitoId]}`]}`}>
        {NOME_GIOCATORE[esercitoId]}
      </h4>

      {nienteDati ? (
        <p className={styles.vuoto}>
          {datiRegoleCaricati() || errore ? 'Dati non raggiungibili (stratagemmi/distaccamenti).' : 'Caricamento dati…'}
        </p>
      ) : (
        <>
          <p className={styles.sottotitolo}>Stratagemmi usabili ora ({stratagemmi.length})</p>
          {stratagemmi.length === 0 && <p className={styles.vuoto}>Nessuno in questa fase/turno.</p>}
          {stratagemmi.map((s) => (
            <Stratagemma key={s.id} stratagemma={s} colorePropria={COLORE_GIOCATORE_ID[esercitoId]} origine={s.origine} />
          ))}
        </>
      )}

      {abilita.length > 0 && (
        <details className={styles.abilitaEsercito}>
          <summary>Abilità d'esercito ({abilita.length})</summary>
          {abilita.map((a) => (
            <Regola key={a.nome} nome={a.nome} descrizione={a.descrizione} />
          ))}
        </details>
      )}
    </section>
  );
}

export default ChecklistFase;
