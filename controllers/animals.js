
const Animal = require('../models/animals');
const valid = require('../util/validation');

// GET /api/animals
exports.getAnimals = async (req, res) => {
    try {
        const animals = await Animal.getAll();
        res.json(animals);
    } catch (error) {
        console.error('Database request failed:', error.code || error.name);
        res.status(500).json({
            message: 'Failed to fetch animals'
        });
    }
};

// GET /api/animals/featured
exports.getFeaturedAnimals = async (req, res) => {
    try {
        const featuredAnimals = await Animal.getFeatured();

        res.json({
            title: 'בעלי חיים נבחרים השבוע',
            data: featuredAnimals
        });
    } catch (error) {
        console.error('Database request failed:', error.code || error.name);
        res.status(500).json({
            message: 'Failed to fetch featured animals'
        });
    }
};

// GET /api/animals/search?type=כלב
exports.searchAnimals = async (req, res) => {
    try {
        const type = req.query.type;

        if (type === undefined || type === '') {
            const animals = await Animal.getAll();
            return res.json(animals);
        }

        if (!valid.text(type, 50)) {
            return res.status(400).json({
                message: 'Invalid animal type'
            });
        }

        const animals = await Animal.searchByType(type);
        res.json(animals);
    } catch (error) {
        console.error('Database request failed:', error.code || error.name);
        res.status(500).json({
            message: 'Failed to search animals'
        });
    }
};

// GET /api/animals/:id
exports.getAnimalById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!valid.id(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid animal ID'
            });
        }

        const animal = await Animal.getById(id);

        if (!animal) {
            return res.status(404).json({
                message: 'Animal not found'
            });
        }

        res.json(animal);
    } catch (error) {
        console.error('Database request failed:', error.code || error.name);
        res.status(500).json({
            message: 'Failed to fetch animal'
        });
    }
};

// POST /api/animals
exports.addAnimal = async (req, res) => {
    try {
        const {
            name, type, age, activityLevel,
            environment, shelter, costEstimate
        } = req.body || {};

        const textFields = [
            name, type, activityLevel,
            environment, shelter, costEstimate
        ];

        if (
            textFields.some(value =>
                typeof value !== 'string' || !value.trim()
            ) ||
            !Number.isInteger(age) ||
            age < 0 || age > 2147483647 ||
            !valid.text(name, 100) || !valid.text(type, 50) ||
            !valid.text(activityLevel, 50) || !valid.text(environment, 100) ||
            !valid.text(shelter, 100) || !valid.text(costEstimate, 30)
        ) {
            return res.status(400).json({
                message: 'Invalid animal data'
            });
        }

        const animal = new Animal(
            name, type, age, activityLevel,
            environment, shelter, costEstimate
        );

        const id = await animal.save();

        res.status(201).json({
            message: 'Animal added successfully',
            id
        });
    } catch (error) {
        console.error('Database request failed:', error.code || error.name);
        res.status(500).json({
            message: 'Failed to add animal'
        });
    }
};

exports.updateAnimal = (req, res) => {
    res.status(501).json({
        message: 'Update not implemented yet'
    });
};

exports.deleteAnimal = (req, res) => {
    res.status(501).json({
        message: 'Delete not implemented yet'
    });
};
