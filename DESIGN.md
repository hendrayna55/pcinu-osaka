---
version: alpha
name: "PCINU Osaka"
description: |
  Sistem desain halaman arahan (landing page) Pengurus Cabang Istimewa Nahdlatul Ulama (PCINU)
  Osaka yang terinspirasi dari sistem desain PCINU Jepang. Sistem ini memadukan estetika
  institusional modern yang berlandaskan kejelasan, kesederhanaan yang terarah, serta identitas
  khas Nahdlatul Ulama dengan warna utama hijau dan putih. Palet warna menggabungkan warna utama
  hijau dan putih dengan notasi warna resmi (Putih, Hijau, Emas, dan Cokelat) serta permukaan
  off-white yang lembut untuk membangun rasa kepercayaan, keanggunan, dan otoritas kelembagaan.
  Tipografi menggunakan sans-serif geometris (Plus Jakarta Sans) dengan pengaturan tracking dan
  bobot huruf yang cermat. Interaksi mengandalkan transformasi halus dan pergeseran warna tanpa
  bayangan berlebihan, memprioritaskan keterusterangan di atas ornamen.
source:
  url: "https://pcinujepang.org/"
  pagesAnalyzed: 1
  extractedAt: 2026-12-09
  tokensMeasured: true
colors:
  primary: "#FFFFFF"
  primary-green: "#006838"
  accent: "#14231B"
  on-primary: "#00471F"
  ink: "#FFFFFF"
  body: "#D5E8DA"
  muted: "#4F5C54"
  hairline: "#6B756E"
  accent-1: "#005C28"
  accent-2: "#007433"
  accent-gold: "#E4C05E"
  accent-brown: "#8B5E3C"
  neutral-1: "#F3F5F1"
colorNotation:
  putih:
    hex: "#FFFFFF"
    rgb: "255/255/255"
    cmyk: "00/00/00/00"
    role: "Warna utama (latar terang, teks pada latar hijau, tombol CTA utama)"
  hijau:
    hex: "#006838"
    rgb: "000/104/056"
    cmyk: "90/30/95/30"
    role: "Warna utama identitas NU (latar merek, tombol terisi, footer, dan elemen interaktif)"
  emas:
    hex: "#E4C05E"
    rgb: "228/192/094"
    cmyk: "00/13/70/12"
    role: "Warna aksen dekoratif (sorotan, lencana, aksen grafis)"
  cokelat:
    hex: "#8B5E3C"
    rgb: "139/094/060"
    cmyk: "35/60/80/35"
    role: "Warna aksen pendukung (elemen budaya, aksen sekunder)"
typography:
  display-xxl:
    fontFamily: "Plus Jakarta Sans Variable"
    fontSize: 144px
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: -6.48px
  display-xl:
    fontFamily: "Plus Jakarta Sans Variable"
    fontSize: 60px
    fontWeight: 750
    lineHeight: 1.02
    letterSpacing: -1.5px
  heading-md:
    fontFamily: "Plus Jakarta Sans Variable"
    fontSize: 34px
    fontWeight: 750
    lineHeight: 1.12
    letterSpacing: -0.68px
  heading-sm:
    fontFamily: "Plus Jakarta Sans Variable"
    fontSize: 24px
    fontWeight: 750
    lineHeight: 1.4
    letterSpacing: -0.36px
  heading-xs:
    fontFamily: "Plus Jakarta Sans Variable"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: -0.25px
  body-xl:
    fontFamily: "Plus Jakarta Sans Variable"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0px
  body-xl-strong:
    fontFamily: "Plus Jakarta Sans Variable"
    fontSize: 24px
    fontWeight: 750
    lineHeight: 1.6
    letterSpacing: -0.36px
  body-lg:
    fontFamily: "Plus Jakarta Sans Variable"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0px
  body-lg-tight:
    fontFamily: "Plus Jakarta Sans Variable"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0px
  body-lg-strong:
    fontFamily: "Plus Jakarta Sans Variable"
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans Variable"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  nav:
    fontFamily: "Plus Jakarta Sans Variable"
    fontSize: 17px
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: 0px
  button:
    fontFamily: "Plus Jakarta Sans Variable"
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: 0px
  caption:
    fontFamily: "Plus Jakarta Sans Variable"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0px
rounded:
  none: 0px
  full: 9999px
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 40px
  xxxl: 48px
  section: 64px
  band: 80px
borderWidths:
  thin: 1px
elevationStrategy: color-blocking
themes:
  derived: light   # tema lainnya adalah palet terukur dari situs referensi
  light:
    bg: "#FBFBFB"
    surface: "#F1F1F1"
    surfaceRaised: "#E9E9E9"
    text: "#111212"
    textMuted: "#737474"
    border: "#D8D8D8"
    accent: "#14231B"
    accentFg: "#FFFFFF"
    focusRing: "#14231B"
    elevation: shadow
  dark:
    bg: "#0F1011"
    surface: "#0F1010"
    surfaceRaised: "#222323"
    text: "#FFFFFF"
    textMuted: "#D5E8DA"
    border: "#6B756E"
    accent: "#417157"
    accentFg: "#FFFFFF"
    focusRing: "#14231B"
    elevation: "border+surface"
