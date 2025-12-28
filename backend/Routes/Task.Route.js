import express from 'express'
import { createTask, deleteTask, getAllTasks, getTaskById, updateTask } from "../Controller/Tasks.Controller.js";
import { AuthUser } from '../Middlewares/Auth.js';
const router = express.Router()
router.get('/', AuthUser, getAllTasks);
router.post('/', AuthUser, createTask);
router.get('/:id', AuthUser, getTaskById);
router.put('/:id', AuthUser, updateTask);
router.delete('/:id', AuthUser, deleteTask);

export default router