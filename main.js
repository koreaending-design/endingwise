/* =========================================================
   엔딩와이즈 EndingWise — 통합 스크립트
   섹션 로더 + 모든 인터랙션 처리
   ========================================================= */

// ============== [섹션 로더] 각 섹션 파일을 자동으로 불러오기 ==============
// sections/ 폴더에 있는 01~26 HTML 파일을 자동으로 삽입합니다.
// 파일명 배열과 매칭되는 #section-XX 컨테이너에 내용을 채워 넣습니다.

const SECTION_FILES = [
  { file: '01-topbar',                 container: 'section-01' },
  { file: '02-header',                 container: 'section-02' },
  { file: '03-notice',                 container: 'section-03' },
  { file: '04-hero',                   container: 'section-04' },
  { file: '05-trust-bar',              container: 'section-05' },
  { file: '06-latest-ribbon',          container: 'section-06' },
  { file: '07-cat-bar',                container: 'section-07' },
  { file: '08-featured-articles',      container: 'section-08' },
  { file: '09-latest-articles',        container: 'section-09' },
  { file: '10-category-explore',       container: 'section-10' },
  { file: '11-cost-dashboard',         container: 'section-11' },
  { file: '12-main-sidebar',           container: 'section-12' },
  { file: '13-timeline',               container: 'section-13' },
  { file: '14-expert-columns',         container: 'section-14' },
  { file: '15-comparison-table',       container: 'section-15' },
  { file: '16-case-studies',           container: 'section-16' },
  { file: '17-faq',                    container: 'section-17' },
  { file: '18-multimedia',             container: 'section-18' },
  { file: '19-download-center',        container: 'section-19' },
  { file: '20-consultation-calendar',  container: 'section-20' },
  { file: '21-user-reviews',           container: 'section-21' },
  { file: '22-newsletter',             container: 'section-22' },
  { file: '23-partners',               container: 'section-23' },
  { file: '24-comments-feed',          container: 'section-24' },
  { file: '25-footer',                 container: 'section-25' },
  { file: '26-floating-ui',            container: 'section-26' }
];

async function loadSections() {
  for (const item of SECTION_FILES) {
    try {
      const res = await fetch(`sections/${item.file}.html`);
      if (!res.ok) { console.warn(`섹션 로드 실패: ${item.file} (HTTP ${res.status})`); continue; }
      const html = await res.text();
      const target = document.getElementById(item.container);
      if (target) target.innerHTML = html;
    } catch (err) {
      console.warn(`섹션 ${item.file} 에러:`, err);
    }
  }
  // 모든 섹션 로드 후 인터랙션 활성화
  initInteractions();
  console.log('%c엔딩와이즈 EndingWise', 'font-family: serif; font-size: 20px; color: #1A7A6E; font-weight: bold;');
  console.log('%c26개 섹션이 모두 로드되었습니다.', 'font-size: 12px; color: #4A5568;');
}

// ============== [인터랙션 초기화] ==============
function initInteractions() {

  // ---------- 카테고리 탭 (07) ----------
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.parentElement.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // ---------- 필터 탭 (09) ----------
  document.querySelectorAll('.filter-tabs').forEach(group => {
    group.querySelectorAll('.filter-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  });

  // ---------- 히어로 검색 ----------
  const inp = document.querySelector('.hero-search input');
  const btnS = document.querySelector('.hero-search button');
  if (inp && btnS) {
    btnS.addEventListener('click', () => {
      if(inp.value.trim()) alert('"' + inp.value + '" 검색 기능은 실제 사이트에서 연결됩니다.');
    });
    inp.addEventListener('keydown', e => { if(e.key==='Enter') btnS.click(); });
    document.querySelectorAll('.hero-tags a').forEach(t => {
      t.addEventListener('click', e => { e.preventDefault(); inp.value = t.textContent; inp.focus(); });
    });
  }

  // ---------- 키워드 태그 → 검색 ----------
  document.querySelectorAll('.kp, .kw-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      const term = tag.textContent.replace(/\s*\d+k?\s*$/, '').trim();
      if (inp) { inp.value = term; inp.focus(); window.scrollTo({top:0, behavior:'smooth'}); }
    });
  });

  // ---------- FAQ 아코디언 (native <details> 태그 사용) ----------
  // details/summary 태그의 기본 동작으로 충분. 추가 JS 불필요.
  document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        document.querySelectorAll('.faq-item').forEach(i => { if (i !== item) i.open = false; });
      }
    });
  });

  // ---------- 비교 테이블 행 hover ----------
  document.querySelectorAll('.cmp-table tbody tr').forEach(row => {
    row.addEventListener('mouseenter', () => row.classList.add('hovered'));
    row.addEventListener('mouseleave', () => row.classList.remove('hovered'));
  });

  // ---------- 비용 대시보드 지역 선택 변경 ----------
  const regionSel = document.getElementById('region-select');
  if (regionSel) {
    regionSel.addEventListener('change', () => {
      const region = regionSel.value;
      // 데모: 선택 시 가벼운 시각 효과
      document.querySelectorAll('.cost-card, .bar-fill').forEach(el => {
        el.style.transition = 'opacity .3s';
        el.style.opacity = '.4';
        setTimeout(() => el.style.opacity = '1', 200);
      });
      console.log('[Dashboard] 지역 선택 →', region);
    });
  }

  // ---------- 스크롤 맨 위로 (26) ----------
  const stt = document.getElementById('btn-back-top');
  if (stt) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 600) stt.classList.add('visible');
      else stt.classList.remove('visible');
    });
    stt.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
  }

  // ---------- 응급 띠 닫기 ----------
  const emClose = document.querySelector('.em-close');
  if (emClose) {
    emClose.addEventListener('click', e => {
      e.stopPropagation();
      const bar = document.getElementById('emergency-bar');
      if (bar) bar.style.display = 'none';
    });
  }

  // ---------- FAQ 항목 추적(첫번째 자동 open 외) ----------
  // (이미 HTML에서 <details open> 처리됨)
}

// 페이지 로드 시 섹션 불러오기 시작
document.addEventListener('DOMContentLoaded', loadSections);
