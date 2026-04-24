const { z } = require('zod');
const PostModel = require('../models/postModel');

// Definir el esquema de validación con Zod
const postSchema = z.object({
    title: z.string().trim().min(1, 'El título no puede estar vacío'),
    content: z.string().trim().min(10, 'El contenido debe tener al menos 10 caracteres')
});

const PostController = {
    create: async (req, res) => {
        try {
            // 1. Validación de datos antes de tocar la BD
            const validatedData = postSchema.parse(req.body);

            // 2. Interacción con el modelo
            const insertId = await PostModel.createPost(validatedData.title, validatedData.content);
            
            res.status(201).json({ message: 'Post creado con éxito', id: insertId });
        } catch (error) {
            if (error instanceof z.ZodError) {
                return res.status(400).json({ errors: error.errors });
            }
            res.status(500).json({ message: 'Error interno del servidor', error: error.message });
        }
    },

    getAll: async (req, res) => {
        try {
            const posts = await PostModel.getAllPosts();
            res.status(200).json(posts);
        } catch (error) {
            res.status(500).json({ message: 'Error al obtener los posts', error: error.message });
        }
    }
};

module.exports = PostController;