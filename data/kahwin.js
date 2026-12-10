// Wedding (kahwin) checklist: a general starting list for a Malay wedding, akad nikah + resepsi.
// This is the STARTING list. Edit it in the page (add / edit / remove categories and items).
// Once a Google Sheet is connected, the Sheet holds the live data.
// No ref prices here (not from a real post yet): fill Harga as you get quotes.
window.CHECKLIST = {
  id: 'kahwin',
  title: 'Kahwin · Pihak Perempuan',
  // Names, majlis date & theme are private: they live in the Google Sheet (Settings tab) and only show after unlocking.
  tagline: 'Dengan nama Allah, kami mulakan hidup baru bersama.',
  budget: 15000,
  // Use a NEW Google Sheet for kahwin (not the tunang one), same apps-script/Code.gs. Leave '' to keep data in this browser only.
  // Setup: see GOOGLE_SHEET_SETUP.md ("Kahwin page" section)
  sheetUrl: 'https://script.google.com/macros/s/AKfycbyIxlL6rSkHk9g7jgnQqpc0ob-KlfIohpgsLtVrK-x9g4HlrRjksbjghDGN0d4XEW1kiQ/exec',
  source: 'Starting list: checklist biasa majlis kahwin Melayu. Ubah ikut kita.',
  pax: { guests: 300, perHead: 12 },
  categories: [
    {
      id: 'nikah', emoji: '📜', name: 'Akad Nikah & Dokumen',
      tip: 'Mula awal: kursus kahwin, ujian HIV, borang permohonan nikah ikut negeri.',
      items: [
        { id: 'n-kursus', name: 'Kursus pra-perkahwinan (dua-dua)' },
        { id: 'n-hiv', name: 'Ujian saringan HIV', ref: 0 },
        { id: 'n-borang', name: 'Hantar borang permohonan nikah' },
        { id: 'n-jurunikah', name: 'Tempah jurunikah / tarikh di pejabat agama', ref: 0 },
        { id: 'n-mahar', name: 'Mas kahwin', ref: 0 },
        { id: 'n-saksi', name: 'Confirm wali & 2 saksi' }
      ]
    },
    {
      id: 'hantaran', emoji: '🎁', name: 'Hantaran & Wang',
      tip: 'Bincang wang hantaran dengan keluarga dulu, baru dulang.',
      items: [
        { id: 'w-hantaran', name: 'Wang hantaran', ref: 0 },
        { id: 'w-dulang', name: 'Dulang hantaran (gubahan)', ref: 0 },
        { id: 'w-cincin', name: 'Cincin nikah', ref: 0 }
      ]
    },
    {
      id: 'venue', emoji: '🏡', name: 'Tempat & Pelamin',
      tip: 'Dewan atau rumah? Tempah awal, tarikh cuti sekolah cepat penuh.',
      items: [
        { id: 'v-dewan', name: 'Dewan / kanopi', ref: 0 },
        { id: 'v-pelamin', name: 'Pelamin & deco', ref: 0 },
        { id: 'v-meja', name: 'Meja makan beradab', ref: 0 },
        { id: 'v-pa', name: 'PA system / DJ', ref: 0 }
      ]
    },
    {
      id: 'makanan', emoji: '🍛', name: 'Makanan',
      tip: 'Katering ikut kepala. Jangan lupa air & pencuci mulut.',
      items: [
        { id: 'k-tempah', name: 'Tempah katering', pax: true },
        { id: 'k-test', name: 'Food tasting' },
        { id: 'k-guest', name: 'Final guest list' }
      ]
    },
    {
      id: 'outfit', emoji: '👗', name: 'Baju & Mekap',
      tip: 'Baju nikah + baju sanding. Fitting 1 bulan sebelum.',
      items: [
        { id: 'o-nikah', name: 'Baju nikah (sedondon)', ref: 0 },
        { id: 'o-sanding', name: 'Baju sanding', ref: 0 },
        { id: 'o-mua', name: 'Mak andam / MUA', ref: 0 },
        { id: 'o-kasut', name: 'Kasut & aksesori', ref: 0 }
      ]
    },
    {
      id: 'media', emoji: '📸', name: 'Photo & Video',
      tip: 'Tengok portfolio penuh, bukan highlight je.',
      items: [
        { id: 'p-photo', name: 'Photographer', ref: 0 },
        { id: 'p-video', name: 'Videographer', ref: 0 }
      ]
    },
    {
      id: 'tetamu', emoji: '💌', name: 'Kad & Cenderahati',
      tip: 'E-kad pun ok. Hantar 4-6 minggu sebelum.',
      items: [
        { id: 't-kad', name: 'Kad jemputan / e-kad', ref: 0 },
        { id: 't-door', name: 'Door gift / bunga telur', ref: 0 },
        { id: 't-guestbook', name: 'Guest book', ref: 0 }
      ]
    }
  ]
};
