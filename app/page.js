"use client";
import { useRef, useState, useEffect } from "react";
import D3WordCloud from "react-d3-cloud";
import Link from "next/link";

// Mock session hook for demo
const useSession = () => {
  return { data: { user: { role: "user" } } };
};

export default function Home() {
  const { data: session } = useSession();
  const data = [
    // Engineering / Tech (7)
    { text: "AI & ML", value: 140 },
    { text: "Robotics", value: 12 },
    { text: "Programming", value: 613 },
    { text: "Space Tech", value: 11 },
    { text: "IoT", value: 100 },
    { text: "Engineering Innovations", value: 12 },
    { text: "Web Development", value: 711 },

    // Medical / Health (5)
    { text: "Human Anatomy", value: 130 },
    { text: "Nutrition", value: 11 },
    { text: "Vaccines", value: 310 },
    { text: "Mental Health", value: 712 },
    { text: "Medical Discoveries", value: 10 },

    // General Knowledge / Kids / Nature / Non-Science (7)
    { text: "World Capitals", value: 12 },
    { text: "Riddles", value: 911 },
    { text: "Wildlife", value: 312 },
    { text: "Climate Change", value: 190 },
    { text: "Weird Facts", value: 11 },
    { text: "Science Oddities", value: 10 },
    { text: "Cultural Festivals", value: 9 }
  ];
  const cloudRef = useRef(null);
  const mobileCloudRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [mobileDimensions, setMobileDimensions] = useState({ width: 0, height: 0 });
  const originalTransforms = useRef(new Map());
  const mobileOriginalTransforms = useRef(new Map());

  // Desktop dimensions
  useEffect(() => {
    const updateDimensions = () => {
      if (cloudRef.current) {
        const { clientWidth, clientHeight } = cloudRef.current;
        setDimensions({ width: clientWidth, height: clientHeight });
      }
    };

    const timeoutId = setTimeout(updateDimensions, 100);
    const handleResize = () => {
      updateDimensions();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      if (cloudRef.current) {
        const { clientWidth, clientHeight } = cloudRef.current;
        setDimensions({ width: clientWidth, height: clientHeight });
      }
    });

    if (cloudRef.current) {
      observer.observe(cloudRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Mobile dimensions
  useEffect(() => {
    const updateMobileDimensions = () => {
      if (mobileCloudRef.current) {
        const { clientWidth, clientHeight } = mobileCloudRef.current;
        setMobileDimensions({ width: clientWidth, height: clientHeight });
      }
    };

    const timeoutId = setTimeout(updateMobileDimensions, 100);
    const handleResize = () => {
      updateMobileDimensions();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      if (mobileCloudRef.current) {
        const { clientWidth, clientHeight } = mobileCloudRef.current;
        setMobileDimensions({ width: clientWidth, height: clientHeight });
      }
    });

    if (mobileCloudRef.current) {
      observer.observe(mobileCloudRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const fontSizeMapper = (word) => {
    return Math.log2(word.value) * 3 + 16;
  };

  // Mobile font size mapper (slightly smaller)
  const mobileFontSizeMapper = (word) => {
    return Math.log2(word.value) * 2.5 + 12;
  };

  // Desktop handlers
  const handleWordMouseOver = (event, d) => {
    const element = event.target;
    element.style.cursor = "pointer";
    
    if (!originalTransforms.current.has(d.text)) {
      const transform = element.getAttribute("transform") || "";
      originalTransforms.current.set(d.text, transform);
    }

    element.setAttribute("text-decoration", "underline");
    
    const originalTransform = originalTransforms.current.get(d.text);
    const match = originalTransform.match(/translate\(([^,]+),([^)]+)\)/);
    if (match) {
      const x = parseFloat(match[1]);
      const y = parseFloat(match[2]);
      element.setAttribute("transform", `translate(${x},${y}) scale(1.2)`);
    }
    
    element.style.transition = "all 0.2s ease";
  };

  const handleWordMouseOut = (event, d) => {
    const element = event.target;
    element.removeAttribute("text-decoration");
    
    const originalTransform = originalTransforms.current.get(d.text);
    if (originalTransform) {
      element.setAttribute("transform", originalTransform);
    }
  };

  // Mobile handlers (no hover effect, just click)
  const handleMobileWordClick = (event, d) => {
    window.location.href = `/quizBuilder?topic=${d.text}`;
  };

  const handleWordClick = (event, d) => {
    window.location.href = `/quizBuilder?topic=${d.text}`;
  };

  return (
    <div className="w-full min-h-screen bg-gray-950 text-white p-4">
      <div className="w-[86vw] my-4 mx-auto">
        <div className="flex gap-4 items-end">
          <h1 className="font-bold text-2xl">Quizzes That Entertain and Prepare</h1>
          <div className="hidden md:block bg-gray-800 p-2 py-1 hover:underline text-gray-300 cursor-pointer rounded-full text-sm">
            what is this?
          </div>
        </div>

        <div className="">
          <div className="flex my-2.5 gap-3">
            <div className="md:block hidden w-1/2 border-2 border-gray-800 px-8 py-4 rounded-2xl hover:border-gray-700 transition-colors">
              <div className="flex items-center justify-between">
                <h1 className="text-xl">Quiz Me!</h1>
                <span className="text-2xl">📝</span>
              </div>
              <div className="text-sm text-gray-400 pt-2">
                Challenge yourself to a quiz with a topic of your choice
              </div>
            </div>

            {session && session.user.role !== "guest" ? (
              <div className="md:block hidden w-1/2 border-2 border-gray-800 px-8 py-4 rounded-2xl hover:border-gray-700 transition-colors">
                <div className="flex items-center justify-between">
                  <h1 className="text-xl">History</h1>
                  <span className="text-2xl">📚</span>
                </div>
                <div className="text-sm text-gray-400 pt-2">
                  Check your previous Quiz Attempted
                </div>
              </div>
            ) : (
              <div className="w-1/2 border-2 border-gray-800 px-8 py-4 rounded-2xl hover:border-gray-700 transition-colors">
                <div className="flex items-center justify-between">
                  <h1 className="text-xl">Explore Topics</h1>
                  <span className="text-2xl">🔍</span>
                </div>
                <div className="text-sm text-gray-400 pt-2">
                  Discover new quiz topics and sharpen your knowledge
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col md:flex-row gap-3">  
            <div className="wfull md:w-2/3 border-2 border-gray-800 px-8 py-4 rounded-2xl">
              <div className="flex items-center justify-between">
                <h1 className="text-xl">Top Topics</h1>
              </div>
              <div className="text-sm text-gray-400 pt-2">Most popular quiz topics</div>
              <div className="h-[1px] my-1 bg-gray-800"></div>
              
              {/* Desktop Word Cloud */}
              <div
                ref={cloudRef}
                className="hidden md:block wordCloud w-full h-[550px] my-4 relative"
                style={{ minHeight: "550px" }}
              >
                {dimensions.width > 0 && dimensions.height > 0 ? (
                  <D3WordCloud
                    className="cursor-pointer"
                    data={data}
                    fontSize={fontSizeMapper}
                    rotate={() => 0}
                    padding={5}
                    fill={() => "white"}
                    width={dimensions.width}
                    height={dimensions.height}
                    onWordMouseOver={handleWordMouseOver}
                    onWordMouseOut={handleWordMouseOut}
                    onWordClick={handleWordClick}
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400">
                    Loading word cloud...
                  </div>
                )}
              </div>

              {/* Mobile Word Cloud */}
              <div
                ref={mobileCloudRef}
                className="block md:hidden wordCloud w-full h-[400px] my-4 relative"
                style={{ minHeight: "400px" }}
              >
                {mobileDimensions.width > 0 && mobileDimensions.height > 0 ? (
                  <D3WordCloud
                    className="cursor-pointer"
                    data={data}
                    fontSize={mobileFontSizeMapper}
                    rotate={() => 0}
                    padding={3}
                    fill={() => "white"}
                    width={mobileDimensions.width}
                    height={mobileDimensions.height}
                    onWordClick={handleMobileWordClick}
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400">
                    Loading word cloud...
                  </div>
                )}
              </div>
            </div>

            <div className="wfull md:w-1/3 border-2 border-gray-800 px-8 py-6 rounded-2xl flex flex-col justify-between bg-gray-900 text-white">
              <div className="hidden md:block mb-6">
                <h2 className="text-xl font-bold mb-2">Welcome to QuizIQ</h2>
                <p className="text-gray-300 text-sm">
                  QuizIQ is your go-to platform for interactive, engaging quizzes designed to challenge your mind and entertain. Explore curated topics, track your progress, and discover new areas of knowledge—all in one place.
                </p>
              </div>

              <hr className="hidden md:block border-gray-700 my-4" />

              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Create Your Own Quiz</h3>
                <p className="text-gray-300 text-sm mb-4">
                  Take control of your learning experience! Choose your favorite topics, set difficulty levels, and design quizzes that suit your interests. Whether it&apos;s tech, science, or general knowledge, make it yours.
                </p>

                <Link href="/quizBuilder">
                  <button className="cursor-pointer w-full bg-blue-500 hover:bg-blue-600 transition-colors text-white font-semibold py-3 rounded-xl shadow-lg">
                    Start Your Quiz
                  </button>
                </Link>
              </div>

              <hr className="border-gray-700 my-4" />

              <div>
                <h3 className="text-lg font-semibold mb-2">Pro Tips & Fun</h3>
                <ul className="text-gray-300 text-sm list-disc list-inside space-y-1">
                  <li>Challenge friends and compare scores.</li>
                  <li>Explore trending topics daily.</li>
                  <li>Save quizzes to review anytime.</li>
                  <li>Unlock achievements as you learn.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}