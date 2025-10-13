"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuiz } from "../context/QuizContext";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function YourHistory() {
  const router = useRouter();
  const { quizData } = useQuiz();
  const session = useSession();

  useEffect(() => {
  const description =
    "View detailed quiz data and performance insights on QuestIQ. Analyze your answers, understand your strengths, and keep improving with every challenge.";

  let meta = document.querySelector('meta[name="description"]');
  if (meta) {
    meta.setAttribute("content", description);
  } else {
    meta = document.createElement("meta");
    meta.name = "description";
    meta.content = description;
    document.head.appendChild(meta);
  }

  document.title = "Quiz Data – QuestIQ";
}, []);


  useEffect(() => {
    if (!quizData) {
      router.push("/");
    }
  }, [quizData, router]);

  if (!quizData) {
    return <p className="p-6 text-center text-gray-500">Loading your quiz data...</p>;
  }

  const { metadata, quiz } = quizData;

  return (
    <>
      <div className="p-6 space-y-4 capitalize">
        <div className="flex flex-col items-center">
          <h1 className="text-3xl font-bold">&quot;{metadata?.topic}&quot; Your Quiz Result</h1>

          <div className="p-4 rounded-lg text-xl shadow">
            <p>
              <strong>Difficulty:</strong> {metadata?.difficulty}
            </p>
            <p>
              <strong>Type:</strong> <span className="uppercase">{metadata?.type}</span>
            </p>
          </div>

          {/* Warning for guest / non-logged-in users */}
          {!session?.data?.user && (
            <div className="mt-4 p-4 border-l-4 border-yellow-500 bg-yellow-100 text-yellow-800 rounded">
              ⚠️ You are viewing this quiz as a guest. If you reload or leave this page, your current quiz data will be lost. 
              To save and track your quizzes, please{" "}
              <Link href="/login" className="underline text-yellow-800 font-semibold">login</Link>.
            </div>
          )}
        </div>

        {/* Show questions */}
        <h2 className="text-xl font-semibold mt-6 mb-2">Questions Review:</h2>

        {quiz?.length > 0 ? (
          quiz.map((q, i) => (
            <div key={i} className="border p-4 rounded-lg mb-4 shadow-sm">
              <p className="font-semibold mb-2">
                Q{i + 1}. {q.question}
              </p>

              <ul className="space-y-1 mb-2">
                {q.options.map((opt, idx) => {
                  const isUser = opt === q.userAnswer;
                  const isCorrect = opt === q.correctAnswer;

                  return (
                    <li
                      key={idx}
                      className={`px-2 py-1 rounded ${isCorrect
                        ? "bg-green-700 text-white"
                        : isUser
                          ? "bg-red-600 text-white"
                          : ""
                      }`}
                    >
                      {opt}
                      {isUser && " ← (Your answer)"}
                      {isCorrect && ""}
                    </li>
                  );
                })}
              </ul>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={
                    q.status === "correct"
                      ? "text-green-600"
                      : q.status === "incorrect"
                        ? "text-red-600"
                        : "text-gray-500"
                  }
                >
                  {(q.status)}
                </span>
              </p>
            </div>
          ))
        ) : (
          <p>No questions found in quiz data.</p>
        )}
      </div>
    </>
  );
}
