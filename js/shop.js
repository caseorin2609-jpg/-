// New·Woman·Man·Brands·Sale 다섯 페이지를 그린다. (body의 data-page로 구분)
{
  const CATS = { outer: '아우터', top: '상의', bottom: '하의', shoes: '신발', acc: '악세사리' };
  const GENDERS = { woman: '여성', man: '남성' };
  const PRICES = [['10만원 미만', 0, 100000], ['10만원 – 20만원', 100000, 200000], ['20만원 이상', 200000, Infinity]];
  const SORTS = {
    pick: ['추천순', () => 0],
    fresh: ['신상품순', (a, b) => b.isNew - a.isNew],
    low: ['낮은 가격순', (a, b) => a.now - b.now],
    high: ['높은 가격순', (a, b) => b.now - a.now],
  };
  // tile: 첫 줄 가운데 홍보 타일. 그 페이지 상품과 겹치지 않는 사진을 쓴다.
  const PAGES = {
    new: { title: '신제품', has: p => p.isNew, tile: ['blue.jpg', '이번 주 도착', '새로 들어온 겨울 셀렉션'] },
    woman: { title: '여성', has: p => p.gender === 'woman', tile: ['street.jpg', 'Woman', '겨울에도 가벼운 발걸음'] },
    man: { title: '남성', has: p => p.gender === 'man', tile: ['burgundy.jpg', 'Man', '오래 신는 겨울 기본'] },
    brands: { title: '브랜드', has: () => true, tile: [null, 'Brands', '아틀리에가 고른 브랜드'] },
    sale: { title: '세일', has: p => p.sale, tile: ['orange.jpg', 'Sale', '연말까지 추가 20% 할인'] },
  };
  const ICONS = {
    outer: '<path d="M24 12 12 18 8 52h9V30v24h30V30v22h9l-4-34-12-6-8 6-8-6ZM32 18v36"/>',
    top: '<path d="M23 12 9 19l4 13 6-2v24h26V30l6 2 4-13-14-7c-2 5-16 5-18 0Z"/>',
    bottom: '<path d="M18 10h28l5 44H37l-5-28-5 28H13l5-44ZM17 17h30"/>',
    shoes: '<path d="M8 26v18h48v-7c0-4-14-5-22-15l-6 5c-7 3-14 2-20-1Z"/>',
    acc: '<path d="M12 26h40l4 28H8l4-28ZM22 32v-8a10 10 0 0 1 20 0v8"/>',
  };

  const id = document.body.dataset.page;
  const conf = PAGES[id];
  const all = PRODUCTS.filter(conf.has);
  const brands = [...new Set(all.map(p => p.brand))].sort((a, b) => a.localeCompare(b));
  const slug = b => b.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  // 왼쪽 위 목록: Brands 페이지만 브랜드, 나머지는 카테고리
  const byBrand = id === 'brands';
  const tabs = byBrand ? brands.map(b => [slug(b), b]) : Object.entries(CATS);
  const tabOf = p => byBrand ? slug(p.brand) : p.cat;

  const boxes = {
    gender: ['성별', Object.entries(GENDERS), p => p.gender],
    cat: ['카테고리', Object.entries(CATS), p => p.cat],
    brand: ['브랜드', brands.map(b => [b, b]), p => p.brand],
    price: ['가격대', PRICES.map(([l], i) => [String(i), l]), p => String(PRICES.findIndex(([, lo, hi]) => p.now >= lo && p.now < hi))],
    deal: ['할인', [['1', '할인 상품만']], p => p.sale ? '1' : '0'],
  };
  if (id === 'woman' || id === 'man') delete boxes.gender;
  if (byBrand) delete boxes.brand; else delete boxes.cat;
  if (id === 'sale') delete boxes.deal;

  const chevron = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const won = n => n.toLocaleString('ko-KR') + '원';

  document.getElementById('shop').innerHTML = `
    <div class="shop-bar">
      <h1 id="shopTitle" aria-live="polite"></h1>
      <div class="shop-tools">
        <button id="filterToggle" aria-expanded="true" aria-controls="filters"></button>
        <label>정렬 <select id="sort">${Object.entries(SORTS).map(([k, [l]]) => `<option value="${k}">${l}</option>`).join('')}</select></label>
      </div>
    </div>
    <div class="shop">
      <nav class="cats" aria-label="${byBrand ? '브랜드' : '카테고리'}">
        <a href="#all" data-tab="all">전체</a>${tabs.map(([k, l]) => `<a href="#${k}" data-tab="${k}">${l}</a>`).join('')}
      </nav>
      <div class="filters-dim" id="filtersDim"></div>
      <aside class="filters" id="filters" aria-label="필터">
        <div class="filters__head"><strong>필터</strong><button class="icon-btn" id="filterClose" aria-label="필터 닫기"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
        ${Object.entries(boxes).map(([k, [title, opts]]) => `
          <details open><summary>${title}${chevron}</summary>
            ${opts.map(([v, l]) => `<label><input type="checkbox" name="${k}" value="${v}" />${l}</label>`).join('')}
          </details>`).join('')}
        <div class="filters__foot"><button class="btn" id="filterDone"></button></div>
      </aside>
      <div class="grid" id="grid"></div>
    </div>`;

  const $ = i => document.getElementById(i);
  const wide = matchMedia('(min-width: 961px)');

  const card = p => `
    <article class="item">
      <div class="item__img">${p.img
        ? `<img src="images/${p.img}" alt="${p.brand} ${p.name}" style="object-position:${p.pos}" loading="lazy" />`
        : `<div class="item__empty"><svg viewBox="0 0 64 64" aria-hidden="true">${ICONS[p.cat]}</svg>사진 준비 중</div>`}</div>
      ${p.sale ? '<p class="item__tag">할인</p>' : p.isNew ? '<p class="item__tag">신제품</p>' : ''}
      <h2>${p.name}</h2>
      <p class="item__sub">${p.brand} · ${GENDERS[p.gender]} ${CATS[p.cat]}</p>
      <p class="item__sub">${p.colors}개 컬러</p>
      <p class="item__price">${won(p.now)}${p.sale ? ` <s>${won(p.price)}</s> <em>${Math.round((1 - p.sale / p.price) * 100)}%</em>` : ''}</p>
    </article>`;

  const [tileImg, tileTop, tileText] = conf.tile;
  const tile = `<div class="promo-tile">${tileImg ? `<img src="images/${tileImg}" alt="" />` : ''}<p><span>${tileTop}</span>${tileText}</p></div>`;

  function render() {
    const want = location.hash.slice(1);
    const tab = tabs.find(([k]) => k === want);
    const checked = k => [...document.querySelectorAll(`#filters input[name="${k}"]:checked`)].map(e => e.value);
    let list = all.filter(p => !tab || tabOf(p) === tab[0]);
    let used = 0;
    for (const [k, [, , get]] of Object.entries(boxes)) {
      const on = checked(k);
      used += on.length;
      if (on.length) list = list.filter(p => on.includes(get(p)));
    }
    list = [...list].sort(SORTS[$('sort').value][1]);

    $('shopTitle').textContent = `${conf.title}${tab ? ' ' + tab[1] : ''} (${list.length})`;
    document.querySelectorAll('.cats a').forEach(a =>
      a.dataset.tab === (tab ? tab[0] : 'all') ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    const cards = list.map(card);
    if (!tab && !used) cards.splice(1, 0, tile);
    $('grid').innerHTML = cards.join('') || '<p class="grid__none">조건에 맞는 상품이 없어요. <button id="reset">필터 초기화</button></p>';
    $('filterDone').textContent = `${list.length}개 상품 보기`;
    label();
  }

  // 데스크톱: 왼쪽 필터 숨기기/보이기, 모바일: 옆에서 열리는 창
  function label() {
    const open = wide.matches ? !document.body.classList.contains('filters-off') : document.body.classList.contains('filters-open');
    $('filterToggle').textContent = wide.matches ? (open ? '필터 숨기기' : '필터 보이기') : '필터';
    $('filterToggle').setAttribute('aria-expanded', open);
  }
  const close = () => { document.body.classList.remove('filters-open'); label(); };

  $('filterToggle').addEventListener('click', () => { document.body.classList.toggle(wide.matches ? 'filters-off' : 'filters-open'); label(); });
  for (const i of ['filterClose', 'filterDone', 'filtersDim']) $(i).addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  wide.addEventListener('change', close);
  $('filters').addEventListener('change', render);
  $('sort').addEventListener('change', render);
  $('grid').addEventListener('click', e => {
    if (e.target.id !== 'reset') return;
    document.querySelectorAll('#filters input:checked').forEach(i => { i.checked = false; });
    render();
  });
  addEventListener('hashchange', () => { render(); scrollTo(0, 0); });
  render();
}
