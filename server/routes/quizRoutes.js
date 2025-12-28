import express from "express";
import {
  generateQuiz,
  submitQuiz,
  getQuizHistory,
  getSingleQuiz,
} from "../controllers/quizController.js";

const router = express.Router();

router.post("/generate", generateQuiz);
router.post("/submit", submitQuiz);
router.get("/history/:userId", getQuizHistory);
router.get("/:quizId", getSingleQuiz);

export default router;
