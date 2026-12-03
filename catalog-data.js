/** Keep affiliate URLs as provided; keep changing metadata unset until verified. */
export const categories = [
  { id:'smartphones', label:'Smartphones', caption:'Tecnologia que vai com você', icon:'phone' },
  { id:'smartwatches', label:'Smartwatches e wearables', caption:'Tecnologia no pulso', icon:'watch' },
  { id:'informatica', label:'Notebooks e computadores', caption:'Para criar, trabalhar e jogar', icon:'laptop' },
  { id:'componentes', label:'Placas de vídeo e componentes', caption:'Monte seu próximo upgrade', icon:'chip' },
  { id:'perifericos', label:'Teclados e mouses', caption:'Precisão ao seu alcance', icon:'keyboard' },
  { id:'monitores', label:'Monitores', caption:'Uma nova perspectiva', icon:'monitor' },
  { id:'audio', label:'Headsets e fones de ouvido', caption:'Ouça cada detalhe', icon:'headphones' },
  { id:'gamer', label:'Acessórios gamer', caption:'Seu jogo, seu setup', icon:'gamepad' },
  { id:'cameras-drones', label:'Câmeras e drones', caption:'Capture outros ângulos', icon:'camera' },
  { id:'carregadores', label:'Carregadores e power banks', caption:'Energia onde for preciso', icon:'battery' },
  { id:'casa-inteligente', label:'Automação residencial', caption:'Sua casa, mais conectada', icon:'home' },
  { id:'acessorios', label:'Gadgets e outras tecnologias', caption:'Achados fora do óbvio', icon:'sparkle' }
];

export const collections = [
  { id:'destaques', label:'Ofertas em destaque' },
  { id:'em-alta', label:'Produtos em alta' },
  { id:'achados', label:'Achados tecnológicos' },
  { id:'custo-beneficio', label:'Melhores custos-benefícios' },
  { id:'lancamentos', label:'Lançamentos' },
  { id:'gamer', label:'Seleção gamer' },
  { id:'escolhas', label:'Escolhas da RADAR TECH' }
];

export const platforms = {
  'mercado-livre': 'Mercado Livre',
  amazon: 'Amazon',
  shopee: 'Shopee',
  aliexpress: 'AliExpress',
  other: 'Loja parceira'
};

/**
 * Optional verified metadata: verifiedAt (ISO date/time), expiresAt (ISO date/time),
 * currentPrice, originalPrice (numbers in BRL), rating (number from 0 to 5), reviews (count).
 * Price and rating are hidden unless checked and still within the verification period.
 */
export const products = [
  {
    id:'logitech-g203-lightsync', name:'Logitech G203 LIGHTSYNC', brand:'Logitech',
    categoryIds:['perifericos','gamer'], collectionIds:['destaques','gamer','escolhas'],
    description:'Mouse gamer com iluminação LIGHTSYNC RGB.',
    image:'assets/catalog/logitech-g203.webp', platform:'mercado-livre',
    affiliateUrl:'https://meli.la/2h5JdyQ'
  },
  {
    id:'qcy-t13-enc', name:'QCY T13 ENC', brand:'QCY',
    categoryIds:['audio'], collectionIds:['destaques','achados','escolhas'],
    description:'Fones Bluetooth intra-auriculares com estojo de carregamento.',
    image:'assets/catalog/qcy-t13.webp', platform:'mercado-livre',
    affiliateUrl:'https://meli.la/2oAciQK'
  },
  {
    id:'redmi-watch-5-lite', name:'Redmi Watch 5 Lite', brand:'Redmi',
    categoryIds:['smartwatches'], collectionIds:['destaques','achados','escolhas'],
    description:'Smartwatch Redmi da linha Watch 5.',
    note:'Confirme o modelo na página do vendedor.',
    image:'assets/catalog/redmi-watch-5-lite.webp', platform:'mercado-livre',
    affiliateUrl:'https://meli.la/1kusULo'
  }
];
