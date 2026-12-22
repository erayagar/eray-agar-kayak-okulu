const express = require("express");
const session = require("express-session");
const csurf = require("csurf");
const path = require("path");

const config = require("./config/config");
const { sequelize, veritabaniOlustur } = require("./config/db");
const ornekVeri = require("./data/ornek-veri");

const app = express();
app.set("view engine", "ejs");

// ----- MIDDLEWARE'LER (sıra önemli, istek yukarıdan aşağıya geçer) -----
// 1) css, js ve resimler
app.use(express.static(path.join(__dirname, "public")));
app.use("/bootstrap", express.static(path.join(__dirname, "node_modules/bootstrap/dist")));

// 2) formdan gelen bilgiler req.body'ye gelsin
app.use(express.urlencoded({ extended: true }));

// 3) session: giriş yapan kullanıcıyı hatırlamak için
app.use(session({
    secret: config.sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", maxAge: 24 * 60 * 60 * 1000 }   // 1 gün
}));

// 4) CSRF koruması: token'sız POST isteklerini reddeder (session'dan sonra gelmeli)
app.use(csurf());

// 5) ziyaretçi sayacı ve ortak değişkenler
app.use(require("./middlewares/ziyaretSayaci"));
app.use(require("./middlewares/locals"));

// ----- ROUTE'LAR -----
app.use(require("./routes/auth"));
app.use("/admin", require("./routes/admin"));
app.use(require("./routes/user"));

// ----- HATALAR -----
// Hiçbir route'a uymadıysa 404
app.use((req, res) => {
    res.status(404).render("user/hata", {
        title: "Sayfa bulunamadı",
        aciklama: "Aradığınız sayfa silinmiş ya da adresi değişmiş olabilir."
    });
});

// Kodda bir hata oluştuysa buraya düşer
app.use((err, req, res, next) => {
    let durum = 500;
    let aciklama = "Beklenmeyen bir hata oluştu.";

    if (err.code === "EBADCSRFTOKEN") {
        durum = 403;
        aciklama = "Güvenlik doğrulaması (CSRF token) geçersiz. Sayfayı yenileyip tekrar deneyin.";
    } else if (err.code === "LIMIT_FILE_SIZE") {
        durum = 400;
        aciklama = "Resim en fazla 5 MB olabilir.";
    } else if (err.message.startsWith("Sadece JPG")) {
        durum = 400;
        aciklama = err.message;
    } else {
        console.log(err);
    }
    res.status(durum).render("user/hata", { title: "İşlem tamamlanamadı", aciklama });
});

// ----- BAŞLAT -----
async function baslat() {
    await veritabaniOlustur();      // veritabanı yoksa oluştur
    await sequelize.sync();         // tablolar yoksa oluştur
    await ornekVeri();              // tablolar boşsa örnek kayıtları ekle
    app.listen(config.port, () => console.log("Site hazır: http://localhost:" + config.port));
}
baslat().catch(err => {
    console.log("Başlatılamadı. MySQL açık mı, config/config.js içindeki şifre doğru mu?");
    console.log(err.message);
});
