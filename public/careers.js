import { COMPANY } from './data.js?v=202739';

const I18N = {
  en: {
    navHome: 'Home',
    navCatalog: 'Catalog',
    navManufacturing: 'Manufacturing',
    navInsights: 'Insights',
    navCareers: 'Careers',
    navLocations: 'Contact',
    navContact: 'Contact Sales',
    heroTitle: 'Careers at PT Daelim Indonesia',
    heroSub: 'Since establishing our Cikarang manufacturing plant in 1991, our people have been the foundation behind 60 million pieces of annual flatware capacity—combining engineering discipline, automation, and certified quality control.',
    openingsHeading: 'Current openings',
    statusLabel: 'Recruitment Status — No Open Vacancies',
    emptyTitle: 'There are currently no open positions available.',
    emptyBody: 'All positions at PT Daelim Indonesia (Cikarang Plant) are currently filled.',
    emptyBody2: 'If you would like to be considered for future opportunities, leave your details alongside and our HR team will contact you when a matching role opens.',
    locKicker: 'Work Location — Cikarang Manufacturing Plant',
    formTitle: 'Join our Talent Pool',
    formSub: 'Leave your contact details and CV link so our HR team can reach out when a suitable role becomes available.',
    lblName: 'Full Name',
    namePh: 'e.g. Budi Santoso',
    lblEmail: 'Email Address',
    emailPh: 'name@email.com',
    lblPhone: 'WhatsApp',
    lblRole: 'Position / Field of Interest',
    rolePh: 'e.g. Production, QA/QC, Engineering, Admin, Sales...',
    lblLink: 'CV / LinkedIn Link (Optional)',
    linkPh: 'linkedin.com/in/... or Google Drive CV link',
    submitBtn: 'Submit to Talent Pool',
    prismTitle: 'Built on engineering precision since 1991.',
    prismSub: 'Explore our 35 bella cuisine flatware collections or learn more about our 123-machine automated plant in Cikarang.',
    prismBtn: 'Explore Flatware Catalog',
    prismBtn2: 'Read Technical Insights',
    ftTagline: 'Precision flatware manufacturing for the world’s finest tables.',
    ftColCatalog: 'Catalog',
    ftAllModels: 'All 35 Flatware Models',
    ftTier5: '5-Star Fine Dining',
    ftTier4: '4-Star Hospitality',
    ftTier3: '3-Star Commercial',
    ftFinishes: 'Finishes & PVD Coating',
    ftColCompany: 'Company & Resources',
    ftCap: '60M Capacity & 123 Machines',
    ftInsights: 'Insights & Buyer Guides',
    ftCareers: 'Careers & Talent Pool',
    ftColSales: 'Direct Sales',
    ftLocations: 'Cikarang Plant & Jakarta Showroom',
  },
  id: {
    navHome: 'Beranda',
    navCatalog: 'Katalog',
    navManufacturing: 'Manufaktur',
    navInsights: 'Insights',
    navCareers: 'Karier',
    navLocations: 'Kontak',
    navContact: 'Hubungi Sales',
    heroTitle: 'Karier di PT Daelim Indonesia',
    heroSub: 'Sejak pabrik Cikarang berdiri pada tahun 1991, tim kami menjadi fondasi di balik kapasitas 60 juta pcs flatware per tahun—memadukan disiplin rekayasa, otomasi, dan kendali mutu tersertifikasi.',
    openingsHeading: 'Lowongan saat ini',
    statusLabel: 'Status Rekrutmen — Belum Ada Lowongan Terbuka',
    emptyTitle: 'Saat ini belum ada posisi lowongan yang dibuka.',
    emptyBody: 'Seluruh posisi di PT Daelim Indonesia (Plant Cikarang) saat ini telah terisi.',
    emptyBody2: 'Jika Anda ingin dipertimbangkan untuk peluang mendatang, tinggalkan data Anda di samping dan tim HR kami akan menghubungi saat posisi yang sesuai tersedia.',
    locKicker: 'Lokasi Kerja — Pabrik Manufaktur Cikarang',
    formTitle: 'Daftar ke Talent Pool',
    formSub: 'Tinggalkan kontak dan tautan CV Anda agar tim HR kami dapat menghubungi saat ada posisi yang sesuai.',
    lblName: 'Nama Lengkap',
    namePh: 'mis. Budi Santoso',
    lblEmail: 'Alamat Email',
    emailPh: 'nama@email.com',
    lblPhone: 'WhatsApp',
    lblRole: 'Posisi / Bidang yang Diminati',
    rolePh: 'mis. Produksi, QA/QC, Teknik, Admin, Sales...',
    lblLink: 'Tautan CV / LinkedIn (Opsional)',
    linkPh: 'linkedin.com/in/... atau tautan CV Google Drive',
    submitBtn: 'Kirim ke Talent Pool',
    prismTitle: 'Dibangun di atas presisi rekayasa sejak 1991.',
    prismSub: 'Jelajahi 35 koleksi flatware bella cuisine atau pelajari lebih lanjut pabrik otomasi 123 mesin kami di Cikarang.',
    prismBtn: 'Jelajahi Katalog Flatware',
    prismBtn2: 'Baca Panduan Teknis',
    ftTagline: 'Manufaktur flatware presisi untuk meja makan terbaik dunia.',
    ftColCatalog: 'Katalog',
    ftAllModels: 'Semua 35 Model Flatware',
    ftTier5: '5 Stars — Fine Dining',
    ftTier4: '4 Stars — Hospitality',
    ftTier3: '3 Stars — Komersial',
    ftFinishes: 'Finishing & PVD Coating',
    ftColCompany: 'Perusahaan & Pustaka',
    ftCap: 'Kapasitas 60 Juta & 123 Mesin',
    ftInsights: 'Insights & Panduan Teknis',
    ftCareers: 'Karier & Talent Pool',
    ftColSales: 'Kontak Sales',
    ftLocations: 'Plant Cikarang & Showroom Jakarta',
  },
};

