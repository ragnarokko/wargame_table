// Martial Ka'tah (Adeptus Custodes, codice fazione `AC`): all'inizio della propria fase Comando le unità
// Custodes sono "pronte"; a un'unità pronta si può assegnare uno dei ka'tah qui sotto (toglie lo stato
// "pronta" per il round, con l'effetto indicato) dal sottomenu "Ka'tah" di MenuContestuale, mostrato sul
// campo da TokenKatah.jsx. Si azzera da solo al cambio di turno/round (torna "Pronta"), perché l'unità
// torna pronta a ogni fase Comando (vedi TavoloStateContext). Testo riassunto dall'army rule "Martial
// Ka'tah" di Wahapedia (wahapedia.ru/wh40k11ed/factions/adeptus-custodes/).
export const FAZIONE_CUSTODES = 'AC';

export const KATAH_CUSTODES = [
  {
    id: 'conservai',
    nome: 'Conservai',
    quando: 'Fase Comando',
    effetto: "impegnata/sotto shock resta attivabile; l'azione iniziata non le impedisce di sparare",
  },
  {
    id: 'calistus',
    nome: 'Calistus',
    quando: 'Fase Movimento, quando si muove',
    effetto: 'può muoversi attraverso qualsiasi modello',
  },
  {
    id: 'salvus',
    nome: 'Salvus',
    quando: 'Fase Tiro, quando spara',
    effetto: 'ignora i modificatori a colpire e ferire (e a BS)',
  },
  {
    id: 'dacatarai',
    nome: 'Dacatarai',
    quando: 'Inizio fase Mischia',
    effetto: 'rilancia gli 1 per colpire in mischia (non contro Mostro/Veicolo)',
  },
  {
    id: 'kaptaris',
    nome: 'Kaptaris',
    quando: 'Inizio fase Mischia',
    effetto: 'chi la attacca in mischia ha -1 a colpire',
  },
  {
    id: 'rendax',
    nome: 'Rendax',
    quando: 'Fase Mischia, quando combatte',
    effetto: 'colpi letali in mischia contro Mostro/Veicolo',
  },
];

export function katahCustodes(id) {
  return KATAH_CUSTODES.find((k) => k.id === id);
}
