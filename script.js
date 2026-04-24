/* ─── script.js ─────────────────────────────────── */

// ── Work data for Modal ────────────────────────────
const worksData = [
  {
    title: '品牌官方網站重設計',
    cat: '網頁設計',
    desc: '為某電商品牌從零重新打造官方網站，以使用者旅程為核心重新規劃資訊架構，並引入動態視覺元素，最終提升轉換率 40%、跳出率降低 25%。',
    bg: 'linear-gradient(135deg,#4f46e5,#7c3aed)',
    tags: ['Figma', 'HTML/CSS', 'JavaScript', 'SEO', 'RWD']
  },
  {
    title: '咖啡品牌視覺識別',
    cat: '品牌設計',
    desc: '從品牌定位、Logo 設計到包裝印刷，打造完整的視覺識別系統（VI）。品牌上市後獲得多家媒體報導，社群粉絲數三個月成長 3 倍。',
    bg: 'linear-gradient(135deg,#f59e0b,#ef4444)',
    tags: ['Brand Strategy', 'Illustrator', 'Packaging', 'Typography']
  },
  {
    title: '健康追蹤 App UI',
    cat: '應用程式',
    desc: '針對 25–45 歲上班族設計的健康管理應用程式，以簡潔清晰的資訊層級呈現運動、飲食與睡眠數據，使用者留存率達 78%。',
    bg: 'linear-gradient(135deg,#06b6d4,#3b82f6)',
    tags: ['Figma', 'UX Research', 'Prototyping', 'iOS Design']
  },
  {
    title: '數位藝術展覽網站',
    cat: '網頁設計',
    desc: '為當代藝術展覽打造的沉浸式線上體驗，融合視差滾動、動態文字與流體背景，讓觀眾在家也能感受展覽現場的衝擊感。',
    bg: 'linear-gradient(135deg,#10b981,#059669)',
    tags: ['Creative Coding', 'CSS Animation', 'WebGL', 'Interaction Design']
  },
  {
    title: '時尚品牌年度視覺',
    cat: '品牌設計',
    desc: '為時尚品牌設計四季視覺主題，涵蓋電商 Banner、社群素材、EDM 與實體看板，確保跨媒體視覺一致性。',
    bg: 'linear-gradient(135deg,#ec4899,#8b5cf6)',
    tags: ['Art Direction', 'Photoshop', 'Campaign Design', 'Motion']
  },
  {
    title: '旅遊規劃 App 原型',
    cat: '應用程式',
    desc: '互動式旅遊行程規劃工具，支援地圖整合、預算試算與協同編輯功能，獲得 2024 年某設計競賽優選獎。',
    bg: 'linear-gradient(135deg,#f97316,#fbbf24)',
    tags: ['Figma', 'User Testing', 'Maps API', 'Gamification']
  }
];

// ── DOM Ready ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initParallax();
  initTyping();
  initHeroReveal();
  initScrollAnimations();
  initStatCounters();
  initSkillBars();
  initWorks();
  initContact();
});

// ── (1) Navbar scroll effect ──────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const links  = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  toggle?.addEventListener('click', () => links?.classList.toggle('open'));

  // Close mobile menu on link click
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => links?.classList.remove('open'));
  });
}

// ── (2) Parallax ──────────────────────────────────
function initParallax() {
  const layers = document.querySelectorAll('.parallax-layer[data-speed]');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    layers.forEach(layer => {
      const speed = parseFloat(layer.dataset.speed);
      layer.style.transform = `translateY(${y * speed}px)`;
    });
  }, { passive: true });
}

// ── (3) Typing animation ─────────────────────────
function initTyping() {
  const el = document.getElementById('typingText');
  if (!el) return;

  const titles = [
    'UI/UX 設計師',
    '前端開發者',
    '視覺藝術創作者',
    '品牌設計師',
    '兔子愛好者 🐰'
  ];
  let  tIdx = 0, cIdx = 0, isDeleting = false;

  function type() {
    const current = titles[tIdx];
    if (isDeleting) {
      el.textContent = current.slice(0, --cIdx);
    } else {
      el.textContent = current.slice(0, ++cIdx);
    }

    let delay = isDeleting ? 60 : 100;

    if (!isDeleting && cIdx === current.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && cIdx === 0) {
      isDeleting = false;
      tIdx = (tIdx + 1) % titles.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  setTimeout(type, 800);
}

// ── (4) Hero initial reveal ───────────────────────
function initHeroReveal() {
  const items = document.querySelectorAll('#hero .reveal');
  items.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 300 + i * 150);
  });
}

// ── (5) Scroll-triggered fade-in ─────────────────
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ── (6) Stat counters ─────────────────────────────
function initStatCounters() {
  const nums = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el  = entry.target;
      const end = parseInt(el.dataset.target, 10);
      const dur = 1500;
      const step = end / (dur / 16);
      let cur = 0;

      const tick = () => {
        cur = Math.min(cur + step, end);
        el.textContent = Math.floor(cur);
        if (cur < end) requestAnimationFrame(tick);
        else el.textContent = end;
      };
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  nums.forEach(el => observer.observe(el));
}

// ── (7) Skill bars ────────────────────────────────
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.style.width = el.dataset.width + '%';
      observer.unobserve(el);
    });
  }, { threshold: 0.3 });

  fills.forEach(el => observer.observe(el));
}

// ── (8) Works filter + Modal ──────────────────────
function initWorks() {
  // Filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards      = document.querySelectorAll('.work-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // Modal
  const overlay    = document.getElementById('modalOverlay');
  const modalImg   = document.getElementById('modalImg');
  const modalCat   = document.getElementById('modalCat');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc  = document.getElementById('modalDesc');
  const modalTags  = document.getElementById('modalTags');
  const closeBtn   = document.getElementById('modalClose');

  function openModal(idx) {
    const d = worksData[idx];
    if (!d) return;
    modalImg.style.background = d.bg;
    modalCat.textContent   = d.cat;
    modalTitle.textContent = d.title;
    modalDesc.textContent  = d.desc;
    modalTags.innerHTML    = d.tags.map(t => `<span>${t}</span>`).join('');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.work-view-btn').forEach(btn => {
    btn.addEventListener('click', () => openModal(parseInt(btn.dataset.work, 10)));
  });

  closeBtn?.addEventListener('click', closeModal);
  overlay?.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

// ── (9) Contact form ──────────────────────────────
function initContact() {
  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = '✓ 已送出！';
    btn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = '送出訊息 →';
      btn.style.background = '';
      btn.disabled = false;
      form.reset();
    }, 3000);
  });
}

// ── (10) Active nav link highlight ────────────────
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => a.style.color = '');
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.style.color = 'var(--text)';
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => io.observe(s));
})();
