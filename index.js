const express = require('express');
const app = express();

app.use(express.json());

// In-memory customers
let customers = [];
let nextId = 1;

/**
 * CREATE customer
 */
app.post('/api/customers', (req, res) => {
    const { name, email, phone } = req.body;

    if (!name || !email) {
        return res.status(400).json({ message: 'Name and email required' });
    }

    const customer = {
        id: nextId++,
        name,
        email,
        phone
    };

    customers.push(customer);
    res.status(201).json(customer);
});

/**
 * READ all customers
 */
app.get('/api/customers', (req, res) => {
    res.json(customers);
});

/**
 * UPDATE customer
 */
app.put('/api/customers/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const customer = customers.find(c => c.id === id);

    if (!customer) {
        return res.status(404).json({ message: 'Customer not found' });
    }

    customer.name = req.body.name || customer.name;
    customer.email = req.body.email || customer.email;
    customer.phone = req.body.phone || customer.phone;

    res.json(customer);
});

/**
 * DELETE customer
 */
app.delete('/api/customers/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const exists = customers.some(c => c.id === id);

    if (!exists) {
        return res.status(404).json({ message: 'Customer not found' });
    }

    customers = customers.filter(c => c.id !== id);
    res.json({ message: 'Customer deleted' });
});

/**
 * Test route for API
 */
app.get('/api/test', (req, res) => {
    res.json({ message: 'Backend is working at https://api.ayodh.site' });
});

/**
 * Root route for success message
 */
app.get('/', (req, res) => {
    res.json({ message: 'Backend is running successfully! Use /api/* for API endpoints.' });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running → https://api.ayodh.site`);
});
