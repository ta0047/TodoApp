import { Schema, model } from "mongoose";

const UserSchema = new Schema({
    username: {
        type: String,
        requried: true
    },
    email: {
        type: String,
        requried: true,
        lowercase: true
    },
    password: {
        type: String,
        requried: true
    }
}, { timestamps: true })

export const User = model('user', UserSchema)