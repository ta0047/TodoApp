import React from 'react'
import { GiSandsOfTime } from 'react-icons/gi'

export const TaskModal = ({ task }) => {

    return (
        <>
            <dialog id="show_task" className="modal">
                <div className="modal-box">
                    <div method="dialog">
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={() => document.getElementById('show_task').close()} >✕</button>
                    </div>
                    <div className="text-2xl font-bold mb-4 text-center">Task Details</div>
                    {task && (
                        <div className="space-y-2">
                            <p><strong>Title:</strong> {task.title}</p>
                            <p><strong>Status:</strong> { task.isCompleted ? 'Completed' : 'Pending' } </p>
                            <p><strong>Created At:</strong> {new Date(task.createdAt).toLocaleString()}</p>
                            <p><strong>Updated At:</strong> {new Date(task.updatedAt).toLocaleString()}</p>
                        </div>
                    ) }
                </div>
            </dialog>
        </>

    );
}

