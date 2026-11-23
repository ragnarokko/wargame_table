// Promemoria generico (non da un CSV, scritto a mano in sintesi originale) di cosa si può fare in ciascuna
// delle 5 fasi di un turno giocatore dell'11a edizione, per il pannello ChecklistFase. Chiavi = id di FASI
// in src/config/fasiGioco.js (command/movement/shooting/charge/fight); per ciascuna fase `attivo` è il
// promemoria per chi gioca quel turno, `reattivo` per l'altro giocatore (le due schede di ChecklistFase).
// Voci volutamente brevi (stile checklist, non spiegazione): da aggiornare a mano se cambiano le Core Rules.
export const CHECKLIST_FASE = {
  command: {
    attivo: [
      'Guadagna 1 CP.',
      'Testa il Battle-shock per le unità a metà forza o meno.',
      'Battle-shocked: OC 0, niente azioni, niente Advance/Charge, -1 a colpire (Tiro e Mischia).',
      'Risolvi abilità/stratagemmi "a inizio turno di comando".',
    ],
    reattivo: [
      'Non guadagni CP: si guadagna solo nel proprio turno di comando.',
      'Nessuna azione diretta per le tue unità.',
      'Controlla abilità/stratagemmi che si attivano "nel turno dell\'avversario".',
    ],
  },
  movement: {
    attivo: [
      'Fai entrare le riserve disponibili, a più di 9" da ogni unità nemica.',
      'Per ogni unità: resta ferma, movimento normale, o Advance (+D6"; niente Tiro dopo salvo armi Assault, niente Carica).',
      'Ingaggiata e vuoi allontanarti: dichiara Fall Back.',
      'Se Battle-shocked, Desperate Escape per ogni modello che si allontana da un nemico in Fall Back.',
      'Controlla Fly e altre abilità che cambiano il movimento.',
    ],
    reattivo: [
      'Le tue unità non si muovono in questa fase.',
      'Niente Overwatch qui: si dichiara solo nella fase di Carica.',
      'Controlla abilità/stratagemmi che reagiscono al movimento nemico.',
    ],
  },
  shooting: {
    attivo: [
      'Scegli chi spara: solo armi Pistol se ingaggiato, niente Tiro se Advanced (salvo armi Assault).',
      'Dichiara i bersagli: linea di vista, portata, Benefit of Cover (-1 a colpire se coperto).',
      'Allocazione ferite: al modello più vicino, prima quelli già feriti (decidi tu, l\'attaccante).',
      'Il difensore può usare stratagemmi reattivi prima che risolvi i danni.',
      'Occhio alle regole speciali delle armi usate (Indirect/Blast/Torrent, ecc.).',
    ],
    reattivo: [
      'Sei il difensore: usa i tuoi stratagemmi reattivi prima che l\'attaccante risolva i danni.',
      'Benefit of Cover (-1 a colpire): verifica se l\'unità è coperta da un terreno.',
      'Le ferite si allocano al modello più vicino, prima quelli già feriti: decide l\'attaccante, non tu.',
    ],
  },
  charge: {
    attivo: [
      'Dichiara le cariche: bersaglio entro 12", non Advanced, non Fallen Back, non Battle-shocked.',
      'Il difensore può rispondere con Overwatch prima del tiro di carica.',
      'Tira 2D6: devi finire in Engagement Range di ogni bersaglio dichiarato.',
      'Dopo le cariche, le unità nemiche vicine non coinvolte possono tentare un Heroic Intervention.',
    ],
    reattivo: [
      'Non è il tuo turno: non puoi dichiarare cariche.',
      'Overwatch: stratagemma, spari una volta prima del tiro di carica nemico.',
      'Dopo le cariche nemiche, le tue unità entro 6" non coinvolte possono tentare un Heroic Intervention.',
    ],
  },
  fight: {
    attivo: [
      'Ordine: prima le unità con Fights First (ci si alterna), poi il giocatore attivo sceglie, poi si alterna.',
      'Pile-in fino a 3" verso il nemico più vicino prima di attaccare.',
      'Battle-shocked: -1 a colpire anche qui.',
      'Consolidate fino a 3": verso il nemico più vicino, o verso l\'obiettivo più vicino se nessuno è a tiro.',
    ],
    reattivo: [
      'Alternanza: dopo l\'unità attiva scegli una tua unità in Engagement Range (Fights First va sempre prima).',
      'Pile-in fino a 3" verso il nemico più vicino prima di attaccare.',
      'Battle-shocked: -1 a colpire anche qui.',
      'Consolidate fino a 3": verso il nemico più vicino, o verso l\'obiettivo più vicino se nessuno è a tiro.',
    ],
  },
};
