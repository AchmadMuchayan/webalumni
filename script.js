/* =========================================================
   IKA NAROTAMA — JavaScript Interaktif Portal Alumni
   ========================================================= */

'use strict';

// Helper untuk mencegah XSS saat merender teks dinamis
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getInitials(name) {
  const clean = name.replace(/,.*$/, '').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'UN';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Mapping Fakultas & Program Studi Universitas Narotama
const PRODI_BY_FACULTY = {
  'Fakultas Ilmu Komputer': [
    'S1 Teknik Informatika',
    'S1 Sistem Informasi',
    'S1 Sistem Komputer'
  ],
  'Fakultas Ekonomi & Bisnis': [
    'S1 Manajemen',
    'S1 Akuntansi',
    'S2 Magister Manajemen'
  ],
  'Fakultas Ilmu Hukum': [
    'S1 Ilmu Hukum',
    'S2 Magister Ilmu Hukum',
    'S2 Magister Kenotariatan'
  ],
  'Fakultas Teknik': [
    'S1 Teknik Sipil',
    'S2 Magister Teknik Sipil'
  ],
  'Fakultas Ilmu Pendidikan': [
    'S1 PG-PAUD'
  ]
};

// Data Awal Direktori Alumni (Sampel Representatif)
const DEFAULT_ALUMNI = [
  {
    id: 1,
    name: 'Dimas Prakoso, S.Kom.',
    gradYear: 2018,
    faculty: 'Fakultas Ilmu Komputer',
    prodi: 'S1 Teknik Informatika',
    jobTitle: 'Lead Backend Engineer',
    company: 'PT Solusi Digital Nusantara',
    city: 'Surabaya',
    bio: 'Aktif membimbing mahasiswa tingkat akhir Universitas Narotama dalam bidang arsitektur cloud dan pengembangan API skala besar.'
  },
  {
    id: 2,
    name: 'Nadia Kusuma, S.E., M.M.',
    gradYear: 2015,
    faculty: 'Fakultas Ekonomi & Bisnis',
    prodi: 'S2 Magister Manajemen',
    jobTitle: 'Regional Business Manager',
    company: 'Bank Jatim',
    city: 'Surabaya',
    bio: 'Alumni FEB angkatan sarjana dan magister yang fokus pada pemberdayaan pembiayaan UMKM di Jawa Timur.'
  },
  {
    id: 3,
    name: 'Bagus Santoso, S.H., M.Kn.',
    gradYear: 2016,
    faculty: 'Fakultas Ilmu Hukum',
    prodi: 'S2 Magister Kenotariatan',
    jobTitle: 'Notaris & PPAT',
    company: 'Kantor Notaris Bagus Santoso',
    city: 'Sidoarjo',
    bio: 'Praktisi hukum korporasi dan pertanahan. Terbuka untuk diskusi seputar karier kenotariatan bagi lulusan FH UNNAR.'
  },
  {
    id: 4,
    name: 'Rina Wijaya, S.T., M.T.',
    gradYear: 2013,
    faculty: 'Fakultas Teknik',
    prodi: 'S2 Magister Teknik Sipil',
    jobTitle: 'Senior Project Manager',
    company: 'PT Pembangunan Infrastruktur Timur',
    city: 'Jakarta',
    bio: 'Berpengalaman mengelola proyek jalan tol dan konstruksi gedung berkelanjutan di berbagai daerah di Indonesia.'
  },
  {
    id: 5,
    name: 'Ayu Lestari, S.Pd.',
    gradYear: 2021,
    faculty: 'Fakultas Ilmu Pendidikan',
    prodi: 'S1 PG-PAUD',
    jobTitle: 'Kepala Sekolah & Kurikulum PAUD',
    company: 'Sekolah Ceria Surabaya',
    city: 'Surabaya',
    bio: 'Mengembangkan metode pembelajaran anak usia dini berbasis literasi kreatif dan karakter.'
  },
  {
    id: 6,
    name: 'Fajar Hidayat, S.Kom.',
    gradYear: 2022,
    faculty: 'Fakultas Ilmu Komputer',
    prodi: 'S1 Sistem Informasi',
    jobTitle: 'Product Data Analyst',
    company: 'E-Commerce Nasional',
    city: 'Bandung',
    bio: 'Mengolah analitik produk digital dan aktif berkontribusi dalam komunitas data alumni kampus.'
  }
];

const SPOTLIGHT_LIST = [
  {
    name: 'Dimas Prakoso, S.Kom.',
    role: 'Lead Backend Engineer • Angkatan 2018',
    faculty: 'Fasilkom — Teknik Informatika',
    city: 'Surabaya',
    quote: '“Fondasi praktikum dan jejaring dosen di Narotama membantu saya meniti karier teknologi hingga memimpin tim rekayasa perangkat lunak.”'
  },
  {
    name: 'Nadia Kusuma, S.E., M.M.',
    role: 'Regional Business Manager • Angkatan 2015',
    faculty: 'FEB — Magister Manajemen',
    city: 'Surabaya',
    quote: '“IKA Narotama bukan sekadar grup alumni, melainkan ruang kolaborasi bisnis dan mentoring yang nyata bagi lulusan muda.”'
  },
  {
    name: 'Rina Wijaya, S.T., M.T.',
    role: 'Senior Project Manager • Angkatan 2013',
    faculty: 'Fakultas Teknik — Teknik Sipil',
    city: 'Jakarta',
    quote: '“Di mana pun kami bertugas, semangat kebersamaan kampus Sukolilo selalu menjadi penguat saat berkolaborasi di dunia kerja.”'
  }
];

const EVENTS_LIST = [
  {
    id: 'ev1',
    day: '24',
    month: 'JAN',
    category: 'Reuni Akbar',
    title: 'Temu Kangen & Gala Dinner IKA Narotama 2027',
    desc: 'Ajang silaturahmi lintas angkatan seluruh fakultas bersama Rektorat dan pimpinan fakultas Universitas Narotama.',
    location: 'Auditorium Kampus UNNAR, Jl. Arief Rachman Hakim 51',
    time: '18.00 – 21.30 WIB'
  },
  {
    id: 'ev2',
    day: '08',
    month: 'FEB',
    category: 'Career Talk',
    title: 'Narotama Career & Tech Readiness Workshop',
    desc: 'Bedah CV, simulasi wawancara industri, dan sesi mentoring langsung bersama alumni Fasilkom & FEB.',
    location: 'Gedung E Lt. 2 Universitas Narotama & Zoom Hybrid',
    time: '09.00 – 12.30 WIB'
  },
  {
    id: 'ev3',
    day: '21',
    month: 'FEB',
    category: 'Seminar Nasional',
    title: 'Forum Hukum, Infrastruktur & Ekonomi Berkelanjutan',
    desc: 'Diskusi panel lintas disiplin yang menghadirkan praktisi alumni Fakultas Hukum, Teknik Sipil, dan Manajemen.',
    location: 'Conference Hall UNNAR, Sukolilo, Surabaya',
    time: '13.00 – 16.30 WIB'
  }
];

const CAREERS_LIST = [
  {
    id: 'job1',
    title: 'Full-Stack Web Developer',
    company: 'PT Solusi Digital Nusantara',
    type: 'Full-time',
    location: 'Surabaya (Hybrid)',
    facultyRec: 'Fasilkom',
    postedBy: 'Dimas Prakoso (Alumni 2018)',
    desc: 'Membangun aplikasi web enterprise berbasis JavaScript modern dan REST API. Terbuka untuk fresh graduate S1 Informatika/Sistem Informasi.'
  },
  {
    id: 'job2',
    title: 'Management Trainee — Corporate Banking',
    company: 'Bank Regional Jawa Timur',
    type: 'Full-time',
    location: 'Surabaya & Malang',
    facultyRec: 'FEB / Hukum',
    postedBy: 'Nadia Kusuma (Alumni 2015)',
    desc: 'Program akselerasi kepemimpinan di bidang analisis kredit komersial dan hubungan korporasi.'
  },
  {
    id: 'job3',
    title: 'Site Civil Engineering Intern',
    company: 'PT Pembangunan Infrastruktur Timur',
    type: 'Magang',
    location: 'Gresik / Surabaya',
    facultyRec: 'Fakultas Teknik',
    postedBy: 'Rina Wijaya (Alumni 2013)',
    desc: 'Kesempatan magang 6 bulan di proyek konstruksi gedung dan pengawasan struktur lapangan bersertifikat.'
  },
  {
    id: 'job4',
    title: '1-on-1 Mentorship: Legal & Kenotariatan',
    company: 'Forum Praktisi Hukum IKA UNNAR',
    type: 'Mentorship',
    location: 'Online / Surabaya',
    facultyRec: 'Fakultas Hukum',
    postedBy: 'Bagus Santoso (Alumni 2016)',
    desc: 'Pendampingan karier bulanan bagi mahasiswa tingkat akhir dan lulusan baru yang meniti karier di firma hukum atau kenotariatan.'
  }
];

const TESTIMONIALS_LIST = [
  {
    text: 'Kuliah di Universitas Narotama memberi saya ruang belajar yang aplikatif sekaligus fleksibel. Melalui jejaring IKA Narotama, saya menemukan mitra proyek pertama saya dua bulan setelah wisuda.',
    author: 'Fajar Hidayat, S.Kom.',
    meta: 'Alumni Sistem Informasi 2022 — Product Data Analyst'
  },
  {
    text: 'Koneksi antaralumni sangat hangat dan suportif. Setiap kali kami membuka rekrutmen staf akuntansi maupun manajemen, lulusan Narotama selalu menjadi kandidat prioritas karena etos kerjanya.',
    author: 'Nadia Kusuma, S.E., M.M.',
    meta: 'Alumni Magister Manajemen 2015 — Regional Business Manager'
  },
  {
    text: 'Program pendampingan Tracer Study dan seminar alumni membuat saya tetap merasa terhubung dengan kampus Sukolilo meski kini berkarier di luar kota.',
    author: 'Bagus Santoso, S.H., M.Kn.',
    meta: 'Alumni Magister Kenotariatan 2016 — Notaris & PPAT'
  }
];

// State aplikasi
const STORAGE_KEY = 'ika_narotama_alumni_v1';
let alumniData = loadAlumniData();
let activeFaculty = 'all';
let activeCareerType = 'all';
let spotlightIdx = 0;
let testiIdx = 0;

function loadAlumniData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    // Abaikan error storage jika mode privat membatasi
  }
  return [...DEFAULT_ALUMNI];
}

