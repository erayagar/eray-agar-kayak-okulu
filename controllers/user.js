const Haber = require("../models/haber");
const Galeri = require("../models/galeri");
const tumMenuler = require("../data/menuler");
const icerik = require("../data/icerik");

// Bitiş tarihi geçmemiş etkinlikler
const gelecekEtkinlikler = () => icerik.etkinlikler.filter(e => new Date(e.bitis) >= new Date());

exports.anasayfa = async (req, res) => {
    const haberler = await Haber.findAll({ order: [["createdAt", "DESC"], ["id", "DESC"]], limit: 3 });
    const resimler = await Galeri.findAll({ order: [["id", "DESC"]], limit: 8 });
    res.render("user/anasayfa", {
        title: "Eray Ağar Kayak Okulu",
        haberler, resimler,
        dersler: icerik.dersler,
        etkinlikler: gelecekEtkinlikler()
    });
};

exports.haberler = async (req, res) => {
    // /haberler?tur=Duyuru gelirse sadece duyuruları getir
    const tur = ["Haber", "Duyuru"].includes(req.query.tur) ? req.query.tur : null;
    const haberler = await Haber.findAll({
        where: tur ? { tur } : {},
        order: [["createdAt", "DESC"], ["id", "DESC"]]
    });
    res.render("user/haberler", { title: "Haberler ve duyurular", haberler, tur });
};

exports.haber_detay = async (req, res, next) => {
    // Haberi id ile değil slug ile buluyoruz
    const haber = await Haber.findOne({ where: { slug: req.params.slug } });
    if (!haber) return next();                          // bulunamadı -> 404 sayfası
    res.render("user/haber-detay", { title: haber.baslik, haber });
};

exports.galeri = async (req, res) => {
    const resimler = await Galeri.findAll({ order: [["id", "DESC"]] });
    res.render("user/galeri", { title: "Galeri", resimler });
};

exports.site_haritasi = async (req, res) => {
    // Her açılışta veritabanından okunduğu için yeni haber kendiliğinden görünür
    const haberler = await Haber.findAll({ order: [["createdAt", "DESC"], ["id", "DESC"]] });
    const resimler = await Galeri.findAll({ order: [["id", "DESC"]] });
    res.render("user/site-haritasi", { title: "Site haritası", tumMenuler, haberler, resimler });
};

// Sabit içerikli sayfalar (bilgiler data/icerik.js dosyasında)
exports.dersler = (req, res) => res.render("user/dersler", { title: "Dersler", dersler: icerik.dersler });
exports.etkinlikler = (req, res) => res.render("user/etkinlikler", { title: "Etkinlikler", etkinlikler: gelecekEtkinlikler() });
exports.pistler = (req, res) => res.render("user/pistler", { title: "Pistler", merkezler: icerik.merkezler, renkler: icerik.renkler });
exports.ekipman = (req, res) => res.render("user/ekipman", { title: "Ekipman rehberi", ekipman: icerik.ekipman });
exports.ders_programi = (req, res) => res.render("user/ders-programi", { title: "Ders programı", program: icerik.program });
exports.fiyatlar = (req, res) => res.render("user/fiyatlar", { title: "Fiyatlar", fiyatlar: icerik.fiyatlar });
