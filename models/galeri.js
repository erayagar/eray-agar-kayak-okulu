const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Galeri = sequelize.define("galeri", {
    baslik: { type: DataTypes.STRING, allowNull: false },
    resim: { type: DataTypes.STRING, allowNull: false }                 // resmin yolu
}, { tableName: "galeri" });

module.exports = Galeri;