function saveAlumniData(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (err) {
    // Abaikan jika localStorage penuh/dibatasi
  }
}

// ================= INISIALISASI DOM =================
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initCounters();
  initSpotlight();
  initDirectory();
  initEvents();
  initCareers();
  initTestimonials();
  initRegistrationForm();
  initModal();
  initScrollReveal();

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});

// ================= NAVBAR & SCROLL SPY =================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');

  const onScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  links.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Highlight tautan navigasi aktif saat scroll
  const sections = document.querySelectorAll('main section[id]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          links.forEach((l) => {
            l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );
  sections.forEach((sec) => observer.observe(sec));
}

// ================= ANIMASI ANGKA STATISTIK =================
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  const animate = (el) => {
    const target = Number(el.dataset.target || 0);
    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString('id-ID');
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString('id-ID');
      }
    };
    requestAnimationFrame(step);
  };

  counters.forEach(animate);
}

// ================= HERO SPOTLIGHT =================
function initSpotlight() {
  const container = document.getElementById('spotlightContainer');
  const prevBtn = document.getElementById('prevSpotlight');
  const nextBtn = document.getElementById('nextSpotlight');

  const render = () => {
    const item = SPOTLIGHT_LIST[spotlightIdx];
    container.innerHTML = `
      <div class="spotlight-person">
        <div class="spotlight-avatar">${escapeHtml(getInitials(item.name))}</div>
        <div>
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.role)}</p>
        </div>
      </div>
      <blockquote class="spotlight-quote">${escapeHtml(item.quote)}</blockquote>
      <div class="spotlight-meta">
        <span>${escapeHtml(item.faculty)}</span>
        <span>Domisili: ${escapeHtml(item.city)}</span>
      </div>
    `;
  };

  prevBtn.addEventListener('click', () => {
    spotlightIdx = (spotlightIdx - 1 + SPOTLIGHT_LIST.length) % SPOTLIGHT_LIST.length;
    render();
  });

  nextBtn.addEventListener('click', () => {
    spotlightIdx = (spotlightIdx + 1) % SPOTLIGHT_LIST.length;
    render();
  });

  render();
}

