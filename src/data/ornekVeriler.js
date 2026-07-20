// Uygulama ilk acildiginda localStorage bos olmasin diye birkac tane
// kendi kahve denemelerimden esinlenerek ornek veri yazdim.
// Not: localStorage'da hic kayit yoksa bunlar yukleniyor, App.jsx'e bak.

const ornekVeriler = [
  {
    id: 1,
    kokenAdi: "Etiyopya Kochere",
    dukkan: "Kadıköy'deki lokal kahveci",
    kavurmaTarihi: "2026-06-28",
    toplamGram: 250,
    kalanGram: 130,
    yontem: "V60",
    ogutum: "İnce",
    suSicakligi: 93,
    tatPuani: 7,
    notlar: "Ekşi kahve oldu, bir dahakine daha ince öğüt lazım. Su sıcaklığını da 1-2 derece düşürebilirim belki.",
    eklenmeTarihi: "2026-06-29T09:12:00.000Z",
  },
  {
    id: 2,
    kokenAdi: "Kolombiya Huila",
    dukkan: "Moda Kahvecisi",
    kavurmaTarihi: "2026-07-02",
    toplamGram: 200,
    kalanGram: 40,
    yontem: "French Press",
    ogutum: "Kaba",
    suSicakligi: 96,
    tatPuani: 9,
    notlar: "Bu ciddi iyiydi, karamel ve fındık notları çok belirgindi. Bu paketi tekrar alacağım kesin.",
    eklenmeTarihi: "2026-07-04T18:40:00.000Z",
  },
  {
    id: 3,
    kokenAdi: "Brezilya Cerrado",
    dukkan: "Migros - Yerli kavrulmuş",
    kavurmaTarihi: "2026-05-15",
    toplamGram: 500,
    kalanGram: 0,
    yontem: "Espresso",
    ogutum: "Çok İnce",
    suSicakligi: 91,
    tatPuani: 5,
    notlar: "Kanal açma sorunu yaşadım sürekli, öğütücüm bu inceliğe pek uygun değilmiş sanırım. Tadı da düz kaldı.",
    eklenmeTarihi: "2026-05-20T07:55:00.000Z",
  },
];

export default ornekVeriler;
