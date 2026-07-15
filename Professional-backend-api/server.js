require('dotenv').config(); 

// imports
const express = require('express');
const mongoose = require('mongoose');
const app = express();

// Routing
const professionalRoutes = require('./routes/professionalsRoutes');
const authRoutes = require('./routes/authRoutes');
const protect = require('./middleware/authMiddleware');

app.use(express.json()); 

app.use('/api/professionals', protect, professionalRoutes);
app.use('/api/auth', authRoutes);

// database connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDB!'))
    .catch(err => {
        console.error('DB connection failed:', err);
        process.exit(1);
    });

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server on port ${PORT}`));