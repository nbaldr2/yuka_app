const db = require('../config/db');

const getHistory = async (req, res) => {
    const userId = req.user.id;

    try {
        const history = await db.query(
            `SELECT h.id, h.scanned_at, p.* 
       FROM history h 
       JOIN products p ON h.product_id = p.id 
       WHERE h.user_id = $1 
       ORDER BY h.scanned_at DESC`,
            [userId]
        );

        res.json(history.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

const addToHistory = async (req, res) => {
    const userId = req.user.id;
    const { product_id } = req.body;

    if (!product_id) {
        return res.status(400).json({ error: 'Product ID is required' });
    }

    try {
        // Check if recently scanned (e.g., within last hour) to avoid duplicates
        const recentScan = await db.query(
            `SELECT * FROM history 
       WHERE user_id = $1 AND product_id = $2 
       AND scanned_at > NOW() - INTERVAL '1 hour'`,
            [userId, product_id]
        );

        if (recentScan.rows.length > 0) {
            // Update timestamp instead of inserting new row
            await db.query(
                'UPDATE history SET scanned_at = NOW() WHERE id = $1',
                [recentScan.rows[0].id]
            );
            return res.json({ message: 'History updated' });
        }

        // Insert new history record
        await db.query(
            'INSERT INTO history (user_id, product_id) VALUES ($1, $2)',
            [userId, product_id]
        );

        res.status(201).json({ message: 'Added to history' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

const getFavorites = async (req, res) => {
    const userId = req.user.id;

    try {
        const favorites = await db.query(
            `SELECT f.id as favorite_id, f.created_at as favorited_at, p.* 
       FROM favorites f 
       JOIN products p ON f.product_id = p.id 
       WHERE f.user_id = $1 
       ORDER BY f.created_at DESC`,
            [userId]
        );

        res.json(favorites.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

const addFavorite = async (req, res) => {
    const userId = req.user.id;
    const { product_id } = req.body;

    if (!product_id) {
        return res.status(400).json({ error: 'Product ID is required' });
    }

    try {
        await db.query(
            'INSERT INTO favorites (user_id, product_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
            [userId, product_id]
        );

        res.status(201).json({ message: 'Added to favorites' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

const removeFavorite = async (req, res) => {
    const userId = req.user.id;
    const { product_id } = req.params;

    try {
        await db.query(
            'DELETE FROM favorites WHERE user_id = $1 AND product_id = $2',
            [userId, product_id]
        );

        res.json({ message: 'Removed from favorites' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = {
    getHistory,
    addToHistory,
    getFavorites,
    addFavorite,
    removeFavorite
};
