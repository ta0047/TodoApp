import { Notes } from '../Models/Notes.Model.js'

export const getAllnotes = async (req, res) => {
    try {
        const notes = await Notes.find({ user: req.user.id });
        if (notes.length === 0) {
            return res.status(200).json({ notes: [] })
        }
        return res.status(200).json({ notes })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const getNoteById = async (req, res) => {
    try {
        const note = await Notes.findById(req.params.id);
        if (!note)
            return res.status(404).json({ msg: "No note found" })
        return res.status(200).json(note)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const createNote = async (req, res) => {
    try {
        const { title, content } = req.body;
        const newNote = new Notes({ title, content, user: req.user.id });
        await newNote.save();
        return res.status(201).json(newNote);
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const updateNote = async (req, res) => {
    try {
        const { title, content, user } = req.body;
        const note = await Notes.findByIdAndUpdate(req.params.id, { title, content, user });
        if (!note)
            return res.status(404).json({ msg: "No note found" });
        return res.status(200).json({ msg: "Note updated successfully " });

    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const deleteNote = async (req, res) => {
    try {
        const note = await Notes.findByIdAndDelete(req.params.id);
        if (!note)
            return res.status(404).json({ msg: " No note found " });
        return res.status(200).json({ msg: "Note deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}