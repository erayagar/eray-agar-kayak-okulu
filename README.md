# Eray Ağar Kayak Okulu

MYAZ470 İnternet ve Web Programlama proje ödevi. Node.js, Express, EJS, MySQL ve Sequelize ile yapıldı.

## Çalıştırma

1. Node.js 20 veya üstü kurulu olsun.
2. MySQL'i başlat (XAMPP kullanıyorsan panelden MySQL > Start).
3. `config/config.js` dosyasında MySQL şifreni kontrol et. XAMPP'ta şifre boştur.
4. Bu klasörde terminal açıp şunları çalıştır:

```
npm install
npm start
```

5. Tarayıcıda http://localhost:3000 adresini aç.

Veritabanı, tablolar ve örnek kayıtlar ilk çalıştırmada kendiliğinden oluşur.

## Hazır kullanıcılar

| Rol | E-posta | Şifre |
|---|---|---|
| Admin | admin@erayagarkayak.com | admin123 |
| Yetkili kullanıcı | yetkili@erayagarkayak.com | yetkili123 |
| Ziyaretçi | ziyaretci@erayagarkayak.com | ziyaretci123 |

## Klasörler

| Klasör | Görevi |
|---|---|
| `config` | Port, veritabanı ayarları ve bağlantı |
| `models` | Veritabanı tabloları |
| `routes` | Hangi adres hangi fonksiyona gider |
| `controllers` | Asıl işi yapan fonksiyonlar |
| `middlewares` | Ziyaretçi sayacı, yetki kontrolü, resim yükleme, ortak değişkenler |
| `helpers` | Slug oluşturma ve dosya silme |
| `data` | Menü listesi, sabit sayfa bilgileri, örnek kayıtlar |
| `views` | EJS sayfaları |
| `public` | CSS, JS ve resimler |

## Baştan başlatma

`npm run sifirla` komutu bütün kayıtları ve yüklenen resimleri siler. Ardından `npm start` örnek kayıtları yeniden ekler.

## Fotoğraflar

Unsplash (Unsplash lisansı) ve Wikimedia Commons (CC BY 3.0 ve CC BY 2.0). Fotoğrafçıların adları sitenin alt kısmında yazıyor.
