import {register} from '../../controllers/AuthController/register.auth.controller.js';
import express from 'express'

import validate from "../../middleware/validator.js";
import {registerSchema} from '../../middleware/validation.js'

const router=express.Router();
router.post('/register',validate(registerSchema),register)

export default router;