let currentLang = 'en';

function applyLang(lang) {
  currentLang = I18N[lang] ? lang : 'en';
  try {
    localStorage.setItem('daelim_lang', currentLang);
  } catch {
    // Ignore storage errors
  }
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  const nameInput = document.getElementById('cName');
  const emailInput = document.getElementById('cEmail');
  const roleInput = document.getElementById('cRole');
  const linkInput = document.getElementById('cLink');
  if (nameInput && dict.namePh) nameInput.placeholder = dict.namePh;
  if (emailInput && dict.emailPh) emailInput.placeholder = dict.emailPh;
  if (roleInput && dict.rolePh) roleInput.placeholder = dict.rolePh;
  if (linkInput && dict.linkPh) linkInput.placeholder = dict.linkPh;
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === currentLang);
  });
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

try {
  const savedLang = localStorage.getItem('daelim_lang');
  if (savedLang && I18N[savedLang] && savedLang !== 'en') applyLang(savedLang);
} catch {
  // Ignore storage errors
}

const form = document.getElementById('talentPoolForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const name = fd.get('name');
  const email = fd.get('email');
  const phone = fd.get('phone');
  const role = fd.get('role');
  const cvLink = (fd.get('cvLink') || '').toString().trim() || '—';

  const subject = encodeURIComponent(`[Talent Pool] ${name} — ${role}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nWhatsApp: ${phone}\nPosition / Field of Interest: ${role}\nCV / LinkedIn: ${cvLink}\n`
  );
  const mailtoUrl = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
  window.location.href = mailtoUrl;

  const fb = document.getElementById('talentFeedback');
  fb.hidden = false;
  fb.innerHTML =
    currentLang === 'id'
      ? `Draft email ke <strong>${COMPANY.email}</strong> telah dibuka untuk profil Anda (${name} — ${role}). Jika aplikasi email tidak terbuka otomatis, <a href="${mailtoUrl}" style="color:#0a51bf;text-decoration:underline;">klik di sini untuk mengirim</a>.`
      : `Your email draft to <strong>${COMPANY.email}</strong> has been prepared (${name} — ${role}). If your email app did not open, <a href="${mailtoUrl}" style="color:#0a51bf;text-decoration:underline;">click here to send</a>.`;
  form.reset();
});
