"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";

export default function QuizBuilder() {
    const searchParams = useSearchParams();

    const router = useRouter();
    const [quiz, setQuiz] = useState({
        topic: searchParams.get("topic") || "",
        difficulty: "easy",
        type: "mcq",
        timer: 10,
        questions: 5,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Quiz Data:", quiz);
        router.push(
            `/quiz?topic=${quiz.topic}&difficulty=${quiz.difficulty}&type=${quiz.type}&timer=${quiz.timer}&noOfQuestion=${quiz.questions}`
        );

    };

    useEffect(() => {
        document.title = "Create Quiz – QuestIQ";
    }, []);

    return (
        <div className="flex flex-col md:flex-row h-screen overflow-hidden">
            {/* Left Side Image */}
            <div className="hidden md:flex md:w-1/2 h-screen">
                <img
                    src="https://i.pinimg.com/1200x/fa/ec/95/faec9556c53c996c838d8b86c2ac3228.jpg"
                    alt="Quiz illustration"
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="md:w-1/2 w-full h-screen flex items-center justify-center overflow-y-auto">
                <div className="md:w-2/3 w-full p-8">
                    <h1 className="text-2xl font-bold mb-6 text-center">
                        Create Your Quiz
                    </h1>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Topic */}
                        <input
                            type="text"
                            placeholder="Enter quiz topic"
                            className="w-full p-3 border-b-[1px] text-white bg-transparent outline-none"
                            value={quiz.topic}
                            onChange={(e) => setQuiz({ ...quiz, topic: e.target.value })}
                            required
                        />

                        {/* Difficulty */}
                        <select
                            className="w-full p-3 border-b-[1px] text-white bg-transparent outline-none"
                            value={quiz.difficulty}
                            onChange={(e) => setQuiz({ ...quiz, difficulty: e.target.value })}
                        >
                            <option className="text-black" value="easy">Easy</option>
                            <option className="text-black" value="medium">Medium</option>
                            <option className="text-black" value="hard">Hard</option>
                        </select>

                        {/* Type */}
                        <select
                            className="w-full p-3 border-b-[1px] text-white bg-transparent outline-none"
                            value={quiz.type}
                            onChange={(e) => setQuiz({ ...quiz, type: e.target.value })}
                        >
                            <option className="text-black" value="mcq">MCQ</option>
                            <option className="text-black" value="subjective">Subjective</option>
                        </select>

                        {/* Timer */}
                        <input
                            type="number"
                            min="1"
                            placeholder="Timer (minutes)"
                            className="w-full p-3 border-b-[1px] text-white bg-transparent outline-none"
                            value={quiz.timer}
                            onChange={(e) => setQuiz({ ...quiz, timer: e.target.value })}
                            required
                        />

                        {/* Questions */}
                        <input
                            type="number"
                            min="1"
                            max="50"
                            placeholder="Number of questions"
                            className="w-full p-3 border-b-[1px] text-white bg-transparent outline-none"
                            value={quiz.questions}
                            onChange={(e) => setQuiz({ ...quiz, questions: e.target.value })}
                            required
                        />

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full cursor-pointer p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                        >
                            Build Quiz
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
