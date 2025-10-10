import React from "react";
import connectDB from "@/app/db/connectDb";
import User from "@/app/models/User";
import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();
    const { username, email, password } = body;

    if (!username || !email || !password) {
      return new Response(
        JSON.stringify({ message: "All fields are required" }),
        { status: 400 }
      );
    }

    // Check existing user
    let user = await User.findOne({ email });

    if (user && user.isVerified) {
      return new Response(
        JSON.stringify({ message: "User already exists" }),
        { status: 400 }
      );
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000);

    if (user && !user.isVerified) {
      // Update unverified user
      user.username = username;
      user.password = password;
      user.otp = otp;
      await user.save();
    } else {
      // Create new user
      user = new User({
        username,
        email,
        password,
        otp,
        isVerified: false,
      });
      await user.save();
    }

    // Send OTP email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"QuestIQ Team" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "✅ Verify your QuestIQ account",
      text: `Hi ${username},\n\nYour OTP is: ${otp}\nIt will expire in 10 minutes.\n\nIf you didn't request this, ignore this email.\n\n- QuestIQ Team`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #333; line-height: 1.5;">
          <h2 style="color:#4F46E5;">Hi ${username},</h2>
          <p>Thank you for signing up with <strong>QuestIQ</strong>! 🎉</p>
          <p>Use the OTP below to verify your email:</p>
          <div style="
            display:inline-block;
            padding:12px 24px;
            font-size:20px;
            font-weight:bold;
            color:#fff;
            background:#4F46E5;
            border-radius:8px;
            letter-spacing:4px;
          ">${otp}</div>
          <p>This code will expire in <strong>10 minutes</strong>.</p>
          <p>If you didn’t request this, ignore this email.</p>
          <p>Happy learning,<br /><strong>The QuestIQ Team</strong></p>
        </div>
      `,
    });

    return new Response(
      JSON.stringify({ message: "OTP sent to email" }),
      { status: 200 }
    );
  } catch (err) {
    console.error("Signup error:", err);
    return new Response(
      JSON.stringify({ message: "Server error" }),
      { status: 500 }
    );
  }
}
