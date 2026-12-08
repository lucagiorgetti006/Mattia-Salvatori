// Prodotti del negozio.
// Ogni colore ha una "vista": il punto della foto da inquadrare (pos), l'ingrandimento (zoom) e il centro dello zoom (origin).
const TAGLIE = ["XS", "S", "M", "L", "XL", "XXL"];

const PRODUCTS = [
  {
    id: "tshirt-ritratto", nome: "T-shirt Ritratto", cat: "Magliette", prezzo: 50, taglie: true, badge: "Bestseller",
    img: "Tre magliette con ritratti realistici.png",
    desc: "La maglietta ufficiale con il ritratto di Mattia in piumino nero e la firma «Mattia Salvatori» in stile pennellato. Disponibile in tre colori, ognuno con la sua grafica.",
    dettagli: ["100% cotone pettinato, 180 g/m²", "Stampa DTG ad alta definizione", "Vestibilità regular", "Lavaggio a 30°, al rovescio"],
    colori: [
      { nome: "Nero", hex: "#111", pos: "0% 50%", zoom: 1.05, origin: "40% 50%", nota: "grafica oro" },
      { nome: "Bianco", hex: "#f2f0ea", pos: "50% 70%", zoom: 1.1, origin: "50% 60%", nota: "grafica nero e oro" },
      { nome: "Verde", hex: "#123a26", pos: "100% 50%", zoom: 1.05, origin: "58% 50%", nota: "grafica tricolore" },
    ],
  },
  {
    id: "tshirt-goat", nome: "T-shirt «Sono figlio del Capra GOAT»", cat: "Magliette", prezzo: 50, taglie: true, badge: "Novità",
    img: "T-shirt nera con scritta CAPRA GOAT.png",
    desc: "Per chi vuole mettere subito le cose in chiaro. Scritta «sono figlio del CAPRA GOAT!!!!!!» con corona dorata, in stile college. Avvertenza: chi la indossa riceve più rispetto del previsto.",
    dettagli: ["100% cotone pettinato, 180 g/m²", "Stampa serigrafica bianca e oro", "Vestibilità regular", "Lavaggio a 30°, al rovescio"],
    colori: [{ nome: "Nero", hex: "#111", pos: "50% 45%", zoom: 1, origin: "50% 50%" }],
  },
  {
    id: "accendino-ritratto", nome: "Accendino Ritratto", cat: "Accendini", prezzo: 1,
    img: "Tre accendini firmati Mattia Salvatori-3.png",
    desc: "L'accendino firmato Mattia Salvatori, con ritratto e pennellate oro e tricolore. Piccolo, economico, indispensabile: come il suo proprietario a una festa.",
    dettagli: ["Accendino a pietrina ricaricabile", "Stampa a colori su tutta la superficie", "Altezza 8 cm"],
    colori: [
      { nome: "Nero", hex: "#111", pos: "0% 50%", zoom: 1.35, origin: "45% 50%" },
      { nome: "Bianco", hex: "#f2f0ea", pos: "50% 50%", zoom: 1.35, origin: "50% 50%" },
      { nome: "Verde", hex: "#123a26", pos: "100% 50%", zoom: 1.35, origin: "54% 50%" },
    ],
  },
  {
    id: "accendino-goat", nome: "Accendino «Sono figlio del Capra GOAT»", cat: "Accendini", prezzo: 1,
    img: "Tre accendini neri con corona rétro-2.png",
    desc: "Nero lucido, tasto rosso e la scritta che apre tutte le porte. Quando lo tiri fuori, nessuno ti chiede più di accendere.",
    dettagli: ["Accendino a pietrina", "Finitura nera lucida, tasto rosso", "Altezza 8 cm"],
    colori: [{ nome: "Nero", hex: "#111", pos: "50% 50%", zoom: 1.25, origin: "50% 50%" }],
  },
  {
    id: "tazza-ritratto", nome: "Tazza Ritratto", cat: "Tazze", prezzo: 5,
    img: "Due tazze con ritratto di Mattia Salvatori-2.png",
    desc: "Il caffè del mattino con Mattia che ti sorride. Ceramica lucida con ritratto e firma: bianca con grafica oro o verde con grafica tricolore.",
    dettagli: ["Ceramica, 330 ml", "Lavabile in lavastoviglie", "Adatta al microonde"],
    colori: [
      { nome: "Bianca", hex: "#f2f0ea", pos: "10% 50%", zoom: 1.1, origin: "50% 50%" },
      { nome: "Verde", hex: "#123a26", pos: "100% 50%", zoom: 1.1, origin: "53% 50%" },
    ],
  },
  {
    id: "tazza-goat", nome: "Tazza «Sono figlio del Capra GOAT»", cat: "Tazze", prezzo: 5,
    img: "Mockup di due tazze nere rétro-1.png",
    desc: "Tazza nera con la scritta di famiglia e la corona d'oro. Perfetta per l'ufficio: nessun collega ti ruberà mai più il caffè.",
    dettagli: ["Ceramica nera lucida, 330 ml", "Lavabile in lavastoviglie", "Adatta al microonde"],
    colori: [{ nome: "Nera", hex: "#111", pos: "15% 50%", zoom: 1.05, origin: "45% 50%" }],
  },
  {
    id: "mousepad", nome: "Tappetino Mouse Ritratto", cat: "Accessori", prezzo: 10,
    img: "Due mousepad coordinati con ritratto e nome-1.png",
    desc: "Il tappetino per il mouse con il ritratto di Mattia, bordi cuciti e base antiscivolo. Ogni clic, un pensiero per lui.",
    dettagli: ["Formato 25 × 21 cm", "Superficie in tessuto, base in gomma antiscivolo", "Bordi cuciti"],
    colori: [
      { nome: "Nero e oro", hex: "#111", pos: "2% 50%", zoom: 1, origin: "50% 50%" },
      { nome: "Verde tricolore", hex: "#123a26", pos: "100% 45%", zoom: 1, origin: "50% 50%" },
    ],
  },
  {
    id: "autobiografia", nome: "L'Autobiografia — Storia di un minchione", cat: "Libri e stampe", prezzo: 15, badge: "Edizione firmata",
    img: "Ritratto autobiografico in nero e oro.png",
    desc: "La vita di Mattia Salvatori raccontata da lui stesso: Vergiano, il Capra GOAT, la scuola, i mille lavori e le sue tre passioni. Copertina rigida nero e oro, «Viva la figa» compreso.",
    dettagli: ["Copertina rigida con titoli in oro", "Prefazione del Capra GOAT", "Copia autografata"],
    colori: [{ nome: "Copertina rigida", hex: "#1a140b", pos: "50% 8%", zoom: 1, origin: "50% 50%" }],
  },
  {
    id: "ritratto", nome: "Foto Autografata — Ritratto Elegante", cat: "Libri e stampe", prezzo: 35,
    img: "elegante.png",
    desc: "Stampa fine art 50×70 su carta cotone, firmata a mano. Mattia in abito blu che ti indica da sopra il divano, per sempre.",
    dettagli: ["Formato 50 × 70 cm", "Carta cotone 300 g/m²", "Firma autografa", "Cornice non inclusa"],
    colori: [{ nome: "Stampa 50×70", hex: "#efe7d8", pos: "50% 15%", zoom: 1, origin: "50% 20%" }],
  },
  {
    id: "raccomandazione", nome: "Raccomandazione del Capra GOAT", cat: "Esclusivi", prezzo: 1000000000, art: "goat", badge: "Garantito",
    desc: "Il lavoro che vuoi, dove vuoi. Una telefonata, al massimo due visite. Nessun datore di lavoro ha mai detto di no due volte.",
    dettagli: ["Valida in qualsiasi settore", "Nessuna competenza richiesta", "Consegna a mano da due signori molto educati", "Non rimborsabile (non conviene chiederlo)"],
    colori: [],
  },
];

const formatEuro = (n) => n.toLocaleString("it-IT", { style: "currency", currency: "EUR", minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

function productView(p, colore) {
  if (!p.colori || !p.colori.length) return null;
  return p.colori.find((c) => c.nome === colore) || p.colori[0];
}

function productImage(p, colore, cls = "") {
  if (p.art === "goat") {
    return `<div class="p-art ${cls}"><span>🐐</span><small>Il Capra GOAT</small></div>`;
  }
  const v = productView(p, colore);
  return `<img class="${cls}" src="${encodeURI(p.img)}" alt="${p.nome}${colore ? " – " + colore : ""}" loading="lazy"
    style="object-position:${v.pos};transform:scale(${v.zoom});transform-origin:${v.origin}" />`;
}
