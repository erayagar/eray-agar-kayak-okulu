// "Kış Şenliği Başlıyor!"  ->  "kis-senligi-basliyor"
const { Op } = require("sequelize");
const slugify = require("slugify");
const Haber = require("../models/haber");

// id: düzenlenen haberin id'si (kendisiyle çakışmış sayılmasın diye). Yeni haberde 0.
module.exports = async (baslik, id = 0) => {
    const temel = slugify(baslik, { lower: true, strict: true, locale: "tr" }) || "haber";
    let slug = temel;
    let sayi = 2;

    // Aynı slug varsa sonuna -2, -3 ... ekle
    while (await Haber.findOne({ where: { slug, id: { [Op.ne]: id } } })) {
        slug = temel + "-" + sayi;
        sayi++;
    }
    return slug;
};
