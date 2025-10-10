"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useQuiz } from "../context/QuizContext";
import { ToastContainer, toast } from 'react-toastify';
import { Bounce } from "react-toastify"


export default function QuizPlayer() {
    const router = useRouter();
    const { setQuizData } = useQuiz();
    const searchParams = useSearchParams();
    const session = useSession();

    // useStates 
    const [loading, setLoading] = useState(false);
    const [questions, setQuestions] = useState([]);
    const [current, setCurrent] = useState(0);
    const [answers, setAnswers] = useState({});
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [history, setHistory] = useState({ quiz: [], metadata: {} });
    const [resultStats, setResultStats] = useState({
        correct: 0,
        incorrect: 0,
        skipped: 0,
    });

    useEffect(() => {
        console.log("Updated history:", history);
    }, [history]);


    const chartCreation = [
        { name: "Correct", value: resultStats.correct },
        { name: "Incorrect", value: resultStats.incorrect },
        { name: "Skipped", value: resultStats.skipped },
    ];
    const COLORS = {
        Correct: "#1fd64a",
        Incorrect: "#dc3545",
        Skipped: "#007bff",
    };

    const topic = searchParams.get("topic") || "";
    const difficulty = searchParams.get("difficulty") || "easy";
    const type = searchParams.get("type") || "mcq";
    const time = searchParams.get("timer") || 5;
    const totalTime = time * 60;
    const numQuestions = searchParams.get("noOfQuestion") || 5;
    const [timeLeft, setTimeLeft] = useState(totalTime);


    useEffect(() => {
        if (!topic) return;
        const fetchQuestions = async () => {
            setLoading(true);
            try {
                const prompt = `Generate ${numQuestions} ${difficulty} level ${type} questions on ${topic} which can be humany completed in ${time}`;

                const res = await fetch("/api/ai", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ message: prompt }),
                });
                if (!res.ok) {
                    throw new Error(`API error: ${res.status}`);
                }

                const data = await res.json();

                if (data.result && Array.isArray(data.result)) {
                    setQuestions(data.result);
                } else if (data.error) {
                    console.error("API Error:", data.error);
                    toast("Failed to generate questions. Please try again.", {
                        position: "bottom-left",
                        autoClose: 5000,
                        hideProgressBar: false,
                        closeOnClick: false,
                        pauseOnHover: true,
                        draggable: true,
                        progress: undefined,
                        theme: "dark",
                        transition: Bounce,
                    });
                } else {
                    console.error("Unexpected response:", data);
                }
            } catch (error) {
                console.error("Error fetching questions:", error);
                toast("Something went wrong. Please try again.", {
                    position: "bottom-left",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "dark",
                    transition: Bounce,
                });
            } finally {
                setLoading(false);
            }
        };

        fetchQuestions();
    }, [topic, difficulty, type, numQuestions]);

    const filteredData = chartCreation.filter(item => item.value > 0);

    useEffect(() => {
        if (isFinished || questions.length === 0) return;

        if (timeLeft <= 0) {
            handleSubmit();
            return;
        }

        const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
        return () => clearTimeout(timer);
    }, [timeLeft, isFinished, questions.length]);

    const handleSelect = (opt) => {
        setAnswers((prev) => ({ ...prev, [current]: opt }));
    };

    const handleNext = () => {
        if (current < questions.length - 1) {
            setCurrent((prev) => prev + 1);
        }
    };

    const handlePrev = () => {
        if (current > 0) {
            setCurrent((prev) => prev - 1);
        }
    };

    const handleSkip = () => {
        if (current === questions.length - 1) {
            handleSubmit();
        } else {
            setCurrent((prev) => prev + 1);
        }
    };

    //counting score 
    const handleSubmit = async () => {
        toast("Quiz Submitted!", {
            position: "bottom-left",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        let correct = 0;
        let incorrect = 0;
        let skipped = 0;

        const questionAnswered = questions.map((q, idx) => {
            const userAnswer = answers[idx] || null;
            const isCorrect = answers[idx] === q.answer;
            const status = !userAnswer ? "skipped" : isCorrect ? "correct" : "incorrect"

            if (!userAnswer) skipped++;
            else if (isCorrect) correct++;
            else incorrect++;

            return {
                question: q.text,
                userAnswer,
                correctAnswer: q.answer,
                status,
                options: q.options,
            }
        })

        setScore(correct);
        setResultStats({ correct, incorrect, skipped });
        setIsFinished(true);


        const currentQuiz = {
            quiz: questionAnswered,
            metadata: { topic, difficulty, type },
        }

        setQuizData(currentQuiz)

        console.log("history stored to local", history);

        const userEmail = session?.data?.user?.email;

        if (userEmail) {
            const historydata = {
                email: userEmail,
                quiz: questionAnswered,
                metadata: { topic, difficulty, type },
            }

            try {
                const res = await fetch("/api/saveHistory", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(historydata),
                });
                if (!res.ok) {
                    throw new Error(`Failed to save : ${res.status}`)
                }
                const result = await res.json();
            } catch (error) {
                console.log("Failed to save quiz: ", error);
            }
        }
        else {
            console.log("Guest or non loggedin user so no data saved");
        }
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60).toString().padStart(2, "0");
        const s = (seconds % 60).toString().padStart(2, "0");
        return `${m}:${s}`;
    };

    // cat Loading 
    const catImages = [
        "https://i.pinimg.com/736x/12/ed/5d/12ed5de89958154383e14f6739b90243.jpg",
        "https://i.pinimg.com/736x/70/27/82/70278271b61d65caf231fe6be083805a.jpg",
        "https://i.pinimg.com/736x/ca/d8/96/cad896cd7d46971543cd0ddc468a89e9.jpg",
        "https://i.pinimg.com/736x/4b/64/88/4b64889d358844f4dc024d2ecd1ed609.jpg",
    ];

    const messages = [
        "Meow! Searching for your quiz questions… 🐾",
        "Sniffing around the database… 🐱",
        "Pawing through some hard-to-find questions… 😼",
        "Almost there… stretching my paws… 🐾",
    ];

    const [currentImage, setCurrentImage] = useState(0);
    const [currentMessage, setCurrentMessage] = useState(0);

    useEffect(() => {
        const imageInterval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % catImages.length);
            setCurrentMessage((prev) => (prev + 1) % messages.length);
        }, 2500);

        return () => clearInterval(imageInterval);
    }, []);

    // loading screen
    if (loading) {
        return (
            <div className="mx-auto mt-12 p-8 text-center">
                <span className="block pb-7 font-semibold text-xl">Loading...</span>
                <img
                    src={catImages[currentImage]}
                    alt="Funny cat loading"
                    className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-md max-h-64 object-cover rounded-2xl mb-4 shadow-lg animate-pulse mx-auto"
                />
                <p className="text-lg font-medium mb-4">{messages[currentMessage]}</p>
                <p className="text-sm text-gray-400">
                    If something goes wrong… blame the developer. Feedback is highly
                    appreciated!
                </p>
            </div>
        );
    }

    // problem loading
    if (!loading && questions.length === 0 && !isFinished) {
        return (
            <div className="flex items-center justify-center min-h-[89vh] px-4">
                <p className="text-center text-lg font-medium">
                    No questions available. Please{" "}
                    <Link className="text-blue-500 underline" href="/quizBuilder">
                        try again!
                    </Link>
                </p>
            </div>
        );
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
            {!isFinished ? (
                <>
                    <div className="w-[98vw] md:w-1/2 mx-auto mb-6 mt-12 border-2 border-gray-800 p-8 rounded-2xl shadow-lg">
                        <div className="mb-6">
                            <div className="flex justify-between text-sm font-medium mb-1">
                                <span>Quiz Timer:</span>
                                <span>{formatTime(timeLeft)}</span>
                            </div>
                            <div className="w-full h-2 bg-gray-300 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-blue-500 transition-all duration-1000"
                                    style={{
                                        width: `${(timeLeft / totalTime) * 100}%`,
                                    }}
                                ></div>
                            </div>
                        </div>

                        {/* Question */}
                        <h2 className="text-xl font-bold mb-6">
                            Q{current + 1}. {questions[current]?.text || "Untitled Question"}
                        </h2>

                        {/* Options */}
                        <div className="space-y-3 mb-6">
                            {questions[current]?.options?.map((opt, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleSelect(opt)}
                                    className={`w-full text-left px-4 py-3 cursor-pointer rounded-lg border flex items-center gap-3 transition
                  ${answers[current] === opt
                                            ? "bg-white text-gray-950 border-2 border-blue-500"
                                            : "border-gray-300 hover:bg-gray-900 hover:text-white"
                                        }`}
                                >
                                    <span
                                        className={`w-7 h-7 flex items-center justify-center rounded-md border
                    ${answers[current] === opt
                                                ? "border-blue-500 text-gray-950"
                                                : "border-gray-950 text-white"
                                            }`}
                                    >
                                        {idx + 1}
                                    </span>
                                    {opt}
                                </button>
                            ))}
                        </div>

                        {/* Actions */}
                        <div className="flex justify-between">
                            <button
                                onClick={handlePrev}
                                disabled={current === 0}
                                className={`px-6 py-2 rounded-lg font-semibold transition ${current === 0
                                    ? "bg-gray-400 cursor-not-allowed"
                                    : "bg-gray-700 hover:bg-gray-600 text-white"
                                    }`}
                            >
                                Prev
                            </button>
                            <div className="flex gap-2">
                                <button
                                    onClick={handleSkip}
                                    className="px-6 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-600 transition"
                                >
                                    Skip
                                </button>
                                {current === questions.length - 1 ? (
                                    <button
                                        onClick={handleSubmit}
                                        className="px-6 py-2 rounded-lg font-semibold bg-green-500 hover:bg-green-600 text-white transition"
                                    >
                                        Submit
                                    </button>
                                ) : (
                                    <button
                                        onClick={handleNext}
                                        disabled={!answers[current]}
                                        className={`px-6 py-2 rounded-lg font-semibold ${answers[current]
                                            ? "bg-blue-500 hover:bg-blue-600 text-white"
                                            : "bg-gray-400 cursor-not-allowed"
                                            } transition`}
                                    >
                                        Next
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                // ✅ Quiz End Results
                <>
                    <div className="text-center w-2/3 mx-auto my-4">
                        <h2 className="text-4xl font-bold mb-4">Your Quiz Results</h2>
                        <div className="w-full flex flex-col md:flex-row">
                            {/* Text & Button Section */}
                            <div className="flex flex-col justify-center text-2xl text-start w-full md:w-1/3">
                                <span>Total Questions: {questions.length}</span>
                                <span>Correct Answers: {resultStats.correct}</span>
                                <span>Skipped: {resultStats.skipped}</span>
                                <span>Incorrect Answers: {resultStats.incorrect}</span>

                                <div className="mt-6">
                                    <p className="text-lg font-semibold mb-2 text-gray-700">
                                        Want to review your previous quizzes?
                                    </p>
                                    <button
                                        onClick={() => router.push("/quizdata")}
                                        className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow hover:bg-blue-600 transition-colors duration-200"
                                    >
                                        View Quiz History
                                    </button>
                                </div>
                            </div>

                            <div className="w-full md:w-2/3 flex justify-center items-center p-4">
                                <ResponsiveContainer width="100%" height={400}>
                                    <PieChart>
                                        <Pie
                                            data={filteredData}
                                            cx="50%"
                                            cy="50%"
                                            labelLine={false}
                                            label={({ name, percent }) =>
                                                `${name} ${(percent * 100).toFixed(0)}%`
                                            }
                                            outerRadius="70%"
                                            dataKey="value"
                                        >
                                            {filteredData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </>
    );
}
