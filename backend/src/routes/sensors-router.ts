import {Router} from 'express';
import * as sensorsController from '../controllers/sensors-controller.js'

const router: Router = Router();
router.post('/api/sensors/readings', sensorsController.AddSensorReading);
export default router;