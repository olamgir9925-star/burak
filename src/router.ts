import express from "express";
const router = express.Router();
import memberController from "./controllers/member.controller";

router.post("/login/process", memberController.login);
router.post("/signup", memberController.signup);

export default router;