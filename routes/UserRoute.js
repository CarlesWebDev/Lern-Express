import express from 'express';
import { register, login } from '../controllers/UserController.js';

const authRoutes = express.Router();

authRoutes.post('/register', register);
authRoutes.post('/login', login);

export default authRoutes;