const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

// Her satır sayılmış bir ziyarettir. Ziyaret zamanı createdAt sütununda durur.
const Ziyaret = sequelize.define("ziyaret", {
    ip: { type: DataTypes.STRING(45), allowNull: false }
}, { tableName: "ziyaretler", updatedAt: false });

module.exports = Ziyaret;
