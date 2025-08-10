import { Router } from 'express';
import * as US from './user.service.js';
import { validate } from '../../middleware/validation.middleware.js';
import { registerSchema, loginSchema } from './user.validation.js';
import { auth } from '../../middleware/authentication.js';

const userRouter = Router();

userRouter.post('/register', validate(registerSchema), US.registerUser);
userRouter.post('/login', validate(loginSchema), US.loginUser);
userRouter.get('/profile', auth, US.getUserProfile);

export default userRouter;
