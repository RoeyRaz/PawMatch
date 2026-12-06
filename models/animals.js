
const db = require('../util/database');

module.exports = class Animal {
    constructor(name, type, age, activityLevel,
                environment, shelter, costEstimate) {
        this.name = name;
        this.type = type;
        this.age = age;
        this.activityLevel = activityLevel;
        this.environment = environment;
        this.shelter = shelter;
        this.costEstimate = costEstimate;
    }

    async save() {
        const [result] = await db.execute(
            `INSERT INTO animals
            (name, type, age, activityLevel,
             environment, shelter, costEstimate)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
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

    static async getAll() {
        const [rows] = await db.execute(
            'SELECT * FROM animals'
        );

        return rows;
    }


static async getById(id) {
    const [rows] = await db.execute(
        'SELECT * FROM animals WHERE id = ?',
        [id]
    );

    return rows[0] || null;
}

static async getFeatured() {
    const [rows] = await db.execute(
        'SELECT * FROM animals WHERE id IN (?, ?) ORDER BY id',
        [1, 2]
    );

    return rows;
}

static async searchByType(type) {
    const [rows] = await db.execute(
        'SELECT * FROM animals WHERE LEFT(type, CHAR_LENGTH(?)) = ?',
        [type, type]
    );

    return rows;
}

};