// ================= DIREKTORI ALUMNI =================
function initDirectory() {
  const searchInput = document.getElementById('alumniSearch');
  const angkatanSelect = document.getElementById('angkatanFilter');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const resetBtn = document.getElementById('resetFilterBtn');

  searchInput.addEventListener('input', renderDirectory);
  angkatanSelect.addEventListener('change', renderDirectory);

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFaculty = btn.dataset.faculty;
      renderDirectory();
    });
  });

  resetBtn.addEventListener('click', () => {
    searchInput.value = '';
    angkatanSelect.value = 'all';
    activeFaculty = 'all';
    tabBtns.forEach((b) => b.classList.toggle('active', b.dataset.faculty === 'all'));
    renderDirectory();
  });

  renderDirectory();
}

function matchesAngkatan(year, range) {
  if (range === 'all') return true;
  if (range === '2020-2025') return year >= 2020 && year <= 2026;
  if (range === '2015-2019') return year >= 2015 && year <= 2019;
  if (range === '2005-2014') return year <= 2014;
  return true;
}

function renderDirectory() {
  const grid = document.getElementById('alumniGrid');
  const emptyEl = document.getElementById('alumniEmpty');
  const countEl = document.getElementById('directoryCount');
  const query = document.getElementById('alumniSearch').value.trim().toLowerCase();
  const angkatanRange = document.getElementById('angkatanFilter').value;

  const filtered = alumniData.filter((a) => {
    const matchFac = activeFaculty === 'all' || a.faculty === activeFaculty;
    const matchYear = matchesAngkatan(Number(a.gradYear), angkatanRange);
    const searchable = `${a.name} ${a.jobTitle} ${a.company} ${a.city} ${a.prodi}`.toLowerCase();
    const matchQuery = !query || searchable.includes(query);
    return matchFac && matchYear && matchQuery;
  });

  countEl.textContent = `Menampilkan ${filtered.length} dari ${alumniData.length} alumni terdaftar`;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  grid.innerHTML = filtered
    .map(
      (a) => `
      <article class="alumni-card">
        <div>
          <div class="alumni-top">
            <div class="avatar-initials">${escapeHtml(getInitials(a.name))}</div>
            <div>
              <h3 class="alumni-name">${escapeHtml(a.name)}</h3>
              <div class="alumni-role">${escapeHtml(a.jobTitle)}</div>
              <div class="alumni-company">${escapeHtml(a.company)}</div>
            </div>
          </div>
          <div class="alumni-tags">
            <span class="badge-soft">${escapeHtml(a.prodi)}</span>
            <span class="badge-year">Lulus ${escapeHtml(a.gradYear)}</span>
          </div>
        </div>
        <div class="alumni-bottom">
          <span>&#128205; ${escapeHtml(a.city)}</span>
          <button type="button" class="link-btn" data-alumni-id="${escapeHtml(a.id)}">Lihat Profil &rarr;</button>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('[data-alumni-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-alumni-id');
      const alumni = alumniData.find((item) => String(item.id) === String(id));
      if (alumni) openAlumniModal(alumni);
    });
  });
}

// ================= AGENDA & KEGIATAN =================
function initEvents() {
  const grid = document.getElementById('eventsGrid');
  grid.innerHTML = EVENTS_LIST.map(
    (ev) => `
      <article class="event-card reveal visible">
        <div class="event-banner">
          <div class="event-date">
            <strong>${escapeHtml(ev.day)}</strong>
            <span>${escapeHtml(ev.month)}</span>
          </div>
          <span class="event-cat">${escapeHtml(ev.category)}</span>
        </div>
        <div class="event-body">
          <div>
            <h3>${escapeHtml(ev.title)}</h3>
            <p>${escapeHtml(ev.desc)}</p>
          </div>
          <div>
            <div class="event-loc">${escapeHtml(ev.location)}</div>
            <button type="button" class="btn btn-primary btn-sm" data-event-id="${escapeHtml(ev.id)}">
              Detail &amp; Konfirmasi Hadir
            </button>
          </div>
        </div>
      </article>
    `
  ).join('');

  grid.querySelectorAll('[data-event-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ev = EVENTS_LIST.find((e) => e.id === btn.getAttribute('data-event-id'));
      if (ev) openEventModal(ev);
    });
  });
}

// ================= KARIER & MENTORSHIP =================
function initCareers() {
  const chips = document.querySelectorAll('.chip-btn');
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      activeCareerType = chip.dataset.career;
      renderCareers();
    });
  });
  renderCareers();
}

function renderCareers() {
  const grid = document.getElementById('careerGrid');
  const filtered =
    activeCareerType === 'all'
      ? CAREERS_LIST
      : CAREERS_LIST.filter((c) => c.type === activeCareerType);

  grid.innerHTML = filtered
    .map(
      (job) => `
      <article class="career-card">
        <div>
          <div class="career-top">
            <div>
              <h3>${escapeHtml(job.title)}</h3>
              <div class="career-company">${escapeHtml(job.company)}</div>
            </div>
            <span class="career-type">${escapeHtml(job.type)}</span>
          </div>
          <p style="margin: 12px 0; font-size: 0.9rem; color: var(--text-muted);">
            ${escapeHtml(job.desc)}
          </p>
          <div class="career-meta">
            <span>Lokasi: ${escapeHtml(job.location)}</span>
            <span>Rekomendasi: ${escapeHtml(job.facultyRec)}</span>
          </div>
        </div>
        <div class="career-footer">
          <span>Dibagikan oleh ${escapeHtml(job.postedBy)}</span>
          <button type="button" class="btn btn-outline-dark btn-sm" data-job-id="${escapeHtml(job.id)}">
            Lihat Peluang
          </button>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('[data-job-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const job = CAREERS_LIST.find((j) => j.id === btn.getAttribute('data-job-id'));
      if (job) openCareerModal(job);
    });
  });
}

