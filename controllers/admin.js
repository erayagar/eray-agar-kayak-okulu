const User = require("../models/user");
const Haber = require("../models/haber");
const Galeri = require("../models/galeri");
const slugOlustur = require("../helpers/slug");
const resimSil = require("../helpers/resimSil");

exports.panel = async (req, res) => {
    res.render("admin/panel", {
        title: "Panel",
        haberSayisi: await Haber.count(),
        resimSayisi: await Galeri.count(),
        userSayisi: await User.count()
    });
};

/* ---------- HABER VE DUYURU ---------- */
exports.haber_liste = async (req, res) => {
    const haberler = await Haber.findAll({ order: [["id", "DESC"]] });
    res.render("admin/haber-liste", { title: "Haberler ve duyurular", haberler });
};

exports.get_haber_ekle = (req, res) => {
    res.render("admin/haber-form", { title: "Haber ekle", haber: null });
};

exports.post_haber_ekle = async (req, res) => {
    const { tur, baslik, ozet, icerik } = req.body;
    await Haber.create({
        tur, baslik, ozet, icerik,
        slug: await slugOlustur(baslik),
        // Dosyayı multer klasöre kaydetti. Veritabanına sadece yolunu yazıyoruz.
        resim: req.file ? "/images/haberimages/" + req.file.filename : null
    });
    req.session.mesaj = "Kayıt eklendi.";
    res.redirect("/admin/haberler");
};

exports.get_haber_duzenle = async (req, res, next) => {
    const haber = await Haber.findByPk(req.params.id);
    if (!haber) return next();
    res.render("admin/haber-form", { title: "Haberi düzenle", haber });
};

exports.post_haber_duzenle = async (req, res, next) => {
    const haber = await Haber.findByPk(req.params.id);
    if (!haber) return next();

    const { tur, baslik, ozet, icerik } = req.body;
    let resim = haber.resim;
    if (req.file) {                                     // yeni resim seçildiyse eskisini sil
        resimSil(haber.resim);
        resim = "/images/haberimages/" + req.file.filename;
    }
    await haber.update({ tur, baslik, ozet, icerik, resim, slug: await slugOlustur(baslik, haber.id) });
    req.session.mesaj = "Kayıt güncellendi.";
    res.redirect("/admin/haberler");
};

exports.post_haber_sil = async (req, res, next) => {
    const haber = await Haber.findByPk(req.params.id);
    if (!haber) return next();
    resimSil(haber.resim);
    await haber.destroy();
    req.session.mesaj = "Kayıt silindi.";
    res.redirect("/admin/haberler");
};

/* ---------- RESİM GALERİSİ ---------- */
exports.galeri_liste = async (req, res) => {
    const resimler = await Galeri.findAll({ order: [["id", "DESC"]] });
    res.render("admin/galeri-liste", { title: "Resim galerisi", resimler });
};

exports.get_galeri_ekle = (req, res) => {
    res.render("admin/galeri-form", { title: "Resim ekle", kayit: null });
};

exports.post_galeri_ekle = async (req, res) => {
    if (!req.file) {
        req.session.mesaj = "Lütfen bir resim seçin.";
        return res.redirect("/admin/galeri/ekle");
    }
    await Galeri.create({
        baslik: req.body.baslik,
        resim: "/images/photoupload/" + req.file.filename
    });
    req.session.mesaj = "Resim eklendi.";
    res.redirect("/admin/galeri");
};

exports.get_galeri_duzenle = async (req, res, next) => {
    const kayit = await Galeri.findByPk(req.params.id);
    if (!kayit) return next();
    res.render("admin/galeri-form", { title: "Resmi düzenle", kayit });
};

exports.post_galeri_duzenle = async (req, res, next) => {
    const kayit = await Galeri.findByPk(req.params.id);
    if (!kayit) return next();

    let resim = kayit.resim;
    if (req.file) {
        resimSil(kayit.resim);
        resim = "/images/photoupload/" + req.file.filename;
    }
    await kayit.update({ baslik: req.body.baslik, resim });
    req.session.mesaj = "Resim güncellendi.";
    res.redirect("/admin/galeri");
};

exports.post_galeri_sil = async (req, res, next) => {
    const kayit = await Galeri.findByPk(req.params.id);
    if (!kayit) return next();
    resimSil(kayit.resim);
    await kayit.destroy();
    req.session.mesaj = "Resim silindi.";
    res.redirect("/admin/galeri");
};

/* ---------- KULLANICI YETKİLERİ ---------- */
exports.kullanicilar = async (req, res) => {
    const users = await User.findAll({ order: [["id", "ASC"]] });
    res.render("admin/kullanicilar", { title: "Kullanıcılar", users });
};

exports.post_rol = async (req, res, next) => {
    const kisi = await User.findByPk(req.params.id);
    if (!kisi) return next();

    if (kisi.id === req.user.id) {                      // admin kendini kilitlemesin
        req.session.mesaj = "Kendi yetkinizi değiştiremezsiniz.";
    } else {
        await kisi.update({ rol: req.body.rol });
        req.session.mesaj = kisi.adsoyad + " kullanıcısının yetkisi güncellendi.";
    }
    res.redirect("/admin/kullanicilar");
};
