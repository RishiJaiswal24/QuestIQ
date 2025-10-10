"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const { data: session } = useSession();
  const [dropdown, setDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const dropdownRef = useRef(null);
  const pathname = usePathname();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Detect route change via pathname change
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 400); // short delay for smoothness
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {/* Top loading bar */}
      {loading && (
        <div className="fixed top-0 left-0 w-full h-[3px] bg-blue-500 animate-pulse z-50"></div>
      )}

      <div className="md:px-14 px-2 my-3">
        <ul className="flex justify-between items-center">
          <li>
            <Link
              className="font-semibold border-1 border-r-4 border-b-4 p-2 rounded-xl"
              href="/"
            >
              QuestIQ
            </Link>
          </li>

          <li className="flex gap-8 items-center">
            {!session && (
              <Link href="/login">
                <button
                  type="button"
                  className="bg-blue-500 hover:bg-blue-600 transition-colors px-4 py-2 font-semibold rounded-xl cursor-pointer"
                >
                  Login
                </button>
              </Link>
            )}

            {session && (
              <div className="relative flex items-center" ref={dropdownRef}>
                <button
                  onClick={() => setDropdown(!dropdown)}
                  type="button"
                  className="flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer p-1"
                >
                  <div className="flex items-center gap-3 bg-gray-800 px-4 py-2 font-semibold rounded-3xl">
                    {session.user.name}
                    <span className="material-symbols-outlined text-3xl leading-none">
                      account_circle
                    </span>
                  </div>
                </button>

                {dropdown && (
                  <div
                    className="absolute right-0 top-10 mt-2 z-10 bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700"
                  >
                    <ul className="py-2 bg-white text-black rounded-xl">
                      <li>
                        <Link
                          href="/"
                          className="block px-4 font-semibold py-2 hover:bg-gray-200"
                        >
                          Home
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/dashboard"
                          className="block px-4 font-semibold py-2 hover:bg-gray-200"
                        >
                          Dashboard
                        </Link>
                      </li>
                      {session.user.role !== "guest" && (
                        <li>
                          <Link
                            href="/history"
                            className="block px-4 font-semibold py-2 hover:bg-gray-200"
                          >
                            History
                          </Link>
                        </li>
                      )}
                      <li>
                        <Link
                          href="/feedback"
                          className="block px-4 font-semibold py-2 hover:bg-gray-200"
                        >
                          Feedback
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/about"
                          className="block px-4 font-semibold py-2 hover:bg-gray-200"
                        >
                          About Us
                        </Link>
                      </li>
                      <li>
                        <button
                          onClick={() => signOut({ callbackUrl: "/" })}
                          className="bg-red-600 text-white w-full font-bold hover:bg-red-700 cursor-pointer px-4 py-2"
                        >
                          Sign Out
                        </button>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            )}
          </li>
        </ul>
      </div>

      <div className="bg-gray-800 h-[1px] w-[94vw] mx-auto"></div>
    </>
  );
};

export default Navbar;