gradients:
  - context: section
    kind: linear
    value: "linear-gradient(rgba(10, 18, 14, 0), rgba(10, 18, 14, 0.8) 40%)"
components:
  button-filled:
    textColor: "{colors.ink}"
    border: "1px solid {colors.primary-green}"
    height: 45.1875px
    padding: "1px 16px 1px 16px"
    fontSize: 17px
    fontFamily: "Plus Jakarta Sans Variable"
    fontWeight: 600
    lineHeight: 1.6
    backgroundColor: "{colors.primary-green}"
  button-primary:
    typography: "{typography.button}"
    textColor: "{colors.on-primary}"
    height: 48px
    padding: "8px 32px 8px 32px"
    rounded: 999px
    backgroundColor: "{colors.primary}"
  button-filled-lg:
    textColor: "{colors.ink}"
    height: 51.1875px
    padding: "12px 16px 12px 16px"
    fontSize: 17px
    fontFamily: "Plus Jakarta Sans Variable"
    fontWeight: 600
    lineHeight: 1.6
    backgroundColor: "{colors.accent}"
  card:
    typography: "{typography.body-lg}"
    textColor: "{colors.accent}"
  card-sm:
    typography: "{typography.heading-xs}"
    textColor: "{colors.accent}"
  footer:
    typography: "{typography.body-lg}"
    textColor: "{colors.ink}"
    backgroundColor: "{colors.primary-green}"
  link-sm:
    typography: "{typography.body-lg}"
    textColor: "{colors.accent-1}"
states:
  other-focus:
    target: other
    state: focus
    outline: none
  button-disabled:
    target: button
    state: disabled
    borderColor: "rgba(0, 0, 0, 0)"
    textDecoration: none
  other-hover:
    target: other
    state: hover
    textDecoration: "underline 1px"
  other-focus-visible:
    target: other
    state: focus-visible
    outline: none
  link-hover:
    target: link
    state: hover
    textDecoration: "underline 2px"
  nav-hover:
    target: nav
    state: hover
    transform: "rotate(180deg)"
  button-active:
    target: button
    state: active
    transform: "scale(0.97)"
  badge-active:
    target: badge
    state: active
    transform: "scale(0.97)"
  card-hover:
    target: card
    state: hover
    transform: "scale(1.04)"
breakpoints:
  - width: 375
    containerWidth: 1920
    gridColumns: 0
    navLinksVisible: 4
    menuToggleVisible: false
    headingPx: 52
    bodyPx: 17
    sectionPaddingX: 19
  - width: 768
    containerWidth: 1920
    gridColumns: 0
    navLinksVisible: 4
    menuToggleVisible: false
    headingPx: 85
    bodyPx: 17
    sectionPaddingX: 31
  - width: 1024
    containerWidth: 1920
    gridColumns: 6
    navLinksVisible: 10
    menuToggleVisible: true
    headingPx: 108
    bodyPx: 17
    sectionPaddingX: 39
  - width: 1280
    containerWidth: 1920
    gridColumns: 6
    navLinksVisible: 10
    menuToggleVisible: true
    headingPx: 131
    bodyPx: 17
    sectionPaddingX: 40
  - width: 1440
    containerWidth: 1920
    gridColumns: 6
    navLinksVisible: 10
    menuToggleVisible: true
    headingPx: 144
    bodyPx: 17
    sectionPaddingX: 40
coverage:
  statesFound: 47
  gradientsFound: 1
  rolesUnassigned: 3
  archetypesUnnamed: 0
  archetypesDetected: 0
  responsiveMeasured: true
  stylesheetsBlocked: false
  semanticRampDeclared: false
---

# Sistem Desain Halaman Arahan (Landing Page) PCINU Osaka

> **Konteks Proyek:** Dokumen ini merupakan panduan sistem desain untuk halaman arahan (*landing page*) resmi **Pengurus Cabang Istimewa Nahdlatul Ulama (PCINU) Osaka**, dengan landasan sistem desain yang terinspirasi dari PCINU Jepang (`https://pcinujepang.org/`). Selayaknya identitas Nahdlatul Ulama (NU), warna utama yang digunakan adalah **Hijau dan Putih**, dilengkapi dengan notasi warna resmi (Putih, Hijau, Emas, dan Cokelat).

## 1. Tema Visual & Atmosfer

Sistem desain PCINU Osaka mengusung estetika institusional modern yang berlandaskan kejelasan dan kesederhanaan yang terarah. Palet warnanya berakar pada identitas Nahdlatul Ulama dan nuansa alam—hijau teduh dan putih bersih dengan permukaan *off-white* yang lembut—untuk menghadirkan rasa kepercayaan, keterbukaan, dan wibawa kelembagaan. Tipografinya menggunakan huruf sans-serif geometris (**Plus Jakarta Sans**) dengan pengaturan *tracking* (jarak antarhuruf) dan modulasi ketebalan yang presisi, memberikan kesan berkelas baik pada skala judul besar (*display*) maupun teks isi (*body*). Interaksi memanfaatkan transformasi halus dan pergeseran warna alih-alih bayangan (*drop shadow*) yang rumit; bahasa visual ini memprioritaskan keterusterangan daripada ornamen berlebihan. Sistem desain ini dirancang khusus untuk lembaga keagamaan, kebudayaan, dan pendidikan di Osaka yang menyeimbangkan keramahan dengan wibawa organisasi.

