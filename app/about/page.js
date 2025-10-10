"use client"
import React, { useEffect } from "react";
import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function About() {
  useEffect(() => {
    document.title = "About – QuestIQ";
  }, []);

  return (
    <>
      <div className="min-h-screen flex flex-col items-center py-12 px-4">
        <h1 className="text-4xl font-bold text-white mb-10 text-center">
          About QuestIQ
        </h1>

        <div className="bg-slate-900 shadow-lg shadow-gray-500 rounded-xl w-[90vw] md:w-[70vw] p-8 text-white">

          <p className="text-lg md:text-xl text-gray-300 leading-relaxed text-center mb-10">
            <span className="text-purple-400 font-semibold">QuestIQ</span> is an
            AI-powered quiz platform built with the{" "}
            <span className="text-purple-400">MERN stack</span> and{" "}
            <span className="text-purple-400">Next.js</span>, styled using{" "}
            <span className="text-purple-400">Tailwind CSS</span>. It brings together
            interactive learning and intelligent question generation
          </p>

          <div className="bg-white h-1 opacity-10 w-full mb-10"></div>

          <h2 className="text-2xl flex justify-center underline font-bold mb-4">
            What QuestIQ Does
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-8 text-center">
            QuestIQ lets users sign up, select a topic or domain, and instantly
            generate quizzes with a mix of multiple-choice and subjective questions.
            Your quiz data is saved securely in your account history, so you can
            revisit your performance anytime. The platform’s goal is to make
            learning fun, smart, and personalized.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed mb-8 text-center">
            Whether you’re preparing for exams, brushing up on skills, or just
            testing your knowledge, QuestIQ adapts to your needs — all while
            keeping the interface minimal, intuitive, and fast.
          </p>

          <div className="bg-white h-1 opacity-10 w-full mb-10"></div>

          <h2 className="text-2xl flex justify-center underline font-bold mb-4">
            Technology Stack
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-8 text-center">
            QuestIQ is built using:
          </p>
          <ul className="text-gray-300 text-lg text-center space-y-2 mb-8">
            <li><span className="text-purple-400">Next.js</span> – for fast rendering and routing</li>
            <li><span className="text-purple-400">OpenRouter </span> – for dynamic quiz generation</li>
            <li><span className="text-purple-400">MongoDB</span> – for storing users, quizzes & history</li>
            <li><span className="text-purple-400">NextAuth</span> – for secure authentication</li>
            <li><span className="text-purple-400">Tailwind CSS</span> – for responsive, clean design</li>
          </ul>

          <div className="bg-white h-1 opacity-10 w-full mb-10"></div>

          <h2 className="text-2xl flex justify-center underline font-bold mb-4">
            Vision Behind QuestIQ
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed text-center mb-8">
            The aim of QuestIQ is to blend creativity, AI, and education into a
            seamless learning experience. As students, we often need smarter tools
            to learn better — not just harder. QuestIQ helps you challenge yourself,
            track progress, and learn effectively through intelligent quizzes.
          </p>

          <div className="bg-white h-1 opacity-10 w-full mb-10"></div>

          <h2 className="text-2xl flex justify-center underline font-bold mb-4">
            Connect with the Developer
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed text-center mb-6">
            QuestIQ is developed by{" "}
            <span className="text-purple-400 font-semibold">Rishi Jaiswal</span> — a
            passionate full-stack developer focused on building intuitive and
            impactful web applications.
          </p>

          <div className="flex justify-center gap-6">
            <a
              href="https://github.com/RishiJaiswal24"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-purple-400 text-3xl transition-colors"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/rishi-jaiswal-037615229/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-purple-400 text-3xl transition-colors"
            >
              <FaLinkedin />
            </a>
          </div>

        </div>
      </div>
    </>
  );
}
