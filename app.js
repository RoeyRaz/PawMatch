const express = require('express');
const app = express();
app.use(express.json({ limit: '100kb' }));

// ייבוא קבצי הנתיבים
const animalsRoutes = require('./routes/animals');
const sheltersRoutes = require('./routes/shelters');

// הגדרת הנתיב לדף הבית
app.get('/', (req, res) => {
    res.send('Welcome to PawMatch');
});

// חיבור הראוטים לכתובות
app.use('/api/animals', animalsRoutes);
app.use('/api/shelters', sheltersRoutes);

// נתיב שגיאה 404
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

// הרצת השרת על פורט 3000
app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({ message: 'Invalid JSON body' });
    }
    if (error.type === 'entity.too.large') {
        return res.status(413).json({ message: 'Request body too large' });
    }
    // Do not expose SQL statements, parameters or connection details.
    console.error('Request failed:', error.code || error.name);
    res.status(500).json({ message: 'Internal server error' });
});

if (require.main === module) {
    const port = Number(process.env.PORT || 3000);
    app.listen(port, () => console.log(`Server is running on port ${port}`));
}

module.exports = app;
