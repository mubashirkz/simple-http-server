const fs = require('fs');
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// POST route
app.post('/contact', (req, res) => {
    const { name, email, message } = req.body;

    const newMessage = `
------------------------
Name: ${name}
Email: ${email}
Message: ${message}
------------------------
`;

    fs.appendFile('messages.txt', newMessage, (err) => {
        if (err) {
            console.error(err);
            res.send("Error saving message ❌");
        } else {
            console.log("Message saved successfully ✅");
            res.send(`<h1>Thank you ${name}! ✅</h1><p>Your message has been saved.</p><a href="/">Go Home</a>`);
        }
    });
});

// 404
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});