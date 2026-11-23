import { FASI } from '../../config/fasiGioco';
import { useIndicatori } from '../../contexts/IndicatoriContext';
import PulsanteDistrutti from '../Distrutti/PulsanteDistrutti';
import styles from './IndicatoriTavolo.module.css';

// `soloLettura`: il valore si vede ma non ha pulsanti −1/+1 (il Turno lo gestisce il tracker di partita).
function Indicatore({ chiave, soloLettura = false }) {
  const { indicatori, incrementaIndicatore, decrementaIndicatore, rinominaIndicatore } = useIndicatori();
  const { titolo, valore, titoloModificabile } = indicatori[chiave];

  return (
    <div className={styles.indicatore}>
      {titoloModificabile ? (
        <input
          type="text"
          className={styles.titoloInput}
          value={titolo}
          onChange={(e) => rinominaIndicatore(chiave, e.target.value)}
        />
      ) : (
        <span className={styles.titolo}>{titolo}</span>
      )}
      {soloLettura ? (
        <span className={styles.valore}>{valore}</span>
      ) : (
        <div className={styles.stepper}>
          <button type="button" className={styles.stepBtn} onClick={() => decrementaIndicatore(chiave)}>
            −
          </button>
          <span className={styles.valore}>{valore}</span>
          <button type="button" className={styles.stepBtn} onClick={() => incrementaIndicatore(chiave)}>
            +
          </button>
        </div>
      )}
    </div>
  );
}

// Di chi è il turno in corso ("BLU"/"ROSSO"): solo da leggere, lo imposta il tracker di partita
// (stato in IndicatoriContext, salvato con la partita).
function GiocatoreAttivo() {
  const { indicatori } = useIndicatori();
  const { titolo, valore } = indicatori.giocatoreAttivo;

  return (
    <div className={styles.indicatore}>
      <span className={styles.titolo}>{titolo}</span>
      <span className={`${styles.giocatoreBtn} ${valore === 'blu' ? styles.blu : styles.rosso}`}>
        {valore === 'blu' ? 'Blu' : 'Rosso'}
      </span>
    </div>
  );
}

// Fase di turno in corso (Comando/Movimento/Tiro/Carica/Mischia): manuale con ◀/▶, indipendente dal tracker
// di partita (che non modella le fasi). Vicino al Turno/Tocca a perché la legge anche la Checklist fase
// (tasto P), che filtra gli stratagemmi/promemoria in base a questo valore.
function Fase() {
  const { indicatori, avanzaFase, indietroFase } = useIndicatori();
  const corrente = FASI.find((f) => f.id === indicatori.fase.valore) ?? FASI[0];

  return (
    <div className={styles.indicatore}>
      <span className={styles.titolo}>{indicatori.fase.titolo}</span>
      <div className={styles.stepper}>
        <button type="button" className={styles.stepBtn} onClick={indietroFase} title="Fase precedente">
          ‹
        </button>
        <span className={styles.valoreFase} title={corrente.nome}>
          <span aria-hidden="true">{corrente.simbolo}</span> {corrente.nome}
        </span>
        <button type="button" className={styles.stepBtn} onClick={avanzaFase} title="Fase successiva">
          ›
        </button>
      </div>
    </div>
  );
}

// Pulsante che apre i riquadri dei modelli distrutti di Blu e Rosso (vedi Distrutti/).
function Distrutti() {
  return (
    <div className={styles.indicatore}>
      <span className={styles.titolo}>Distrutti</span>
      <PulsanteDistrutti />
    </div>
  );
}

// Riga di indicatori in alto nell'area di staging: CP Blu + un extra a sinistra, Turno/Fase/
// giocatore attivo al centro, un extra + CP Rosso a destra (vedi IndicatoriContext per il significato delle
// chiavi). Renderizzata come ultimo figlio di .campoGioco (dopo .livelloInterattivo, vedi
// AreaLavoro) così i suoi pulsanti restano sempre cliccabili sopra l'overlay di selezione
// multipla; `pointer-events` è disattivato sulla fascia e riattivato solo sui singoli
// riquadri, per non intercettare i click/drag sul resto del tavolo.
function IndicatoriTavolo() {
  return (
    <div className={styles.fascia}>
      <div className={styles.gruppoSinistra}>
        <Indicatore chiave="cpBlu" />
        <Indicatore chiave="extraBlu" />
      </div>
      <div className={styles.centro}>
        <Indicatore chiave="turno" soloLettura />
        <Fase />
        <GiocatoreAttivo />
        <Distrutti />
      </div>
      <div className={styles.gruppoDestra}>
        <Indicatore chiave="extraRosso" />
        <Indicatore chiave="cpRosso" />
      </div>
    </div>
  );
}

export default IndicatoriTavolo;
