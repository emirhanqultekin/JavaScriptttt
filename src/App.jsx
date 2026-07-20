import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Anasayfa from "./pages/Anasayfa";
import YeniKayit from "./pages/YeniKayit";
import Istatistik from "./pages/Istatistik";
import ornekVeriler from "./data/ornekVeriler";

const DEPOLAMA_ANAHTARI = "brewlogKayitlari"; // localStorage key'i, tek yerden yonetmek icin sabit yaptim

function App() {
  // sayfa ilk acildiginda localStorage'a bakiyoruz, yoksa ornek verileri kullaniyoruz
  const [kayitlar, setKayitlar] = useState(() => {
    const kaydedilenVeri = localStorage.getItem(DEPOLAMA_ANAHTARI);
    if (kaydedilenVeri) {
      // JSON.parse patlarsa diye try/catch koydum, boyle bir hata olursa
      // en azindan sayfa beyaz ekran vermesin
      try {
        return JSON.parse(kaydedilenVeri);
      } catch (hata) {
        console.error("localStorage okunurken bir sorun oldu:", hata);
        return ornekVeriler;
      }
    }
    return ornekVeriler;
  });

  // kayitlar her degistiginde localStorage'a yaziyoruz
  // Burası localstorage'a yazıyor, hata çıkmasın diye stringify yaptık
  useEffect(() => {
    localStorage.setItem(DEPOLAMA_ANAHTARI, JSON.stringify(kayitlar));
  }, [kayitlar]);

  function kayitEkle(yeniKayit) {
    setKayitlar((onceki) => [yeniKayit, ...onceki]);
  }

  function kayitSil(id) {
    // hoca buradaki ID eşleşmesine dikkat ediyordu, o yüzden filter kullandım
    const eminMisin = window.confirm("Bu kaydı silmek istediğine emin misin?");
    if (!eminMisin) return;
    setKayitlar((onceki) => onceki.filter((k) => k.id !== id));
  }

  function kayitGuncelle(id, guncelKayit) {
    setKayitlar((onceki) =>
      onceki.map((k) => (k.id === id ? guncelKayit : k))
    );
  }

  return (
    <div className="min-h-screen bg-kahvekrem">
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <Anasayfa
              kayitlar={kayitlar}
              onSil={kayitSil}
              onGuncelle={kayitGuncelle}
            />
          }
        />
        <Route path="/yeni-kayit" element={<YeniKayit onEkle={kayitEkle} />} />
        <Route path="/istatistik" element={<Istatistik kayitlar={kayitlar} />} />
      </Routes>

      <footer className="text-center text-xs text-stone-400 py-6">
        BrewLog · Kişisel kahve defteri projesi 🌱
      </footer>
    </div>
  );
}

export default App;