// ================= TESTIMONI SLIDER =================
function initTestimonials() {
  const card = document.getElementById('testimonialCard');
  const dotsEl = document.getElementById('testiDots');
  const prevBtn = document.getElementById('prevTesti');
  const nextBtn = document.getElementById('nextTesti');

  const render = () => {
    const t = TESTIMONIALS_LIST[testiIdx];
    card.innerHTML = `
      <div class="testimonial-quote-mark">&ldquo;</div>
      <p class="testimonial-text">${escapeHtml(t.text)}</p>
      <div class="testimonial-author">
        <strong>${escapeHtml(t.author)}</strong>
        <span>${escapeHtml(t.meta)}</span>
      </div>
    `;
    dotsEl.innerHTML = TESTIMONIALS_LIST.map(
      (_, i) => `<span class="testi-dot ${i === testiIdx ? 'active' : ''}" data-dot="${i}"></span>`
    ).join('');

    dotsEl.querySelectorAll('.testi-dot').forEach((dot) => {
      dot.style.cursor = 'pointer';
      dot.addEventListener('click', () => {
        testiIdx = Number(dot.dataset.dot);
        render();
      });
    });
  };

  prevBtn.addEventListener('click', () => {
    testiIdx = (testiIdx - 1 + TESTIMONIALS_LIST.length) % TESTIMONIALS_LIST.length;
    render();
  });

  nextBtn.addEventListener('click', () => {
    testiIdx = (testiIdx + 1) % TESTIMONIALS_LIST.length;
    render();
  });

  render();
}

