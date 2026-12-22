const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const User = sequelize.define("user", {
    adsoyad: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    sifre: { type: DataTypes.STRING, allowNull: false },          // bcrypt ile şifrelenmiş hali
    rol: { type: DataTypes.ENUM("visitor", "user", "admin"), allowNull: false, defaultValue: "visitor" },
    sonAktif: { type: DataTypes.DATE, allowNull: true }           // online sayısı için. Çıkış yapınca null olur
});

module.exports = User;
