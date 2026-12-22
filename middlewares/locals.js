// Bütün .ejs sayfalarında kullanılacak ortak değişkenler (res.locals)
const { Op } = require("sequelize");
const User = require("../models/user");
const Ziyaret = require("../models/ziyaret");
const menuler = require("../data/menuler");

const ON_DAKIKA = 10 * 60 * 1000;

module.exports = async (req, res, next) => {
    // 1) Giriş yapan kullanıcıyı session'daki id ile bul
    let user = null;
    if (req.session.userId) {
        user = await User.findByPk(req.session.userId);
        if (user) await user.update({ sonAktif: new Date() });   // "hâlâ buradayım"
    }
    req.user = user;
    res.locals.user = user;

    // 2) Kullanıcının rolüne göre görebileceği menüler
    res.locals.menuler = menuler.filter(m => !m.roller || (user && m.roller.includes(user.rol)));

    // 3) Sayaçlar
    res.locals.toplamZiyaret = await Ziyaret.count();
    res.locals.onlineSayisi = await User.count({
        where: { sonAktif: { [Op.gt]: new Date(Date.now() - ON_DAKIKA) } }
    });

    // 4) Formlarda kullanılacak CSRF token
    res.locals.csrfToken = req.csrfToken();

    // 5) Bir kere gösterilecek mesaj ("Haber eklendi" gibi)
    res.locals.mesaj = req.session.mesaj;
    delete req.session.mesaj;

    res.locals.aktifUrl = req.path;
    next();
};
