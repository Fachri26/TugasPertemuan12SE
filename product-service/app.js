const express = require('express');

const app = express();

const PORT = 3002;

app.use(express.json());

const products = [
    {
        id: 1,
        name: 'Laptop'
    }
];

app.get('/', (req, res) => {
    res.send('Product Service Running');
});

app.get('/products', (req, res) => {
    res.json(products);
});

app.listen(PORT, () => {
    console.log(`Product Service running on port ${PORT}`);
});