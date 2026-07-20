import { useState } from "react";

// demleme yontemleri icin sabit bir liste tuttum, select box'ta kullaniyorum
const YONTEMLER = ["V60", "French Press", "Espresso", "Chemex", "Moka Pot", "Aeropress"];
const OGUTUM_SECENEKLERI = ["Çok İnce", "İnce", "Orta", "Kaba", "Çok Kaba"];

function KahveEkleFormu({ onEkle }) {
  // her input icin tek tek state acmak yerine tek bir obje kullandim,
  // boylece handleChange fonksiyonu hepsi icin ortak calisiyor
  const [form, setForm] = useState({
    kokenAdi: "",
    dukkan: "",
    kavurmaTarihi: "",
    toplamGram: "",
    yontem: YONTEMLER[0],
    ogutum: OGUTUM_SECENEKLERI[2],
    suSicakligi: "",
    tatPuani: "",
    notlar: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((onceki) => ({ ...onceki, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // bos gecilmesin diye basit bir kontrol, cok abartmadim
    if (!form.kokenAdi || !form.toplamGram) {
      alert("Çekirdek adı ve gramaj boş geçilemez ya :)");
      return;
    }

    const yeniKayit = {
      id: Date.now(), // basit ama iş görüyor, çakışma ihtimali neredeyse yok
      ...form,
      toplamGram: Number(form.toplamGram),
      kalanGram: Number(form.toplamGram), // yeni pakette kalan = toplam olarak basliyor
      suSicakligi: Number(form.suSicakligi) || 0,
      tatPuani: Number(form.tatPuani) || 0,
      eklenmeTarihi: new Date().toISOString(),
    };

    onEkle(yeniKayit);

    // formu temizle
    setForm({
      kokenAdi: "",
      dukkan: "",
      kavurmaTarihi: "",
      toplamGram: "",
      yontem: YONTEMLER[0],
      ogutum: OGUTUM_SECENEKLERI[2],
      suSicakligi: "",
      tatPuani: "",
      notlar: "",
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 flex flex-col gap-4 max-w-xl mx-auto"
    >
      <h2 className="font-baslik text-2xl text-stone-800">Yeni Kayıt Ekle</h2>

      <div className="grid grid-cols-2 gap-3">
        <label className="flex flex-col gap-1 text-sm text-stone-600 col-span-2">
          Çekirdek / Köken Adı
          <input
            type="text"
            name="kokenAdi"
            value={form.kokenAdi}
            onChange={handleChange}
            placeholder="ör. Etiyopya Kochere"
            className="border border-stone-300 rounded-lg px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-stone-600 col-span-2">
          Nereden alındı
          <input
            type="text"
            name="dukkan"
            value={form.dukkan}
            onChange={handleChange}
            placeholder="ör. Kadıköy'deki lokal kahveci"
            className="border border-stone-300 rounded-lg px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-stone-600">
          Kavurma Tarihi
          <input
            type="date"
            name="kavurmaTarihi"
            value={form.kavurmaTarihi}
            onChange={handleChange}
            className="border border-stone-300 rounded-lg px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-stone-600">
          Toplam Gramaj (g)
          <input
            type="number"
            name="toplamGram"
            value={form.toplamGram}
            onChange={handleChange}
            placeholder="250"
            className="border border-stone-300 rounded-lg px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-stone-600">
          Demleme Yöntemi
          <select
            name="yontem"
            value={form.yontem}
            onChange={handleChange}
            className="border border-stone-300 rounded-lg px-3 py-2 bg-white"
          >
            {YONTEMLER.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm text-stone-600">
          Öğütüm Derecesi
          <select
            name="ogutum"
            value={form.ogutum}
            onChange={handleChange}
            className="border border-stone-300 rounded-lg px-3 py-2 bg-white"
          >
            {OGUTUM_SECENEKLERI.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm text-stone-600">
          Su Sıcaklığı (°C)
          <input
            type="number"
            name="suSicakligi"
            value={form.suSicakligi}
            onChange={handleChange}
            placeholder="93"
            className="border border-stone-300 rounded-lg px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-stone-600">
          Tat Puanı (1-10)
          <input
            type="number"
            min="1"
            max="10"
            name="tatPuani"
            value={form.tatPuani}
            onChange={handleChange}
            placeholder="7"
            className="border border-stone-300 rounded-lg px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-stone-600 col-span-2">
          Tadım Notu
          <textarea
            name="notlar"
            value={form.notlar}
            onChange={handleChange}
            placeholder="ör. Ekşi kahve oldu, bir dahakine daha ince öğüt lazım."
            rows={3}
            className="border border-stone-300 rounded-lg px-3 py-2"
          />
        </label>
      </div>

      <button
        type="submit"
        className="bg-amber-800 text-white rounded-xl py-2.5 font-medium hover:bg-amber-900 transition-colors"
      >
        Defterime Ekle
      </button>
    </form>
  );
}

export default KahveEkleFormu;