// ================= FORM REGISTRASI & TRACER STUDY =================
function initRegistrationForm() {
  const form = document.getElementById('alumniForm');
  const facultySelect = document.getElementById('facultySelect');
  const prodiSelect = document.getElementById('prodiSelect');

  facultySelect.addEventListener('change', () => {
    const selected = facultySelect.value;
    const list = PRODI_BY_FACULTY[selected] || [];
    prodiSelect.innerHTML = '';

    if (list.length === 0) {
      prodiSelect.disabled = true;
      prodiSelect.innerHTML = '<option value="">-- Pilih Fakultas Dahulu --</option>';
      return;
    }

    prodiSelect.disabled = false;
    const defaultOpt = document.createElement('option');
    defaultOpt.value = '';
    defaultOpt.textContent = '-- Pilih Program Studi --';
    prodiSelect.appendChild(defaultOpt);

    list.forEach((prodi) => {
      const opt = document.createElement('option');
      opt.value = prodi;
      opt.textContent = prodi;
      prodiSelect.appendChild(opt);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const requiredFields = ['fullName', 'gradYear', 'facultySelect', 'prodiSelect', 'jobTitle', 'company', 'city', 'email'];
    let isValid = true;

    requiredFields.forEach((id) => {
      const el = document.getElementById(id);
      const val = el.value.trim();
      const empty = !val;
      const badEmail = id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      const badYear = id === 'gradYear' && (Number(val) < 1981 || Number(val) > 2026);

      if (empty || badEmail || badYear) {
        el.classList.add('error');
        isValid = false;
      } else {
        el.classList.remove('error');
      }
    });

    const consent = document.getElementById('consent');
    if (!consent.checked) {
      isValid = false;
      showToast('Mohon centang persetujuan tampilan profil direktori.');
      return;
    }

    if (!isValid) {
      showToast('Mohon lengkapi seluruh kolom wajib dengan benar.');
      return;
    }

    const newAlumni = {
      id: Date.now(),
      name: document.getElementById('fullName').value.trim(),
      gradYear: Number(document.getElementById('gradYear').value.trim()),
      faculty: facultySelect.value,
      prodi: prodiSelect.value,
      jobTitle: document.getElementById('jobTitle').value.trim(),
      company: document.getElementById('company').value.trim(),
      city: document.getElementById('city').value.trim(),
      bio:
        document.getElementById('bio').value.trim() ||
        'Alumni Universitas Narotama yang terhubung dalam jaringan IKA UNNAR.'
    };

    alumniData = [newAlumni, ...alumniData];
    saveAlumniData(alumniData);

    // Reset filter agar profil baru langsung terlihat di direktori
    document.getElementById('alumniSearch').value = '';
    document.getElementById('angkatanFilter').value = 'all';
    activeFaculty = 'all';
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.faculty === 'all'));
    renderDirectory();

    form.reset();
    prodiSelect.disabled = true;
    prodiSelect.innerHTML = '<option value="">-- Pilih Fakultas Dahulu --</option>';

    showToast(`Selamat bergabung, ${newAlumni.name}! Profil Anda kini tampil di Direktori Alumni.`);
    document.getElementById('direktori').scrollIntoView({ behavior: 'smooth' });
  });
}

