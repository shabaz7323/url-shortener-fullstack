import express from "express";
import { shortenUrl, redirectUrl, getStats, getUserUrls } from "../controllers/urlController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * Shorten a long URL (requires auth)
 */
router.post("/api/shorten", requireAuth, shortenUrl);

/**
 * Redirect shortId
 */
router.get("/:shortId", redirectUrl);

/**
 * Stats
 */
router.get("/api/stats/:shortId", getStats);

/**
 * User's URLs (protected)
 */
router.get("/api/user/urls", requireAuth, getUserUrls);

export default router;
