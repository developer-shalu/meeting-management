import express from "express";

import authMiddleware
from "../middleware/authMiddleware.js";

import {
  analyzeMeeting,
}
from "../controllers/analysisController.js";

const router = express.Router();


/**
 * @swagger
 * /api/analysis/{id}/analyze:
 *   post:
 *     summary: Analyze meeting transcript
 *     tags: [Analysis]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Analysis generated
 */
router.post(
  "/:id/analyze",
  authMiddleware,
  analyzeMeeting
);


export default router;