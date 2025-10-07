const express = require('express');
const fs = require('fs');
const app = express();
const https = require('https');
const http = require('http');
const port = 3000;

app.use(express.json());

app.post('/api/data', (req, res) => {
    const requestData = req.body;
    console.log('Received data:', requestData);
    res.status(200).send('Data received successfully');
});

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.get('/status', (req, res) => {
    res.json({ status: 'Server is running' });
}
);

app.get('/time', (req, res) => {
    res.json({ time: new Date().toISOString() });
});

app.get('/headers', (req, res) => {
    res.json({ headers: req.headers });
}); 

app.post('/signup', (req, res) => {
    const { username, password } = req.body;
    if (username && password) {
        res.status(201).send('User signed up successfully');
    } else {
        res.status(400).send('Username and password are required');
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});