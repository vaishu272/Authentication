import express from "express";
import {
  register,
  login,
  user,
  logout,
  refreshAccessToken,
} from "../controllers/auth-controller.js";
import { validate } from "../middlewares/validate-middleware.js";
import { loginSchema, signupSchema } from "../validators/auth-validator.js";
import { authMiddleware } from "../middlewares/auth-middleware.js";
import { upload } from "../middlewares/uploadMiddleware.js";
import { galleryUpload } from "../middlewares/gallery-upload-middleware.js";
import {
  fetchGalleryImages,
  updateProfile,
  uploadGallery,
} from "../controllers/image-controller.js";

const router = express.Router();

router.post("/register", validate(signupSchema), register);

router.post("/login", validate(loginSchema), login);

router.post("/refresh", refreshAccessToken);

router.put(
  "/profile",
  authMiddleware,
  upload.single("profileImage"),
  updateProfile,
);

router.post(
  "/upload",
  authMiddleware,
  galleryUpload.array("galleryImages", 10),
  uploadGallery,
);

router.get("/gallery", authMiddleware, fetchGalleryImages);

router.get("/user", authMiddleware, user);

router.post("/logout", logout);

export default router;
