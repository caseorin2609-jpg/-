// 모든 페이지가 함께 쓰는 헤더·메뉴·푸터. 메뉴를 바꾸려면 MENU만 고치면 된다.
const MENU = [['new', 'New'], ['woman', 'Woman'], ['man', 'Man'], ['brands', 'Brands'], ['sale', 'Sale']];
const page = document.body.dataset.page;
const nav = MENU.map(([id, label]) => `<a href="${id}.html"${id === page ? ' aria-current="page"' : ''}>${label}</a>`).join('');

document.getElementById('siteHeader').outerHTML = `<!-- ===== Header ===== -->
<header class="header" id="header">
  <div class="header__inner">
    <a href="index.html" class="logo" aria-label="SOLE ATELIER 홈">SOLE<span>ATELIER</span></a>
    <nav class="gnb" aria-label="주요 메뉴">${nav}</nav>
    <div class="util">
      <button class="icon-btn" aria-label="검색"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg></button>
      <button class="icon-btn hide-sm" aria-label="위시리스트"><svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z"/></svg></button>
      <button class="icon-btn" aria-label="마이페이지"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.3-3.6 4.2-5.2 7.5-5.2s6.2 1.6 7.5 5.2"/></svg></button>
      <button class="icon-btn" aria-label="장바구니"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg><span class="badge">2</span></button>
      <button class="icon-btn menu-btn" id="menuOpen" aria-label="메뉴 열기"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    </div>
  </div>
</header>

<!-- ===== Promo ===== -->
<div class="promo">
  <strong>연말 프로모션</strong> (12월 15일 – 12월 31일) 전 상품 추가 20% 할인<br />
  <a href="sale.html">자세히 보기</a>
</div>`;

document.getElementById('siteFooter').outerHTML = `<!-- ===== Footer ===== -->
<footer class="footer">
  <div class="footer__cols">
    <div class="acc open">
      <button class="acc__btn">안내<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button>
      <div class="acc__panel"><ul>
        <li><a href="#">멤버 가입</a></li><li><a href="#">매장 찾기</a></li><li><a href="#">사이즈 가이드</a></li><li><a href="#">기프트 카드</a></li>
      </ul></div>
    </div>
    <div class="acc">
      <button class="acc__btn">멤버 혜택<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button>
      <div class="acc__panel"><ul>
        <li><a href="#">등급별 혜택</a></li><li><a href="#">생일 쿠폰</a></li><li><a href="#">무료 배송 & 반품</a></li>
      </ul></div>
    </div>
    <div class="acc">
      <button class="acc__btn">고객센터<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button>
      <div class="acc__panel"><ul>
        <li><a href="#">주문 배송 조회</a></li><li><a href="#">교환 및 반품</a></li><li><a href="#">자주 묻는 질문</a></li><li><a href="#">1:1 문의</a></li>
      </ul></div>
    </div>
    <div class="acc">
      <button class="acc__btn">회사 소개<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button>
      <div class="acc__panel"><ul>
        <li><a href="#">브랜드 스토리</a></li><li><a href="#">입점 문의</a></li><li><a href="#">채용</a></li>
      </ul></div>
    </div>
  </div>

  <div class="footer__mid">
    <div class="footer__links">
      <span>© 2026 SOLE ATELIER. All Rights Reserved</span>
      <a href="#">이용약관</a><a href="#" class="strong">개인정보처리방침</a><a href="#">쿠키 설정</a>
    </div>
    <span class="region"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17"/></svg>대한민국</span>
  </div>

  <p class="biz">
    (주)솔아틀리에 · 대표 홍길동 · 서울특별시 성동구 성수이로 00, 0층 · 사업자등록번호 000-00-00000 · 통신판매업신고 제0000-서울성동-0000호<br />
    고객센터 1600-0000 (평일 10:00 – 18:00) · hello@sole-atelier.example
  </p>
</footer>

<!-- ===== Mobile drawer ===== -->
<div class="drawer" id="drawer" aria-hidden="true">
  <div class="drawer__dim" data-close></div>
  <div class="drawer__panel">
    <button class="icon-btn drawer__close" data-close aria-label="메뉴 닫기"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <nav>${nav}</nav>
  </div>
</div>`;

// Hide header on scroll down
let lastY = 0;
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.classList.toggle('hide', y > lastY && y > 200);
  lastY = y;
}, { passive: true });

// Mobile drawer
const drawer = document.getElementById('drawer');
document.getElementById('menuOpen').addEventListener('click', () => { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); });
drawer.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', () => { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); }));

// Footer accordion (mobile)
document.querySelectorAll('.acc__btn').forEach(btn =>
  btn.addEventListener('click', () => { if (innerWidth <= 960) btn.parentElement.classList.toggle('open'); }));
