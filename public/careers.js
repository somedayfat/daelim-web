import { COMPANY, CAREER_DIVISIONS } from './data.js?v=202714';

const I18N = {
  en: {
    navHome: 'Home',
    navCatalog: 'Catalog',
    navManufacturing: 'Manufacturing',
    navInsights: 'Insights',
    navCareers: 'Careers',
    navLocations: 'Contact',
    navContact: 'Contact Sales',
    backHome: '← Back to PT Daelim Indonesia',
    heroTitle: 'Careers at PT Daelim Indonesia',
    heroSub: 'Since establishing our Cikarang manufacturing plant in 1991, our people have been the foundation behind 60 million pieces of annual flatware capacity—combining engineering discipline, automation, and certified quality control.',
    divHeading: 'Functional divisions at our Cikarang plant',
    divSub: 'Our operations in Kawasan Industri Jababeka bring together manufacturing engineers, metallurgical quality leads, surface finishing specialists, and international commercial teams.',
    openingsHeading: 'Current openings',
    statusLabel: 'Recruitment Status — No Open Vacancies',
    emptyTitle: 'There are currently no open positions available.',
    emptyBody: 'All departments at PT Daelim Indonesia (Cikarang Plant) are presently staffed. However, we are always glad to connect with capable manufacturing engineers, QA/QC specialists, surface treatment technicians, and commercial professionals.',
    emptyBody2: 'Submit your profile to our Talent Pool using the form alongside. Our HR team reviews spontaneous applications whenever new roles open.',
    plantLocTitle: 'Work Location — Cikarang Plant',
    formTitle: 'Join our Talent Pool',
    formSub: 'Leave your details and area of interest so our HR team can contact you first when a suitable role opens.',
    lblName: 'Full Name',
    lblEmail: 'Email Address',
    lblPhone: 'WhatsApp / Phone',
    lblDiv: 'Area of Interest',
    lblLink: 'CV / LinkedIn / Portfolio Link (Optional)',
    lblNotes: 'Brief Experience Summary',
    submitBtn: 'Submit to Talent Pool',
  },
  id: {
    navHome: 'Beranda',
    navCatalog: 'Katalog',
    navManufacturing: 'Manufaktur',
    navInsights: 'Insights',
    navCareers: 'Karier',
    navLocations: 'Kontak',
    navContact: 'Hubungi Sales',
    backHome: '← Kembali ke PT Daelim Indonesia',
    heroTitle: 'Karier di PT Daelim Indonesia',
    heroSub: 'Sejak pabrik Cikarang berdiri pada tahun 1991, tim kami menjadi fondasi di balik kapasitas 60 juta pcs flatware per tahun—memadukan disiplin rekayasa, otomasi, dan kendali mutu tersertifikasi.',
    divHeading: 'Divisi operasional di pabrik Cikarang',
    divSub: 'Operasional kami di Kawasan Industri Jababeka menyatukan tim teknik manufaktur, kendali mutu metalurgi, spesialis finishing permukaan, dan tim komersial internasional.',
    openingsHeading: 'Lowongan saat ini',
    statusLabel: 'Status Rekrutmen — Belum Ada Lowongan Terbuka',
    emptyTitle: 'Saat ini belum ada posisi lowongan yang dibuka.',
    emptyBody: 'Seluruh departemen di PT Daelim Indonesia (Plant Cikarang) saat ini telah terisi. Namun kami selalu terbuka untuk terhubung dengan tenaga ahli manufaktur, QA/QC, teknisi surface treatment, maupun profesional komersial.',
    emptyBody2: 'Kirimkan profil Anda ke Talent Pool kami melalui formulir di samping. Tim HR kami akan meninjau data Anda saat posisi baru dibuka.',
    plantLocTitle: 'Lokasi Kerja — Plant Cikarang',
    formTitle: 'Daftar ke Talent Pool',
    formSub: 'Tinggalkan data diri dan bidang minat Anda agar tim HR kami dapat menghubungi lebih dulu ketika posisi yang sesuai tersedia.',
    lblName: 'Nama Lengkap',
    lblEmail: 'Alamat Email',
    lblPhone: 'WhatsApp / Telepon',
    lblDiv: 'Bidang Minat',
    lblLink: 'Tautan CV / LinkedIn / Portofolio (Opsional)',
    lblNotes: 'Ringkasan Pengalaman Singkat',
    submitBtn: 'Kirim ke Talent Pool',
  },
};

let currentLang = 'en';

function renderDivisions() {
  const grid = document.getElementById('careerDivisionsGrid');
  if (!grid) return;
  grid.innerHTML = CAREER_DIVISIONS.map(
    (d) => `
      <div class="division-item">
        <h3 class="heading-4">${currentLang === 'id' ? d.idTitle : d.enTitle}</h3>
        <p>${currentLang === 'id' ? d.idDesc : d.enDesc}</p>
      </div>
    `
  ).join('');
}

function applyLang(lang) {
  currentLang = I18N[lang] ? lang : 'en';
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === currentLang);
  });
  renderDivisions();
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

const form = document.getElementById('talentPoolForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const fb = document.getElementById('talentFeedback');
  fb.hidden = false;
  fb.textContent =
    currentLang === 'id'
      ? `Terima kasih, ${fd.get('name')}. Profil Anda untuk bidang ${fd.get('division')} telah tercatat di Talent Pool PT Daelim Indonesia (${COMPANY.email}).`
      : `Thank you, ${fd.get('name')}. Your profile for ${fd.get('division')} has been recorded in PT Daelim Indonesia’s Talent Pool (${COMPANY.email}).`;
  form.reset();
});

renderDivisions();
