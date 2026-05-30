const express = require('express');
const fs = require('fs');

const verifyToken =
require('../middleware/auth');

const router = express.Router();


// GET TODAS LAS TAREAS
router.get('/', verifyToken, (req, res) => {

    const tasks =
    JSON.parse(
        fs.readFileSync('./data/tasks.json')
    );

    res.json(tasks);
});


// CREAR TAREA
router.post('/', verifyToken, (req, res) => {

    const tasks =
    JSON.parse(
        fs.readFileSync('./data/tasks.json')
    );

    const task = {
        id: Date.now(),
        title: req.body.title
    };

    tasks.push(task);

    fs.writeFileSync(
        './data/tasks.json',
        JSON.stringify(tasks, null, 2)
    );

    res.json(task);
});


// ACTUALIZAR TAREA
router.put('/:id', verifyToken, (req, res) => {

    const tasks =
    JSON.parse(
        fs.readFileSync('./data/tasks.json')
    );

    const id = parseInt(req.params.id);

    const index =
    tasks.findIndex(
        task => task.id === id
    );

    if(index === -1){
        return res.status(404).json({
            message:'Tarea no encontrada'
        });
    }

    tasks[index].title =
    req.body.title;

    fs.writeFileSync(
        './data/tasks.json',
        JSON.stringify(tasks, null, 2)
    );

    res.json(tasks[index]);
});


// ELIMINAR TAREA
router.delete('/:id', verifyToken, (req, res) => {

    let tasks =
    JSON.parse(
        fs.readFileSync('./data/tasks.json')
    );

    const id =
    parseInt(req.params.id);

    tasks =
    tasks.filter(
        task => task.id !== id
    );

    fs.writeFileSync(
        './data/tasks.json',
        JSON.stringify(tasks, null, 2)
    );

    res.json({
        message:'Tarea eliminada'
    });
});


module.exports = router;