import {login} from '../../controllers/AuthController/login.auth.controller.js'

import express from 'express'
import validate from "../../middleware/validator.js";
import { loginSchema} from '../../middleware/validation.js'

const router=express.Router();

router.post('/login',validate(loginSchema),login)
export default router