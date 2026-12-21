# SDLC Phase 2 — UI/UX Benchmark & Blueprint: `daelim.co.id` (Rencana 2027)

**Entitas:** PT Daelim Indonesia  
**Alamat Plant:** Jl. Jababeka Raya No.6, RW.8 (Kawasan Industri Jababeka Blok E No. 6–8), Wangunharja, Cikarang Utara, Bekasi 17530  
**Telepon:** `+62 21-893-4518`  
**Web Afiliasi Komersial (`daelim.id`):** PT Daelim Dobidos Indonesia — BSD Headquarter (Capital Cove Business Loft Unit 29 & 30) & Jakarta Showroom (Harvia Place, Jl. Panglima Polim No. 86) · `0811-2223-3001` · `cs@daelim.id`  
**Arsitektur Target:** Zero-Dependency Node.js / Static (`public/`) siap deploy ke **Vercel** & **Cloudflare Pages**

---

## 1. Benchmark & Perbandingan Langsung: `flatiron.com` vs `axongarside.com` vs `daelim.id`

Hasil inspeksi langsung HTML/CSS ketiga website referensi serta penggabungannya ke prototype **`daelim.co.id`**:

| Dimensi | **Flatiron Health (`flatiron.com`)** | **Axon Garside (`axongarside.com`)** | **Web Induk `daelim.id` (PT Daelim Dobidos)** | **Implementasi Gabungan di `daelim.co.id`** |
|---|---|---|---|---|
| **Arsitektur & Keamanan** | HubSpot React Islands + Tailwind v4 | HubSpot CMS Custom | WordPress + Elementor + WooCommerce *(temuan audit: terdapat injeksi spam link `slot gacor` di footer & bloat banyak CSS/plugin)* | **Plain Node.js + Static Bundle (`public/`) di Vercel/Cloudflare** — bebas celah plugin WordPress, waktu muat sangat cepat |
| **Identitas Visual & Tipografi** | Floating transparent nav, Diagonal Prism SVG Hero, font variabel condensed tipis `.offbook`, tombol `.btn-white` dengan efek *diagonal skew sweep*, kanvas Deep Navy (`#0E115E`), 3 kartu editorial putih, footer putih bersih | `Inter Tight` + kanvas putih/ice (`#FFFFFF` / `#F6F7F9`), Cobalt (`#4355E8`) & Navy (`#02003F`), ritme section terang yang sangat jelas | Katalog banner penuh produk komersial (*CRYSTAL, PURE+, SMART SEAT, SANITARY, FITTINGS, BELLA CUISINE, FLATWARE 3–5★*) | **Visual Backbone Flatiron Health** (Hero Prism, `.offbook` H1, `#0E115E` Deep Navy + 3 White Cards, Pure White Footer) berpadu dengan **section putih/ice terang Axon Garside** untuk ritme baca yang lega |
| **Navigasi** | Header transparan minimal (`max-w: 1600px`) | **Slide-out Full Mega-Menu** berbasis kebutuhan B2B & sektor | Mega-menu ritel 25+ submenu + search + WhatsApp widget | **Floating Header + Slide-out Mega-Menu** 2 kolom: *Manufacturing & OEM (`daelim.co.id`)* dan *Commercial & Sanitary (`daelim.id`)* |
| **Fitur Konversi B2B** | 3 tombol audiens di hero + CTA penutup + dialog kontak | 1. **Client Logo Marquee**<br/>2. **Accordion Problem-Solution** (*"Where do you need to make progress?"*)<br/>3. **Vertical Tabbed Sector Showcase**<br/>4. **"Useful before we speak"** (Resource & Pricing Guide) | `E-Catalogue`, `Warranty`, klasifikasi `3 Stars / 4 Stars / 5 Stars Flatware`, merek `bella cuisine`, tombol `WhatsApp us` | **Semua fitur B2B Axon Garside + data riil 2026**: Marquee 52 mitra, Accordion 6 tantangan buyer OEM, Vertical Sector Tabs (OEM, 5★ Hospitality, Retail 3★–5★, *bella cuisine*, Bridge `daelim.id`), serta **Interactive OEM Production & Lead-Time Estimator** |
| **Bukti Teknis & Kepatuhan** | Ledger 2.000+ publikasi dengan garis horizontal bersih | Statistik 3-kolom & studi kasus klien | Fokus katalog produk & showroom domestik | **Ledger Kapasitas 60 Juta pcs/tahun** + **Drawer 123 Mesin (14 Proses)** + **Dialog ISO 9001:2015 (`SIS111061Q021`) & SNI 8753:2020 (`PRO-6226040028` · `bella cuisine`)** |

---

## 2. Rekomendasi Penting untuk Direksi (Temuan Audit `daelim.id`)
1. **Diferensiasi Domain yang Sehat:** `daelim.co.id` difokuskan sebagai **Corporate, Cikarang Flatware Manufacturing Plant & Global B2B/OEM Export Hub**, sedangkan `daelim.id` tetap melayani **Retail, Sanitary/Dobidos, Warranty & Showroom BSD/Jakarta** — terhubung melalui Mega-Menu, Hero CTA ke-3, Sector Tab ke-5, dan Footer Bridge.
2. **Keunggulan Keamanan Arsitektur Baru:** Saat inspeksi HTML publik `daelim.id` (berbasis WordPress/Elementor), terdeteksi tautan spam tersisip di area footer (`slot gacor`). Membangun `daelim.co.id` dengan arsitektur modern **Node.js / Static di Vercel atau Cloudflare Pages** menutup celah injeksi plugin CMS sekaligus meningkatkan skor performa & kepercayaan buyer ekspor (USA/Eropa/Asia).

---

## 3. Data Faktual Resmi Company Profile 2026 yang Terpasang
- **Kapasitas Gabungan:** `5.000.000 pcs/bulan` (`60.000.000 pcs/tahun`) — S/F `4.028.000/bln` (utilisasi `21,10%`), Knife `972.000/bln` (utilisasi `20,50%`).
- **Status Mesin:** `123 unit` melintasi 14 tahap proses (`51 Automatic/Robotic` + `72 Manual`).
- **Finishing & Coating:** 4 Finishes (*Mirror, Brushed, Antique, Sand Blasted*), **PVD Coating** (`308.000–330.000 pcs/bln`: *Gold, Rose Gold, Black, Champagne*), dan **Powder Coating + PVD Combo**.
- **Sertifikasi:** ISO 9001:2015 (`SIS111061Q021`, berlaku s.d. `04 Jun 2027`) & SNI 8753:2020 (`PRO-6226040028`, merek `bella cuisine`, berlaku `02 Apr 2026 – 01 Apr 2031`, 8 item baja tahan karat `Bj TK D 430/420/304`).
- **Portofolio Mitra:** 26 Global Partners (*Villeroy & Boch, Fortessa, Amefa, Picard & Wielpütz, Steelite, Oneida, Lenox, Crate&Barrel, dll.*) + 26 Top-Tier Indonesia Partners (*Grand Hyatt, St. Regis Jakarta, Raffles, Marriott, Banyan Tree, Informa, MR.D.I.Y., AZKO, Solaria, dll.*).
