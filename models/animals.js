const db = require('../util/database');

module.exports = class Animal {
    constructor(name, type, age, activityLevel, environment, shelter, costEstimate) {
        this.name = name;
        this.type = type;
        this.age = age;
        this.activityLevel = activityLevel;
        this.environment = environment;
        this.shelter = shelter;
        this.costEstimate = costEstimate;
    }

    // שמירת בעל חיים חדש במסד הנתונים
    async save() {
        const [result] = await db.execute(
            'INSERT INTO animals (name, type, age, activityLevel, environment, shelter, costEstimate) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [
                this.name,
                this.type,
                this.age,
                this.activityLevel,
                this.environment,
                this.shelter,
                this.costEstimate
            ]
        );
        return result.insertId;
    }

    // שליפת כל בעלי החיים
    static async getAll() {
        const [rows] = await db.execute('SELECT * FROM animals');
        return rows;
    }

    // שליפת בעלי חיים נבחרים (מותאם לנתיב /featured)
    static async getFeatured() {
    const [rows] = await db.execute(
        'SELECT * FROM animals WHERE id IN (1, 2) ORDER BY id'
    );
    return rows;
}

    // חיפוש לפי סוג בעל חיים (LIKE עם % כדי ש"כלב" ימצא גם "כלבה")
    static async searchByType(type) {
        const [rows] = await db.execute(
            'SELECT * FROM animals WHERE type LIKE ?',
            [`${type}%`]
        );
        return rows;
    }

    // שליפת בעל חיים יחיד לפי מזהה (מותאם לנתיב /:id)
    static async getById(id) {
        const [rows] = await db.execute('SELECT * FROM animals WHERE id = ?', [id]);
        return rows[0];
    }
};