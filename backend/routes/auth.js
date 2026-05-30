const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const fs = require('fs');

const router = express.Router();

router.post('/register', async (req, res) => {

    const { username, password } = req.body;

    const users =
        JSON.parse(fs.readFileSync('./data/users.json'));

    const existe =
        users.find(u => u.username === username);

    if (existe) {
        return res.status(400).json({
            message: 'Usuario existente'
        });
    }

    const hash =
        await bcrypt.hash(password, 10);

    users.push({
        username,
        password: hash
    });

    fs.writeFileSync(
        './data/users.json',
        JSON.stringify(users, null, 2)
    );

    res.json({
        message: 'Usuario registrado'
    });
});

router.post('/login', async (req, res) => {

    const { username, password } = req.body;

    const users =
        JSON.parse(fs.readFileSync('./data/users.json'));

    const user =
        users.find(u => u.username === username);

    if (!user) {
        return res.status(401).json({
            message: 'Usuario incorrecto'
        });
    }

    const valido =
        await bcrypt.compare(
            password,
            user.password
        );

    if (!valido) {
        return res.status(401).json({
            message: 'Contraseña incorrecta'
        });
    }

    const token = jwt.sign(
        { username },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );

    res.json({ token });
});

module.exports = router;