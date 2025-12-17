import express from 'express';
import { registerStudent, getRegistrations, deleteStudent } from '../Controller/registrationController.js';

const router = express.Router();
router.post('/register', registerStudent);
router.get('/register', getRegistrations);
router.delete('/register', deleteStudent);

export default router;