"use client"
import { React, useState, useEffect } from "react"
import { signOut } from "next-auth/react";
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { updateProfile } from "../actions/useraction"
import { ToastContainer, toast, Bounce } from "react-toastify";
import { userDelete } from "../actions/useraction"
import { userSoftDelete } from "../actions/useraction"
import Link from "next/link";

const Page = () => {
  const router = useRouter();
  const { data: session, status } = useSession()
  const [form, setForm] = useState({ username: "" })
  const [loading, setLoading] = useState(true)
  const [history, setHistory] = useState([])

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await updateProfile({
        email: session?.user?.email,
        username: form.username
      });
      if (res?.success) {
        toast.success("Profile updated successfully!", {
          position: "bottom-left",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: false,
          draggable: true,
          theme: "dark",
          transition: Bounce,
        });
      } else {
        toast.error(res?.message || "Failed to update profile.", {
          position: "bottom-left",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "dark",
          transition: Bounce,
        });
      }
    } catch (err) {
      console.error("Error updating profile:", err);
      alert("Something went wrong while updating your profile.");
    }
  };

  const handleSoftDelete = async () => {
    if (!session?.user?.email) return;

    const confirmRemove = confirm(
      "Are you sure you want to remove your account? Your quizzes and progress will remain saved for future use."
    );
    if (!confirmRemove) return;

    try {
      const res = await userSoftDelete({ email: session.user.email });

      if (res?.success) {
        toast.info("Account removed. Your quiz data is safe.", {
          position: "bottom-left",
          autoClose: 1800,
          theme: "dark",
          transition: Bounce,
        });

        // Log the use out 
        setTimeout(() => signOut({ callbackUrl: "/login" }), 1200);
      } else {
        toast.error(res?.message || "Failed to remove account.", {
          position: "bottom-left",
          autoClose: 4000,
          theme: "dark",
          transition: Bounce,
        });
      }
    } catch (err) {
      console.error("Error removing account:", err);
      toast.error("Something went wrong while removing your account.", {
        position: "bottom-left",
        autoClose: 4000,
        theme: "dark",
        transition: Bounce,
      });
    }
  };



  const handleDelete = async () => {
    if (!session?.user?.email) return;

    const confirmDelete = confirm(
      "Are you sure you want to delete your account and all data? This action cannot be undone."
    );

    if (!confirmDelete) return;

    try {
      const res = await userDelete({ email: session.user.email });

      if (res?.success) {
        toast.success("Account deleted successfully.", {
          position: "bottom-left",
          autoClose: 2000,
          theme: "dark",
          transition: Bounce,
        });

        // Log the use out 
        setTimeout(() => signOut({ callbackUrl: "/login" }), 1200);
      } else {
        toast.error(res?.message || "Failed to delete account.", {
          position: "bottom-left",
          autoClose: 4000,
          theme: "dark",
          transition: Bounce,
        });
      }
    } catch (error) {
      console.error("Error deleting account:", error);
      toast.error("Something went wrong while deleting your account.", {
        position: "bottom-left",
        autoClose: 4000,
        theme: "dark",
        transition: Bounce,
      });
    }
  };



  useEffect(() => {
    if (status === "loading") return;

    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }
  }, [status, router]);


  useEffect(() => {
    if (status === "loading") return;
    if (!session) {
      setLoading(false);
      return;
    }

    if (session.user?.name) {
      setForm({ username: session.user.name });
    }

    const fetchHistory = async () => {
      try {
        const res = await fetch("/api/getHistory");
        if (!res.ok) throw new Error("Failed to fetch history");
        const data = await res.json();
        setHistory(data.history || []);
      } catch (error) {
        console.error("Error loading history:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [session, status]);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  };

  const avgScore = history.length
    ? Math.round(
      history.reduce((acc, item) => {
        const correctCount = item.questions.filter(q => q.status === "correct").length;
        const total = item.totalQuestions;
        const percentage = (correctCount / total) * 100;
        return acc + percentage;
      }, 0) / history.length
    )
    : 0;

  if (status === "loading" || loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh]">
        <img
          src="https://i.pinimg.com/736x/4b/64/88/4b64889d358844f4dc024d2ecd1ed609.jpg"
          alt="Loading cat"
          className="w-40 h-40 rounded-2xl mb-4 animate-pulse"
        />
        <p className="text-gray-500 font-medium text-lg">
          Fetching your Details...
        </p>
      </div>
    );
  }

  // Don't render dashboard if not authenticated
  if (!session) {
    return null;
  }

  return (
    <>
      <ToastContainer
        position="bottom-left"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={true}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
      <h1 className="text-center my-6 text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500">
        Welcome to your Dashboard
      </h1>

      <div className="md:w-3/4 w-[90vw] mx-auto  my-10 grid gap-6">

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-purple-600 to-blue-500 text-white rounded-2xl p-5 shadow-md text-center">
            <h2 className="text-lg font-semibold">Quizzes Attempted</h2>
            <p className="text-3xl font-bold mt-2">{history.length}</p>
          </div>

          <div className="bg-gradient-to-br from-pink-500 to-orange-400 text-white rounded-2xl p-5 shadow-md text-center">
            <h2 className="text-lg font-semibold">Average Score</h2>
            <p className="text-3xl font-bold mt-2">{avgScore}%</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-semibold mb-3">Account Information</h2>

          <form className="max-w-2xl mx-auto">
            <div className="my-2">
              <label
                htmlFor="username"
                className="block mb-2 text-sm font-bold pt-3 text-gray-900 dark:text-white"
              >
                Username
              </label>
              <input
                type="text"
                name="username"
                id="username"
                placeholder="Your username"
                value={form.username}
                onChange={handleChange}
                className="block w-full p-2 border-b-[1px] dark:bg-transparent dark:text-white"
              />
            </div>

            <div className="my-2">
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-bold pt-3 text-gray-900 dark:text-white"
              >
                Email (Primary – cannot be changed)
              </label>
              <input
                type="email"
                id="email"
                disabled
                value={session?.user?.email || ""}
                className="block w-full p-2 border-b-[1px] bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400 cursor-not-allowed"
              />
            </div>

            <div className="flex justify-end mt-6">
              <button
                type="button"
                onClick={handleSubmit}
                className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl 
                focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800  
                text-center px-6 py-2 rounded-2xl font-bold cursor-pointer transition"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Account Options</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              className="text-white bg-gradient-to-br from-yellow-500 to-orange-400 hover:bg-gradient-to-bl 
              focus:ring-4 focus:outline-none focus:ring-yellow-300 dark:focus:ring-yellow-800  
              text-center w-full sm:w-1/2 p-2 rounded-2xl font-bold cursor-pointer transition"
              onClick={handleSoftDelete}
            >
              Remove Account (Keep Quiz Data)
            </button>

            <button
              type="button"
              className="text-white bg-gradient-to-br from-red-600 to-red-400 hover:bg-gradient-to-bl 
              focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800  
              text-center w-full sm:w-1/2 p-2 rounded-2xl font-bold cursor-pointer transition"
              onClick={handleDelete}
            >
              Delete Everything
            </button>
          </div>
        </div>


        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-semibold mb-3">Recent Quizzes</h2>
          {history.length === 0 ? (<div className="flex justify-center py-2.5">
            <div className="">No Quizes <Link href="/quizBuilder" className="text-blue-400 hover:underline cursor-pointer">Start Now</Link></div>
          </div>) : (<>
            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
              {history.slice(0, 3).map((item, idx) => {
                const correctCount = item.questions.filter(q => q.status === "correct").length;
                const total = item.totalQuestions;
                const percentage = Math.round((correctCount / total) * 100);

                return (<li key={idx} className="py-3 flex justify-between">
                  <span className="block w-32 truncate">{item.topic}</span>
                  <span className="flex gap-1.5">
                    <span
                      className={

                        item.difficulty === "easy"
                          ? "text-green-400"
                          : item.difficulty === "medium"
                            ? "text-yellow-300"
                            : "text-red-500"
                      }
                    >
                      <span className="capitalize">{item.difficulty}</span>
                    </span>
                    <span className="font-semibold">{percentage}%</span>
                  </span>
                </li>)
              })}
            </ul>
            <button onClick={() => { router.push("/history") }} className="mt-4 w-full text-center bg-gradient-to-r from-purple-600 to-blue-500 text-white p-2 rounded-xl font-semibold hover:opacity-90 transition">
              View Full History
            </button></>)}


        </div>
      </div>
    </>
  )
}

export default Page