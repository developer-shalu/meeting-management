import express from 'express';
import { register, loginUser, getProfile } from '../controllers/authController.js';
import isAuthenticated from '../middleware/authMiddleware.js';

const router = express.Router();


/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     responses:
 *       201:
 *         description: User registered successfully
 */
router.post('/register', register);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login user
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post('/login', loginUser);
router.get('/profile', isAuthenticated, getProfile);

export default router;