// Veritabanı bağlantısı (Sequelize)
const { Sequelize } = require("sequelize");
const mysql = require("mysql2/promise");
const { db } = require("./config");

const sequelize = new Sequelize(db.database, db.user, db.password, {
    host: db.host,
    port: db.port,
    dialect: "mysql",
    logging: false
});

// Veritabanı yoksa oluşturur. Böylece phpMyAdmin'de elle açmaya gerek kalmaz.
async function veritabaniOlustur() {
    const baglanti = await mysql.createConnection({
        host: db.host, port: db.port, user: db.user, password: db.password
    });
    await baglanti.query(`CREATE DATABASE IF NOT EXISTS ${db.database} CHARACTER SET utf8mb4 COLLATE utf8mb4_turkish_ci`);
    await baglanti.end();
}

module.exports = { sequelize, veritabaniOlustur };
