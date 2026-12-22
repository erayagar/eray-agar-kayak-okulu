// IP kontrollü ziyaretçi sayacı
const { Op } = require("sequelize");
const Ziyaret = require("../models/ziyaret");

const IKI_SAAT = 2 * 60 * 60 * 1000;   // milisaniye

module.exports = async (req, res, next) => {
    // Bu IP son 2 saat içinde sayılmış mı?
    const sonZiyaret = await Ziyaret.findOne({
        where: {
            ip: req.ip,
            createdAt: { [Op.gt]: new Date(Date.now() - IKI_SAAT) }
        }
    });

    // Sayılmamışsa yeni ziyaret olarak kaydet. Sayılmışsa hiçbir şey yapma.
    if (!sonZiyaret) {
        await Ziyaret.create({ ip: req.ip });
    }
    next();
};
