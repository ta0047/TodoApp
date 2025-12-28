import React from 'react'

export const NoteModal = ({ note }) => {
    return (
        <>
            <dialog id="show_note" className="modal">
                <div className="modal-box">
                    <div method="dialog">
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={() => document.getElementById('show_note').close()} >✕</button>
                    </div>
                    <div className="text-2xl font-bold mb-4 text-center">Note Details</div>
                    {note && (
                        <div className="space-y-2">
                            <p><strong>Title:</strong> {note.title}</p>
                            <p><strong>Content:</strong> {note.content}</p>
                            <p><strong>Created At:</strong> {new Date(note.createdAt).toLocaleString()}</p>
                            <p><strong>Updated At:</strong> {new Date(note.updatedAt).toLocaleString()}</p>
                        </div>
                    )}
                </div>
            </dialog>
        </>
    );
}
