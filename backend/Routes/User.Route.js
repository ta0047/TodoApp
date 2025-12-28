import express from 'express'
import { createUser, getAllusers, getUserById, deleteUser, updateUser, loginUser, logoutUser } from '../Controller/User.Controller.js'
import { AuthUser } from '../Middlewares/Auth.js';
const router = express.Router();

router.post('/login', loginUser);
router.post('/logout', logoutUser);
router.get('/', AuthUser, getAllusers);
router.post('/', createUser);
router.get('/:id', AuthUser, getUserById);
router.put('/:id', AuthUser, updateUser);
router.delete('/:id', AuthUser, deleteUser);

export default router