const bcrypt = require("bcrypt");
const User = require("../models/user");

exports.get_giris = (req, res) => {
    res.render("auth/giris", { title: "Giriş yap" });
};

exports.post_giris = async (req, res) => {
    const { email, sifre } = req.body;
    const user = await User.findOne({ where: { email: String(email).trim() } });

    // compare: yazılan şifreyi veritabanındaki şifrelenmiş haliyle karşılaştırır
    if (!user || !(await bcrypt.compare(String(sifre), user.sifre))) {
        req.session.mesaj = "E-posta veya şifre hatalı.";
        return res.redirect("/giris");
    }

    req.session.userId = user.id;                       // artık giriş yapmış sayılır
    res.redirect(user.rol === "admin" ? "/admin" : "/");
};

exports.get_kayit = (req, res) => {
    res.render("auth/kayit", { title: "Kayıt ol" });
};

exports.post_kayit = async (req, res) => {
    const adsoyad = String(req.body.adsoyad).trim();
    const email = String(req.body.email).trim();
    const sifre = String(req.body.sifre);

    if (!adsoyad || !email || sifre.length < 6) {
        req.session.mesaj = "Bütün alanları doldurun. Şifre en az 6 karakter olmalı.";
        return res.redirect("/kayit");
    }
    if (await User.findOne({ where: { email } })) {
        req.session.mesaj = "Bu e-posta zaten kayıtlı.";
        return res.redirect("/kayit");
    }

    // Yeni kayıt olan herkes visitor'dır. Yetkiyi admin panelden admin verir.
    const user = await User.create({
        adsoyad, email,
        sifre: await bcrypt.hash(sifre, 10),
        rol: "visitor"
    });
    req.session.userId = user.id;
    res.redirect("/");
};

exports.post_cikis = async (req, res) => {
    if (req.user) await req.user.update({ sonAktif: null });   // online sayısından düş
    req.session.destroy(() => res.redirect("/"));
};
