// Projenin ayarları. Kendi bilgisayarına göre SADECE burayı değiştir.
module.exports = {
    port: 3000,
    sessionSecret: "kayak-okulu-gizli-anahtar",
    db: {
        host: "localhost",
        port: 3306,
        user: "root",
        password: "",            // XAMPP'ta boştur, MySQL Workbench'te kurulumda verdiğin şifredir
        database: "kayakokulu"
    }
};
