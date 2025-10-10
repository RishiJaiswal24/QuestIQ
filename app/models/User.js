import mongoose from "mongoose";
const { Schema, model } = mongoose;

const UserSchema = new Schema(
  {
    name: { type: String },
    username: { type: String, required: true },
    password: { type: String }, // still storing for future login
    email: { type: String, required: true, unique: true },
    profilepic: { type: String },
    isVerified: { type: Boolean, default: false },
    otp: { type: String }, // store OTP hash instead of plain text
    otpExpiry: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.models.User || model("User", UserSchema);
