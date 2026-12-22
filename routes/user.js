const express = require("express");
const router = express.Router();
const user = require("../controllers/user");
const yetki = require("../middlewares/yetki");

// Herkese açık sayfalar
router.get("/", user.anasayfa);
router.get("/dersler", user.dersler);
router.get("/haberler", user.haberler);
router.get("/haber/:slug", user.haber_detay);
router.get("/galeri", user.galeri);
router.get("/site-haritasi", user.site_haritasi);

// Giriş yapan herkes (visitor dahil)
router.get("/etkinlikler", yetki("visitor", "user", "admin"), user.etkinlikler);
router.get("/pistler", yetki("visitor", "user", "admin"), user.pistler);
router.get("/ekipman-rehberi", yetki("visitor", "user", "admin"), user.ekipman);

// Sadece yetkili kullanıcı ve admin
router.get("/ders-programi", yetki("user", "admin"), user.ders_programi);
router.get("/fiyatlar", yetki("user", "admin"), user.fiyatlar);

module.exports = router;
