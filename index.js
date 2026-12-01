require('dotenv').config();
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();

const routeTasks = require('./src/routes/tasks');

// Allow cross-origin requests from the configured frontend
app.use((req, res, next) => {
    const origin = req.headers.origin;

    if (origin && origin === process.env.FRONTEND_URL) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
        res.vary('Origin');

        if (req.method === 'OPTIONS') {
            return res.sendStatus(204);
        }
    }

    next();
});

// Configure static files and JSON request parsing
app.use(express.static(path.join(__dirname, 'client-vite/dist')));
app.use(bodyParser.json());

// Configure task API routes
app.use('/api/tasks', routeTasks, (req, res) => res.sendStatus(401));

// Serve the React application
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client-vite/dist/index.html'));
});

// Start the Express server
const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`listening on ${port}`);
});
