
const express = require('express');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Store submitted feedback
let feedbackList = [];

// Home route
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Server health route
app.get('/health', (req, res) => {
    res.json({
        status: 'Server is running successfully',
        message: 'Dynamic Feedback App is working!'
    });
});

// Submit feedback
app.post('/feedback', (req, res) => {
    const { name, message } = req.body;

    if (!name || !message) {
        return res.status(400).json({
            error: 'Please enter your name and feedback.'
        });
    }

    const newFeedback = {
        id: feedbackList.length + 1,
        name,
        message
    };

    feedbackList.push(newFeedback);

    res.json({
        success: true,
        message: 'Thank you for your feedback, ' + name + '!'
    });
});

// View all feedback
app.get('/feedback', (req, res) => {
    res.json(feedbackList);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
