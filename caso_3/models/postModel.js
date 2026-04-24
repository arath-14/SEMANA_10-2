const pool = require('../config/db');

const PostModel = {
    createPost: async (title, content) => {
        const [result] = await pool.query(
            'INSERT INTO posts (title, content) VALUES (?, ?)',
            [title, content]
        );
        return result.insertId;
    },

    getAllPosts: async () => {
        const [rows] = await pool.query('SELECT * FROM posts ORDER BY created_at DESC');
        return rows;
    }
};

module.exports = PostModel;