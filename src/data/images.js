// Fotografias hospedadas no Wikimedia Commons (licenças abertas).
// A URL usa Special:FilePath com ?width= para receber miniaturas já redimensionadas.
// Cada entrada traz o arquivo, o texto alternativo e os dados de crédito exibidos no rodapé.

const BASE = 'https://commons.wikimedia.org/wiki/Special:FilePath/';
const PAGE = 'https://commons.wikimedia.org/wiki/File:';

const slug = (file) => encodeURIComponent(file.replace(/ /g, '_'));

export const WIDTHS = [480, 800, 1200, 1800];

export function imgUrl(file, width = 1200) {
  return `${BASE}${slug(file)}?width=${width}`;
}

export function imgSrcSet(file, widths = WIDTHS) {
  return widths.map((w) => `${imgUrl(file, w)} ${w}w`).join(', ');
}

export function filePage(file) {
  return `${PAGE}${slug(file)}`;
}

export const IMAGES = {
  causeway: {
    file: "Giant's Causeway (14).JPG",
    alt: 'Colunas hexagonais de basalto da Calçada dos Gigantes, na costa de Antrim',
    credit: "Chmee2 — Giant's Causeway (14)",
  },
  causewayCliffs: {
    file: "Antrim Coast - Giant's Causeway - Cliffs Facing Port Ganny - geograph.org.uk - 3720866.jpg",
    alt: 'Falésias voltadas para Port Ganny, na Calçada dos Gigantes',
    credit: 'Geograph — Antrim Coast, Cliffs Facing Port Ganny',
  },
  causewayColumns: {
    file: "Antrim Coast - Giant's Causeway - Closeup of Basalt Columns - geograph.org.uk - 3719472.jpg",
    alt: 'Detalhe de colunas de basalto na Calçada dos Gigantes',
    credit: 'Geograph — Closeup of Basalt Columns',
  },
  dunluce: {
    file: 'Dunluce Castle Co. Atrium, Northern Ireland (51037163173).jpg',
    alt: 'Ruínas do Castelo de Dunluce sobre as rochas da costa de Antrim',
    credit: 'Flickr (domínio público) — Dunluce Castle',
  },
  dunluceWindows: {
    file: 'The restored windows of the manor house in Dunluce Castle - geograph.org.uk - 5806106.jpg',
    alt: 'Janelas restauradas da casa senhorial do Castelo de Dunluce',
    credit: 'Geograph — Manor house windows, Dunluce Castle',
  },
  darkHedges: {
    file: 'Dark Hedges near Armoy, Co Antrim (cropped).jpg',
    alt: 'Alameda de faias centenárias conhecida como Dark Hedges',
    credit: 'Wikimedia Commons — Dark Hedges near Armoy',
  },
  mourne: {
    file: 'Mourne Mountains 0004.jpg',
    alt: 'Paisagem das Montanhas Mourne, no condado de Down',
    credit: 'Wikimedia Commons — Mourne Mountains',
  },
  mourneSpelga: {
    file: 'Mourne country near Spelga Dam - geograph.org.uk - 1141416.jpg',
    alt: 'Colinas das Montanhas Mourne perto da represa de Spelga',
    credit: 'Geograph — Mourne country near Spelga Dam',
  },
  murlough: {
    file: 'Murlough Beach.jpg',
    alt: 'Praia de Murlough com as Montanhas Mourne ao fundo',
    credit: 'Wikimedia Commons — Murlough Beach',
  },
  carrick: {
    file: 'Carrick a rede rope.jpg',
    alt: 'Ponte de corda de Carrick-a-Rede ligando a costa à ilhota',
    credit: 'Wikimedia Commons — Carrick-a-Rede Rope Bridge',
  },
  titanicBelfast: {
    file: 'Titanic Belfast side view.jpg',
    alt: 'Fachada do museu Titanic Belfast, em Belfast',
    credit: 'Prioryman — Titanic Belfast side view',
  },
  titanicQuarter: {
    file: 'Belfast - Titanic Quarter - Titanic Belfast - geograph.org.uk - 3699388.jpg',
    alt: 'Titanic Belfast no Titanic Quarter',
    credit: 'Geograph — Titanic Quarter, Belfast',
  },
  titanicBuilding: {
    file: 'Construction of Titanic and Olympic.jpg',
    alt: 'Construção dos navios Titanic e Olympic nos estaleiros Harland and Wolff',
    credit: 'Harland & Wolff (domínio público) — Construction of Titanic and Olympic',
  },
  cityHall: {
    file: 'Belfast City Hall.jpg',
    alt: 'Prefeitura de Belfast (Belfast City Hall) com suas cúpulas verdes',
    credit: 'Wikimedia Commons — Belfast City Hall',
  },
};
