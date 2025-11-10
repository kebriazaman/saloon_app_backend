
import express from 'express';

import { registerUser } from '../controllers/auth.controller.js';
import {registrationValidator} from '../middlewares/validate.registration.js'

const router = express.Router();

router.post('/register', registrationValidator , registerUser);

export default router;