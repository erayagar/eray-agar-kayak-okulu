// Kayıt silinince ya da resmi değişince eski dosyayı klasörden de siler
const fs = require("fs");
const path = require("path");

module.exports = (resimYolu) => {
    if (!resimYolu) return;
    fs.rmSync(path.join(__dirname, "../public", resimYolu), { force: true });
};
