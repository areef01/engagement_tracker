// Wedding preparation timeline: one checklist merged from five planning lists people shared
// (monthly checklists, iPhone notes, an emcee's checklist). Duplicates are merged into one task.
// months: [from, to] = how many months BEFORE the majlis this phase runs (0.25 ≈ a week, negative = after).
// Each phase runs until the next one starts, so every day before the majlis belongs to a phase.
// Dates are worked out from the majlis date saved on the Kahwin page (Sheet Settings), so nothing private is here.
// Ticks are saved in the same Google Sheet as the Kahwin page, in their own tabs (Timeline Kategori / Items / Settings).
const t = (id, name, note) => ({ id, name, note });
window.CHECKLIST = {
  id: 'kahwin-timeline',
  list: 'Timeline',
  mode: 'timeline',
  passFrom: 'kahwin',
  inherit: true,          // names & majlis date come from the Kahwin (Pihak Perempuan) page
  title: 'Timeline Kahwin',
  tagline: 'Satu-satu, step by step. Bismillah ♡',
  budget: 0,
  sheetUrl: 'https://script.google.com/macros/s/AKfycbyIxlL6rSkHk9g7jgnQqpc0ob-KlfIohpgsLtVrK-x9g4HlrRjksbjghDGN0d4XEW1kiQ/exec',
  source: 'Disatukan dari 5 checklist persiapan kahwin yang orang kongsi.',
  categories: [
    {
      id: 'p12', emoji: '🗓️', name: '12–9 bulan · Mula rancang', months: [12, 9],
      tip: 'Tetapkan asas dulu: tarikh, bajet, lokasi, tetamu. Lepas tu book vendor yang cepat penuh.',
      items: [
        t('p12-tarikh', 'Confirm tarikh nikah & majlis', 'Berapa majlis? Nikah & sanding hari sama atau asing?'),
        t('p12-bajet', 'Tetapkan bajet keseluruhan'),
        t('p12-lokasi', 'Survey & book dewan / lokasi'),
        t('p12-tetamu', 'Anggaran jumlah tetamu & draf senarai tetamu'),
        t('p12-tema', 'Pilih tema & warna majlis', 'Moodboard kalau perlu'),
        t('p12-simpan', 'Mula menyimpan untuk kahwin'),
        t('p12-photo', 'Survey & book photographer / videographer'),
        t('p12-mua', 'Survey & book MUA'),
        t('p12-katering', 'Survey & book katering'),
        t('p12-vendor', 'Survey vendor: busana, pelamin, deko, bunga tangan'),
        t('p12-planner', 'Wedding planner / coordinator (jika perlu)'),
        t('p12-team', 'Pilih pengapit, bridesmaids, groomsmen, emcee'),
        t('p12-tracker', 'Mula track bayaran vendor', 'Guna page Kahwin ni ♡')
      ]
    },
    {
      id: 'p9', emoji: '💍', name: '9–6 bulan · Butiran & persiapan', months: [9, 6],
      tip: 'Kursus kahwin & cincin. Mula fikir hantaran dan design kad.',
      items: [
        t('p9-kursus', 'Daftar & hadir kursus kahwin (dua-dua)'),
        t('p9-tema', 'Finalise tema majlis'),
        t('p9-hantaran', 'Rancang hantaran (jumlah dulang & isi)', 'Cth. cincin, sejadah, Al-Quran, perfume, body care, kasut, jam tangan'),
        t('p9-cincin', 'Survey & beli cincin nikah'),
        t('p9-kad', 'Pilih design kad jemputan / e-kad'),
        t('p9-henna', 'Survey design henna'),
        t('p9-bridesmaid', 'Rancang baju bridesmaids & warna tema keluarga'),
        t('p9-kek', 'Tempah kek kahwin'),
        t('p9-hotel', 'Lock homestay / hotel untuk keluarga & pengantin (jika perlu)'),
        t('p9-playlist', 'Mula senarai lagu / playlist'),
        t('p9-deadline', 'Semak tarikh akhir bayaran vendor')
      ]
    },
    {
      id: 'p6', emoji: '👗', name: '6–4 bulan · Busana & lock vendor', months: [6, 4],
      tip: 'Semua vendor patut dah locked. Busana mula ditempah & fitting.',
      items: [
        t('p6-busana', 'Finalise baju nikah & sanding (tempah / sewa)'),
        t('p6-fitting', 'Fitting pertama busana'),
        t('p6-pelamin', 'Finalise konsep pelamin + deko'),
        t('p6-lock', 'Lock semua vendor (busana, pelamin, deko, katering)'),
        t('p6-family', 'Confirm baju keluarga'),
        t('p6-doorgift', 'Survey & order door gift / goodies'),
        t('p6-emcee', 'Tempah emcee, PA system, photobooth'),
        t('p6-tasting', 'Food tasting'),
        t('p6-prewed', 'Pre-wedding photo / video shoot (jika nak)'),
        t('p6-barang', 'Mula beli barang hantaran'),
        t('p6-vip', 'Finalise senarai tetamu & VIP'),
        t('p6-cetak', 'Tempah kad jemputan, banner, signage'),
        t('p6-wording', 'Sediakan ayat kad jemputan'),
        t('p6-seating', 'Rancang susunan tempat duduk'),
        t('p6-bridal', 'Tempah bridal hair / tudung stylist & trial')
      ]
    },
    {
      id: 'p4', emoji: '📜', name: '4–2 bulan · Dokumen & urusan nikah', months: [4, 2],
      tip: 'SPPIM: hantar dalam tempoh 90 hari sebelum tarikh nikah. Semak prosedur negeri masing-masing.',
      items: [
        t('p4-syarat', 'Semak syarat permohonan nikah (ikut negeri)'),
        t('p4-hiv', 'Saringan HIV di Klinik Kesihatan', 'Semak berapa lama keputusan sah'),
        t('p4-dokumen', 'Kumpul dokumen nikah', 'Rujuk kategori Dokumen nikah'),
        t('p4-wali', 'Atur wali & 2 saksi'),
        t('p4-sppim', 'Isi borang nikah online (SPPIM)', 'Boleh simpan sebagai draf. Hantar dalam 90 hari sebelum nikah'),
        t('p4-imam', 'Cop borang di Imam kariah'),
        t('p4-hantar', 'Hantar borang ke pejabat agama'),
        t('p4-surat', 'Ambil surat kebenaran nikah (lelaki)'),
        t('p4-jurunikah', 'Tempah jurunikah / tok kadi'),
        t('p4-mahar', 'Sediakan mas kahwin'),
        t('p4-fitting2', 'Fitting kedua & update dari bridal designer'),
        t('p4-hennaartist', 'Book henna artist'),
        t('p4-honeymoon', 'Rancang & book honeymoon / cuti'),
        t('p4-delegate', 'Agih tugas: bridesmaids, pengapit, wakil keluarga'),
        t('p4-transport', 'Atur pengangkutan (pengantin, keluarga, VIP)'),
        t('p4-hujan', 'Pelan hujan / backup plan'),
        t('p4-bajet', 'Review semula bajet keseluruhan')
      ]
    },
    {
      id: 'dok', emoji: '🗂️', name: 'Dokumen nikah (senarai semak)', months: [4, 2],
      tip: 'Kebanyakan perlu asal + 2 salinan. Senarai sebenar ikut negeri: semak dengan pejabat agama.',
      items: [
        t('dok-borang', 'Borang permohonan berkahwin', 'Asal + 2 salinan'),
        t('dok-ic', 'IC pemohon & IC pasangan', '2 salinan setiap satu'),
        t('dok-lahir', 'Sijil lahir pemohon', 'Asal + 2 salinan'),
        t('dok-hiv', 'Borang ujian HIV KKM + pemakluman keputusan', 'Asal + 2 salinan'),
        t('dok-kursus', 'Sijil kursus kahwin', 'Asal + 2 salinan'),
        t('dok-gambar', 'Gambar (latar ikut negeri)', 'Lelaki bersongkok, perempuan bertudung'),
        t('dok-icwali', 'IC wali (pihak perempuan)', '2 salinan'),
        t('dok-nikahibubapa', 'Sijil nikah / cerai ibu bapa (pihak perempuan)', 'Asal + 2 salinan'),
        t('dok-tertib', 'Borang susunan tertib wali & pengesahan tandatangan wali'),
        t('dok-wakalah', 'Surat wakalah wali (jika wali wakilkan)'),
        t('dok-kematian', 'Sijil kematian wali (jika berkenaan)'),
        t('dok-majikan', 'Kebenaran majikan (polis / tentera sahaja)'),
        t('dok-salinan', 'Buat salinan tambahan semua dokumen')
      ]
    },
    {
      id: 'p2', emoji: '💌', name: '2 bulan · Almost there!', months: [2, 1],
      tip: 'Jemputan keluar, jumlah tetamu dikunci, aturcara siap.',
      items: [
        t('p2-jemput', 'Hantar jemputan / save the date / RSVP'),
        t('p2-kira', 'Finalise jumlah tetamu & kuantiti katering'),
        t('p2-doorgift', 'Semak akhir door gift (jumlah, label, packaging)'),
        t('p2-aturcara', 'Finalise aturcara nikah & resepsi'),
        t('p2-skrip', 'Sediakan skrip emcee & flow majlis'),
        t('p2-slideshow', 'Slideshow / video untuk resepsi (jika perlu)'),
        t('p2-lagu', 'Senarai lagu untuk team AV'),
        t('p2-hotel', 'Book homestay / hotel & bayar depo'),
        t('p2-adat', 'Rancang adat: berinai, berbedak, dll.'),
        t('p2-rombongan', 'Tentukan rombongan & pembawa dulang'),
        t('p2-doa', 'Sediakan doa & khutbah nikah'),
        t('p2-acara', 'Rancang acara tambahan', 'Batal air sembahyang, sarung cincin, potong kek'),
        t('p2-gubah', 'Gubah / susun barang hantaran'),
        t('p2-fitting', 'Fitting akhir busana')
      ]
    },
    {
      id: 'p1', emoji: '✅', name: 'Sebulan · Final checking', months: [1, 0.25],
      tip: 'Bayar penuh, brief semua orang, sediakan barang hari H.',
      items: [
        t('p1-bayar', 'Bayar penuh vendor', 'Semak tarikh akhir dalam page Kahwin'),
        t('p1-konsep', 'Bincang konsep gambar & video dengan photographer'),
        t('p1-brief', 'Briefing pengapit, bridesmaids, groomsmen'),
        t('p1-kadi', 'Confirm kehadiran tok kadi'),
        t('p1-vendor', 'Follow up semua vendor & confirm masa sampai'),
        t('p1-sampul', 'Sediakan sampul duit (bayaran, tips, saguhati)'),
        t('p1-tugas', 'Confirm tugas keluarga & bridesmaids'),
        t('p1-dokumen', 'Double check dokumen nikah'),
        t('p1-seating', 'Finalise susunan tempat duduk'),
        t('p1-nombor', 'Senarai nombor telefon penting (vendor, keluarga)'),
        t('p1-kit', 'Emergency kit', 'Pin, jarum, tisu, touch-up mekap, ubat, slippers'),
        t('p1-bride', 'Barang pengantin perempuan', 'Inner, socks, tudung + scarf + pin, bunga tangan + kipas, crown, veil, kasut'),
        t('p1-groom', 'Barang pengantin lelaki', 'Socks, butang baju, songkok, sampin, kasut, jam tangan'),
        t('p1-spa', 'Spa, urut, manicure, facial (jika nak)')
      ]
    },
    {
      id: 'p0', emoji: '🌿', name: 'Seminggu · Tarik nafas', months: [0.25, 0],
      tip: 'Kumpul, packing, dan REHAT.',
      items: [
        t('p0-baju', 'Ambil baju nikah & sanding'),
        t('p0-hantaran', 'Ambil / siapkan hantaran'),
        t('p0-confirm', 'Confirm akhir jumlah tetamu & semua vendor'),
        t('p0-pack', 'Packing barang peribadi'),
        t('p0-venue', 'Sediakan barang untuk dibawa ke venue'),
        t('p0-rehat', 'Cukup rehat'),
        t('p0-family', 'Luang masa dengan keluarga')
      ]
    },
    {
      id: 'hari', emoji: '💒', name: 'Hari H', months: [0, 0],
      tip: 'Hari kita ♡',
      items: [
        t('h-sarapan', 'Jangan skip breakfast'),
        t('h-tenang', 'Tenang & nikmati setiap momen')
      ]
    },
    {
      id: 'lepas', emoji: '🤍', name: 'Lepas majlis', months: [0, -0.25],
      tip: 'Settle baki bayaran & ucap terima kasih.',
      items: [
        t('l-bayar', 'Bayaran akhir vendor (cth. baki 20% dewan, 7 hari lepas majlis)'),
        t('l-terima', 'Ucap terima kasih kepada keluarga, kawan & vendor'),
        t('l-gambar', 'Kumpul gambar & video dari photographer')
      ]
    }
  ]
};
