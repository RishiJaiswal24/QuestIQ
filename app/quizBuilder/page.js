"use client"
import React, { Suspense } from 'react'
import QuizBuilderPage from '../components/QuizBuilderPage'
import { useEffect } from 'react'

const Page = () => {
  useEffect(() => {
    const description =
      "Create custom quizzes with QuestIQ’s Quiz Builder. Add questions, choose topics, and design engaging challenges to share with friends and test your knowledge.";

    let meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", description);
    } else {
      meta = document.createElement("meta");
      meta.name = "description";
      meta.content = description;
      document.head.appendChild(meta);
    }

    document.title = "Quiz Builder – QuestIQ";
  }, []);

  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Quiz Builder...</p>
        </div>
      </div>
    }>
      <QuizBuilderPage />
    </Suspense>
  )
}

export default Page