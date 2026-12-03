import {categories, collections, platforms, products} from './catalog-data.js';

const shapes = {
 phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 18h4"/>',
 watch:'<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 6V2h6v4M9 18v4h6v-4m-3-9v3l2 1"/>',
 laptop:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M2 20h20"/>',
 chip:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
 keyboard:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h1m4 0h1m4 0h1M6 13h1m4 0h1m4 0h1m-9 3h6"/>',
 monitor:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M12 18v4m-4 0h8"/>',
 headphones:'<path d="M3 14v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="12" width="5" height="8" rx="2"/><rect x="16" y="12" width="5" height="8" rx="2"/>',
 gamepad:'<path d="M7 7h10a4 4 0 0 1 4 3l1 5a2 2 0 0 1-3 2l-3-2H8l-3 2a2 2 0 0 1-3-2l1-5a4 4 0 0 1 4-3Zm0 3v4m-2-2h4m7-1h.01m2 2h.01"/>',
 camera:'<path d="M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11H2V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3"/>',
 battery:'<rect x="2" y="6" width="18" height="12" rx="2"/><path d="M22 10v4M9 8l-2 4h4l-2 4"/>',
 home:'<path d="m2 11 10-9 10 9M5 9v12h14V9m-9 12v-7h4v7"/>',
 sparkle:'<path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2Z"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
 heart:'<path d="M20 5a5 5 0 0 0-7 0l-1 1-1-1a5 5 0 0 0-7 7l8 8 8-8a5 5 0 0 0 0-7Z"/>',
 share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="5" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8 11 8-5m-8 7 8 5"/>',
 arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
 left:'<path d="m14 5-7 7 7 7"/>', right:'<path d="m10 5 7 7-7 7"/>'
};
const icon = name => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name] ?? shapes.sparkle}</svg>`;
const clean = input => String(input ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const normalize = input => String(input ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export function allowAffiliate(input) {
  try { const url = new URL(input); return url.protocol === 'https:' && !url.username && !url.password ? input : ''; }
  catch { return ''; }
}
const brands = [...new Set(products.map(p => p.brand))].sort((a,b) => a.localeCompare(b,'pt-BR'));
const money = new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
const ratingFormat = new Intl.NumberFormat('pt-BR',{maximumFractionDigits:1});
const dateFormat = new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo'});
const categoryKeywords = {
  smartphones:'celular telefone mobile', smartwatches:'relogio wearable', informatica:'notebook computador pc',
  componentes:'gpu placa video memoria hardware', perifericos:'mouse teclado perifericos', monitores:'tela display',
  audio:'audio fone headset bluetooth earbuds', gamer:'gamer gaming jogo setup', 'cameras-drones':'camera drone foto video',
  carregadores:'carregador power bank bateria', 'casa-inteligente':'casa inteligente automacao smart home',
  acessorios:'acessorios gadget tecnologia'
};
export function getVerified(product, now = Date.now()) {
  const verified = Date.parse(product.verifiedAt);
  const expiry = Date.parse(product.expiresAt);
  if (!Number.isFinite(verified) || !Number.isFinite(expiry) || verified > now || expiry <= now) return {};
  const hasPrice = Number.isFinite(product.currentPrice) && product.currentPrice > 0;
  const hasOld = hasPrice && Number.isFinite(product.originalPrice) && product.originalPrice > product.currentPrice;
  const hasRating = Number.isFinite(product.rating) && product.rating >= 0 && product.rating <= 5;
  return {
    currentPrice: hasPrice ? product.currentPrice : null,
    originalPrice: hasOld ? product.originalPrice : null,
    discount: hasOld ? Math.floor(100 * (1-product.currentPrice/product.originalPrice)) : null,
    rating: hasRating ? product.rating : null,
    reviews: hasRating && Number.isInteger(product.reviews) && product.reviews > 0 ? product.reviews : null,
    date: dateFormat.format(verified)
  };
}

export function filterProducts({query = '',category = '',collection = '',brand = '',favoriteOnly = false,favorites = new Set(),productId = ''} = {}) {
  const search = normalize(query).split(/\s+/).filter(Boolean);
  return products.filter(p => {
    if (category && !p.categoryIds.includes(category) || collection && !p.collectionIds.includes(collection) ||
        brand && p.brand !== brand || favoriteOnly && !favorites.has(p.id) || productId && p.id !== productId) return false;
    const haystack = normalize([p.name, p.brand,p.description,platforms[p.platform], ...p.categoryIds.map(id => `${categories.find(c => c.id===id)?.label ?? ''} ${categoryKeywords[id] ?? ''}`)].join(' '));
    return search.every(term => haystack.includes(term));
  });
}

function parseHash() {
  const hash = location.hash;
  if (hash === '#ofertas') return {collection:'destaques'};
  const [mode,id] = hash.slice(1).split('/');
  if (mode === 'categoria' && categories.some(item => item.id === id)) return {category:id};
  if (mode === 'colecao' && collections.some(item => item.id === id)) return {collection:id};
  if (mode === 'produto' && products.some(item => item.id === id)) return {productId:id};
  return {};
}
const catalogHashes = /^#(?:catalogo|ofertas|categoria\/|colecao\/|produto\/)/;
const favoriteKey = 'radar-tech:favorites:v1';
function readFavorites() {
  try {
    const data = JSON.parse(localStorage.getItem(favoriteKey) ?? '[]');
    return new Set(Array.isArray(data) ? data.filter(id => products.some(p => p.id === id)) : []);
  } catch { return new Set(); }
}
function saveFavorites(value) {
  try { localStorage.setItem(favoriteKey, JSON.stringify([...value])); return true; } catch { return false; }
}
function shareUrl(id) {
  const url = new URL(location.href);
  url.search = '';
  url.hash = `produto/${id}`;
  return url.href;
}
function productCard(p,favorites) {
  const verified = getVerified(p);
  const affiliate = allowAffiliate(p.affiliateUrl);
  const active = favorites.has(p.id);
  const category = categories.find(c => c.id === p.categoryIds[0]);
  return `<article class="cat-product" data-product="${clean(p.id)}">
    <div class="cat-product-art"><img src="${clean(p.image)}" alt="${clean(p.name)}" loading="lazy" decoding="async" width="768" height="512">
    <div class="cat-fallback" hidden>${icon(category?.icon)}<span>Imagem indisponível</span></div>
    ${verified.discount > 0 ? `<span class="cat-discount">−${verified.discount}%</span>` : ''}
    <button type="button" class="cat-icon-button cat-favorite" aria-pressed="${active}" aria-label="${active?'Remover dos':'Adicionar aos'} favoritos: ${clean(p.name)}" data-fav="${clean(p.id)}">${icon('heart')}</button></div>
    <div class="cat-product-info">
      <p class="cat-product-kicker"><span>${clean(p.brand)}</span><span>${clean(platforms[p.platform] ?? platforms.other)}</span></p>
      <h3>${clean(p.name)}</h3><p class="cat-desc">${clean(p.description)}</p>
      ${p.note ? `<p class="cat-note">${clean(p.note)}</p>` : ''}
      ${verified.currentPrice ? `<p class="cat-price">${verified.originalPrice ? `<s>${money.format(verified.originalPrice)}</s>` : ''}<strong>${money.format(verified.currentPrice)}</strong></p>` : '<p class="cat-check-store">Consulte preço e estoque na loja</p>'}
      ${verified.rating !== null && verified.rating !== undefined ? `<p class="cat-rating">★ ${ratingFormat.format(verified.rating)}/5 ${verified.reviews ? `(${verified.reviews.toLocaleString('pt-BR')} avaliações)` : ''}</p>` : ''}
      ${verified.date ? `<p class="cat-note">Verificado em ${verified.date}. Pode mudar sem aviso.</p>` : ''}
      <div class="cat-product-actions">
        ${affiliate ? `<a class="cat-offer-button" href="${clean(affiliate)}" target="_blank" rel="sponsored noopener noreferrer" data-affiliate="${clean(p.id)}" aria-label="Ver oferta de ${clean(p.name)} (abre em nova aba)">Ver oferta ${icon('arrow')}</a>` : '<p class="cat-note">Oferta sem link disponível.</p>'}
        <button type="button" class="cat-icon-button" aria-label="Compartilhar ${clean(p.name)}" data-share="${clean(p.id)}">${icon('share')}</button>
      </div>
    </div></article>`;
}

function categoryCard(c,i) {
  return `<a class="cat-category" href="#categoria/${clean(c.id)}" data-category="${clean(c.id)}"><span class="cat-category-top"><span class="cat-category-icon">${icon(c.icon)}</span><span class="cat-category-index">${String(i+1).padStart(2,'0')}</span></span><strong>${clean(c.label)}</strong><span class="cat-category-caption">${clean(c.caption)}</span></a>`;
}

export function mountCatalog(root) {
  const favorites = readFavorites();
  const shared = new URL(location.href).searchParams.get('produto');
  const route = parseHash();
  if (!route.productId && products.some(p => p.id === shared)) route.productId = shared;
  const state = {category:'',collection:'',query:'',brand:'',favoriteOnly:false,productId:'',...route};
  root.innerHTML = `
    <div class="cat-header cat-category-header"><div><p class="cat-kicker"><span>01</span> / EXPLORE O RADAR</p><h2 id="cat-category-title">Seu próximo upgrade começa aqui.</h2></div>
      <div class="cat-carousel-buttons" aria-label="Navegação das categorias"><button type="button" class="cat-icon-button" data-move="-1" aria-label="Categorias anteriores">${icon('left')}</button><button type="button" class="cat-icon-button" data-move="1" aria-label="Próximas categorias">${icon('right')}</button></div></div>
    <nav class="cat-category-rail" aria-labelledby="cat-category-title">${categories.map(categoryCard).join('')}</nav>
    <div class="cat-catalog-header" id="vitrine-radar">
      <div class="cat-header"><div><p class="cat-kicker"><span>02</span> / SELEÇÃO RADAR</p><h2 id="cat-title" tabindex="-1">Vitrine de tecnologia</h2></div><p class="cat-intro">Escolhas de tecnologia. Compre direto na loja parceira.</p></div>
      <nav class="cat-collections" aria-label="Coleções de produtos"><a href="#catalogo" data-collection="">Todos</a>${collections.map(c=>`<a href="#colecao/${c.id}" data-collection="${c.id}">${clean(c.label)}</a>`).join('')}</nav>
      <div class="cat-controls" role="group" aria-label="Pesquisar e filtrar produtos">
        <label class="cat-search">${icon('search')}<span class="cat-sr">Buscar na vitrine</span><input type="search" placeholder="Buscar produtos, marcas ou categorias" data-query></label>
        <label class="cat-select"><span class="cat-sr">Categoria</span><select data-category-select><option value="">Todas as categorias</option>${categories.map(c => `<option value="${c.id}">${clean(c.label)}</option>`).join('')}</select></label>
        <label class="cat-select"><span class="cat-sr">Marca</span><select data-brand><option value="">Todas as marcas</option>${brands.map(b => `<option value="${clean(b)}">${clean(b)}</option>`).join('')}</select></label>
        <button type="button" aria-pressed="false" class="cat-icon-button cat-filter-favorites" data-favorite-filter>${icon('heart')} <span>Favoritos</span></button>
      </div>
      <div class="cat-result-meta"><p data-count role="status" aria-live="polite" aria-atomic="true"></p><button type="button" class="cat-reset" data-reset hidden>Limpar filtros</button></div>
      <div class="cat-product-grid" data-results></div>
      <p class="cat-disclosure">Publicidade: a RADAR TECH pode receber comissão pelas compras feitas pelos links de afiliados. Quando aplicável, isso não gera custo adicional. Preço e disponibilidade são definidos pela loja parceira.</p>
      <p class="cat-toast" data-notify role="status" aria-live="polite"></p>
    </div>`;

  const select = key => root.querySelector(key);
  const all = key => root.querySelectorAll(key);
  const rail = select('.cat-category-rail');
  const results = select('[data-results]');
  const title = select('#cat-title');
  const query = select('[data-query]');
  const brand = select('[data-brand]');
  const category = select('[data-category-select]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let toastTimer;
  const notify = message => {
    clearTimeout(toastTimer);
    const toast = select('[data-notify]');
    toast.textContent = message;
    toastTimer = setTimeout(() => { toast.textContent = ''; }, 3000);
  };

  function render() {
    const routeLabel = categories.find(c=>c.id===state.category)?.label ?? collections.find(c=>c.id===state.collection)?.label;
    title.textContent = state.favoriteOnly ? 'Seus favoritos' : routeLabel ?? 'Vitrine de tecnologia';
    query.value = state.query;
    brand.value = state.brand;
    category.value = state.category;
    select('[data-favorite-filter]').setAttribute('aria-pressed',String(state.favoriteOnly));
    all('[data-category], [data-collection]').forEach(link => {
      const active = link.hasAttribute('data-category') ? link.dataset.category === state.category :
        link.dataset.collection === state.collection && (Boolean(state.collection) || !state.category);
      if (active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    const found = filterProducts({...state,favorites});
    select('[data-count]').textContent = `${found.length} ${found.length===1?'produto encontrado':'produtos encontrados'}`;
    select('[data-reset]').hidden = !Object.values(state).some(Boolean);
    const emptyTitle = state.favoriteOnly ? 'Nenhum favorito aqui ainda.' : state.query ? 'Nenhum produto encontrado.' : 'Ainda sem produtos nesta seleção.';
    const emptyText = state.favoriteOnly ? 'Toque no coração de um produto para salvá-lo neste dispositivo.' : state.query ? 'Confira a escrita, tente outro termo ou ajuste os filtros.' : 'Explore as outras categorias ou veja todos os produtos disponíveis no Radar.';
    results.innerHTML = found.length ? found.map(p=>productCard(p,favorites)).join('') : `<div class="cat-empty">${icon('search')}<h3>${emptyTitle}</h3><p>${emptyText}</p><button class="cat-offer-button" type="button" data-reset>Ver todos os produtos ${icon('arrow')}</button></div>`;
    root.setAttribute('aria-busy','false');
    for (const image of results.querySelectorAll('img')) {
      const showFallback = () => { image.hidden = true; image.nextElementSibling.hidden = false; };
      image.addEventListener('error', showFallback, {once:true});
      if (image.complete && !image.naturalWidth) showFallback();
    }
  }
  function reveal(focus = false) {
    select('#vitrine-radar').scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'start'});
    if (focus) title.focus({preventScroll:true});
  }
  function applyRoute(next, shouldReveal = true) {
    Object.assign(state,{category:'',collection:'',query:'',brand:'',favoriteOnly:false,productId:''},next);
    render();
    if (shouldReveal) reveal(true);
  }
  function changeRoute(hash) {
    const url = new URL(location.href);
    url.searchParams.delete('produto');
    url.hash = hash;
    if (url.href !== location.href) {history.pushState(null,'',url);window.dispatchEvent(new Event('radar:route-change'));}
    applyRoute(parseHash());
  }
  query.addEventListener('input', ()=>{state.query=query.value;state.productId='';render();});
  brand.addEventListener('change', ()=>{state.brand=brand.value;state.productId='';render();});
  category.addEventListener('change', ()=> {
    const url=new URL(location.href);const id=category.value;
    url.searchParams.delete('produto');url.hash=id?`categoria/${id}`:'catalogo';
    if (url.href !== location.href) {history.pushState(null,'',url);window.dispatchEvent(new Event('radar:route-change'));}
    Object.assign(state,{category:id,collection:'',productId:''});render();
  });
  window.addEventListener('radar:search',e=>{applyRoute({query:String(e.detail?.query ?? '')},false);reveal();query.focus({preventScroll:true});});
  window.addEventListener('hashchange',()=>{if(catalogHashes.test(location.hash)) applyRoute(parseHash(),location.hash!=='#catalogo');});
  window.addEventListener('popstate',()=>{if(catalogHashes.test(location.hash)) applyRoute(parseHash(),location.hash!=='#catalogo');});
  root.addEventListener('click', async e => {
    const button=e.target.closest('button,a');
    if(!button) return;
    const {dataset:d}=button;
    if(d.affiliate) window.dispatchEvent(new CustomEvent('radar:offer-click',{detail:{productId:d.affiliate}}));
    if(d.category !== undefined || d.collection !== undefined) {
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0) return;
      e.preventDefault();changeRoute(button.getAttribute('href'));return;
    }
    if(d.move) {rail.scrollBy({left:Number(d.move)*Math.max(200,rail.clientWidth*.68),behavior:motion.matches?'instant':'smooth'});return;}
    if(d.reset!==undefined){changeRoute('#catalogo');return;}
    if(d.favoriteFilter!==undefined){state.favoriteOnly=!state.favoriteOnly;state.productId='';render();return;}
    if(d.fav) {
      const id=d.fav,p=products.find(x=>x.id===id);
      if(!p) return;
      if(favorites.has(id)) favorites.delete(id); else favorites.add(id);
      const persisted=saveFavorites(favorites);
      render();
      const updated=select(`[data-fav="${id}"]`) ?? select('[data-favorite-filter]');
      updated.focus({preventScroll:true});
      notify(favorites.has(id)?(persisted?'Adicionado aos favoritos.':'Favorito salvo somente nesta visita.'):'Removido dos favoritos.');
      return;
    }
    if(d.share) {
      const p=products.find(x=>x.id===d.share);if(!p) return;
      const url=shareUrl(p.id);
      if(navigator.share) {
        try{await navigator.share({title:p.name,text:'Confira na RADAR TECH',url});return;}
        catch(err){if(err.name==='AbortError') return;}
      }
      try { await navigator.clipboard.writeText(url); button.classList.add('cat-copied'); notify('Link do produto copiado.'); setTimeout(()=>button.classList.remove('cat-copied'),1400); }
      catch { window.prompt('Copie o link do produto:',url); }
    }
  });
  render();
  if (route.productId || (catalogHashes.test(location.hash) && location.hash!=='#catalogo')) requestAnimationFrame(()=>reveal());
  window.dispatchEvent(new CustomEvent('radar:catalog-ready'));
}

if (typeof document !== 'undefined') {
  const delay = () => {const root=document.getElementById('catalog-app');if(root) mountCatalog(root);};
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',delay,{once:true});
  else delay();
}
