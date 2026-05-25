const express = require('express');
const axios = require('axios');

const app = express();

const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('API Gateway Running');
});

app.get('/users', async (req, res) => {
    try {
        const response = await axios.get('http://user-service:3001/users');
        res.json(response.data);
    } catch (error) {
        res.status(500).json({
            message: 'Error connecting to user-service'
        });
    }
});

app.post('/users', async (req, res) => {

    try {

        const response = await axios.post(
            'http://user-service:3001/users',
            req.body
        );

        res.json(response.data);

    } catch (error) {

        res.status(500).json({
            message: 'Error creating user'
        });

    }

});

app.put('/users/:id', async (req, res) => {

    try {

        const response = await axios.put(
            `http://user-service:3001/users/${req.params.id}`,
            req.body
        );

        res.json(response.data);

    } catch (error) {

        res.status(500).json({
            message: 'Error updating user'
        });

    }

});

app.delete('/users/:id', async (req, res) => {

    try {

        const response = await axios.delete(
            `http://user-service:3001/users/${req.params.id}`
        );

        res.json(response.data);

    } catch (error) {

        res.status(500).json({
            message: 'Error deleting user'
        });

    }

});

app.get('/products', async (req, res) => {
    try {
        const response = await axios.get('http://product-service:3002/products');
        res.json(response.data);
    } catch (error) {
        res.status(500).json({
            message: 'Error connecting to product-service'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Gateway running on port ${PORT}`);
});