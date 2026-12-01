import {Router} from 'express';
import * as eventsController from '../controllers/events-controller.js'
import { requireAuth } from '../utils/auth.ts';

const router: Router = Router();
router.get('/api/events', requireAuth, eventsController.AllEvents);


export default router;