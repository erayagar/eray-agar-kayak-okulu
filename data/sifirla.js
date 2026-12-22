// "npm run sifirla" komutu: veritabanını siler ve yüklenen resimleri temizler.
// DİKKAT: Panelden eklenen bütün kayıtlar silinir. Sonraki "npm start" örnek kayıtları yeniden ekler.
const fs = require("fs");
const path = require("path");
const { db } = require("../config/config");
const { sequelize, veritabaniOlustur } = require("../config/db");

async function sifirla() {
    await veritabaniOlustur();
    await sequelize.query("DROP DATABASE " + db.database);   // bütün tablolarla birlikte sil

    for (const klasor of ["haberimages", "photoupload"]) {
        const yol = path.join(__dirname, "../public/images", klasor);
        for (const dosya of fs.readdirSync(yol)) {
            if (dosya !== ".gitkeep") fs.rmSync(path.join(yol, dosya));
        }
    }
    await sequelize.close();
    console.log("Sıfırlandı. Şimdi npm start ile yeniden başlatabilirsin.");
}
sifirla().catch(err => console.log("Sıfırlanamadı:", err.message));
