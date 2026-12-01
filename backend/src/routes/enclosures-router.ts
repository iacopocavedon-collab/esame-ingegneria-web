import {Router} from 'express';
import * as enclosuresController from '../controllers/enclosures-controller.js'
import { requireAuth } from '../utils/auth.ts';

const router: Router = Router();
router.get('/api/enclosures', requireAuth, enclosuresController.AllEnclosures);
router.get('/api/enclosures/:n', requireAuth,  enclosuresController.OneEnclosures);

export default router;