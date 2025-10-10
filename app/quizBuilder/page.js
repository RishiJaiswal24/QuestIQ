"use client"
import React, { Suspense } from 'react'
import QuizBuilderPage from '../components/QuizBuilderPage'

const Page = () => {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Quiz Builder...</p>
        </div>
      </div>
    }>
      <QuizBuilderPage/>
    </Suspense>
  )
}

export default Page