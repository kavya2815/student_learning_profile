import express from "express";

import {
  fetchStudents,
  fetchStudentById,
  searchStudentData,
} from "../controllers/studentController.js";

const router = express.Router();

router.get("/search", searchStudentData);

router.get("/:id", fetchStudentById);

router.get("/", fetchStudents);

export default router;