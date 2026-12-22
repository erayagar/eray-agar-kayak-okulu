const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Haber = sequelize.define("haber", {
    tur: { type: DataTypes.ENUM("Haber", "Duyuru"), allowNull: false, defaultValue: "Haber" },
    baslik: { type: DataTypes.STRING, allowNull: false },
    slug: { type: DataTypes.STRING, allowNull: false, unique: true },   // SEO uyumlu link
    ozet: { type: DataTypes.STRING(300), allowNull: false },
    icerik: { type: DataTypes.TEXT, allowNull: false },
    resim: { type: DataTypes.STRING, allowNull: true }                  // resmin kendisi değil, YOLU
}, { tableName: "haberler" });

module.exports = Haber;
