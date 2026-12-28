import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
fullName: {
    type: String,
    required: true,
    trim: true,
    minlength: 3,
    maxlength: 50,
},
email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
},
password: {
    type: String,
    required: true,
    minlength: 8,
    select: false,
},
profession: {
    type: String,
    enum: ["Student", "Teacher", "Engineer", "Doctor", "Other"],
    default: "Other",
},
institution: {
    type: String,
    default: "",
}, 
gender: {
    type: String,
    enum: ["Male", "Female", "Any"],
    default: "Any",
},
preferredarea: {
    type: String,
    default: "",
},
budgetMin: {
    type: Number,
    min: 0,
    default: 0,
},
budgetMax: {
    type: Number,
    min: 0,
    default: 0,
},
role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
},
verified: {
    type: Boolean,
    default: false,
},


},

{ timestamps: true,}
);

export default mongoose.model("User", userSchema);