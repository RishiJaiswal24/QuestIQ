import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Inter } from "next/font/google"
import SessionWrapper from "./components/SessionWrapper";
import { QuizProvider } from "./context/QuizContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "QuestIQ – Discover, Learn, and Challenge Yourself",
  description:
    "Welcome to QuestIQ — an interactive quiz platform where curiosity meets creativity. Explore topics, test your knowledge, and challenge your friends today!",
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-950 text-white`}
      >
        <SessionWrapper>
          <QuizProvider>
            <Navbar />
            <div className="">
              {children}
            </div>
            <Footer />
          </QuizProvider>
        </SessionWrapper>
      </body>
    </html>
  );
}
