const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authenticateToken = require('../middleware/authMiddleware');

/**
 * @swagger
 * /user/history:
 *   get:
 *     summary: Get user scan history
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of scanned products
 */
router.get('/history', authenticateToken, userController.getHistory);

/**
 * @swagger
 * /user/history:
 *   post:
 *     summary: Add product to history
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - product_id
 *             properties:
 *               product_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Added to history
 */
router.post('/history', authenticateToken, userController.addToHistory);

/**
 * @swagger
 * /user/favorites:
 *   get:
 *     summary: Get user favorites
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of favorite products
 */
router.get('/favorites', authenticateToken, userController.getFavorites);

/**
 * @swagger
 * /user/favorites:
 *   post:
 *     summary: Add product to favorites
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - product_id
 *             properties:
 *               product_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Added to favorites
 */
router.post('/favorites', authenticateToken, userController.addFavorite);

/**
 * @swagger
 * /user/favorites/{product_id}:
 *   delete:
 *     summary: Remove product from favorites
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: product_id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Removed from favorites
 */
router.delete('/favorites/:product_id', authenticateToken, userController.removeFavorite);

module.exports = router;