**Karakteristik Utama**
- Tipografi sans-serif geometris yang tegas dengan *negative tracking* khas pada ukuran *display*
- Palet utama **Hijau dan Putih** khas Nahdlatul Ulama dengan kontras tinggi demi aksesibilitas, diperkaya aksen Emas dan Cokelat
- Tombol berbentuk kapsul (*pill*) dan kartu bersudut tajam untuk estetika modern yang bersih
- Kedalaman minimal—tanpa *drop shadow*; teknik *color-blocking* menciptakan hierarki visual
- Ruang kosong (*whitespace*) yang lega dan sistem jarak berbasis ritme
- Interaksi berbasis transformasi (*scale*, *translate*, *rotate*) untuk umpan balik yang ringan

## 2. Palet Warna & Peran

### Notasi Warna Resmi (Identitas NU)

Sesuai pedoman notasi warna resmi, keempat warna berikut menjadi fondasi identitas visual PCINU Osaka, dengan **Putih** dan **Hijau** sebagai warna utama:

| Warna | Kode Hex | RGB | CMYK | Peran & Penggunaan |
|---|---|---|---|---|
| **Putih** *(Utama)* | `#FFFFFF` | `255 / 255 / 255` | `00 / 00 / 00 / 00` | Warna utama; latar belakang terang, teks di atas permukaan hijau, tombol CTA utama, dan judul primer |
| **Hijau** *(Utama)* | `#006838` | `000 / 104 / 056` | `90 / 30 / 95 / 30` | Warna utama identitas Nahdlatul Ulama; latar merek, *header/footer*, tombol terisi, dan elemen interaktif utama |
| **Kuning Emas** *(Aksen)* | `#E4C05E` | `228 / 192 / 094` | `00 / 13 / 70 / 12` | Warna aksen dekoratif; sorotan (*highlight*), lencana (*badge*), garis aksen, dan penanda khusus |
| **Cokelat** *(Aksen)* | `#8B5E3C` | `139 / 094 / 060` | `35 / 60 / 80 / 35` | Warna aksen pendukung; elemen bernuansa bumi/budaya, detail ornamen, dan aksen sekunder |

### Warna Utama & Merek (Primary & Brand)
- **Putih / Primary** (`#FFFFFF`, RGB `255/255/255`, CMYK `00/00/00/00`): Isian CTA utama, aksen merek, status aktif, judul utama, serta warna teks inti di atas permukaan merek berwarna hijau
- **Hijau NU / Primary Green** (`#006838`, RGB `000/104/056`, CMYK `90/30/95/30`): Warna hijau utama khas Nahdlatul Ulama; digunakan sebagai identitas utama merek, isian tombol terisi, latar *footer*, dan blok warna utama
- **Brand Accent** (`#14231B`): Warna arang hijau gelap yang dalam; digunakan mendampingi warna utama untuk memperkuat identitas merek, kedalaman kontras, dan elemen dekoratif

### Warna Aksen (Dekoratif & Pendukung)
- **Aksen Emas** (`#E4C05E`, RGB `228/192/094`, CMYK `00/13/70/12`): Warna aksen emas dari notasi warna resmi untuk sorotan visual, ikon, atau elemen penanda penting
- **Aksen Cokelat** (`#8B5E3C`, RGB `139/094/060`, CMYK `35/60/80/35`): Warna aksen cokelat dari notasi warna resmi untuk elemen pendukung bernuansa hangat dan kultural
- **Aksen Dekoratif Hijau 1** (`#005C28`): Variasi hijau gelap dekoratif (dari referensi PCINU Jepang), digunakan untuk tautan dekoratif dan variasi blok warna
- **Aksen Dekoratif Hijau 2** (`#007433`): Variasi hijau terang dekoratif (dari referensi PCINU Jepang), digunakan untuk status *hover* atau aksen hijau sekunder

### Interaktif & CTA
- **Interactive Primary** (`#006838` / variasi `#007433`): Isian tombol interaktif, status tautan, dan permukaan yang dapat diklik

### Skala Netral
- **Body** (`#D5E8DA`): Warna teks isi pada latar gelap/hijau; netral bernuansa hijau pucat untuk keterbacaan teks utama
- **On Primary** (`#00471F`): Warna label dan teks di atas permukaan putih (`#FFFFFF`); menjamin rasio kontras tinggi di atas tombol/latar utama (dapat pula menggunakan `#006838` yang memiliki rasio kontras ~6,9:1 di atas putih)
- **Muted** (`#4F5C54`): Teks keterangan (*caption*), teks sekunder, dan konten yang tidak ditonjolkan
- **Hairline** (`#6B756E`): Garis tepi 1px, pemisah (*divider*), dan garis tipis (*hairline rules*)

