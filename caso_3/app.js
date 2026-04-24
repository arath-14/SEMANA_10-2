const express = require('express');
require('dotenv').config();
const postRoutes = require('./routes/postRoutes');

const app = express();
app.use(express.json());

// Ruta raíz
app.get('/', (req, res) => {
    res.json({ mensaje: 'Bienvenido a la API de Posts' });
});

// Montar rutas
app.use('/api', postRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});