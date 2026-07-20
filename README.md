# ☕ BrewLog — Kahve Severin Demleme Reçeteleri ve Çekirdek Defteri

JavaScript Framework dersi dönem sonu ödevi için hazırladığım bir React projesi.

## Proje nedir?

Kahve içmeyi seven biri olarak aldığım çekirdekleri (kökeni, kavurma tarihi, gramajı) ve
bu çekirdeklerle yaptığım demleme denemelerini (yöntem, öğütüm derecesi, su sıcaklığı, tat puanı)
kayıt altına tutabildiğim küçük bir kişisel defter uygulaması.

## Kullanılan teknolojiler

- React (Vite ile)
- React Router (sayfalar arası geçiş için)
- Tailwind CSS (tasarım)
- localStorage (veriler tarayıcıda saklanıyor, sayfa yenilense de gitmiyor)

## Özellikler

- ➕ **Ekleme:** Yeni çekirdek/demleme kaydı ekleme formu
- 📋 **Listeleme:** Kayıtları kart görünümünde listeleme, yönteme göre filtreleme
- ✏️ **Güncelleme:** Kalan gramajı veya tat puanı/notu sonradan düzenleyebilme
- 🗑️ **Silme:** Biten ya da başarısız olan kaydı listeden silme
- 📊 **İstatistikler:** Ortalama puan, en çok kullanılan yöntem, favori kahve gibi küçük özet bilgiler

## Klasör yapısı

```
src/
  components/   -> Navbar, KahveKarti, KahveEkleFormu gibi tekrar kullanılabilir parçalar
  pages/        -> Anasayfa, YeniKayit, Istatistik sayfaları
  data/         -> ilk açılışta gösterilen örnek veriler
  App.jsx       -> routing ve localStorage mantığının bulunduğu ana dosya
```

## Projeyi yerelde çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresinden açılır.

## Notlar

Bu proje ders ödevi kapsamında hazırlanmıştır. Kod içindeki yorumlar kendi tuttuğum
öğrenme notlarımdır.
