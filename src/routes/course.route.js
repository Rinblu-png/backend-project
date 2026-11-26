import express from "express";
import {
  getCoursesByQuery,
  getCourseById,
  createCourse
} from "../controllers/course.controller.js";

const router = express.Router();

router.get("/", getCoursesByQuery);
router.get("/:id", getCourseById);
router.post("/", createCourse);

export default router;