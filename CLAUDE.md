# Eray Ağar Kayak Okulu: proje notları

Samsun Üniversitesi MYAZ470 İnternet ve Web Programlama dersi proje ödevi. Öğrenciyle Türkçe konuş.
Kurulum ve hazır kullanıcılar README.md dosyasında.

## En önemli kural
Öğrenci projeyi sunacak ve hoca **backend'den** soru soracak. Kod basit, kısa ve Türkçe yorumlu kalmalı.
Backend'i değiştirince ne yaptığını ve nedenini kısaca açıkla. Gereksiz paket, katman veya soyutlama ekleme.

## Teknoloji (derste kullanılanlar, değiştirme)
Node.js, Express 5, EJS, MySQL, Sequelize, express-session, csurf, bcrypt, slugify, multer. Admin panelde Bootstrap.

## Hocanın kriterleri ve yerleri
- **Site haritası:** XML değil HTML sayfası, veritabanından dinamik. `controllers/user.js` içinde `site_haritasi`, sayfa listesi `data/menuler.js`.
- **Ziyaretçi sayacı:** Toplam ziyaret, IP kontrollü. Aynı IP 2 saat içinde tekrar sayılmaz. `middlewares/ziyaretSayaci.js`
- **Online kullanıcı:** Giriş yapmış kişi sayısı, çıkışta hemen düşer, 10 dakika işlem yapmayan da düşer. `middlewares/locals.js`
- **Duyuru-haber modülü:** Admin panelden ekle, düzenle, sil. Resim bilgisayardan yüklenir, `public/images/haberimages` klasörüne kaydedilir, yolu veritabanına yazılır.
- **Resim galerisi:** Aynı mantık, klasör `public/images/photoupload`. Sitede sağa sola kayar.
- **Yetkilendirme:** `visitor` 3 ek menü, `user` (yetkili) 2 menü daha, `admin` ayrıca paneli görür. Kontrol sunucuda, `middlewares/yetki.js`.
- **CSRF:** Bütün POST formlarında token. Resimli formlarda token adreste `?_csrf=` ile gider, çünkü csurf multer'dan önce çalışır.
- **Slugify:** Sadece kullanıcı tarafında (`/haber/:slug`). Admin tarafında id kullanılır.
- **Tasarım, düzen, emek**
- **Soru-Cevap:** Büyük ihtimalle sunumda sorulacak sorular. Hoca netleştirmedi, sitede modülü yok.

## Tasarım kararları
- Lacivert ve turkuaz. Başlıklar Barlow Condensed, metin Barlow. Dersler pist renkleriyle: yeşil, mavi, kırmızı, siyah.
- Fotoğraflar Unsplash ve Wikimedia Commons'tan (CC BY 3.0). Alttaki fotoğrafçı adları kalmalı. Öğrenci kendi fotoğraflarını admin panelden ekleyebilir.
- `npm run sifirla` bütün kayıtları ve yüklenen resimleri siler. Önce öğrenciye sor.
- Konu Palandöken. Ejder3200'ün logosu, fotoğrafları ve metinleri kullanılmaz. Alttaki "öğrenci projesidir" notu kalır.
- Ders fiyatları ve programı örnektir.

## Dikkat
- `sequelize.sync()` var olan tabloyu değiştirmez. Modele sütun eklenirse veritabanı silinip yeniden oluşturulmalı, önce öğrenciye sor.
- Yeni sayfa eklerken route, controller, view ve `data/menuler.js` birlikte güncellenir.
