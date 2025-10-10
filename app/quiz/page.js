"use client"
import React, { Suspense } from 'react'
import QuizPlayer from '../components/QuizPlayerPage'

const Page = () => {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Quiz...</p>
        </div>
      </div>
    }>
      <QuizPlayer/>
    </Suspense>
  )
}

export default Page