// ================= MODAL HANDLER =================
function initModal() {
  const modal = document.getElementById('detailModal');
  const closeBtn = document.getElementById('modalClose');

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });
}

function openModal(html) {
  const modal = document.getElementById('detailModal');
  const content = document.getElementById('modalContent');
  content.innerHTML = html;
  modal.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('detailModal').classList.add('hidden');
}

function openAlumniModal(a) {
  openModal(`
    <div style="display:flex; align-items:center; gap:14px; margin-bottom:18px;">
      <div class="avatar-initials" style="width:58px; height:58px; font-size:1.2rem;">
        ${escapeHtml(getInitials(a.name))}
      </div>
      <div>
        <h3 id="modalTitle" style="font-size:1.25rem; color:var(--navy-900);">${escapeHtml(a.name)}</h3>
        <div style="color:var(--blue-600); font-weight:600;">${escapeHtml(a.jobTitle)} — ${escapeHtml(a.company)}</div>
      </div>
    </div>
    <div class="alumni-tags" style="margin-bottom:16px;">
      <span class="badge-soft">${escapeHtml(a.faculty)}</span>
      <span class="badge-soft">${escapeHtml(a.prodi)}</span>
      <span class="badge-year">Angkatan Lulus ${escapeHtml(a.gradYear)}</span>
    </div>
    <p style="color:var(--text-muted); margin-bottom:14px;">${escapeHtml(a.bio)}</p>
    <p style="font-size:0.88rem; color:var(--navy-800); margin-bottom:20px;">
      <strong>Domisili:</strong> ${escapeHtml(a.city)}
    </p>
    <button type="button" class="btn btn-primary btn-block" id="connectAlumniBtn">
      Kirim Permintaan Koneksi Alumni
    </button>
  `);

  document.getElementById('connectAlumniBtn').addEventListener('click', () => {
    closeModal();
    showToast(`Permintaan koneksi ke ${a.name} telah dicatat melalui sekretariat IKA Narotama.`);
  });
}

