import express from "express";
import {
  login,
  createUser,
  getAllUsers,
} from "../controllers/user.controller.js";

const router = express.Router();

router.get("/", getAllUsers);
router.post("/", createUser);
router.post("/login", login);

export default router;