### Permukaan & Netral (Surface & Neutral)
- **Neutral Light** (`#F3F5F1`): Permukaan netral terang; latar belakang mendekati putih (*off-white*)

## 3. Aturan Tipografi

### Keluarga Font (Font Family)
**Utama:** Plus Jakarta Sans Variable (bobot: 400, 500, 600, 700, 750, 800)
**Cadangan (*Fallback*):** `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`

### Hierarki

| Peran | Font | Ukuran | Bobot | Tinggi Baris (*Line Height*) | Jarak Huruf (*Letter Spacing*) | Catatan |
|---|---|---|---|---|---|---|
| Display XXL | Plus Jakarta Sans Variable | 144px | 800 | 0.92 (133px) | -6.48px | Judul utama *hero*; skala maksimum |
| Display XL | Plus Jakarta Sans Variable | 60px | 750 | 1.02 (61px) | -1.5px | Judul bagian utama (*major section*) |
| Heading MD | Plus Jakarta Sans Variable | 34px | 750 | 1.12 (38px) | -0.68px | Judul halaman utama |
| Heading SM | Plus Jakarta Sans Variable | 24px | 750 | 1.4 (34px) | -0.36px | Judul sub-bagian |
| Body XL Strong | Plus Jakarta Sans Variable | 24px | 750 | 1.6 (38px) | -0.36px | Teks isi yang ditonjolkan |
| Body XL | Plus Jakarta Sans Variable | 24px | 400 | 1.4 (34px) | 0px | Teks isi besar, konten unggulan |
| Heading XS | Plus Jakarta Sans Variable | 17px | 600 | 1.35 (23px) | -0.25px | Judul tingkat tersier |
| Nav | Plus Jakarta Sans Variable | 17px | 500 | 1.6 (27px) | 0px | Tautan navigasi |
| Button | Plus Jakarta Sans Variable | 17px | 700 | 1.25 (21px) | 0px | Label tombol |
| Body LG Strong | Plus Jakarta Sans Variable | 17px | 700 | 1.3 (22px) | 0px | Teks isi tebal, penekanan |
| Body LG | Plus Jakarta Sans Variable | 17px | 400 | 1.6 (27px) | 0px | Teks isi utama, tautan |
| Body LG Tight | Plus Jakarta Sans Variable | 17px | 400 | 1.55 (26px) | 0px | Teks isi padat |
| Body MD | Plus Jakarta Sans Variable | 14px | 400 | 1.5 (21px) | 0px | Teks pelengkap, cadangan teks isi |
| Caption | Plus Jakarta Sans Variable | 14px | 400 | 1.6 (22px) | 0px | Keterangan gambar, metadata |

### Prinsip Tipografi
- *Negative tracking* (jarak huruf lebih rapat daripada bawaan) mendefinisikan skala *display*, mengekspresikan ketegasan dan kesan modern
- Progresi bobot huruf dirancang teratur: 400 (*regular*), 500 (navigasi), 600–750 (judul), 800 (*hero*)
- *Line-height* menyempit saat ukuran huruf membesar (0.92–1.02 pada *display*), dan melebar pada teks isi (1.5–1.6) demi keterbacaan
- *Letter-spacing* tetap 0 pada teks isi dan navigasi untuk menjaga keterbacaan; *negative tracking* hanya mempertegas skala besar

## 4. Gaya Komponen

### Tombol (Buttons)

**Tombol Utama (Primary Button)**
- Latar belakang: `#FFFFFF`
- Warna teks: `{colors.on-primary}` (`#00471F`) atau `{colors.primary-green}` (`#006838`)
- Font: `{typography.button}` (17px, 700, *line-height* 1.25)
- Padding: `8px 32px`
- Radius sudut (*border radius*): `{rounded.full}` (9999px)
- Garis tepi (*border*): tidak ada (*none*)
- Tinggi: 48px
- Bayangan (*box shadow*): tidak ada (*none*)
- Hover: warna bergeser menyesuaikan status interaktif; transformasi diterapkan
- Active: warna `{colors.on-primary}` dengan `transform: scale(0.97)`
- Focus-visible: garis luar (*outline*) diterapkan sesuai standar sistem

**Tombol Terisi (Filled Button)**
- Latar belakang: `{colors.primary-green}` (`#006838`) *(referensi varian: `#007433`)*
- Warna teks: `#FFFFFF`
- Font: `{typography.button}` (17px, 600, *line-height* 1.42)
- Padding: `1px 16px`
- Radius sudut: `0px 999px 999px 0px` (*pill* asimetris)
- Garis tepi: `1px solid #006838`
- Tinggi: 45px
- Bayangan: tidak ada (*none*)
- Hover: warna `#FFFFFF`, dapat bergeser ke `#007433`
- Active: `transform: scale(0.97)`

