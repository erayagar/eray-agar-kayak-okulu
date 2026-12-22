// Proje ilk çalıştığında tabloları örnek kayıtlarla doldurur
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");
const User = require("../models/user");
const Haber = require("../models/haber");
const Galeri = require("../models/galeri");
const slugOlustur = require("../helpers/slug");

// Örnek resmi data/ornek-resimler klasöründen yükleme klasörüne kopyalar, yolunu döndürür
function resimKopyala(dosya, klasor) {
    const yol = "/images/" + klasor + "/" + dosya;
    fs.copyFileSync(path.join(__dirname, "ornek-resimler", dosya), path.join(__dirname, "../public", yol));
    return yol;
}

module.exports = async () => {
    if (await User.count() > 0) return;                 // daha önce doldurulmuş

    await User.create({ adsoyad: "Eray Ağar", email: "admin@erayagarkayak.com", sifre: await bcrypt.hash("admin123", 10), rol: "admin" });
    await User.create({ adsoyad: "Yetkili Öğrenci", email: "yetkili@erayagarkayak.com", sifre: await bcrypt.hash("yetkili123", 10), rol: "user" });
    await User.create({ adsoyad: "Ziyaretçi Üye", email: "ziyaretci@erayagarkayak.com", sifre: await bcrypt.hash("ziyaretci123", 10), rol: "visitor" });

    const haberler = [
        {
            tur: "Haber", dosya: "bavul.jpg",
            baslik: "Kayağa giderken ne giymeli?",
            ozet: "Pistte üşümemek ve terlememek için kat kat giyinmenin kısa rehberi.",
            icerik: "Kayakta en sık yapılan hata tek ve çok kalın bir mont giymek. Hareket edince terler, telesiyejde beklerken üşürsünüz.\n\nBunun yerine üç kat düşünün: teri dışarı atan bir içlik, ısıyı tutan bir polar ve rüzgârı kesen su geçirmez bir mont.\n\nYanınıza ayrıca kask, kayak eldiveni, gözlük, boyunluk, uzun kayak çorabı ve yüksek korumalı güneş kremi ekleyin. Kar güneşi yansıttığı için bulutlu havada bile yüzünüz yanabilir."
        },
        {
            tur: "Duyuru", dosya: "grup.jpg",
            baslik: "Yarıyıl tatili grup dersleri için kayıtlar açıldı",
            ozet: "Başlangıç ve orta seviye gruplar en fazla sekiz kişiyle açılıyor.",
            icerik: "Yarıyıl tatilinde hem kayak hem snowboard için grup dersleri düzenliyoruz. Gruplar seviyeye göre ayrılıyor ve en fazla sekiz kişiden oluşuyor.\n\nKaydolmak için siteye üye olun. Hesabınız onaylandığında ders programı ve fiyatlar menünüzde açılır."
        },
        {
            tur: "Haber", dosya: "snowbike.jpg",
            baslik: "Snow-Bike Türkiye Şampiyonası Palandöken'de",
            ozet: "Kar üstünde bisiklet yarışı 9-10 Ocak 2027'de yapılacak.",
            icerik: "Snow-Bike Türkiye Şampiyonası 9-10 Ocak 2027 tarihlerinde Palandöken'de düzenlenecek. İzleyici olarak katılım ücretsiz.\n\nYarış günlerinde bazı pistler kapanabileceği için derslerin buluşma yeri değişebilir. Güncel bilgi için duyuruları takip edin."
        },
        {
            tur: "Duyuru", dosya: "sezon.jpg",
            baslik: "2026-2027 kış sezonu başladı",
            ozet: "Palandöken'de sezon 15 Nisan 2027'ye kadar sürüyor, dersler de başladı.",
            icerik: "Palandöken'de kış sezonu 21 Kasım 2026'da açıldı ve 15 Nisan 2027'ye kadar sürecek.\n\nHaftanın her günü ders veriyoruz. İlk kez kayacaksanız yeşil seviyeden başlayın. Daha önce kaydıysanız ilk derste eğitmeniniz seviyenizi belirler."
        }
    ];
    for (const h of haberler) {
        await Haber.create({
            tur: h.tur, baslik: h.baslik, ozet: h.ozet, icerik: h.icerik,
            slug: await slugOlustur(h.baslik),
            resim: resimKopyala(h.dosya, "haberimages")
        });
    }

    const resimler = [
        ["telesiyej.jpg", "Teleferikten pist"],
        ["bulut.jpg", "Bulutların üstünde Palandöken"],
        ["kuleler.jpg", "Kiremitliktepe atlama kuleleri"],
        ["aksam.jpg", "Gün batımında snowboard"],
        ["bavul.jpg", "Piste çıkarken"],
        ["zirve.jpg", "Palandöken zirveleri"]
    ];
    for (const [dosya, baslik] of resimler) {
        await Galeri.create({ baslik, resim: resimKopyala(dosya, "photoupload") });
    }
};
