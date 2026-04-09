import { Router } from "express";
import { createClass, getAllClasses, getClassTeacher, getClassById, updateClass, deleteClass } from "../controllers/classes.controller.js";
const router = Router();

router.post("/",createClass);
router.get("/",getAllClasses);
router.get("/teacher/:id",getClassTeacher);
router.get("/:id",getClassById);
router.put("/:id",updateClass);
router.delete("/:id",deleteClass);

export default router;
