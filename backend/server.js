require('dotenv').config();

const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', require('./routes/auth'));
app.use('/tasks', require('./routes/tasks'));

const server = require('http').createServer(app);

const io = require('socket.io')(server, {
    cors: {
        origin: '*'
    }
});
io.use((socket, next) => {

    const token = socket.handshake.auth.token;

    if (!token) {
        return next(
            new Error('No autorizado')
        );
    }

    jwt.verify(
        token,
        process.env.JWT_SECRET,
        (err, user) => {

            if (err) {
                return next(
                    new Error('Token inválido')
                );
            }

            socket.user = user;

            next();
        }
    );
});
io.on('connection', (socket) => {

    console.log(
        socket.user.username +
        ' conectado'
    );

    socket.on('disconnect', () => {

        console.log(
            socket.user.username +
            ' desconectado'
        );
    });
});
server.listen(3000, () => {

    console.log(
        'Servidor ejecutándose en puerto 3000'
    );
});