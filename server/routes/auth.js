// Mounted at /user — registration, login, logout
import { Router } from "express";
import { loginLimiter, registerLimiter } from "../middlewares/rateLimit.js";
import asyncHandler from "../utils/asyncHandler.js";
import { loginUser, logoutUser, registerUser } from "../controllers/authController.js";

const router = Router();

router.post("/register", registerLimiter, asyncHandler(registerUser));
router.post("/login", loginLimiter, asyncHandler(loginUser));
router.get("/logout", logoutUser);

export default router;
