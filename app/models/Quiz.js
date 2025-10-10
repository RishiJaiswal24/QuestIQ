import mongoose from "mongoose";
const { Schema, model } = mongoose;

const QuizSchema = new Schema(
  {
    email: { type: String, required: true, index: true },
    quizTakenAt: { type: Date, default: Date.now },
    topic: { type: String, required: false },
    difficulty: { type: String, required: false },
    type: { type: String, required: false },
    totalQuestions: { type: Number, required: false },
    questions: [
      {
        question: { type: String, required: true },
        userAnswer: { type: String, required: false },
        correctAnswer: { type: String, required: true },
        status: {
          type: String,
          enum: ["correct", "incorrect", "skipped"],
          required: true
        },
        options: [{ type: String }],
      }
    ],
  },
  { timestamps: true }
);

QuizSchema.index({ email: 1, quizTakenAt: -1 });

export default mongoose.models.Quiz || model("Quiz", QuizSchema);