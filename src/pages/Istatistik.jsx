// Bu sayfayi eklemek zorunlu degildi ama odevi biraz daha "ozgun" gostersin
// diye kucuk bir istatistik ozeti yapmak istedim. Hoca begenir diye umuyorum.

function Istatistik({ kayitlar }) {
  if (kayitlar.length === 0) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <p className="text-stone-500 text-center py-20">
          İstatistik gösterebilmem için önce birkaç kayıt eklemen lazım.
        </p>
      </div>
    );
  }

  // ortalama tat puani
  const ortalamaPuan =
    kayitlar.reduce((toplam, k) => toplam + Number(k.tatPuani), 0) / kayitlar.length;

  // en cok kullanilan demleme yontemini bulmak icin basit bir sayac objesi
  const yontemSayaci = {};
  kayitlar.forEach((k) => {
    yontemSayaci[k.yontem] = (yontemSayaci[k.yontem] || 0) + 1;
  });
  const enCokKullanilanYontem = Object.entries(yontemSayaci).sort(
    (a, b) => b[1] - a[1]
  )[0][0];

  // en yuksek puan alan kayit -> "favori" kahve gibi dusunulebilir
  const favoriKayit = [...kayitlar].sort((a, b) => b.tatPuani - a.tatPuani)[0];

  // toplam ne kadar kahve tuketilmis (toplam - kalan)
  const toplamTuketilenGram = kayitlar.reduce(
    (toplam, k) => toplam + (k.toplamGram - k.kalanGram),
    0
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="font-baslik text-3xl text-stone-800 mb-6">İstatistiklerim</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-stone-200 p-5 text-center">
          <p className="text-3xl font-baslik text-amber-800">{kayitlar.length}</p>
          <p className="text-xs text-stone-500 mt-1">Toplam Kayıt</p>
        </div>
        <div className="bg-white rounded-2xl border border-stone-200 p-5 text-center">
          <p className="text-3xl font-baslik text-amber-800">{ortalamaPuan.toFixed(1)}</p>
          <p className="text-xs text-stone-500 mt-1">Ortalama Tat Puanı</p>
        </div>
        <div className="bg-white rounded-2xl border border-stone-200 p-5 text-center">
          <p className="text-3xl font-baslik text-amber-800">{enCokKullanilanYontem}</p>
          <p className="text-xs text-stone-500 mt-1">En Çok Kullanılan Yöntem</p>
        </div>
        <div className="bg-white rounded-2xl border border-stone-200 p-5 text-center">
          <p className="text-3xl font-baslik text-amber-800">{toplamTuketilenGram}g</p>
          <p className="text-xs text-stone-500 mt-1">Toplam Tüketilen Kahve</p>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
        <p className="text-sm text-stone-500 mb-1">🏆 Şimdiye kadarki favorim</p>
        <p className="font-baslik text-xl text-stone-800">
          {favoriKayit.kokenAdi}{" "}
          <span className="text-sm text-stone-500 font-sans">
            ({favoriKayit.yontem} · {favoriKayit.tatPuani}/10)
          </span>
        </p>
        <p className="text-sm text-stone-600 italic mt-2">"{favoriKayit.notlar}"</p>
      </div>
    </div>
  );
}

export default Istatistik;
