import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
        },
        description: {
            type: String,
            required: [true, "Description is required"],
            trim: true,
        },
        date: {
            type: Date,
            required: [true, "Date is required"],
        },
        location: {
            type: String,
            required: [true, "Location is required"],
        },
        capacity: {
            type: Number,
            required: [true, "Capacity is required"],
        },
    },
    {
        timestamps: true,
    },
);
const Event = mongoose.model("Event", eventSchema);

export default Event; 