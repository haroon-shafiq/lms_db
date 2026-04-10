import { Router } from "express";
import { createTeaching, getAllTeachings, deleteTeaching } from "../controllers/Teachings.controller.js";
const router = Router();

router.post("/", createTeaching);
router.get("/", getAllTeachings);
router.delete("/:id", deleteTeaching);

export default router;