import { useState } from "react";
import { Link } from "react-router-dom";
import KahveKarti from "../components/KahveKarti";

function Anasayfa({ kayitlar, onSil, onGuncelle }) {
  const [aktifFiltre, setAktifFiltre] = useState("Hepsi");

  // kayitlarin icindeki yontemlerden benzersiz bir liste cikardim, filtre butonlari icin
  const yontemler = ["Hepsi", ...new Set(kayitlar.map((k) => k.yontem))];

  const gosterilecekler =
    aktifFiltre === "Hepsi"
      ? kayitlar
      : kayitlar.filter((k) => k.yontem === aktifFiltre);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="font-baslik text-3xl text-stone-800">Kahve Defterim</h1>
        <p className="text-stone-500 text-sm mt-1">
          Denediğim çekirdekler ve demleme notlarım burada duruyor. Toplam {kayitlar.length} kayıt var.
        </p>
      </div>

      {/* yontem filtre chip'leri */}
      {kayitlar.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {yontemler.map((y) => (
            <button
              key={y}
              onClick={() => setAktifFiltre(y)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                aktifFiltre === y
                  ? "bg-amber-800 text-white border-amber-800"
                  : "border-stone-300 text-stone-600 hover:bg-amber-50"
              }`}
            >
              {y}
            </button>
          ))}
        </div>
      )}

      {gosterilecekler.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-stone-300">
          <p className="text-4xl mb-3">☕</p>
          <p className="text-stone-500 mb-4">
            {kayitlar.length === 0
              ? "Henüz hiç kayıt eklemedin. İlk çekirdeğini ekleyerek başla!"
              : "Bu yönteme ait kayıt bulunamadı."}
          </p>
          <Link
            to="/yeni-kayit"
            className="inline-block bg-amber-800 text-white text-sm px-4 py-2 rounded-lg hover:bg-amber-900"
          >
            Yeni Kayıt Ekle
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {gosterilecekler.map((kayit) => (
            <KahveKarti
              key={kayit.id}
              kayit={kayit}
              onSil={onSil}
              onGuncelle={onGuncelle}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Anasayfa;
