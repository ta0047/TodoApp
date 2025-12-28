import { Schema, model } from "mongoose";

const TasksSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    isCompleted: {
        type: Boolean,
        default: false
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required:true
    }
}, { timestamps: true })

export const Tasks = model('todo', TasksSchema);