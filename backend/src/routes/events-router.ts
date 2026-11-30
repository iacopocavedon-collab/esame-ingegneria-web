import {Router} from 'express';
import * as eventsController from '../controllers/events-controller.js'

const router: Router = Router();
router.get('/api/events', eventsController.AllEvents);


export default router;