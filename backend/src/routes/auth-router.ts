import {Router} from 'express'
import * as authController from "../controllers/auth-controller.js"
import { requireAuth } from '../utils/auth.ts';


const router: Router = Router();

router.post('/api/auth/login', authController.login);
router.post('/api/auth/logout', requireAuth, authController.logout);
router.get('/api/auth/me', requireAuth ,authController.me);

export default router;

