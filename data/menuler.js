// Sitedeki menüler. Hem üst menü hem site haritası bu listeyi kullanır.
// roller yoksa sayfa herkese açıktır.
module.exports = [
    { ad: "Ana Sayfa", url: "/" },
    { ad: "Dersler", url: "/dersler" },
    { ad: "Haberler", url: "/haberler" },
    { ad: "Galeri", url: "/galeri" },

    // Giriş yapan herkes (visitor, user, admin)
    { ad: "Etkinlikler", url: "/etkinlikler", roller: ["visitor", "user", "admin"] },
    { ad: "Pistler", url: "/pistler", roller: ["visitor", "user", "admin"] },
    { ad: "Ekipman Rehberi", url: "/ekipman-rehberi", roller: ["visitor", "user", "admin"] },

    // Sadece yetkili kullanıcı ve admin
    { ad: "Ders Programı", url: "/ders-programi", roller: ["user", "admin"] },
    { ad: "Fiyatlar", url: "/fiyatlar", roller: ["user", "admin"] }
];