**Tombol Terisi Besar (Filled Large Button)**
- Latar belakang: `{colors.accent}` (`#14231B`)
- Warna teks: `#FFFFFF`
- Font: `{typography.button}` (17px, 600, *line-height* 1.42)
- Padding: `12px 16px`
- Radius sudut: `{rounded.none}` (0px)
- Garis tepi: tidak ada (*none*)
- Tinggi: 51px
- Bayangan: tidak ada (*none*)

### Kartu & Wadah (Cards & Containers)

**Kartu Standar (Card Default)**
- Latar belakang: transparan
- Warna teks: `{colors.accent}` (`#14231B`)
- Garis tepi: tidak ada (*none*)
- Radius sudut: `{rounded.none}` (0px)
- Padding: 0
- Font: `{typography.body-lg}` (17px, 400, *line-height* 1.6)
- Hover: `transform: scale(1.04)`
- Focus-visible: `outline: 3px solid` warna fokus; radius sudut `{rounded.sm}` (tersirat)

**Kartu Kecil (Card Small)**
- Latar belakang: transparan
- Warna teks: `{colors.accent}` (`#14231B`)
- Font: `{typography.heading-xs}` (17px, 600, *line-height* 1.35)
- Garis tepi: tidak ada (*none*)
- Radius sudut: `{rounded.none}` (0px)
- Padding: 0

### Navigasi

**Tautan Navigasi (Nav Links)**
- Font: `{typography.nav}` (17px, 500, *line-height* 1.6)
- Warna teks: `{colors.primary}` (`#FFFFFF`) *(pada latar hijau/gelap)*
- Garis tepi: tidak ada (*none*)
- Latar belakang: transparan
- Hover: warna bergeser dengan `transform: rotate(180deg)` *(pada ikon penanda)*
- Status garis bawah: garis bawah solid 2px saat *hover*

### Input & Formulir

**Kolom Pencarian (Search Input)**
- Latar belakang: `{colors.primary}` (`#FFFFFF`)
- Warna teks: `{colors.accent}` (`#14231B`)
- Font: `{typography.body-lg}` (17px, 400)
- Padding: disesuaikan dari tata letak
- Garis tepi: tidak terlihat (*none visible*)
- Radius sudut: disesuaikan dari pengukuran
- Focus-visible: `outline: {focus-width} solid {color-focus}`

### Tautan (Links)

**Tautan Standar (Link Default)**
- Warna teks: `{colors.primary}` (`#FFFFFF`)
- Font: `{typography.body-lg}` (17px, 400, *line-height* 1.6)
- Latar belakang: transparan
- Dekorasi teks: tidak ada (*none*) secara bawaan
- Hover: warna bergeser; `text-decoration: underline 2px`; `transform: translate(4px)`
- Active: warna bergeser saat ditekan

**Tautan Kecil (Link Small — varian dekoratif)**
- Warna teks: `{colors.accent-1}` (`#005C28`)
- Font: `{typography.body-lg}` (17px, 400)
- Hover: warna bergeser dan garis bawah diterapkan

### Footer

**Wadah Footer (Footer Container)**
- Latar belakang: `{colors.primary-green}` (`#006838`) *(referensi varian: `#007433`)*
- Warna teks: `{colors.primary}` (`#FFFFFF`)
- Font: `{typography.body-lg}` (17px, 400, *line-height* 1.6)
- Padding: 0
- Garis tepi: tidak ada (*none*)
- Radius sudut: `{rounded.none}` (0px)

## 5. Prinsip Tata Letak

### Sistem Jarak (Spacing System)

Satuan dasar (*base unit*): `{spacing.xs}` (8px)

Skala lengkap:
- `{spacing.xxs}`: 4px — penyesuaian mikro, jarak rapat
- `{spacing.xs}`: 8px — celah minimal, *padding* sejajar (*inline*)
- `{spacing.sm}`: 12px — jarak komponen kecil
- `{spacing.md}`: 16px — *padding* dan *margin* standar komponen
- `{spacing.lg}`: 24px — jarak internal antar-elemen dalam satu bagian
- `{spacing.xl}`: 32px — blok konten utama
- `{spacing.xxl}`: 40px — pemisah antar-bagian
- `{spacing.xxxl}`: 48px — jeda visual besar
- `{spacing.section}`: 64px — ritme vertikal bagian (*section*)
- `{spacing.band}`: 80px — pemisah antar-pita (*band-to-band*); ruang bernapas visual maksimum

### Grid & Wadah (Grid & Container)

- **Lebar Konten Maksimum:** 1920px (terukur di semua *breakpoint*)
- **Strategi Kolom:** Grid 6 kolom pada desktop (1024px ke atas); konten menyusun ulang menjadi 1 kolom pada perangkat seluler (375–768px)
- **Padding Bagian (Section Padding):**
  - 375px: 19px horizontal
  - 768px: 31px horizontal
  - 1024px+: 39–40px horizontal
- **Bagian Hero (Hero Section):** Gambar latar penuh (*full-bleed*) dengan lapisan gradien; tipografi ditumpangkan di atasnya dengan perlindungan keterbacaan teks

### Filosofi Ruang Kosong (Whitespace Philosophy)