function openEventModal(ev) {
  openModal(`
    <span class="badge-soft" style="margin-bottom:10px; display:inline-block;">${escapeHtml(ev.category)}</span>
    <h3 id="modalTitle" style="font-size:1.3rem; color:var(--navy-900); margin-bottom:10px;">${escapeHtml(ev.title)}</h3>
    <p style="color:var(--text-muted); margin-bottom:16px;">${escapeHtml(ev.desc)}</p>
    <div style="background:var(--bg-page); padding:14px; border-radius:10px; font-size:0.9rem; margin-bottom:20px;">
      <div><strong>Tanggal:</strong> ${escapeHtml(ev.day)} ${escapeHtml(ev.month)} 2027</div>
      <div><strong>Waktu:</strong> ${escapeHtml(ev.time)}</div>
      <div><strong>Lokasi:</strong> ${escapeHtml(ev.location)}</div>
    </div>
    <button type="button" class="btn btn-gold btn-block" id="rsvpEventBtn">
      Konfirmasi Kehadiran (RSVP)
    </button>
  `);

  document.getElementById('rsvpEventBtn').addEventListener('click', () => {
    closeModal();
    showToast(`Konfirmasi kehadiran untuk "${ev.title}" berhasil dicatat!`);
  });
}

function openCareerModal(job) {
  openModal(`
    <span class="career-type" style="display:inline-block; margin-bottom:10px;">${escapeHtml(job.type)}</span>
    <h3 id="modalTitle" style="font-size:1.3rem; color:var(--navy-900); margin-bottom:4px;">${escapeHtml(job.title)}</h3>
    <div class="career-company" style="margin-bottom:14px;">${escapeHtml(job.company)}</div>
    <p style="color:var(--text-muted); margin-bottom:16px;">${escapeHtml(job.desc)}</p>
    <div style="background:var(--bg-page); padding:14px; border-radius:10px; font-size:0.88rem; margin-bottom:20px;">
      <div><strong>Lokasi:</strong> ${escapeHtml(job.location)}</div>
      <div><strong>Fakultas Disarankan:</strong> ${escapeHtml(job.facultyRec)}</div>
      <div><strong>Kontak Alumni:</strong> ${escapeHtml(job.postedBy)}</div>
    </div>
    <button type="button" class="btn btn-primary btn-block" id="applyJobBtn">
      Ajukan Minat via Portal Alumni
    </button>
  `);

  document.getElementById('applyJobBtn').addEventListener('click', () => {
    closeModal();
    showToast(`Minat Anda untuk posisi "${job.title}" telah diteruskan ke ${job.postedBy}.`);
  });
}

// ================= TOAST & SCROLL REVEAL =================
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 4000);
}

function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
}
