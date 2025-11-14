import express from "express";
import {
  showRegister,
  showLogin,
  registerUser,
  loginUser,
  showHome,
  logoutUser,
} from "../controllers/authController.js";

const router = express.Router();

router.get("/register", showRegister);
router.post("/register", registerUser);

router.get("/login", showLogin);
router.post("/login", loginUser);

router.get("/home", showHome);
router.get("/logout", logoutUser);

export default router;
