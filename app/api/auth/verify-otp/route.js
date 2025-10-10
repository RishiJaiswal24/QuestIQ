import connectDB from "@/app/db/connectDb";
import User from "@/app/models/User";

export async function POST(req) {
    try {
        await connectDB();
        const body = await req.json();
        const { email, otp } = body;

        if (!email || !otp) {
            return new Response(JSON.stringify({ message: "Email and OTP required" }), {
                status: 400,
            });
        }

        const user = await User.findOne({ email });

        
        if (!user) {
            return new Response(JSON.stringify({ message: "User not found" }), { status: 404 });
        }

        if (user.otp !== otp.toString()) {
            return new Response(JSON.stringify({ message: "Invalid OTP" }), { status: 400 });
        }

        user.isVerified = true;
        user.otp = null; 
        await user.save();

        return new Response(JSON.stringify({ message: "User verified successfully" }), {
            status: 200,
        });
    } catch (err) {
        console.error("Verify OTP error:", err);
        return new Response(JSON.stringify({ message: "Server error" }), { status: 500 });
    }
}
