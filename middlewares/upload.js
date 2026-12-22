// Bilgisayardan resim yükleme (multer)
const multer = require("multer");
const path = require("path");

const uzantilar = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" };

// klasor: "haberimages" ya da "photoupload"
module.exports = (klasor) => multer({
    storage: multer.diskStorage({
        destination: path.join(__dirname, "../public/images", klasor),
        filename: (req, file, cb) => {
            // Aynı isimli resimler çakışmasın diye isim olarak zamanı kullanıyoruz
            cb(null, Date.now() + uzantilar[file.mimetype]);
        }
    }),
    limits: { fileSize: 5 * 1024 * 1024 },              // en fazla 5 MB
    fileFilter: (req, file, cb) => {
        if (uzantilar[file.mimetype]) cb(null, true);
        else cb(new Error("Sadece JPG, PNG veya WEBP resim yükleyebilirsiniz."));
    }
}).single("resim");                                     // formdaki <input name="resim">
