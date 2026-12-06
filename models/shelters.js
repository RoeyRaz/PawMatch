const db = require('../util/database');

module.exports = class Shelter {
    constructor(name, region, contactPhone, email) {
        this.name = name;
        this.region = region;
        this.contactPhone = contactPhone;
        this.email = email;
    }

    // שמירת עמותה חדשה במסד הנתונים
    async save() {
        const [result] = await db.execute(
            'INSERT INTO shelters (name, region, contactPhone, email) VALUES (?, ?, ?, ?)',
            [this.name, this.region, this.contactPhone, this.email]
        );
        return result.insertId;
    }

    // שליפת כל העמותות
    static async getAll() {
        const [rows] = await db.execute('SELECT * FROM shelters');
        return rows;
    }

    // חיפוש עמותות לפי אזור
    static async searchByRegion(region) {
        const [rows] = await db.execute(
            'SELECT * FROM shelters WHERE region = ?',
            [region]
        );
        return rows;
    }

    // שליפת עמותה בודדת לפי מזהה
    static async getById(id) {
        const [rows] = await db.execute('SELECT * FROM shelters WHERE id = ?', [id]);
        return rows[0];
    }

    // שליפת נתוני סיכום על העמותות
    static async getSummary() {
        const [rows] = await db.execute('SELECT COUNT(*) AS totalShelters FROM shelters');
        const [regionRows] = await db.execute('SELECT DISTINCT region FROM shelters');
        return {
            totalShelters: rows[0].totalShelters,
            regionsCovered: regionRows.map(r => r.region),
            activeSince: 2026
        };
    }
};