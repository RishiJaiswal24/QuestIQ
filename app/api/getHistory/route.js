import connectDB from "@/app/db/connectDb";
import Quiz from "@/app/models/Quiz";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET(req) {
  try {
    const session = await getServerSession(authOptions);

    console.log("Session in getHistory route:", session);

    if (!session?.user?.email) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
      });
    }

    await connectDB();

    const history = await Quiz.find({ email: session.user.email }).sort({
      createdAt: -1,
    });

    return new Response(JSON.stringify({ history }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error fetching history:", error);
    return new Response(
      JSON.stringify({ error: "Failed to fetch quiz history" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
