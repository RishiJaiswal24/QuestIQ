"use client"
import React, { Suspense } from 'react'
import VerifyOtpPage from '../components/VerifyOptPage'
import { useEffect } from 'react'

const Page = () => {
  useEffect(() => {
    const description =
      "Verify your one-time password to securely access your QuestIQ account. Complete this step to protect your account and continue your learning journey.";

    let meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", description);
    } else {
      meta = document.createElement("meta");
      meta.name = "description";
      meta.content = description;
      document.head.appendChild(meta);
    }

    document.title = "Verify OTP – QuestIQ";
  }, []);

  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <VerifyOtpPage />
    </Suspense>
  )
}

export default Page