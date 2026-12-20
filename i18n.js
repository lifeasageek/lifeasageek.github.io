/* EN/KO language toggle for the hand-maintained pages.
 *
 * Load it in <head> (not deferred): it sets <html data-lang> before the page
 * paints, so CSS can hide the other language right away.
 *
 * Three ways to give text a Korean version:
 *  1. Rich text (links, bold): write both, as <span class="en">…</span>
 *     <span class="ko" lang="ko">…</span>. CSS shows one of them.
 *  2. Short labels that repeat across pages (nav, badges, headings, course
 *     names, alumni notes): add the exact English text to KO below. Any element
 *     with no child elements whose whole text matches gets translated.
 *  3. Patterns (dates, terms, degrees, "· to appear"): see PATTERNS.
 * Text with no Korean version simply stays English in both modes.
 */
(function () {
  var KEY = 'lang';
  var root = document.documentElement;

  function initialLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'ko' || q === 'en') {
      try { localStorage.setItem(KEY, q); } catch (e) {}
      return q;
    }
    try { return localStorage.getItem(KEY) === 'ko' ? 'ko' : 'en'; } catch (e) { return 'en'; }
  }

  var lang = initialLang();
  root.setAttribute('data-lang', lang);
  if (lang === 'ko') {
    root.lang = 'ko';
    root.classList.add('i18n-pending'); // hidden until labels are swapped
  }

  var KO = {
    // nav and page titles
    'Byoungyoung Lee': '이병영',
    'Updates': '소식',
    'Publications': '논문',
    'Honors': '수상',
    'People': '구성원',
    'Teaching': '강의',
    'Service': '학술 활동',
    'Honors & Awards': '수상 내역',
    // homepage
    'CompSec Lab': 'CompSec 연구실',
    'AI Agent Security': 'AI 에이전트 보안',
    'Systems & Kernel Security': '시스템·커널 보안',
    'Confidential Computing': '기밀 컴퓨팅',
    'Research Updates': '연구 소식',
    'Recent Publications': '최근 논문',
    'All publications →': '전체 논문 →',
    // publication labels
    'All': '전체',
    'AI/Agent': 'AI/에이전트',
    'Systems Security': '시스템 보안',
    'Hacking': '해킹',
    'Web/Privacy': '웹/프라이버시',
    'Conference': '학회 논문',
    'Journal': '저널 논문',
    '⭑ co-first authors': '⭑ 공동 제1저자',
    'Best Paper Award': '최우수 논문상',
    // people
    'Current students, alumni, and visitors of the CompSec Lab.': 'CompSec 연구실의 재학생, 졸업생, 방문 연구원입니다.',
    'Current Students': '재학생',
    'Alumni — PhD': '졸업생 — 박사',
    'Alumni — MS': '졸업생 — 석사',
    'Visitors': '방문 연구원',
    'PhD Students': '박사과정',
    'MS Students': '석사과정',
    'Assistant Professor at Korea University.': '고려대학교 조교수.',
    'Assistant Professor at Arizona State University (Sep 2022).': 'Arizona State University 조교수 (2022년 9월).',
    'Swiss National Computer Centre (CSCS).': '스위스 국립 슈퍼컴퓨팅 센터 (CSCS).',
    'Assistant Professor at Dartmouth.': 'Dartmouth 조교수.',
    'Apple, Software Engineer.': 'Apple 소프트웨어 엔지니어.',
    'Samsung Electronics.': '삼성전자.',
    'PostDoc at MPI.': 'MPI 박사후연구원.',
    'PostDoc Researcher at Azure Research, Microsoft (UK).': 'Microsoft Azure Research (영국) 박사후연구원.',
    'Samsung Research.': '삼성리서치.',
    'Start-up.': '스타트업.',
    'SK Hynix.': 'SK하이닉스.',
    'National Security Research Institute (NSRI).': '국가보안기술연구소 (NSRI).',
    'Medical School.': '의과대학.',
    'PhD student at KAIST.': 'KAIST 박사과정.',
    'Co-advised with Mathias Payer; interned at Intel': 'Mathias Payer 교수와 공동 지도, Intel 인턴',
    'Co-advised with Pedro Fonseca; interned at NEC and Microsoft Research': 'Pedro Fonseca 교수와 공동 지도, NEC 및 Microsoft Research 인턴',
    'Co-advised with Dave Tian': 'Dave Tian 교수와 공동 지도',
    'interned at Google': 'Google 인턴',
    'interned at Meta': 'Meta 인턴',
    'PhD at KAIST': 'KAIST 박사',
    'undergraduate at Purdue': '퍼듀 대학교 학부생',
    'PhD student at KAIST; interned at Google': 'KAIST 박사과정, Google 인턴',
    // teaching
    'Seoul National University': '서울대학교',
    'Purdue University': '퍼듀 대학교',
    'Systems Programming': '시스템 프로그래밍',
    'Data Structures': '자료구조',
    'Software and Systems Security': '소프트웨어 및 시스템 보안',
    'Computer Architecture': '컴퓨터 구조',
    'Software Security': '소프트웨어 보안',
    'System Security Seminar': '시스템 보안 세미나',
    'Advance Computer Security Theories and Techniques': '고급 컴퓨터 보안 이론 및 기법',
    'Operating Systems (CS 50300)': '운영체제 (CS 50300)',
    'Secure And Trusted Systems (CS 59000-STS)': '안전하고 신뢰할 수 있는 시스템 (CS 59000-STS)',
    'Software Security (CS 52700)': '소프트웨어 보안 (CS 52700)',
    // service
    'Program Committees': '프로그램 위원회'
  };

  var MONTHS = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
  function ym(mon, year) { return year + '년 ' + MONTHS[mon] + '월'; }

  var PATTERNS = [
    // "Oct 2026" (update dates)
    [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4})$/, function (m) { return ym(m[1], m[2]); }],
    // "Visited 2018" (visitors)
    [/^Visited (\d{4})$/, function (m) { return m[1] + '년 방문'; }],
    // "Fall 2024" (teaching terms)
    [/^(Fall|Spring) (\d{4})$/, function (m) { return m[2] + '년 ' + (m[1] === 'Fall' ? '가을학기' : '봄학기'); }],
    // "PhD at Purdue, Aug 2022", "MS, Feb 2025" (alumni degrees)
    [/^(PhD|MS)( at Purdue)?(?:, (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}))?$/, function (m) {
      var s = (m[2] ? '퍼듀 대학교 ' : '') + (m[1] === 'PhD' ? '박사' : '석사');
      return m[3] ? s + ', ' + ym(m[3], m[4]) : s;
    }],
    // "... · to appear" (venue line of accepted papers)
    [/^(.*) · to appear$/, function (m) { return m[1] + ' · 게재 예정'; }],
    // footer
    [/^Last updated on (.*)\.$/, function (m) { return '최종 업데이트: ' + m[1]; }]
  ];

  function koFor(text) {
    var t = text.replace(/\s+/g, ' ').trim();
    if (!t) return null;
    if (Object.prototype.hasOwnProperty.call(KO, t)) return KO[t];
    for (var i = 0; i < PATTERNS.length; i++) {
      var m = t.match(PATTERNS[i][0]);
      if (m) return PATTERNS[i][1](m);
    }
    return null;
  }

  var swapped = null; // elements whose text we replaced: [el, english]
  var titleEn = null;

  function apply(next) {
    lang = next;
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    if (lang === 'ko') {
      if (!swapped) {
        swapped = [];
        var els = document.querySelectorAll('nav *, main *, footer *');
        for (var i = 0; i < els.length; i++) {
          var el = els[i];
          if (el.children.length || el.closest('.ko, .en, script, style')) continue;
          var ko = koFor(el.textContent);
          if (ko !== null) swapped.push([el, el.textContent, ko]);
        }
      }
      swapped.forEach(function (s) { s[0].textContent = s[2]; });
      if (titleEn === null) titleEn = document.title;
      document.title = titleEn
        .replace(/^(.*) — Byoungyoung Lee$/, function (_, p) { return (koFor(p) || p) + ' — 이병영'; })
        .replace(/^Byoungyoung Lee @SNU$/, '이병영 @SNU');
    } else if (swapped) {
      swapped.forEach(function (s) { s[0].textContent = s[1]; });
      if (titleEn !== null) document.title = titleEn;
    }
    var btns = document.querySelectorAll('.lang-toggle [data-v]');
    for (var j = 0; j < btns.length; j++) {
      btns[j].classList.toggle('on', btns[j].getAttribute('data-v') === lang);
    }
  }

  function addToggle() {
    var inner = document.querySelector('.nav-inner');
    if (!inner || inner.querySelector('.lang-toggle')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'lang-toggle';
    b.setAttribute('aria-label', 'Switch language / 언어 전환');
    b.innerHTML = '<span data-v="en">EN</span><span data-v="ko">KO</span>';
    b.addEventListener('click', function () {
      var next = lang === 'ko' ? 'en' : 'ko';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
    inner.appendChild(b);
  }

  document.addEventListener('DOMContentLoaded', function () {
    try {
      addToggle();
      apply(lang);
    } finally {
      root.classList.remove('i18n-pending');
    }
  });
})();
