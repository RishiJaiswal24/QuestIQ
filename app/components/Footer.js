"use client";
import React from "react";
import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6 md:px-16 ">
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10">
        {/* Left: Brand + Description */}
        <div className="flex flex-col gap-3 max-w-sm text-center md:text-left">
          <h2 className="text-2xl font-bold text-white tracking-wide">
            QuestIQ
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            A next-generation quiz platform powered by AI and built with Next.js — 
            designed to help learners test their knowledge, challenge friends, 
            and prepare smarter for exams.
          </p>
        </div>

        {/* Middle: Quick Links */}
        <div className="flex flex-col gap-2 text-center md:text-left">
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <Link href="/about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link href="/feedback" className="hover:text-white transition-colors">
            Feedback
          </Link>
          <Link href="/history" className="hover:text-white transition-colors">
            History
          </Link>
        </div>

        {/* Right: Connect / Socials */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <h3 className="text-lg font-semibold text-white">Connect</h3>
          <div className="flex gap-5 mt-2">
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

      {/* Divider */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} QuestIQ. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
