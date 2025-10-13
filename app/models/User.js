import mongoose from "mongoose";
const { Schema, model } = mongoose;

const UserSchema = new Schema(
  {
    name: { type: String },
    username: { type: String, required: true },
    password: { type: String }, 
    email: { type: String, required: true, unique: true },
    profilepic: { type: String },
    isVerified: { type: Boolean, default: false },
    otp: { type: String },
    otpExpiry: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.models.User || model("User", UserSchema);
