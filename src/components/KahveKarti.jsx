import { useState } from "react";

// Tek bir kahve kaydini kart olarak gosteren bilesen.
// Duzenleme modu icin kendi icinde bir state tutuyor, ayri bir component
// yapmadim cunku is basit oldugu icin tasimak bence daha karisik olurdu.
function KahveKarti({ kayit, onSil, onGuncelle }) {
  const [duzenlemeModu, setDuzenlemeModu] = useState(false);

  // duzenleme formundaki gecici degerler icin ayri state
  const [kalanGram, setKalanGram] = useState(kayit.kalanGram);
  const [tatPuani, setTatPuani] = useState(kayit.tatPuani);
  const [notlar, setNotlar] = useState(kayit.notlar);

  // paket bitmis mi diye kontrol, 0 ise "tukendi" etiketi basiyoruz
  const paketBittiMi = kayit.kalanGram <= 0;

  function kaydetVeKapat() {
    // Hoca buradaki ID eşleşmesine dikkat ediyordu, o yüzden App.jsx'te
    // filter/map kullanarak güncelliyoruz, burada sadece güncel objeyi yolluyoruz
    onGuncelle(kayit.id, {
      ...kayit,
      kalanGram: Number(kalanGram),
      tatPuani: Number(tatPuani),
      notlar,
    });
    setDuzenlemeModu(false);
  }

  return (
    <div className="kart-animasyon bg-white rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col gap-3">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-baslik text-lg text-stone-800">{kayit.kokenAdi}</h3>
          <p className="text-xs text-stone-400">{kayit.dukkan}</p>
        </div>
        <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded-full whitespace-nowrap">
          {kayit.yontem}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm text-stone-600">
        <p>🌡️ Su: {kayit.suSicakligi}°C</p>
        <p>⚙️ Öğütüm: {kayit.ogutum}</p>
        <p>📅 Kavurma: {kayit.kavurmaTarihi}</p>
        <p>
          ⭐ Puan:{" "}
          <span className="font-semibold text-amber-700">{kayit.tatPuani}/10</span>
        </p>
      </div>

      {/* gramaj gostergesi, kalan/toplam orani icin basit bir progress bar */}
      <div>
        <div className="flex justify-between text-xs text-stone-500 mb-1">
          <span>Kalan çekirdek</span>
          <span className={paketBittiMi ? "text-red-500 font-semibold" : ""}>
            {kayit.kalanGram}g / {kayit.toplamGram}g {paketBittiMi && "(bitti)"}
          </span>
        </div>
        <div className="w-full bg-stone-100 rounded-full h-2">
          <div
            className="bg-amber-700 h-2 rounded-full"
            style={{
              width: `${Math.min(100, (kayit.kalanGram / kayit.toplamGram) * 100)}%`,
            }}
          ></div>
        </div>
      </div>

      <p className="text-sm text-stone-600 italic border-l-2 border-amber-200 pl-2">
        "{kayit.notlar}"
      </p>

      {/* duzenleme modu acikken kucuk bir form gosteriyoruz */}
      {duzenlemeModu ? (
        <div className="bg-amber-50 rounded-xl p-3 flex flex-col gap-2 text-sm">
          <label className="flex flex-col gap-1">
            Kalan gramaj
            <input
              type="number"
              min="0"
              value={kalanGram}
              onChange={(e) => setKalanGram(e.target.value)}
              className="border border-stone-300 rounded-lg px-2 py-1"
            />
          </label>
          <label className="flex flex-col gap-1">
            Tat puanı (1-10)
            <input
              type="number"
              min="1"
              max="10"
              value={tatPuani}
              onChange={(e) => setTatPuani(e.target.value)}
              className="border border-stone-300 rounded-lg px-2 py-1"
            />
          </label>
          <label className="flex flex-col gap-1">
            Not
            <textarea
              value={notlar}
              onChange={(e) => setNotlar(e.target.value)}
              className="border border-stone-300 rounded-lg px-2 py-1"
              rows={2}
            />
          </label>
          <div className="flex gap-2 mt-1">
            <button
              onClick={kaydetVeKapat}
              className="bg-amber-800 text-white text-xs px-3 py-1.5 rounded-lg hover:bg-amber-900"
            >
              Kaydet
            </button>
            <button
              onClick={() => setDuzenlemeModu(false)}
              className="bg-stone-200 text-stone-700 text-xs px-3 py-1.5 rounded-lg hover:bg-stone-300"
            >
              Vazgeç
            </button>
          </div>
        </div>
      ) : (
        <div className="flex gap-2 mt-1">
          <button
            onClick={() => setDuzenlemeModu(true)}
            className="text-xs px-3 py-1.5 rounded-lg border border-amber-300 text-amber-800 hover:bg-amber-50"
          >
            Düzenle
          </button>
          <button
            onClick={() => onSil(kayit.id)}
            className="text-xs px-3 py-1.5 rounded-lg border border-red-200 text-red-500 hover:bg-red-50"
          >
            Sil
          </button>
        </div>
      )}
    </div>
  );
}

export default KahveKarti;