Ruang kosong bersifat fungsional dan berirama. Sistem ini menerapkan celah yang lega antar-bagian (`{spacing.band}`, `{spacing.section}`) untuk memberikan jeda visual dan hierarki yang jelas. *Padding* komponen menggunakan `{spacing.md}` (16px) sebagai standar, dan diperluas ke `{spacing.lg}` (24px) serta `{spacing.xl}` (32px) untuk penekanan. Ritme vertikal dijaga melalui rasio *line-height* yang konsisten dan keselarasan *baseline*.

### Skala Radius Sudut (Border Radius Scale)

- `{rounded.none}`: 0px — kartu, gambar, wadah besar; sudut tajam yang modern
- `{rounded.full}`: 9999px — tombol dan lencana kapsul (*pill*); membulat penuh agar terasa ramah

**Radius khusus per komponen:**
- Tombol (utama): `{rounded.full}` (9999px)
- Tombol terisi (asimetris): `0px 999px 999px 0px` (hanya sisi kanan)
- Tombol terisi besar: `{rounded.none}` (0px)
- Kartu: `{rounded.none}` (0px)
- Gambar: `{rounded.none}` (0px)

### Ketebalan Garis Tepi (Border Widths)

- **Tipis (*Thin*):** 1px — garis tepi tombol, garis pemisah tipis (*hairline dividers*); ketebalan garis utama

## 6. Kedalaman & Elevasi

| Tingkat | Perlakuan | Penggunaan |
|---|---|---|
| Datar (*Flat*) | Tanpa bayangan; hanya *color-blocking* | Kartu, bagian halaman, teks isi |
| Angkat Interaktif (*Interactive Lift*) | `transform: scale(1.04)` | *Hover* pada kartu; penekanan dekoratif |
| Umpan Balik Tekan (*Press Feedback*) | `transform: scale(0.97)` | Status aktif tombol; respons taktil |

**Filosofi Bayangan:**
Sistem ini menggunakan teknik ***color-blocking*** alih-alih bayangan untuk menciptakan kedalaman. Seluruh permukaan dirender datar tanpa *drop shadow* (`box-shadow: none`). Elevasi lahir semata-mata dari kontras warna latar—permukaan putih utama (`#FFFFFF`) tampak "terangkat" di atas latar hijau NU (`#006838`) atau aksen gelap (`#14231B`), dan begitu pula sebaliknya. Interaktivitas ditunjukkan melalui transformasi (*scale*, *translate*, *rotate*), bukan melalui bayangan.

**Lapisan Gradien (kedalaman dekoratif):**
- Bagian Hero: `linear-gradient(rgba(10, 18, 14, 0), rgba(10, 18, 14, 0.8) 40%)` — menggelapkan gambar dari transparan di atas menjadi pekat 80% di bawah pada rentang 40% jarak, menjaga keterbacaan teks putih di atas foto

## 7. Yang Harus Dilakukan & Yang Harus Dihindari

### Lakukan (Do)
- Gunakan `{rounded.full}` pada seluruh tombol CTA utama untuk menandai aksi primer
- Gunakan **Putih (`#FFFFFF`)** dan **Hijau NU (`#006838`)** sebagai kombinasi warna dominan di seluruh halaman arahan
- Tumpuk blok warna untuk menciptakan kedalaman alih-alih bayangan; padukan permukaan terang dan gelap/hijau untuk kontras
- Gunakan **Kuning Emas (`#E4C05E`)** dan **Cokelat (`#8B5E3C`)** secara terukur sebagai aksen dekoratif dan elemen pendukung identitas
- Terapkan *negative tracking* (`-1.5px` hingga `-6.48px`) pada tipografi *display* demi dampak visual yang kuat
- Gunakan interaksi berbasis transformasi (*scale*, *translate*) untuk umpan balik modern yang ringan
- Pertahankan *padding* `{spacing.md}` (16px) secara konsisten pada komponen; perluas ke `{spacing.lg}` atau `{spacing.xl}` untuk penekanan
- Susun konten menjadi satu kolom pada perangkat seluler; ubah menjadi grid 6 kolom pada lebar layar 1024px ke atas
- Terapkan dekorasi garis bawah (`text-decoration: underline`) dengan ketebalan 2px saat *hover* pada tautan demi kejelasan
- Gunakan `{colors.accent}` (`#14231B`) sebagai jangkar merek sekunder untuk kedalaman dan stabilitas visual

### Hindari (Don't)
- Jangan menambahkan *drop shadow* atau efek *blur*; sistem ini datar dan berbasis blok warna
- Jangan menggunakan sudut membulat (*rounded corners*) pada permukaan kartu atau gambar; pertahankan ketajaman sudut (`0px`)
- Jangan mengurangi *padding* horizontal bagian di bawah 19px pada tampilan seluler
- Jangan menerapkan *letter-spacing* negatif pada teks isi (*body*) maupun navigasi; *negative tracking* hanya untuk ukuran *display*
- Jangan mencampur font serif dan sans-serif; Plus Jakarta Sans adalah satu-satunya jenis huruf yang digunakan
- Jangan menciptakan palet warna status semantik sendiri (*error*, *success*, *warning*) tanpa ekstensi yang disepakati
- Jangan menumpuk elemen interaktif tanpa petunjuk visual (*affordance*) yang jelas; pastikan tombol dapat dibedakan dari tautan biasa
- Jangan hanya mengubah warna saat *hover*; padukan selalu dengan transformasi *scale* atau *translate*

