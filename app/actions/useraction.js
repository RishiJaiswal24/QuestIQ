"use server"
import User from "../models/User";
import Quiz from "../models/Quiz";
import Feedback from "../models/Feedback";
import connectDB from "../db/connectDb";

export const userDelete = async ({ email }) => {
    try {
        await connectDB();
        const user = await User.deleteMany({ email });
        const quiz = await Quiz.deleteMany({ email });

        if (user.deletedCount === 0) {
            return { success: false, message: "no user found with this email" };
        }
        return {
            success: true,
            message: "All user data and quiz data deleted of user"
        }
    } catch (error) {
        console.error("Error deleting user:", error);
        return { success: false, message: "Internal Server Error" };
    }
}

export const userSoftDelete = async ({ email }) => {
    try {
        await connectDB();
        const user = await User.deleteMany({ email });
        if (user.deletedCount === 0) {
            return { success: false, message: "no user found with this email" }
        }
        return {
            success: true,
            message: "Account Deactivated keeping user quiz data for future"
        }
    } catch (error) {
        console.error("Error deleting user:", error);
        return { success: false, message: "Internal Server Error" };
    }
}

export const updateProfile = async ({ email, username }) => {
    try {
        await connectDB();
        const user = await User.updateMany(
            { email },
            { username, updatedAt: new Date() }
        );

        if (user.matchedCount === 0) {
            return { success: false, message: "No user found with that email" };
        }

        return {
            success: true,
            message: `Updated ${user.modifiedCount} user(s) successfully.`,
        };
    } catch (error) {
        console.error("Error updating profile:", error);
        return { success: false, message: "Internal Server Error" };
    }
}

export const fetchFeedback = async () => {
    await connectDB()
    const feedbacks = await Feedback.find({}).sort({ createdAt: -1 }).lean()

    const serializedFeedbacks = feedbacks.map(feedback => ({
        ...feedback,
        _id: feedback._id.toString(),
        createdAt: feedback.createdAt.toISOString(),
        updatedAt: feedback.updatedAt.toISOString()
    }))

    return serializedFeedbacks
}
export const addFeedback = async (username, email, feedbackText) => {
    await connectDB()

    const newFeedback = new Feedback({
        username,
        email,
        feedback: feedbackText
    })

    await newFeedback.save()
    return { success: true, message: 'Feedback saved successfully' }

}