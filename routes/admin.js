const express = require("express");
const router = express.Router();
const admin = require("../controllers/admin");
const yetki = require("../middlewares/yetki");
const upload = require("../middlewares/upload");

// Bu dosyadaki bütün adresler sadece admin'e açık
router.use(yetki("admin"));

router.get("/", admin.panel);

router.get("/haberler", admin.haber_liste);
router.get("/haberler/ekle", admin.get_haber_ekle);
router.post("/haberler/ekle", upload("haberimages"), admin.post_haber_ekle);
router.get("/haberler/duzenle/:id", admin.get_haber_duzenle);
router.post("/haberler/duzenle/:id", upload("haberimages"), admin.post_haber_duzenle);
router.post("/haberler/sil/:id", admin.post_haber_sil);

router.get("/galeri", admin.galeri_liste);
router.get("/galeri/ekle", admin.get_galeri_ekle);
router.post("/galeri/ekle", upload("photoupload"), admin.post_galeri_ekle);
router.get("/galeri/duzenle/:id", admin.get_galeri_duzenle);
router.post("/galeri/duzenle/:id", upload("photoupload"), admin.post_galeri_duzenle);
router.post("/galeri/sil/:id", admin.post_galeri_sil);

router.get("/kullanicilar", admin.kullanicilar);
router.post("/kullanicilar/rol/:id", admin.post_rol);

module.exports = router;
