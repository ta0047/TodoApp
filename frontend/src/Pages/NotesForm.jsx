import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';
export const NotesForm = ({ fetchNotes, isEditing = false, noteToEdit = null, onUpdate = null }) => {

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (isEditing && noteToEdit) {
      setTitle(noteToEdit.title);
      setContent(noteToEdit.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [isEditing, noteToEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("You must be logged in to create a note");
        return;
      }
      const headers = {
        Authorization: `Bearer ${token}`,
      };

      let response;
      if (isEditing && noteToEdit) {
        response = await axios.put(`http://localhost:3000/api/note/${noteToEdit._id}`, { title, content }, { headers });
        if (response.status === 200) {
          toast.success("Note updated successfully");
          if (onUpdate) onUpdate(response.data);
          setTitle('');
          setContent('');
          document.getElementById('notes_modal').close();
        } else {
          toast.error("Updating Note Failed");
        }
      } else {
        response = await axios.post('http://localhost:3000/api/note/', { title, content }, { headers });
        if (response.status === 201) {
          toast.success("Note Saved successfully");
          fetchNotes();
          setTitle('');
          setContent('');
          document.getElementById('notes_modal').close();
        } else {
          toast.error("Adding Note Failed");
        }
      }
    } catch (error) {
      console.error("Error creating/updating Note:", error);
      toast.error("Failed to create/update note");
    }
  }

  return (
     <dialog id="notes_modal" className="modal">
                <div className="modal-box">
                    <div method="dialog">
                        {/* if there is a button in form, it will close the modal */}
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={() => document.getElementById('notes_modal').close()} >✕</button>
                        <form onSubmit={handleSubmit}>
                            <h2 className="text-xl font-bold text-center mb-5">{isEditing ? 'Edit Note' : 'Create Note'}</h2>
                            <div className="flex flex-col">
                              <label htmlFor="title" className="label text-lg">Note Title</label>
                              <input className='input w-full' type="text"name="title"value={title}onChange={(e)=>setTitle(e.target.value)} />
                                <label className="label text-lg">
                                    Note Title
                                </label>
                                <textarea className="textarea textarea-bordered h-24 w-full"
                                    type="text"
                                    name="content"
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    placeholder="Enter note content"
                                    required
                                />
                            </div>

                            {/* Submit */}
                            <button type="submit" className="btn btn-primary w-full mt-6">
                                {isEditing ? 'Update Note' : 'Add Note'}
                            </button>
                        </form>
                    </div>

                </div>
            </dialog>
    
  );
}