## 8. Perilaku Responsif

### Breakpoint

| Lebar Viewport | Maks. Konten | Kolom Grid | Tombol Menu Nav | Judul Display | Font Isi | Padding X Bagian |
|---|---|---|---|---|---|---|
| 375px | 1920px | 1 | Tersembunyi | 52px (`{typography.heading-sm}` diskalakan) | 17px | 19px |
| 768px | 1920px | 1 | Tersembunyi | 85px (`{typography.heading-md}` diskalakan) | 17px | 31px |
| 1024px | 1920px | 6 | Terlihat | 108px (antara `{typography.display-xl}` dan `{typography.display-xxl}`) | 17px | 39px |
| 1280px | 1920px | 6 | Terlihat | 131px (`{typography.display-xxl}` diskalakan) | 17px | 40px |
| 1440px | 1920px | 6 | Terlihat | 144px (`{typography.display-xxl}`) | 17px | 40px |

**Logika Transisi:**
- **Seluler (375–768px):** Tata letak satu kolom; skala judul diperkecil; navigasi tetap dapat diakses melalui bilah atas
- **Tablet (768–1024px):** Mulai menyesuaikan menuju tata letak grid; skala judul meningkat
- **Desktop (1024px+):** Grid 6 kolom penuh aktif; ukuran judul dan *padding* bagian maksimal; menu navigasi tampil penuh

### Target Sentuh (Touch Targets)

Ukuran target sentuh minimum adalah **48px** (setara tinggi tombol utama) dan berlaku untuk seluruh elemen interaktif (tombol, tautan, item navigasi). Pada perangkat seluler, pastikan jarak antar-target sentuh minimal `{spacing.md}` (16px) untuk mencegah sentuhan tidak disengaja.

### Strategi Penyesuaian (Collapsing Strategy)

- **Skala Tipografi:** Judul *display* membesar secara linear dari 52px (viewport 375px) hingga 144px (viewport 1440px); teks isi tetap konstan di 17px
- **Perubahan Grid (*Grid Reflow*):** Konten berpindah dari 1 kolom (seluler) ke 6 kolom (1024px+) tanpa *breakpoint* perantara tambahan
- **Padding Bagian:** *Padding* horizontal meningkat bertahap dari 19px → 31px → 39px–40px seiring melebarnya viewport, menjaga margin aman
- **Navigasi:** Terlihat di semua ukuran layar; tata letak tidak terlipat penuh dalam data ekstraksi, namun keberadaan tombol menu (*menu toggle*) pada 1024px+ mengindikasikan pola *sidebar* atau menu perluasan opsional

## 9. Panduan Prompt Agen

### Referensi Warna Cepat
- **Putih Utama (CTA Primer & Latar Terang):** Putih (`{colors.primary}`, `#FFFFFF` | RGB `255/255/255` | CMYK `00/00/00/00`)
- **Hijau Utama NU (Identitas, Latar Merek & Footer):** Hijau NU (`{colors.primary-green}`, `#006838` | RGB `000/104/056` | CMYK `90/30/95/30`)
- **Aksen Emas Resmi (Sorotan & Dekorasi):** Kuning Emas (`{colors.accent-gold}`, `#E4C05E` | RGB `228/192/094` | CMYK `00/13/70/12`)
- **Aksen Cokelat Resmi (Elemen Kultural & Sekunder):** Cokelat (`{colors.accent-brown}`, `#8B5E3C` | RGB `139/094/060` | CMYK `35/60/80/35`)
- **Aksen Merek Gelap:** Arang Hijau Tua (`{colors.accent}`, `#14231B`)
- **Teks Isi (di atas hijau/gelap):** Hijau Pucat (`{colors.body}`, `#D5E8DA`)
- **Teks Sekunder:** Hijau-Abu Redup (`{colors.muted}`, `#4F5C54`)
- **Label di atas Putih:** Hijau Hutan Gelap (`{colors.on-primary}`, `#00471F`) atau Hijau NU (`#006838`)
- **Garis Tepi & Pembatas:** Abu-abu Garis Tipis (`{colors.hairline}`, `#6B756E`)
- **Netral Terang:** Putih Gading (`{colors.neutral-1}`, `#F3F5F1`)

### Panduan Iterasi

1. **Fondasi Tipografi:** Seluruh teks menggunakan Plus Jakarta Sans Variable (tanpa cadangan serif). Skala *display* (60–144px) memakai *negative letter-spacing* (-1.5px hingga -6.48px); teks isi dan navigasi tetap 0px. *Line-height* menyempit di atas 24px dan melebar di bawahnya.

