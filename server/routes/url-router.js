import express from "express";
import {
  createShortUrl,
  getUserUrls,
  redirectUrl,
} from "../controllers/url-controller.js";
import { authMiddleware } from "../middlewares/auth-middleware.js";

const router = express.Router();

router.post("/shorten", authMiddleware, createShortUrl);
router.get("/my-urls", authMiddleware, getUserUrls);

router.get("/u/:shortCode", redirectUrl);

export default router;
