const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
app.use(express.json()); // Middleware para parsear el body en formato JSON

// Configuración del Pool de conexión a MySQL
// Ajusta el usuario y contraseña según tu entorno local
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '', // Reemplaza con tu contraseña de MySQL
    database: 'biblioteca'
});

// GET /usuarios: Devuelve la lista completa
app.get('/usuarios', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM usuarios');
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor al obtener usuarios' });
    }
});

// POST /usuarios: Recibe datos y los guarda
app.post('/usuarios', async (req, res) => {
    const { nombre, correo } = req.body;

    if (!nombre || !correo) {
        return res.status(400).json({ error: 'Nombre y correo son obligatorios' });
    }

    try {
        const [result] = await pool.query('INSERT INTO usuarios (nombre, correo) VALUES (?, ?)', [nombre, correo]);
        res.status(201).json({ 
            mensaje: 'Usuario creado con éxito',
            usuario: { id: result.insertId, nombre, correo } 
        });
    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor al crear el usuario' });
    }
});

// PUT /usuarios/:id: Actualiza correo o nombre
app.put('/usuarios/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, correo } = req.body;

    try {
        // COALESCE actualiza el campo solo si se envía en el body; si no, mantiene el actual
        const [result] = await pool.query(
            'UPDATE usuarios SET nombre = COALESCE(?, nombre), correo = COALESCE(?, correo) WHERE id = ?', 
            [nombre, correo, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }
        res.status(200).json({ mensaje: 'Usuario actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor al actualizar el usuario' });
    }
});

// DELETE /usuarios/:id: Borra al usuario
app.delete('/usuarios/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const [result] = await pool.query('DELETE FROM usuarios WHERE id = ?', [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }
        res.status(200).json({ mensaje: 'Usuario eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor al eliminar el usuario' });
    }
});

// GET /: Devuelve un mensaje de bienvenida
app.get('/', (req, res) => {
    res.json({ mensaje: 'Bienvenido a la API de Biblioteca' });
});

// Iniciar el servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});