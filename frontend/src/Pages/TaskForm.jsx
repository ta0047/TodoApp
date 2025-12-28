import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';
export const TaskForm = ({fetchTasks, isEditing = false, taskToEdit = null, onUpdate = null}) => {

    const [title, setTitle] = useState("");
    const [isCompleted, setIsCompleted] = useState(false);

    useEffect(() => {
        if (isEditing && taskToEdit) {
            setTitle(taskToEdit.title);
            setIsCompleted(taskToEdit.isCompleted);
        } else {
            setTitle('');
            setIsCompleted(false);
        }
    }, [isEditing, taskToEdit]);



    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token")
            const headers = {
                Authorization: `Bearer ${token}`
            };

            let response;
            if (isEditing && taskToEdit) {
                response = await axios.put(`http://localhost:3000/api/task/${taskToEdit._id}`, { title, isCompleted }, { headers });
                if (response.status === 200) {
                    toast.success("Task updated successfully");
                    if (onUpdate) onUpdate();
                    setTitle('');
                    setIsCompleted(false);
                    document.getElementById('my_modal_3').close();
                } else {
                    toast.error("Updating Task Failed");
                }
            } else {
                response = await axios.post("http://localhost:3000/api/task/", { title, isCompleted }, { headers });
                if (response.status === 201) {
                    toast.success("Task saved successfully");
                    fetchTasks();
                    setTitle("");
                    setIsCompleted(false);
                    document.getElementById('my_modal_3').close();
                } else {
                    toast.error("Failed to create task");
                }
            }
        } catch (error) {
            console.error("Error creating/updating task:", error)
            toast.error(error.response?.data?.msg || "Server error")
        }
    }

    return (
        <>
            <dialog id="my_modal_3" className="modal">
                <div className="modal-box">
                    <div method="dialog">
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={() => document.getElementById('my_modal_3').close()} >✕</button>
                        <form onSubmit={handleSubmit}>
                            <h2 className="text-xl font-bold text-center mb-5">{isEditing ? 'Edit Task' : 'Create Task'}</h2>
                            <div className="flex flex-col">
                                <label className="label text-lg">
                                    Task Title
                                </label>
                                <textarea className="textarea textarea-bordered h-24 w-full"
                                    type="text"
                                    name="title"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="Enter task title"
                                    required
                                />
                                <label className="label text-lg mt-4">
                                    <input
                                        type="checkbox"
                                        checked={isCompleted}
                                        onChange={(e) => setIsCompleted(e.target.checked)}
                                        className="checkbox checkbox-primary mr-2"
                                    />
                                    Mark as Completed
                                </label>
                            </div>
                            <button type="submit" className="btn btn-primary w-full mt-6">
                                {isEditing ? 'Update Task' : 'Add Task'}
                            </button>
                        </form>
                    </div>
                </div>
            </dialog>
        </>

    );
}
