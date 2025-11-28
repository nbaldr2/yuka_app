const db = require('../config/db');
const scoringEngine = require('../services/scoringEngine');
const openFoodFactsService = require('../services/openFoodFactsService');

const getProductByBarcode = async (req, res) => {
    const { barcode } = req.params;

    try {
        // 1. Check local DB
        const localProduct = await db.query('SELECT * FROM products WHERE barcode = $1', [barcode]);

        if (localProduct.rows.length > 0) {
            return res.json(localProduct.rows[0]);
        }

        // 2. Fetch from OpenFoodFacts
        const offProduct = await openFoodFactsService.getProductFromOFF(barcode);

        if (!offProduct) {
            return res.status(404).json({ error: 'Product not found' });
        }

        // 3. Score the product
        const scoreResult = scoringEngine.calculateScore(offProduct.nutrients, offProduct.additives);

        // 4. Determine category (simplified logic for now, default to 'Snacks' or similar if unknown)
        // In a real app, we'd map OFF categories to our DB categories
        // For now, let's try to find a matching category or default to ID 2 (Snacks)
        let categoryId = 2;

        // 5. Ensure additives is an array (OpenFoodFacts might return it in different formats)
        const additivesArray = Array.isArray(offProduct.additives)
            ? offProduct.additives
            : [];

        // 6. Save to DB
        const newProduct = await db.query(
            `INSERT INTO products
       (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING *`,
            [
                offProduct.barcode,
                offProduct.name,
                offProduct.brand,
                categoryId,
                offProduct.image_url,
                JSON.stringify(offProduct.nutrients),
                JSON.stringify(additivesArray),
                scoreResult.score,
                scoreResult.color,
                JSON.stringify(scoreResult.pros),
                JSON.stringify(scoreResult.cons)
            ]
        );

        res.json(newProduct.rows[0]);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

const createProduct = async (req, res) => {
    try {
        const { barcode, name, brand, category_id, image_url, nutrients, additives } = req.body;

        // Calculate score
        const scoreResult = scoringEngine.calculateScore(nutrients, additives);

        const newProduct = await db.query(
            `INSERT INTO products 
       (barcode, name, brand, category_id, image_url, nutrients, additives, score, color, pros, cons) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) 
       RETURNING *`,
            [
                barcode,
                name,
                brand,
                category_id,
                image_url,
                nutrients,
                additives,
                scoreResult.score,
                scoreResult.color,
                JSON.stringify(scoreResult.pros),
                JSON.stringify(scoreResult.cons)
            ]
        );

        res.status(201).json(newProduct.rows[0]);
    } catch (err) {
        console.error(err);
        if (err.code === '23505') { // Unique violation
            return res.status(400).json({ error: 'Product with this barcode already exists' });
        }
        res.status(500).json({ error: 'Server error' });
    }
};

const getAlternatives = async (req, res) => {
    const { id } = req.params;

    try {
        // Get original product to know its category and score
        const originalProduct = await db.query('SELECT category_id, score FROM products WHERE id = $1', [id]);

        if (originalProduct.rows.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }

        const { category_id, score } = originalProduct.rows[0];

        // Find better products in same category
        const alternatives = await db.query(
            `SELECT * FROM products 
       WHERE category_id = $1 
       AND score > $2 
       AND id != $3
       ORDER BY score DESC 
       LIMIT 10`,
            [category_id, score, id]
        );

        res.json(alternatives.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = {
    getProductByBarcode,
    createProduct,
    getAlternatives
};
