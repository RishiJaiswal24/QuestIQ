import connectDB from "@/app/db/connectDb";
import Quiz from "@/app/models/Quiz";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        await connectDB();
        const body = await req.json();

        const { email, quiz, metadata } = body;

        if (!email) {
            return NextResponse.json({ message: "No email found." }, { status: 400 });
        }
        if (!quiz || !Array.isArray(quiz)) {
            console.error("Invalid quiz data:", quiz);
            return NextResponse.json({ message: "Invalid quiz data" }, { status: 400 });
        }

        console.log("📧 Email:", email);
        console.log("📝 Number of questions:", quiz.length);
        console.log("⚙️ Metadata:", metadata);

        const isValidQuiz = quiz.every(q => 
            q.question && 
            q.correctAnswer && 
            q.status && 
            ['correct', 'incorrect', 'skipped'].includes(q.status)
        );

        if (!isValidQuiz) {
            console.error("❌ Invalid quiz structure:", quiz);
            return NextResponse.json({ 
                message: "Quiz data structure is invalid",
                error: "Each question must have: question, correctAnswer, and status"
            }, { status: 400 });
        }

        // Create new quiz document
        const newQuiz = await Quiz.create({
            email,
            quizTakenAt: new Date(),
            topic: metadata?.topic || "Unknown",
            difficulty: metadata?.difficulty || "easy",
            type: metadata?.type || "mcq",
            totalQuestions: quiz.length,
            questions: quiz,
        });

        
        return NextResponse.json({ 
            message: "Quiz history saved successfully",
            success: true,
            quizId: newQuiz._id
        }, { status: 200 });

    } catch (err) {
        console.error(" Error saving quiz:", err);
        console.error("Error stack:", err.stack);
        
        return NextResponse.json({ 
            message: "Server Error", 
            error: err.message,
            details: err.toString()
        }, { status: 500 });
    }
}