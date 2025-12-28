import React, { useEffect, useState, useContext } from 'react'
import axios from 'axios';
import { FaEye } from "react-icons/fa";
import { MdDelete, MdEdit, MdDoneOutline, MdNoteAdd } from "react-icons/md";
import { GiSandsOfTime } from 'react-icons/gi'
import { IoBagAdd } from "react-icons/io5";
import { Navbar } from '../Components/Navbar.jsx'
import { Footer } from '../Components/Footer.jsx'
import { TaskForm } from './TaskForm.jsx';
import { useNavigate } from 'react-router-dom'
import { NotesForm } from './NotesForm.jsx';
import { toast } from 'react-toastify';
import { TaskModal } from '../Components/Taskmodal.jsx';
import { NoteModal } from '../Components/NoteModal.jsx';
import { AuthContext } from '../Context/AuthContext.jsx';
export const Home = () => {
    const { refreshToken } = useContext(AuthContext);
    const [task, setTask] = useState([]);
    const [Notes, setNotes] = useState([]);
    const [selectedTask, setSelectedTask] = useState(null);
    const [selectedNote, setSelectedNote] = useState(null);
    const [editingNote, setEditingNote] = useState(null);
    const [editingTask, setEditingTask] = useState(null);
    const navigate = useNavigate();

    const fetchNotes = async () => {
        try {
            const token = localStorage.getItem("token");
            const headers = {
                Authorization: `Bearer ${token}`,
            };
            const notesRes = await axios.get("http://localhost:3000/api/note/", { headers });
            setNotes(notesRes.data.notes || notesRes.data || []);
        } catch (error) {
            console.log(error.message);
        }
    };

    const fetchTasks = async () => {
        try {
            const token = localStorage.getItem("token");
            const headers = {
                Authorization: `Bearer ${token}`,
            };
            const tasksRes = await axios.get("http://localhost:3000/api/task/", { headers });
            setTask(tasksRes.data.tasks || tasksRes.data || []);
        } catch (error) {
            console.log(error.message);
        }
    };

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const token = localStorage.getItem("token");
                if (!token) {
                    navigate("/login");
                    return;
                }
                await fetchNotes();
                await fetchTasks();
            } catch (error) {
                console.log(error.message)
                localStorage.removeItem("token");
                navigate("/login");
            }
        };
        fetchDashboardData();
    }, [navigate]);

    const handleDelete = async (id) => {
        try {
            const token = localStorage.getItem("token");
            const headers = {
                Authorization: `Bearer ${token}`,
            };
            const delRes = await axios.delete(`http://localhost:3000/api/task/${id}`, { headers })
            if (delRes) {
                toast.success("Task deleted successfully");
                fetchTasks();
            }
        } catch (error) {
            console.log(error.message)
            toast.error("Deletion failed")
        }

    }

    const handleDeleteNote = async (id) => {
        try {
            const token = localStorage.getItem("token");
            const headers = {
                Authorization: `Bearer ${token}`,
            };
            const delRes = await axios.delete(`http://localhost:3000/api/note/${id}`, { headers })
            if (delRes) {
                toast.success("Note deleted successfully");
                fetchNotes();
            }
        } catch (error) {
            console.log(error.message)
            toast.error("Deletion failed")
        }

    }

    const handleComplete = async (id) => {
        try {
            let token = localStorage.getItem("token");
            const headers = {
                Authorization: `Bearer ${token}`,
            };
            let updateRes = await axios.put(`http://localhost:3000/api/task/${id}`, { isCompleted: true }, { headers });
            if (updateRes.status === 200) {
                toast.success("Task marked as completed");
                fetchTasks();
            }
        } catch (error) {
            if (error.response && error.response.status === 401) {
                try {
                    const newToken = await refreshToken();
                    const headers = {
                        Authorization: `Bearer ${newToken}`,
                    };
                    const updateRes = await axios.put(`http://localhost:3000/api/task/${id}`, { isCompleted: true }, { headers });
                    if (updateRes.status === 200) {
                        toast.success("Task marked as completed");
                        fetchTasks();
                    }
                } catch (refreshError) {
                    console.log(refreshError.message);
                    toast.error("Failed to update task");
                }
            } else {
                console.log(error.message);
                toast.error("Failed to update task");
            }
        }
    }

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-base-200 flex">
               
                <div className="flex-1">
                    <div className="p-6 space-y-6 mt-16 ">

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-5 ">
                            <div className="card bg-base-100 shadow">
                                <div className="card-body">
                                    <h2 className="card-title">Total Tasks</h2>
                                    <p className="text-3xl font-bold">{task.length}</p>
                                </div>
                            </div>

                            <div className="card bg-base-100 shadow">
                                <div className="card-body">
                                    <h2 className="card-title">Completed</h2>
                                    <p className="text-3xl font-bold text-success">{task.filter(t => t.isCompleted).length}</p>
                                </div>
                            </div>

                            <div className="card bg-base-100 shadow">
                                <div className="card-body">
                                    <h2 className="card-title">Pending</h2>
                                    <p className="text-3xl font-bold text-warning">{task.filter(t => !t.isCompleted).length}</p>
                                </div>
                            </div>
                        </div>

                        <div className="card bg-base-200 shadow flex flex-row flex-wrap gap-5">
                            <div className="card-body w-80 bg-base-100 rounded-xl">
                                <div className="flex justify-between">
                                    <h2 className="card-title mb-4">My Tasks</h2>
                                    <button className="btn btn-sm btn-active border-1 border-collapse border-green-500 active:scale-90 transition-all duration-200 " onClick={() => document.getElementById('my_modal_3').showModal()}>
                                        <IoBagAdd className="text-xl text-green-400 font-bold" />
                                    </button>
                                    <TaskForm
                                        fetchTasks={fetchTasks}
                                        isEditing={!!editingTask}
                                        taskToEdit={editingTask}
                                        onUpdate={() => {
                                            fetchTasks();
                                            setEditingTask(null);
                                        }}
                                    />
                                </div>

                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>S.No</th>
                                            <th>Title</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {task.length === 0 ? <tr><td>No task Found</td></tr> 
                                        :
                                            task.map((tasks, index) => (
                                                <tr key={index}>
                                                    <td>{index + 1}</td>
                                                    <td>{tasks.title}</td>
                                                    {
                                                        tasks.isCompleted ?
                                                            <td><p className="w-16 px-1 py-[2px] rounded-sm  "><MdDoneOutline className='text-lg text-green-500 text-center w-full' /></p></td>
                                                            :
                                                            <td><p className="w-16 text-black px-1 py-[2px] rounded-sm border-yellow-400 text-lg"><GiSandsOfTime className='text-2xl text-yellow-500 w-full' /></p></td>
                                                    }
                                                    <td>
                                                        <div className="flex flex-wrap gap-1">
                                                            <button
                                                                onClick={() => {
                                                                    setSelectedTask(tasks);
                                                                    document.getElementById('show_task').showModal();
                                                                }}
                                                                className='btn btn-primary btn-xs'>
                                                                <FaEye className='text-lg' />
                                                            </button>
                                                           <button
                                                               onClick={() => {
                                                                   setEditingTask(tasks);
                                                                   document.getElementById('my_modal_3').showModal();
                                                               }}
                                                               className='btn btn-secondary btn-xs'
                                                           >
                                                               <MdEdit className='text-lg' />
                                                           </button>

                                                            {!tasks.isCompleted && (
                                                                <button
                                                                    onClick={() => handleComplete(tasks._id)}
                                                                    className='btn btn-success btn-xs'
                                                                >
                                                                    <MdDoneOutline className='text-lg' />
                                                                </button>
                                                            )}
                                                            <button
                                                                onClick={() => handleDelete(tasks._id)}
                                                                className='btn btn-error btn-xs'
                                                            >
                                                                <MdDelete className='text-lg text-white' />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        }
                                    </tbody>
                                </table>
                            </div>
                            <div className="card-body w-80 bg-base-100 rounded-xl">
                                <div className="flex justify-between">
                                    <h2 className="card-title mb-4">My Notes</h2>
                                    <button className="btn btn-sm btn-active border-1 border-collapse border-green-500 active:scale-90 transition-all duration-200 " onClick={() => document.getElementById('notes_modal').showModal()}>

                                        <MdNoteAdd className="text-xl text-green-400 font-bold" />

                                    </button>
                                    <NotesForm
                                        fetchNotes={fetchNotes}
                                        isEditing={!!editingNote}
                                        noteToEdit={editingNote}
                                        onUpdate={() => {
                                            fetchNotes();
                                            setEditingNote(null);
                                        }}
                                    />
                                </div>
                                <table className='table'>
                                    <thead>

                                        <tr>
                                            <th>S.No</th>
                                            <th>Title</th>
                                            <th>Content</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        
                                        {Notes.length === 0 ? <tr><td>No Note Found</td></tr> 
                                        :
                                        Notes.map((note, index) => (
                                            <tr key={index}>
                                                <th className=''>{index + 1}</th>
                                                <td className="font-medium ">{note.title}</td>
                                                <td className=''>
                                                    {note.content}
                                                </td>
                                                <td>
                                                    <div className="flex gap-1">
                                                        <button
                                                            onClick={() => {
                                                                setSelectedNote(note);
                                                                document.getElementById('show_note').showModal();
                                                            }}
                                                            className='btn btn-primary btn-xs'>
                                                            <FaEye className='text-lg' />
                                                        </button>
                                                        <button
                                                            onClick={() => {
                                                                setEditingNote(note);
                                                                document.getElementById('notes_modal').showModal();
                                                            }}
                                                            className='btn btn-secondary btn-xs'>
                                                            <MdEdit className='text-lg' />
                                                        </button>
                                                        <button className='btn btn-error btn-xs'onClick={() => handleDeleteNote(note._id)}><MdDelete className='text-lg text-white' /></button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
            <TaskModal task={selectedTask} />
            <NoteModal note={selectedNote} />
        </>

    )
}
