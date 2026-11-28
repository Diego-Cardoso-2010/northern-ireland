import { IMAGES } from './images.js';

export const attractions = [
  {
    id: 'causeway',
    name: 'Calçada dos Gigantes',
    original: "Giant's Causeway",
    location: 'Condado de Antrim · Costa Norte',
    image: IMAGES.causeway,
    summary:
      'Uma formação geológica natural composta por cerca de 40 mil colunas de basalto, muitas delas com formato hexagonal, que descem em degraus até o Atlântico.',
    highlights: [
      'Patrimônio Mundial da UNESCO desde 1986',
      'Formada por atividade vulcânica há cerca de 60 milhões de anos',
      'Lenda do gigante Finn McCool, que teria construído o caminho até a Escócia',
    ],
    details: [
      'As colunas surgiram quando lava basáltica esfriou e contraiu de forma uniforme, criando rachaduras em padrões hexagonais. O resultado lembra uma escadaria monumental.',
      'A Calçada dos Gigantes é uma das maiores atrações turísticas da Irlanda do Norte e integra a Causeway Coastal Route, um dos trajetos panorâmicos mais famosos da região.',
      'Segundo a tradição popular, o gigante Finn McCool construiu o caminho para enfrentar um rival escocês. Formações semelhantes existem na Ilha de Staffa, na Escócia.',
    ],
    tip: 'Chegue cedo ou no fim da tarde para evitar multidões e aproveitar a luz mais suave sobre as rochas.',
  },
  {
    id: 'dunluce',
    name: 'Castelo de Dunluce',
    original: 'Dunluce Castle',
    location: 'Condado de Antrim · Entre Portrush e Bushmills',
    image: IMAGES.dunluce,
    summary:
      'Castelo medieval em ruínas construído à beira de falésias de basalto, com vista aberta para o oceano Atlântico e uma silhueta dramática contra o céu.',
    highlights: [
      'Sede do clã MacDonnell no século XVII',
      'Construído sobre um promontório isolado e conectado por uma ponte',
      'Cenário que inspirou lendas, música e a literatura',
    ],
    details: [
      'As partes mais antigas do castelo datam do início do século XIV e foram ampliadas nos séculos XVI e XVII. A posição elevada sobre o mar tornava o local naturalmente defensável.',
      'Uma tradição local conta que, no século XVII, parte da cozinha teria desabado nas falésias durante uma tempestade. A estrutura foi gradualmente abandonada.',
      'Hoje é um monumento sob proteção do Estado, aberto à visitação, e um dos pontos mais fotografados da Causeway Coast. Acredita-se que tenha inspirado Cair Paravel, de As Crônicas de Nárnia.',
    ],
    tip: 'Combine a visita com um passeio até a Calçada dos Gigantes, a poucos quilômetros dali.',
  },
  {
    id: 'carrick',
    name: 'Ponte de Carrick-a-Rede',
    original: 'Carrick-a-Rede Rope Bridge',
    location: 'Ballintoy · Costa de Antrim',
    image: IMAGES.carrick,
    summary:
      'Ponte de corda suspensa que liga a costa a uma pequena ilhota, a cerca de 30 metros acima do mar. Pescadores de salmão usavam travessias semelhantes há séculos.',
    highlights: [
      'Trecho de caminhada com vistas para a ilha de Rathlin',
      'Administrada pelo National Trust',
      'Acesso com ingresso e horários controlados',
    ],
    details: [
      'A primeira ponte de corda foi erguida por pescadores de salmão para alcançar a ilhota. A estrutura atual é segura e adaptada ao turismo.',
      'O percurso até a ponte percorre falésias de calcário e oferece vistas amplas para o mar, para a ilha de Rathlin e, em dias claros, para a costa da Escócia.',
    ],
    tip: 'Verifique horários e a necessidade de reserva antes de ir, pois a visitação pode ser limitada pelo clima.',
  },
  {
    id: 'mourne',
    name: 'Montanhas Mourne',
    original: 'Mourne Mountains',
    location: 'Condado de Down · Sudeste',
    image: IMAGES.mourne,
    summary:
      'Cadeia de montanhas graníticas de formas arredondadas, cortada por um muro de pedra centenário. Seu pico mais alto, Slieve Donard, chega a cerca de 850 metros.',
    highlights: [
      'Slieve Donard é o ponto mais alto da Irlanda do Norte',
      'Mourne Wall com cerca de 35 km de extensão',
      'Imortalizadas na canção "The Mountains of Mourne"',
    ],
    details: [
      'As Mourne descem até o mar perto de Newcastle, criando um contraste raro entre montanha e litoral.',
      'O Mourne Wall, construído no início do século XX para proteger reservatórios de água, percorre picos e vales e é um dos ícones da paisagem.',
      'A região é popular para trilhas, escalada e observação de natureza. C. S. Lewis, nascido em Belfast, é frequentemente associado à inspiração de paisagens de Nárnia nesta área.',
    ],
    tip: 'Leve agasalho impermeável: o tempo muda rápido, mesmo no verão.',
  },
];
