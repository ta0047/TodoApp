import express from 'express';
import {
    createNote,
    deleteNote,
    getAllnotes,
    getNoteById,
    updateNote
} from '../Controller/Notes.Controller.js';
import { AuthUser } from '../Middlewares/Auth.js';
const router = express.Router()

router.get('/', AuthUser ,getAllnotes);
router.post('/', AuthUser ,createNote);
router.get('/:id', AuthUser ,getNoteById)
router.put('/:id', AuthUser , updateNote);
router.delete('/:id', AuthUser ,deleteNote);

export default router