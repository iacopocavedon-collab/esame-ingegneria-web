import {Router} from 'express';
import * as dispencersController from '../controllers/dispencer-controller.js'
import { requireAuth } from '../utils/auth.js';

const router: Router = Router();

router.get('/api/dispencers', requireAuth ,dispencersController.AllDispencers);
router.get('/api/dispencers/:n', requireAuth ,dispencersController.OneDispencer);


export default router;