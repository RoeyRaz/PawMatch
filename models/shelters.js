
const db = require('../util/database');

module.exports = class Shelter {
    constructor(name, region, contactPhone, email) {
        this.name = name;
        this.region = region;
        this.contactPhone = contactPhone;
        this.email = email;
    }

    async save() {
        const [result] = await db.execute(
            `INSERT INTO shelters
            (name, region, contactPhone, email)
            VALUES (?, ?, ?, ?)`,
            [
                this.name,
                this.region,
                this.contactPhone,
                this.email
            ]
        );

        return result.insertId;
    }

    static async getAll() {
        const [rows] = await db.execute(
            'SELECT * FROM shelters'
        );

        return rows;
    }

    static async getById(id) {
        const [rows] = await db.execute(
            'SELECT * FROM shelters WHERE id = ?',
            [id]
        );

        return rows[0] || null;
    }

    static async searchByRegion(region) {
        const [rows] = await db.execute(
            'SELECT * FROM shelters WHERE region = ?',
            [region]
        );

        return rows;
    }
};
