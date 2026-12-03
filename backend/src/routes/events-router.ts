import {Router} from 'express';
import * as eventsController from '../controllers/events-controller.js'
import { requireAuth } from '../utils/auth.js';

const router: Router = Router();
router.get('/api/events', requireAuth, eventsController.AllEvents);
router.post('/api/events' , requireAuth, eventsController.CreateEvent);
router.put('/api/events', requireAuth, eventsController.UpdateEvent);
router.delete('/api/events', requireAuth, eventsController.DeleteEvent);
export default router;