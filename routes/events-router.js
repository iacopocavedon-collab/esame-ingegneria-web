import express from 'express';
import * as eventsController from '../controllers/events-controller.js'

const router = express.Router();
router.get('/api/events', eventsController.AllEvents);


export default router;