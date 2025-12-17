import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema ({
    studentName: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
    },
    studentEmail: {
        type: String,
        required: [true, "Email is required"],
        trim: true,
    },
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
}
},
    {
        timestamps: true,
    }
    
);

const Registration = mongoose.model("Registration", registrationSchema);

export default Registration; 
