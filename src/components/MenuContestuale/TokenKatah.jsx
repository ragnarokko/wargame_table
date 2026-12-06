import { useCallback, useMemo, useRef, useState } from 'react';
import { FAZIONE_CUSTODES, katahCustodes } from '../../config/katahCustodes';
import { useLibreria } from '../../contexts/LibreriaContext';
import { useTavoloState } from '../../contexts/TavoloStateContext';
import { codiceFazionePerDatasheetId, useVersioneDatiCsv } from '../CreazioneEsercito/csvUnitaImport';
import { puntoRelativoRuotato } from '../../utils/coordinate';
import styles from './MenuContestuale.module.css';

// Token "radiato" del Martial Ka'tah: una per ogni unità Adeptus Custodes presente sul campo (staging o
// tavolo), al centro dei suoi modelli ancora in vita (o di tutti, se sono tutti grigi) e un po' più in alto
// del token di stato (TokenStati), per non sovrapporsi. Mostra "Pronta" (nessun ka'tah scelto, lo stato di
// default) o il nome del ka'tah assegnato dal sottomenu "Ka'tah" di MenuContestuale. Scompare da sola
// quando non restano più istanze dell'unità (eliminata con Canc/Backspace). Si può trascinare (trascinamento
// via Pointer Events sul token stesso, in coordinate non ruotate come `puntoRelativoRuotato`: resta spostato
// di `istanza.offsetToken`, in px, rispetto al centro dei modelli, e segue comunque l'unità quando si muove)
// e nascondere dal sottomenu "Ka'tah" (`istanza.tokenKatahNascosto`): se non nascosto segue sempre la
// basetta, al centro più l'eventuale offset.
function TokenKatah({ rotazioneArea = 0, containerRef, zoom = 1 }) {
  const { istanze, impostaOffsetTokenKatah } = useTavoloState();
  const { basette } = useLibreria();
  // Il filtro per fazione dipende da info.csv, caricato a runtime: senza questa dipendenza il token non
  // compare finché non avviene un altro render dopo il caricamento (es. creando una nuova unità custodes
  // appena apri l'app, prima che i CSV abbiano finito di scaricarsi).
  const versioneDatiCsv = useVersioneDatiCsv();
  const trascinamentoRef = useRef(null);
  const [trascinamento, setTrascinamento] = useState(null);

  const token = useMemo(() => {
    const perUnita = new Map();
    for (const ist of istanze) {
      if (!perUnita.has(ist.templateId)) perUnita.set(ist.templateId, []);
      perUnita.get(ist.templateId).push(ist);
    }
    const risultato = [];
    for (const [templateId, modelli] of perUnita) {
      const template = basette.find((b) => b.id === templateId);
      if (!template || codiceFazionePerDatasheetId(template.datasheetId) !== FAZIONE_CUSTODES) continue;
      if (modelli[0]?.tokenKatahNascosto) continue;
      const katah = katahCustodes(modelli[0]?.katah);
      const vivi = modelli.filter((m) => !m.morta);
      const riferimento = vivi.length > 0 ? vivi : modelli;
      const offsetSalvato = modelli[0]?.offsetToken ?? { x: 0, y: 0 };
      const offset = trascinamento?.templateId === templateId ? trascinamento.offset : offsetSalvato;
      risultato.push({
        templateId,
        nome: katah ? katah.nome : 'Pronta',
        x: riferimento.reduce((somma, m) => somma + m.x, 0) / riferimento.length + offset.x,
        y: riferimento.reduce((somma, m) => somma + m.y, 0) / riferimento.length + offset.y,
      });
    }
    return risultato;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [istanze, basette, versioneDatiCsv, trascinamento]);

  const iniziaTrascinamento = useCallback(
    (e, templateId) => {
      if (e.button !== 0 || !containerRef?.current) return;
      e.preventDefault();
      e.stopPropagation();
      e.currentTarget.setPointerCapture(e.pointerId);
      const ist = istanze.find((i) => i.templateId === templateId);
      const offsetAttuale = ist?.offsetToken ?? { x: 0, y: 0 };
      const partenza = puntoRelativoRuotato(e.clientX, e.clientY, containerRef.current, rotazioneArea, zoom);
      trascinamentoRef.current = { templateId, partenza, offsetAttuale, offsetLive: offsetAttuale };
      setTrascinamento({ templateId, offset: offsetAttuale });
    },
    [containerRef, istanze, rotazioneArea, zoom],
  );

  const muoviTrascinamento = useCallback(
    (e) => {
      const stato = trascinamentoRef.current;
      if (!stato || !containerRef?.current) return;
      const ora = puntoRelativoRuotato(e.clientX, e.clientY, containerRef.current, rotazioneArea, zoom);
      const offset = {
        x: stato.offsetAttuale.x + (ora.x - stato.partenza.x),
        y: stato.offsetAttuale.y + (ora.y - stato.partenza.y),
      };
      stato.offsetLive = offset;
      setTrascinamento({ templateId: stato.templateId, offset });
    },
    [containerRef, rotazioneArea, zoom],
  );

  const terminaTrascinamento = useCallback(() => {
    const stato = trascinamentoRef.current;
    if (!stato) return;
    trascinamentoRef.current = null;
    impostaOffsetTokenKatah([stato.templateId], stato.offsetLive);
    setTrascinamento(null);
  }, [impostaOffsetTokenKatah]);

  return token.map((t) => (
    <div
      key={t.templateId}
      className={styles.tokenKatahPosizione}
      style={{ left: t.x, top: t.y, transform: `translate(-50%, calc(-50% - 26px)) rotate(${-rotazioneArea}deg)` }}
    >
      <span
        className={styles.tokenKatah}
        onPointerDown={(e) => iniziaTrascinamento(e, t.templateId)}
        onPointerMove={muoviTrascinamento}
        onPointerUp={terminaTrascinamento}
        onPointerCancel={terminaTrascinamento}
      >
        ☀ {t.nome}
      </span>
    </div>
  ));
}

export default TokenKatah;
