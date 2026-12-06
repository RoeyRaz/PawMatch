
const Shelter = require('../models/shelters');
const valid = require('../util/validation');

// GET /api/shelters
exports.getShelters = async (req, res) => {
    try {
        const shelters = await Shelter.getAll();
        res.json(shelters);
    } catch (error) {
        console.error('Database request failed:', error.code || error.name);
        res.status(500).json({
            message: 'Failed to fetch shelters'
        });
    }
};

// GET /api/shelters/summary
exports.getSheltersSummary = async (req, res) => {
    try {
        const shelters = await Shelter.getAll();

        const summary = {
            totalShelters: shelters.length,
            regionsCovered: [
                ...new Set(shelters.map(shelter => shelter.region))
            ],
            activeSince: 2026
        };

        res.json({
            message: 'סיכום פעילות עמותות ב-PawMatch',
            summaryData: summary
        });
    } catch (error) {
        console.error('Database request failed:', error.code || error.name);
        res.status(500).json({
            message: 'Failed to fetch shelters summary'
        });
    }
};

// GET /api/shelters/search?region=שפלה
exports.searchShelters = async (req, res) => {
    try {
        const region = req.query.region;

        if (region === undefined || region === '') {
            const shelters = await Shelter.getAll();
            return res.json(shelters);
        }

        if (!valid.text(region, 100)) {
            return res.status(400).json({
                message: 'Invalid region'
            });
        }

        const shelters = await Shelter.searchByRegion(region);
        res.json(shelters);
    } catch (error) {
        console.error('Database request failed:', error.code || error.name);
        res.status(500).json({
            message: 'Failed to search shelters'
        });
    }
};

// GET /api/shelters/:id
exports.getShelterById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!valid.id(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid shelter ID'
            });
        }

        const shelter = await Shelter.getById(id);

        if (!shelter) {
            return res.status(404).json({
                message: 'Shelter not found'
            });
        }

        res.json(shelter);
    } catch (error) {
        console.error('Database request failed:', error.code || error.name);
        res.status(500).json({
            message: 'Failed to fetch shelter'
        });
    }
};

// POST /api/shelters
exports.addShelter = async (req, res) => {
    try {
        const { name, region, contactPhone, email } = req.body || {};

        const fields = [name, region, contactPhone, email];

        if (
            fields.some(value =>
                typeof value !== 'string' || !value.trim()
            ) ||
            name.length > 100 ||
            region.length > 100 ||
            contactPhone.length > 20 ||
            email.length > 100 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ) {
            return res.status(400).json({
                message: 'Invalid shelter data'
            });
        }

        const shelter = new Shelter(
            name, region, contactPhone, email
        );

        const id = await shelter.save();

        res.status(201).json({
            message: 'Shelter added successfully',
            id
        });
    } catch (error) {
        console.error('Database request failed:', error.code || error.name);
        res.status(500).json({
            message: 'Failed to add shelter'
        });
    }
};

// פעולות שטרם מומשו
exports.updateShelter = (req, res) => {
    res.status(501).json({
        message: 'Update not implemented yet'
    });
};

exports.deleteShelter = (req, res) => {
    res.status(501).json({
        message: 'Delete not implemented yet'
    });
};
