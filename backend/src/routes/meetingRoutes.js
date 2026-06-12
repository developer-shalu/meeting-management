import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  createMeeting,
  getMeetings,
  getMeetingById,
} from "../controllers/meetingController.js";

const router = express.Router();

/**
 * @swagger
 * /api/meetings:
 *   post:
 *     summary: Create Meeting
 *     tags: [Meetings]
 *     responses:
 *       201:
 *         description: Meeting created
 */

router.post(
  "/",
  authMiddleware,
  createMeeting
);


/**
 * @swagger
 * /api/meetings:
 *   get:
 *     summary: Get all meetings
 *     tags: [Meetings]
 *     responses:
 *       200:
 *         description: List of meetings
 */
router.get(
  "/",
  authMiddleware,
  getMeetings
);

/**
 * @swagger
 * /api/meetings/{id}:
 *   get:
 *     summary: Get meeting by ID
 *     tags: [Meetings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Meeting details
 */
router.get(
  "/:id",
  authMiddleware,
  getMeetingById
);

export default router;