2. **Color Blocking, Bukan Bayangan:** Semua permukaan datar (`box-shadow: none`). Kedalaman dibentuk dari kontras warna latar antara Putih (`#FFFFFF`), Hijau NU (`#006838`), dan Arang Hijau (`#14231B`). Bagian *hero* memakai lapisan `linear-gradient` (`rgba(10, 18, 14, 0) → rgba(10, 18, 14, 0.8)`) untuk menjaga keterbacaan.

3. **Bentuk Tombol:** Tombol utama membulat penuh (`border-radius: 9999px`); tombol terisi bersudut tajam (`0px`) atau membulat asimetris (`0px 999px 999px 0px`). Jangan mencampur radius berbeda pada varian tombol yang sama.

4. **Ritme Jarak (*Spacing*):** Satuan dasar adalah 8px. Gunakan `{spacing.md}` (16px) sebagai *padding* komponen standar; perluas ke `{spacing.lg}` (24px), `{spacing.xl}` (32px), atau `{spacing.section}` (64px) untuk pemisah bagian. Pertahankan *padding* horizontal 19–40px sesuai ukuran viewport.

5. **Umpan Balik Interaksi:** Status *hover* menggabungkan pergeseran warna + transformasi (`scale(1.04)`, `translate(4px)`, atau `rotate(180deg)`). Status aktif memakai `scale(0.97)`. Jangan pernah hanya mengubah warna saat *hover* tanpa transformasi.

6. **Grid Responsif:** Seluler dan tablet = 1 kolom. Desktop (1024px+) = grid 6 kolom. Ukuran judul bergerak dari 52px → 144px; teks isi tetap 17px. *Padding* bagian meningkat dari 19px → 40px.

7. **Hierarki Warna NU Osaka:** Jadikan **Putih (`#FFFFFF`)** dan **Hijau NU (`#006838`)** sebagai warna utama di seluruh *landing page*. Gunakan **Emas (`#E4C05E`)** dan **Cokelat (`#8B5E3C`)** sebagai aksen pendukung sesuai notasi warna resmi, serta `#005C28` / `#007433` hanya bila membutuhkan gradasi hijau tambahan dari referensi PCINU Jepang.

## 10. Kesenjangan yang Diketahui (Known Gaps)

- **Belum ada warna status semantik:** Situs referensi (`pcinujepang.org`) tidak menampilkan status *error*, *success*, *warning*, atau *info* pada *markup*-nya. Jika halaman arahan PCINU Osaka memerlukan pesan status formulir atau notifikasi, warna status perlu ditambahkan sebagai ekstensi terpisah.
- **Integrasi notasi warna resmi ke dalam token referensi:** Notasi warna resmi NU (Putih `#FFFFFF`, Hijau `#006838`, Emas `#E4C05E`, dan Cokelat `#8B5E3C`) telah ditambahkan ke dalam sistem ini untuk PCINU Osaka. Sementara itu, warna hijau referensi hasil ekstraksi awal dari PCINU Jepang (`#005C28` dan `#007433`) tetap dipertahankan sebagai variasi hijau dekoratif apabila diperlukan.
- **Status interaksi terdokumentasi sebagian:** Ekstraksi awal mencatat status *hover*, *active*, *focus*, dan *focus-visible* pada elemen tertentu (tombol, tautan, input, kartu, lencana, navigasi, dan lainnya). Namun, status *disabled*, *loading*, *error*, dan *success* belum terukur pada halaman referensi.
- **Hanya satu halaman referensi yang dianalisis:** Data dasar diekstraksi hanya dari halaman beranda (`https://pcinujepang.org/`). Halaman internal (Tentang Kami, Berita, Artikel, Lembaga & Banom, MWCINU) serta status pengiriman formulir belum dianalisis dan mungkin membutuhkan pola komponen tambahan untuk PCINU Osaka.
- **Bayangan dan elevasi:** Sistem ini mengandalkan *color-blocking* tanpa bayangan. Jika desain mendatang membutuhkan bayangan berlapis atau efek kabur (*blur*), pola tersebut belum tersedia dalam dokumen ini.
- **Mode gelap/terang (*Dark/light mode*):** Hanya satu tema produksi utama yang terukur dari situs referensi. Palet mode gelap (*dark mode*) alternatif belum didefinisikan secara penuh untuk komponen spesifik NU Osaka.
- **Durasi dan kurva animasi:** Durasi transisi dan kurva *easing* (`ease-in-out`, `cubic-bezier`, dll.) tidak terekstrak dari sumber. Dokumen ini mencatat jenis transformasi (*scale*, *translate*, *rotate*), sedangkan kecepatan animasinya perlu ditentukan saat implementasi CSS.
- **Token aksesibilitas:** Rasio kontras minimum, tingkat WCAG, dan palet ramah buta warna belum diuji secara menyeluruh pada seluruh kombinasi aksen (terutama kombinasi teks di atas Kuning Emas `#E4C05E` atau Cokelat `#8B5E3C`). Meskipun demikian, kombinasi utama **Putih (`#FFFFFF`)** dan **Hijau NU (`#006838`)** memiliki rasio kontras yang kuat (~6,9:1).
