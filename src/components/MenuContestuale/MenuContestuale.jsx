import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { STATI_UNITA } from '../../config/statiUnita';
import { FAZIONE_CUSTODES, KATAH_CUSTODES } from '../../config/katahCustodes';
import { useLibreria } from '../../contexts/LibreriaContext';
import { useTavoloState } from '../../contexts/TavoloStateContext';
import { codiceFazionePerDatasheetId } from '../CreazioneEsercito/csvUnitaImport';
import { selezioneAttuale } from '../../utils/selezioneEventi';
import styles from './MenuContestuale.module.css';

const LARGHEZZA_SOTTOMENU_PX = 170;
// I sei ka'tah sono su 3 colonne (altrimenti non ci stanno tutti in verticale): gli serve più spazio dello Stato.
const LARGHEZZA_SOTTOMENU_KATAH_PX = 560;

// Menu del tasto destro su una basetta (vedi AreaLavoro). Agisce sull'unità cliccata o, se la basetta fa parte
// della selezione corrente, su tutte le unità selezionate. Prima riga: "Stato", che mette o toglie i token di
// stato (avanzato, shock...) mostrati sul campo da TokenStati. Se tutte le unità interessate sono Adeptus
// Custodes (fazione `AC`), una seconda riga "Ka'tah" assegna uno dei ka'tah del Martial Ka'tah (vedi
// config/katahCustodes.js), mostrato sul campo da TokenKatah. Montato su document.body, perché l'area di
// lavoro è ruotata e zoomata (un elemento `fixed` lì dentro ne seguirebbe la trasformazione).
function MenuContestuale({ x, y, istanzaId, onChiudi }) {
  const { istanze, impostaStatoUnita, azzeraStatiUnita, impostaKatahUnita, impostaTokenKatahNascosto } =
    useTavoloState();
  const { basette } = useLibreria();
  const menuRef = useRef(null);
  const [posizione, setPosizione] = useState({ x, y });
  const [sottomenuApertoId, setSottomenuApertoId] = useState(null);
  const [sottomenuASinistra, setSottomenuASinistra] = useState(false);

  // Unità su cui agisce il menu, fissate all'apertura: la selezione può cambiare mentre il menu è aperto.
  const templateIds = useMemo(() => {
    const cliccata = istanze.find((i) => i.id === istanzaId);
    if (!cliccata) return [];
    const selezione = selezioneAttuale();
    if (!selezione.includes(istanzaId)) return [cliccata.templateId];
    return [...new Set(istanze.filter((i) => selezione.includes(i.id)).map((i) => i.templateId))];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [istanzaId]);

  const nomi = templateIds.map((id) => basette.find((b) => b.id === id)?.nome ?? '?');
  const titolo = nomi.length === 1 ? nomi[0] : `${nomi.length} unità`;

  // Uno stato è attivo se ce l'hanno tutte le unità interessate (una unità lo ha se lo ha almeno una sua basetta).
  const attivo = (stato) =>
    templateIds.length > 0 &&
    templateIds.every((id) => istanze.some((i) => i.templateId === id && i.stati?.includes(stato)));
  const haStati = istanze.some((i) => templateIds.includes(i.templateId) && i.stati?.length);

  // Il sottomenu Ka'tah compare solo se tutte le unità interessate sono Adeptus Custodes.
  const tuttiCustodes =
    templateIds.length > 0 &&
    templateIds.every((id) => codiceFazionePerDatasheetId(basette.find((b) => b.id === id)?.datasheetId) === FAZIONE_CUSTODES);
  const katahAttuale = (katah) =>
    templateIds.length > 0 &&
    templateIds.every((id) => istanze.some((i) => i.templateId === id && (i.katah ?? null) === katah));
  // Il token "radiato" è nascosto a vista (si rimette mostrandolo da qui) se tutte le unità interessate lo sono.
  const tokenNascosto =
    templateIds.length > 0 &&
    templateIds.every((id) => istanze.some((i) => i.templateId === id && i.tokenKatahNascosto));

  // Tiene il menu dentro la finestra e decide da che lato aprire il sottomenu.
  useLayoutEffect(() => {
    const r = menuRef.current?.getBoundingClientRect();
    if (!r) return;
    const nuovoX = Math.max(4, Math.min(x, window.innerWidth - r.width - 4));
    const nuovoY = Math.max(4, Math.min(y, window.innerHeight - r.height - 4));
    setPosizione({ x: nuovoX, y: nuovoY });
    setSottomenuASinistra(nuovoX + r.width + LARGHEZZA_SOTTOMENU_KATAH_PX > window.innerWidth);
  }, [x, y]);

  useEffect(() => {
    const fuori = (e) => {
      if (!menuRef.current?.contains(e.target)) onChiudi();
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onChiudi();
    };
    window.addEventListener('pointerdown', fuori, true);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('blur', onChiudi);
    window.addEventListener('resize', onChiudi);
    return () => {
      window.removeEventListener('pointerdown', fuori, true);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('blur', onChiudi);
      window.removeEventListener('resize', onChiudi);
    };
  }, [onChiudi]);

  if (templateIds.length === 0) return null;

  return createPortal(
    <div
      ref={menuRef}
      className={styles.menu}
      style={{ left: posizione.x, top: posizione.y }}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className={styles.titolo} title={nomi.join(', ')}>
        {titolo}
      </div>
      <div
        className={styles.voce}
        onMouseEnter={() => setSottomenuApertoId('stato')}
        onMouseLeave={() => setSottomenuApertoId((id) => (id === 'stato' ? null : id))}
      >
        <button
          type="button"
          className={`${styles.riga} ${sottomenuApertoId === 'stato' ? styles.rigaAperta : ''}`}
          onClick={() => setSottomenuApertoId((id) => (id === 'stato' ? null : 'stato'))}
          aria-haspopup="menu"
          aria-expanded={sottomenuApertoId === 'stato'}
        >
          <span>Stato</span>
          <span className={styles.freccia}>▸</span>
        </button>
        {sottomenuApertoId === 'stato' && (
          <div
            className={`${styles.sottomenu} ${sottomenuASinistra ? styles.aSinistra : ''}`}
            style={{ minWidth: LARGHEZZA_SOTTOMENU_PX }}
            role="menu"
          >
            {STATI_UNITA.map((s) => {
              const acceso = attivo(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  role="menuitemcheckbox"
                  aria-checked={acceso}
                  className={styles.riga}
                  onClick={() => {
                    impostaStatoUnita(templateIds, s.id, !acceso);
                    onChiudi();
                  }}
                >
                  <span className={styles.spunta}>{acceso ? '✓' : ''}</span>
                  <span className={styles.pallino} style={{ backgroundColor: s.colore }} />
                  <span>{s.nome}</span>
                </button>
              );
            })}
            {haStati && (
              <button
                type="button"
                role="menuitem"
                className={`${styles.riga} ${styles.separata}`}
                onClick={() => {
                  azzeraStatiUnita(templateIds);
                  onChiudi();
                }}
              >
                <span className={styles.spunta} />
                <span>Togli tutti</span>
              </button>
            )}
          </div>
        )}
      </div>

      {tuttiCustodes && (
        <div
          className={styles.voce}
          onMouseEnter={() => setSottomenuApertoId('katah')}
          onMouseLeave={() => setSottomenuApertoId((id) => (id === 'katah' ? null : id))}
        >
          <button
            type="button"
            className={`${styles.riga} ${sottomenuApertoId === 'katah' ? styles.rigaAperta : ''}`}
            onClick={() => setSottomenuApertoId((id) => (id === 'katah' ? null : 'katah'))}
            aria-haspopup="menu"
            aria-expanded={sottomenuApertoId === 'katah'}
          >
            <span>Ka'tah</span>
            <span className={styles.freccia}>▸</span>
          </button>
          {sottomenuApertoId === 'katah' && (
            <div
              className={`${styles.sottomenu} ${sottomenuASinistra ? styles.aSinistra : ''}`}
              style={{ minWidth: LARGHEZZA_SOTTOMENU_KATAH_PX }}
              role="menu"
            >
              <button
                type="button"
                role="menuitemradio"
                aria-checked={katahAttuale(null)}
                className={styles.riga}
                onClick={() => {
                  impostaKatahUnita(templateIds, null);
                  onChiudi();
                }}
              >
                <span className={styles.spunta}>{katahAttuale(null) ? '✓' : ''}</span>
                <span>Pronta (nessun ka'tah)</span>
              </button>
              <div className={styles.grigliaKatah}>
                {KATAH_CUSTODES.map((k) => {
                  const acceso = katahAttuale(k.id);
                  return (
                    <button
                      key={k.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={acceso}
                      className={`${styles.riga} ${styles.rigaKatah}`}
                      onClick={() => {
                        impostaKatahUnita(templateIds, k.id);
                        onChiudi();
                      }}
                    >
                      <span>
                        <span className={styles.spunta}>{acceso ? '✓' : ''}</span>
                        <span className={styles.nomeKatah}>{k.nome}</span>
                      </span>
                      <span className={styles.descrizioneKatah}>
                        {k.quando}: {k.effetto}
                      </span>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                role="menuitemcheckbox"
                aria-checked={tokenNascosto}
                className={`${styles.riga} ${styles.separata}`}
                onClick={() => {
                  impostaTokenKatahNascosto(templateIds, !tokenNascosto);
                  onChiudi();
                }}
              >
                <span className={styles.spunta} />
                <span>{tokenNascosto ? 'Mostra token sul campo' : 'Nascondi token sul campo'}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>,
    document.body,
  );
}

export default MenuContestuale;
