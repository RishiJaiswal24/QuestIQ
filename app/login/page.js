"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { useSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ToastContainer, toast, Bounce } from "react-toastify";

const Page = () => {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    const description =
      "Log in to your QuestIQ account to continue your learning journey. Access personalized quizzes, track your progress, and challenge your friends.";

    let meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", description);
    } else {
      meta = document.createElement("meta");
      meta.name = "description";
      meta.content = description;
      document.head.appendChild(meta);
    }

    document.title = "Login – QuestIQ";
  }, []);


  useEffect(() => {
    document.title = "Login – QuestIQ";
    if (session) {
      router.push("/");
    }
  }, [session, router]);

  const handleCredentialsLogin = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result.error) {
      toast.error("Invalid email or password!", {
        position: "bottom-left",
        autoClose: 5000,
        theme: "dark",
        transition: Bounce,
      });
    } else {
      toast.success("Login successful! Redirecting…", {
        position: "bottom-left",
        autoClose: 2000,
        theme: "dark",
        transition: Bounce,
      });

      setTimeout(() => {
        router.push("/");
      }, 2000);
    }
  };

  const handleGithubLogin = async () => {
    toast.info("Redirecting to GitHub login...", {
      position: "bottom-left",
      autoClose: 2000,
      theme: "dark",
      transition: Bounce,
    });

    setTimeout(() => {
      signIn("github");
    }, 500);
  };
  const handleGoogleLogin = async () => {
    toast.info("Redirecting to Google login...", {
      position: "bottom-left",
      autoClose: 2000,
      theme: "dark",
      transition: Bounce,
    });

    setTimeout(() => {
      signIn("google");
    }, 500);
  };

  
  const handleGuestLogin = async () => {
    toast.info("Welcome to guest mode, redirecting...", {
      position: "bottom-left",
      autoClose: 2000,
      theme: "dark",
      transition: Bounce,
    });

    setTimeout(() => {
      signIn("guest");
    }, 500);
  };

  return (
    <>
      <div className="flex flex-col md:flex-row h-screen overflow-hidden">
        {/* Left Side Image */}
        <div className="hidden md:flex md:w-1/2 h-screen">
          <img
            src="https://i.pinimg.com/1200x/fa/ec/95/faec9556c53c996c838d8b86c2ac3228.jpg"
            alt="Quiz illustration"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:w-1/2 w-full h-screen flex items-center justify-center overflow-y-auto">
          <div className="md:w-2/3 w-full p-8">
            <h1 className="text-2xl font-bold mb-6 text-center">
              QuestIQ - Login
            </h1>

            <form onSubmit={handleCredentialsLogin} className="space-y-2">
              <input
                name="email"
                type="email"
                placeholder="Email"
                className="w-full p-3 border-b border-gray-600 text-white bg-transparent outline-none"
                required
              />
              <input
                name="password"
                type="password"
                placeholder="Password"
                className="w-full p-3 mb-4 border-b border-gray-600 text-white bg-transparent outline-none"
                required
              />
              <button
                type="submit"
                className="w-full p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                Sign In
              </button>
            </form>

            <p className="text-center text-gray-400 mt-2">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="text-blue-400 hover:underline">
                Create one
              </Link>
            </p>

            <div className="flex items-center my-4">
              <hr className="flex-grow border-gray-600" />
              <span className="px-2 text-gray-400 text-sm">OR</span>
              <hr className="flex-grow border-gray-600" />
            </div>

            <div className="flex flex-col gap-3">
              <button
              onClick={handleGoogleLogin}
                className="cursor-pointer flex items-center justify-center gap-3 bg-white text-gray-800 px-6 py-3 rounded-xl font-medium shadow-md hover:bg-gray-200 transition w-full"
              >
                <img
                  src="https://www.svgrepo.com/show/355037/google.svg"
                  alt="Google"
                  className="h-6 w-6"
                />
                Continue with Google
              </button>

              <button
                onClick={handleGithubLogin}
                className="cursor-pointer flex items-center justify-center gap-3 bg-white text-gray-800 px-6 py-3 rounded-xl font-medium shadow-md hover:bg-gray-200 transition w-full"
              >
                <img
                  src="https://www.svgrepo.com/show/512317/github-142.svg"
                  alt="GitHub"
                  className="h-6 w-6"
                />
                Continue with GitHub
              </button>

              <button
                onClick={handleGuestLogin}
                className="cursor-pointer flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-blue-500 text-white px-6 py-3 rounded-xl font-medium shadow-md hover:opacity-90 transition w-full"
              >
                <svg
                  className="h-6 w-6 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 2a5 5 0 100 10 5 5 0 000-10zm-7 18a7 7 0 1114 0H5z"
                    clipRule="evenodd"
                  />
                </svg>
                Continue as Guest
              </button>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer
        position="bottom-left"
        autoClose={5000}
        hideProgressBar={false}
        theme="dark"
        transition={Bounce}
      />
    </>
  );
};

export default Page;