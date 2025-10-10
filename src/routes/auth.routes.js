import { Router } from 'express';
import { validateUser, validateLogin} from '../middlewares/validation.middleware.js';
import { signUp, login, signOut } from '../controllers/auth.controller.js';

const authRouter = Router();

// Register a new user
authRouter.post('/register', validateUser, signUp);

// Login a user
authRouter.post('/login', validateLogin, login);

// Logout a user
authRouter.post('/logout', signOut);

export default authRouter;