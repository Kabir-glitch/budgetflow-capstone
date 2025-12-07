const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory data store
let transactions = [];

// GET /api/transactions - Get all transactions
app.get('/api/transactions', (req, res) => {
    res.json(transactions);
});

// POST /api/transactions - Add a new transaction
app.post('/api/transactions', (req, res) => {
    const { description, amount, type } = req.body;

    if (!description || !amount || !type) {
        return res.status(400).json({ error: 'Please provide all fields' });
    }

    const newTransaction = {
        id: Date.now(),
        description,
        amount: parseFloat(amount),
        type,
        date: new Date().toISOString()
    };

    transactions.push(newTransaction);
    res.status(201).json(newTransaction);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
