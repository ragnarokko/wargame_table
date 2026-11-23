// Promemoria generico (non da un CSV, scritto a mano in sintesi originale) di cosa si può fare in ciascuna
// delle 5 fasi di un turno giocatore dell'11a edizione, per il pannello ChecklistFase. Chiavi = id di FASI
// in src/config/fasiGioco.js (command/movement/shooting/charge/fight); per ciascuna fase `attivo` è il
// promemoria per chi gioca quel turno, `reattivo` per l'altro giocatore (le due schede di ChecklistFase).
// Da aggiornare a mano se cambiano le Core Rules.
export const CHECKLIST_FASE = {
  command: {
    attivo: [
      'Guadagna 1 CP (nessuna missione da pescare in questa fase).',
      'Testa il Battle-shock per le unità a metà forza o meno (modelli, o Leader perso se previsto): se il test Ld fallisce, l\'unità è Battle-shocked fino al tuo prossimo turno di comando.',
      'Risolvi le abilità/stratagemmi che si attivano "a inizio del turno di comando".',
      'Battle-shocked: niente Advance né Charge, -1 a colpire sia a Tiro che in Mischia.',
    ],
    reattivo: [
      'Non guadagni CP in questa fase: i CP si guadagnano solo nel proprio turno di comando.',
      'Nessuna azione diretta: controlla solo eventuali abilità/stratagemmi che si attivano "nel turno dell\'avversario" durante la sua fase di comando.',
    ],
  },
  movement: {
    attivo: [
      'Reinforcements: fai entrare le riserve disponibili (Strategic Reserves dal round 2, Deep Strike, ecc.), a più di 9" da ogni unità nemica.',
      'Per ogni unità scegli: resta ferma, movimento normale, oppure Advance (+D6", niente Tiro dopo salvo armi Assault, niente Carica più avanti nel turno).',
      'Le unità ingaggiate che vogliono allontanarsi devono dichiarare Fall Back; se Battle-shocked, Desperate Escape per ogni modello che si allontana da un nemico.',
      'Controlla Fly e altre abilità/parole chiave che cambiano il movimento di qualche unità.',
    ],
    reattivo: [
      'Le tue unità non si muovono in questa fase: niente Advance/Fall Back/riserve per te.',
      'Controlla abilità/stratagemmi che reagiscono al movimento nemico (es. "quando un\'unità nemica inizia/termina una mossa entro X\'\'").',
      'Niente Overwatch qui: si dichiara solo nella fase di Carica, non in quella di Movimento.',
    ],
  },
  shooting: {
    attivo: [
      'Scegli le unità che sparano: niente armi non-Pistol se ingaggiate, niente Tiro se Advanced (salvo armi Assault).',
      'Dichiara i bersagli e verifica linea di vista e portata; Benefit of Cover (-1 a colpire) se il bersaglio è coperto da un terreno.',
      'Il difensore può usare stratagemmi reattivi (es. salvataggi speciali) prima di risolvere i danni di un attacco.',
      'Non dimenticare le armi Indirect/Blast/Torrent e le regole speciali delle armi usate (vedi gruppo Regole > Armi).',
    ],
    reattivo: [
      'Sei il difensore: puoi usare stratagemmi reattivi (es. salvezze speciali, Feel No Pain aggiuntivo) prima di risolvere i danni di ogni arma che ti spara.',
      'Scegli tu l\'ordine in cui allocare le ferite tra i modelli del bersaglio.',
      'Il Benefit of Cover (-1 a colpire) si applica da solo se l\'unità è sufficientemente coperta da un terreno: verifica comunque la copertura.',
    ],
  },
  charge: {
    attivo: [
      'Dichiara le cariche: unità entro 12" dal bersaglio, non Advanced, non Fallen Back e non Battle-shocked.',
      'Il difensore può dichiarare Overwatch (stratagemma) prima del tiro di carica.',
      'Tira 2D6 per il movimento di carica: ogni bersaglio dichiarato deve finire in Engagement Range.',
      'Dopo le cariche, le unità vicine non coinvolte possono tentare un Heroic Intervention.',
    ],
    reattivo: [
      'Non è il tuo turno: non puoi dichiarare cariche con le tue unità.',
      'Prima del tiro di carica puoi dichiarare Overwatch (stratagemma) con un\'unità bersaglio, sparandole una volta.',
      'Dopo le cariche dichiarate, le tue unità entro 6" non coinvolte possono tentare un Heroic Intervention per entrare in Engagement Range.',
    ],
  },
  fight: {
    attivo: [
      'Ordine: prima le unità con Fights First (entrambi i giocatori, a turni), poi il giocatore attivo sceglie un\'unità in Engagement Range, poi si alterna col difensore.',
      'Pile-in fino a 3" verso il nemico più vicino prima di attaccare.',
      'Battle-shocked: -1 a colpire anche in questa fase.',
      'Dopo gli attacchi, Consolidate fino a 3" (verso un nemico se possibile, altrimenti verso un\'unità amica più vicina all\'obiettivo più vicino).',
    ],
    reattivo: [
      'L\'attivazione si alterna tra i due giocatori: dopo un\'unità del giocatore attivo scegli una tua unità in Engagement Range (le unità con Fights First di entrambi vanno sempre prima).',
      'Pile-in fino a 3" verso il nemico più vicino prima di attaccare.',
      'Battle-shocked: -1 a colpire anche in questa fase.',
      'Dopo i tuoi attacchi, Consolidate fino a 3".',
    ],
  },
};
