// Kahwin, pihak lelaki (husband side): majlis sambut menantu + what the groom's side brings.
// The akad nikah lives on the Pihak Perempuan page (kahwin.html).
// STARTING list: edit it in the page. Saved in the same Google Sheet as the Kahwin page, in its own tabs
// (Lelaki Kategori / Lelaki Items / Lelaki Settings), and unlocked with the same passcode.
// Names, majlis date & theme are private: set them with ✎ after unlocking (stored in the Sheet only).
window.CHECKLIST = {
  id: 'kahwin-lelaki',
  list: 'Lelaki',
  passFrom: 'kahwin',
  title: 'Kahwin · Pihak Lelaki',
  tagline: 'Sambut menantu dengan penuh syukur ♡',
  budget: 15000,
  sheetUrl: 'https://script.google.com/macros/s/AKfycbyIxlL6rSkHk9g7jgnQqpc0ob-KlfIohpgsLtVrK-x9g4HlrRjksbjghDGN0d4XEW1kiQ/exec',
  source: 'Starting list: majlis sambut menantu (pihak lelaki). Ubah ikut kita.',
  pax: { guests: 300, perHead: 12 },
  categories: [
    {
      id: 'l-hantaran', emoji: '🎁', name: 'Hantaran & Rombongan',
      tip: 'Barang yang pihak lelaki bawa ke majlis pihak perempuan.',
      items: [
        { id: 'lh-wang', name: 'Wang hantaran', ref: 0 },
        { id: 'lh-dulang', name: 'Dulang hantaran (isi & gubahan)', ref: 0 },
        { id: 'lh-cincin', name: 'Cincin nikah', ref: 0 },
        { id: 'lh-rombongan', name: 'Senarai rombongan & pembawa dulang' },
        { id: 'lh-transport', name: 'Kenderaan rombongan', ref: 0 }
      ]
    },
    {
      id: 'l-venue', emoji: '🏡', name: 'Tempat & Pelamin',
      tip: 'Dewan atau rumah? Tempah awal, tarikh cuti sekolah cepat penuh.',
      items: [
        { id: 'lv-dewan', name: 'Dewan / kanopi', ref: 0 },
        { id: 'lv-pelamin', name: 'Pelamin & deko', ref: 0 },
        { id: 'lv-meja', name: 'Meja makan beradab', ref: 0 },
        { id: 'lv-pa', name: 'PA system / DJ', ref: 0 }
      ]
    },
    {
      id: 'l-makanan', emoji: '🍛', name: 'Makanan',
      tip: 'Katering ikut kepala. Jangan lupa air & pencuci mulut.',
      items: [
        { id: 'lk-tempah', name: 'Tempah katering', pax: true },
        { id: 'lk-test', name: 'Food tasting' },
        { id: 'lk-guest', name: 'Final guest list pihak lelaki' }
      ]
    },
    {
      id: 'l-outfit', emoji: '👔', name: 'Baju & Mekap',
      tip: 'Baju sanding sambut menantu + baju keluarga.',
      items: [
        { id: 'lo-sanding', name: 'Baju sanding (sedondon)', ref: 0 },
        { id: 'lo-mua', name: 'Mak andam / MUA', ref: 0 },
        { id: 'lo-family', name: 'Baju keluarga pihak lelaki', ref: 0 }
      ]
    },
    {
      id: 'l-media', emoji: '📸', name: 'Photo & Video',
      tip: 'Tengok portfolio penuh, bukan highlight je.',
      items: [
        { id: 'lp-photo', name: 'Photographer', ref: 0 },
        { id: 'lp-video', name: 'Videographer', ref: 0 }
      ]
    },
    {
      id: 'l-tetamu', emoji: '💌', name: 'Kad & Cenderahati',
      tip: 'E-kad pun ok. Hantar 4-6 minggu sebelum.',
      items: [
        { id: 'lt-kad', name: 'Kad jemputan / e-kad', ref: 0 },
        { id: 'lt-door', name: 'Door gift / bunga telur', ref: 0 },
        { id: 'lt-emcee', name: 'Emcee', ref: 0 }
      ]
    }
  ]
};
