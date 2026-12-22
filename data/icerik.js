// Sık değişmeyen sayfa bilgileri. Bunlar için ayrı tablo açmadık.
exports.dersler = [
    { renk: "yesil", seviye: "Yeşil", ad: "İlk kayış", kime: "Hiç kaymamış olanlar", sure: "2 saat, 3 gün", kazanim: "Durmayı, kar sapanını ve telesiyeje binmeyi öğrenirsin." },
    { renk: "mavi", seviye: "Mavi", ad: "Dönüşler", kime: "Tek başına durabilenler", sure: "2 saat, 4 gün", kazanim: "Kayakları paralel tutarak kontrollü dönüş yaparsın." },
    { renk: "kirmizi", seviye: "Kırmızı", ad: "Hız ve teknik", kime: "Mavi pistte rahat olanlar", sure: "3 saat, 4 gün", kazanim: "Kenar kullanımını ve dik yamaçta hız kontrolünü geliştirirsin." },
    { renk: "siyah", seviye: "Siyah", ad: "Pist dışına hazırlık", kime: "Her pistte kayabilenler", sure: "Tam gün, 2 gün", kazanim: "Toz karda kaymayı ve çığ güvenliğinin temellerini öğrenirsin." }
];

// resim yazılmayan etkinlikte ana sayfa takvim.jpg dosyasını gösterir
exports.etkinlikler = [
    { tarih: "9-10 Ocak 2027", bitis: "2027-01-10T23:59", ad: "Snow-Bike Türkiye Şampiyonası", resim: "takvim-snowbike.jpg" },
    { tarih: "14-17 Ocak 2027", bitis: "2027-01-17T23:59", ad: "Frozen Fest" },
    { tarih: "16 Ocak 2027", bitis: "2027-01-16T23:59", ad: "Run to Stars Winter" },
    { tarih: "19-21 Şubat 2027", bitis: "2027-02-21T23:59", ad: "Snowboard Dünya Kupası (SBX)" },
    { tarih: "26-28 Şubat 2027", bitis: "2027-02-28T23:59", ad: "FIS Avrupa Kupası" },
    { tarih: "11-14 Mart 2027", bitis: "2027-03-14T23:59", ad: "Freestyle Snowboard Şampiyonası" },
    { tarih: "26-28 Mart 2027", bitis: "2027-03-28T23:59", ad: "Üniversitelerarası Kış Oyunları" }
];

exports.merkezler = [
    { ad: "Palandöken", zirve: "3.200 m", pist: 28, lift: 10 },
    { ad: "Konaklı", zirve: "3.300 m", pist: 10, lift: 3 }
];
exports.renkler = [
    { renk: "yesil", ad: "Yeşil", aciklama: "Az eğimli ve geniş. İlk dersler burada yapılır." },
    { renk: "mavi", ad: "Mavi", aciklama: "Orta eğimli. Dönüş çalışmak için uygundur." },
    { renk: "kirmizi", ad: "Kırmızı", aciklama: "Dik ve hızlı. Kenar kontrolü ister." },
    { renk: "siyah", ad: "Siyah", aciklama: "En dik pistler. Sadece ileri seviye için." }
];

exports.ekipman = [
    { ad: "Kask", aciklama: "Başa tam oturmalı, sallandığında oynamamalı. Her seviyede takılır." },
    { ad: "Kayak botu", aciklama: "Parmaklar öne hafifçe değmeli, topuk kalkmamalı. Tek kalın çorap yeter." },
    { ad: "Kayak", aciklama: "Başlangıçta çene hizasında olsun. Kısa kayak daha kolay döner." },
    { ad: "Snowboard", aciklama: "Dik tutunca çene ile burun arasına gelmeli. Bot ucu tahtadan taşmamalı." },
    { ad: "Gözlük", aciklama: "Bulutlu havada sarı, güneşli havada koyu cam daha iyi görüş sağlar." },
    { ad: "Eldiven", aciklama: "Su geçirmez olmalı. Snowboard için bilek korumalı model seçin." }
];

exports.program = [
    { saat: "09.30-11.30", pazartesi: "Yeşil", carsamba: "Mavi", cuma: "Yeşil", cumartesi: "Kırmızı" },
    { saat: "12.30-14.30", pazartesi: "Mavi", carsamba: "Yeşil", cuma: "Kırmızı", cumartesi: "Mavi" },
    { saat: "14.45-16.15", pazartesi: "Snowboard", carsamba: "Snowboard", cuma: "Snowboard", cumartesi: "Özel ders" }
];

exports.fiyatlar = [
    { ad: "Yeşil grup dersi (3 gün)", fiyat: "6.000 ₺" },
    { ad: "Mavi grup dersi (4 gün)", fiyat: "8.000 ₺" },
    { ad: "Kırmızı grup dersi (4 gün)", fiyat: "11.000 ₺" },
    { ad: "Birebir özel ders (1 saat)", fiyat: "2.500 ₺" },
    { ad: "Ekipman kiralama (1 gün)", fiyat: "900 ₺" }
];
