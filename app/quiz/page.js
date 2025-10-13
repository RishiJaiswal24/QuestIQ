"use client"
import React, { Suspense } from 'react'
import QuizPlayer from '../components/QuizPlayerPage'
import { useEffect } from 'react'
const Page = () => {
  useEffect(() => {
    const description =
      "Test your knowledge and challenge yourself with interactive quizzes on QuestIQ. Explore topics, answer questions, and track your progress in real-time.";

    let meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", description);
    } else {
      meta = document.createElement("meta");
      meta.name = "description";
      meta.content = description;
      document.head.appendChild(meta);
    }

    document.title = "Quiz – QuestIQ";
  }, []);

  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Quiz...</p>
        </div>
      </div>
    }>
      <QuizPlayer />
    </Suspense>
  )
}

export default Page