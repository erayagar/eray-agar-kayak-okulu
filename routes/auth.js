const express = require("express");
const router = express.Router();
const auth = require("../controllers/auth");

router.get("/giris", auth.get_giris);
router.post("/giris", auth.post_giris);
router.get("/kayit", auth.get_kayit);
router.post("/kayit", auth.post_kayit);
router.post("/cikis", auth.post_cikis);

module.exports = router;
