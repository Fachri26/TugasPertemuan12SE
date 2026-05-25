const express = require('express');
const mysql = require('mysql2');

const app = express();

const PORT = 3001;

app.use(express.json());

const db = mysql.createConnection({
    host: 'mysql',
    user: 'root',
    password: 'root',
    database: 'microservice_db'
});

db.connect((err) => {
    if (err) {
        console.log('Database connection failed');
        return;
    }

    console.log('Connected to MySQL');
});

app.get('/', (req, res) => {
    res.send('User Service Running');
});

app.get('/users', (req, res) => {

    db.query('SELECT * FROM users', (err, results) => {

        if (err) {
            res.status(500).json(err);
            return;
        }

        res.json(results);
    });

});

app.post('/users', (req, res) => {

    const { name } = req.body;

    db.query(
        'INSERT INTO users(name) VALUES(?)',
        [name],
        (err, result) => {

            if (err) {
                res.status(500).json(err);
                return;
            }

            res.json({
                message: 'User created',
                id: result.insertId
            });
        }
    );
});

app.put('/users/:id', (req, res) => {

    const { id } = req.params;
    const { name } = req.body;

    db.query(
        'UPDATE users SET name = ? WHERE id = ?',
        [name, id],
        (err, result) => {

            if (err) {
                res.status(500).json(err);
                return;
            }

            res.json({
                message: 'User updated'
            });

        }
    );

});

app.delete('/users/:id', (req, res) => {

    const { id } = req.params;

    db.query(
        'DELETE FROM users WHERE id = ?',
        [id],
        (err, result) => {

            if (err) {
                res.status(500).json(err);
                return;
            }

            res.json({
                message: 'User deleted'
            });

        }
    );

});

app.listen(PORT, () => {
    console.log(`User Service running on port ${PORT}`);
});