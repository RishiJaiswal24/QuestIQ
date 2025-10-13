"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useQuiz } from "../context/QuizContext";

export default function HistoryPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [history, setHistory] = useState([]);
  const { setQuizData } = useQuiz();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "History – QuestIQ";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Review your past quizzes, track your progress, and see how your knowledge has evolved over time on QuestIQ."
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content =
        "Review your past quizzes, track your progress, and see how your knowledge has evolved over time on QuestIQ.";
      document.head.appendChild(meta);
    }
  }, []);

  useEffect(() => {
    const fetchHistory = async () => {
      if (!session?.user?.email) return;
      try {
        const res = await fetch("/api/getHistory");
        if (!res.ok) throw new Error("Failed to fetch history");
        const data = await res.json();
        setHistory(data.history || []);
      } catch (error) {
        console.error("Error loading history:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [session]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh]">
        <img
          src="https://i.pinimg.com/736x/4b/64/88/4b64889d358844f4dc024d2ecd1ed609.jpg"
          alt="Loading cat"
          className="w-40 h-40 rounded-2xl mb-4 animate-pulse"
        />
        <p className="text-gray-500 font-medium text-lg">
          Fetching your quiz history...
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="w-11/12 md:w-3/4 mx-auto my-10">
        <h1 className="text-4xl font-bold text-center mb-10">
          {session?.user?.name
            ? `${session.user.name}'s Quiz History`
            : "Your Quiz History"}
        </h1>

        {history.length === 0 ? (
          <div className="min-h-screen text-center text-gray-500">
            <p>No quiz history found.</p>
            <button
              onClick={() => router.push("/quizBuilder")}
              className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              Take Your First Quiz
            </button>
          </div>
        ) : (

          <div className="grid grid-cols-1 gap-6">
            {history.map((item, index) => {
              const correctAnswers = item.questions.filter(
                (q) => q.status === "correct"
              ).length;
              return (
                <div
                  key={index}
                  className="p-6 border border-gray-800 rounded-2xl shadow-lg hover:shadow-blue-500/20 transform hover:scale-[1.03] transition-transform duration-300 ease-out"
                >

                  <div className="flex justify-between flex-wrap items-center">
                    <h2 className="text-2xl font-semibold text-white capitalize">
                      {item.topic || "Unknown Topic"}
                    </h2>
                    <span className="text-sm text-gray-400">
                      {new Date(item.quizTakenAt || Date.now()).toLocaleString()}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-400">
                    <span className="bg-gray-800 px-3 py-1 rounded-lg capitalize">
                      Difficulty: {item.difficulty || "N/A"}
                    </span>
                    <span className="bg-gray-800 px-3 py-1 rounded-lg">
                      Type: <span className="uppercase">{item.type || "N/A"}</span>
                    </span>
                  </div>

                  <div className="mt-4 text-lg font-medium text-gray-300">
                    Correct Answers:{" "}
                    <span className="text-green-400 font-bold">
                      {correctAnswers}
                    </span>{" "}
                    /{" "}
                    <span className="text-blue-400 font-semibold">
                      {item.questions.length}
                    </span>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <button
                      onClick={() => {
                        setQuizData({
                          quiz: item.questions,
                          metadata: { topic: item.topic, difficulty: item.difficulty, type: item.type }
                        })
                        router.push("/quizdata");
                      }}
                      className="px-5 py-2 bg-blue-500 cursor-pointer text-white rounded-lg hover:bg-blue-600 transition"
                    >
                      View Details
                    </button>
                  </div>
                </div>

              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

