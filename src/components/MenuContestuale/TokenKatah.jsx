import { useMemo } from 'react';
import { FAZIONE_CUSTODES, katahCustodes } from '../../config/katahCustodes';
import { useLibreria } from '../../contexts/LibreriaContext';
import { useTavoloState } from '../../contexts/TavoloStateContext';
import { codiceFazionePerDatasheetId } from '../CreazioneEsercito/csvUnitaImport';
import styles from './MenuContestuale.module.css';

// Token "radiato" del Martial Ka'tah: una per ogni unità Adeptus Custodes presente sul campo (staging o
// tavolo), al centro dei suoi modelli ancora in vita (o di tutti, se sono tutti grigi) e un po' più in alto
// del token di stato (TokenStati), per non sovrapporsi. Mostra "Pronta" (nessun ka'tah scelto, lo stato di
// default) o il nome del ka'tah assegnato dal sottomenu "Ka'tah" di MenuContestuale. Scompare da sola
// quando non restano più istanze dell'unità (eliminata con Canc/Backspace).
function TokenKatah({ rotazioneArea = 0 }) {
  const { istanze } = useTavoloState();
  const { basette } = useLibreria();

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
      const katah = katahCustodes(modelli[0]?.katah);
      const vivi = modelli.filter((m) => !m.morta);
      const riferimento = vivi.length > 0 ? vivi : modelli;
      risultato.push({
        templateId,
        nome: katah ? katah.nome : 'Pronta',
        x: riferimento.reduce((somma, m) => somma + m.x, 0) / riferimento.length,
        y: riferimento.reduce((somma, m) => somma + m.y, 0) / riferimento.length,
      });
    }
    return risultato;
  }, [istanze, basette]);

  return token.map((t) => (
    <div
      key={t.templateId}
      className={styles.tokenKatahPosizione}
      style={{ left: t.x, top: t.y, transform: `translate(-50%, calc(-50% - 26px)) rotate(${-rotazioneArea}deg)` }}
    >
      <span className={styles.tokenKatah}>☀ {t.nome}</span>
    </div>
  ));
}

export default TokenKatah;
