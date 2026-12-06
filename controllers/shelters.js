const Shelter = require('../models/shelters');

// GET /api/shelters - שליפת כל העמותות
exports.getShelters = async (req, res) => {
    try {
        const shelters = await Shelter.getAll();
        res.status(200).json(shelters);
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ message: 'Database error' });
    }
};

// GET /api/shelters/summary - שליפת סיכום פעילות עמותות ישירות מהמודל
exports.getSheltersSummary = async (req, res) => {
    try {
        const summaryData = await Shelter.getSummary();
        res.status(200).json({
            message: 'סיכום פעילות עמותות ב-PawMatch',
            summaryData
        });
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ message: 'Database error' });
    }
};

// GET /api/shelters/search?region=שפלה - חיפוש עמותות לפי אזור
exports.searchShelters = async (req, res) => {
    try {
        const region = req.query.region;
        if (!region) {
            const allShelters = await Shelter.getAll();
            return res.status(200).json(allShelters);
        }
        const filtered = await Shelter.searchByRegion(region);
        res.status(200).json(filtered);
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ message: 'Database error' });
    }
};

// GET /api/shelters/:id - שליפת עמותה בודדת לפי מזהה
exports.getShelterById = async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ message: 'Invalid ID' });
    }

    try {
        const shelter = await Shelter.getById(id);
        if (!shelter) {
            return res.status(404).json({ message: 'Shelter not found' });
        }
        res.status(200).json(shelter);
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ message: 'Database error' });
    }
};
// POST /api/shelters - הוספת עמותה חדשה למסד הנתונים
exports.addShelter = async (req, res) => {
    const { name, region, contactPhone, email } = req.body || {};

    if (
        typeof name !== 'string' || !name.trim() ||
        typeof region !== 'string' || !region.trim() ||
        typeof contactPhone !== 'string' || !contactPhone.trim() ||
        typeof email !== 'string' || !email.trim()
    ) {
        return res.status(400).json({ message: 'Invalid or missing shelter fields' });
    }

    try {
        const shelter = new Shelter(
            name.trim(),
            region.trim(),
            contactPhone.trim(),
            email.trim()
        );
        const insertedId = await shelter.save();
        res.status(201).json({
            message: 'Shelter saved successfully',
            insertedId
        });
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ message: 'Database error' });
    }
};

// PUT /api/shelters/:id - עדכון עמותה (ימומש בהמשך, כרגע מחזיר את כל העמותות)
exports.updateShelter = async (req, res) => {
    try {
        const shelters = await Shelter.getAll();
        res.status(200).json(shelters);
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ message: 'Database error' });
    }
};

// DELETE /api/shelters/:id - מחיקת עמותה (ימומש בהמשך, כרגע מחזיר את כל העמותות)
exports.deleteShelter = async (req, res) => {
    try {
        const shelters = await Shelter.getAll();
        res.status(200).json(shelters);
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ message: 'Database error' });
    }
};