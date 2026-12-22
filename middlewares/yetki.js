// Sayfayı sadece verilen rollere açar.
// Kullanımı: router.get("/pistler", yetki("visitor", "user", "admin"), controller)
module.exports = (...roller) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.redirect("/giris");              // giriş yapmamış
        }
        if (!roller.includes(req.user.rol)) {           // giriş yapmış ama yetkisi yok
            return res.status(403).render("user/hata", {
                title: "Yetkiniz yok",
                aciklama: "Bu sayfayı görmek için hesabınızın yetkisi yeterli değil."
            });
        }
        next();
    };
};
