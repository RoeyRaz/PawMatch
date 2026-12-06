const Animal = require('../models/animals');

// GET /api/animals - החזרת כל בעלי החיים ממסד הנתונים
exports.getAnimals = async (req, res) => {
    try {
        const animals = await Animal.getAll();
        res.status(200).json(animals);
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ message: 'Database error' });
    }
};

// GET /api/animals/featured - בעלי חיים נבחרים
exports.getFeaturedAnimals = async (req, res) => {
    try {
        const featuredAnimals = await Animal.getFeatured();
        res.status(200).json({
            title: "בעלי חיים נבחרים השבוע",
            data: featuredAnimals
        });
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ message: 'Database error' });
    }
};

// GET /api/animals/search?type=כלב - חיפוש לפי סוג בעל החיים
exports.searchAnimals = async (req, res) => {
    try {
        const type = req.query.type;
        if (!type) {
            const allAnimals = await Animal.getAll();
            return res.status(200).json(allAnimals);
        }

        const filtered = await Animal.searchByType(type);
        res.status(200).json(filtered);
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ message: 'Database error' });
    }
};

// GET /api/animals/:id - שליפת בעל חיים לפי מזהה
exports.getAnimalById = async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ message: 'Invalid ID' });
    }

    try {
        const animal = await Animal.getById(id);
        if (!animal) {
            return res.status(404).json({ message: 'Animal not found' });
        }
        res.status(200).json(animal);
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ message: 'Database error' });
    }
};

// POST /api/animals - הוספת בעל חיים חדש למסד הנתונים
exports.addAnimal = async (req, res) => {
    const { name, type, age, activityLevel, environment, shelter, costEstimate } = req.body || {};

    // בדיקת תקינות הנתונים שהתקבלו ב-Body
    if (
        typeof name !== 'string' || !name.trim() ||
        typeof type !== 'string' || !type.trim() ||
        typeof age !== 'number' || !Number.isInteger(age) || age < 0 ||
        typeof activityLevel !== 'string' || !activityLevel.trim() ||
        typeof environment !== 'string' || !environment.trim() ||
        typeof shelter !== 'string' || !shelter.trim() ||
        typeof costEstimate !== 'string' || !costEstimate.trim()
    ) {
        return res.status(400).json({ message: 'Invalid or missing animal fields' });
    }

    try {
        const animal = new Animal(
            name.trim(),
            type.trim(),
            age,
            activityLevel.trim(),
            environment.trim(),
            shelter.trim(),
            costEstimate.trim()
        );
        const insertedId = await animal.save();
        res.status(201).json({
            message: 'Animal saved successfully',
            insertedId
        });
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ message: 'Database error' });
    }
};

// פעולות שיושלמו בהרצאות הבאות (בינתיים מחזירות את כל הנתונים מהמסד)
exports.updateAnimal = async (req, res) => {
    try {
        const animals = await Animal.getAll();
        res.status(200).json(animals);
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ message: 'Database error' });
    }
};

exports.deleteAnimal = async (req, res) => {
    try {
        const animals = await Animal.getAll();
        res.status(200).json(animals);
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ message: 'Database error' });
    }
};