import {Router} from 'express';
import * as enclosuresController from '../controllers/enclosures-controller.js'
import { requireAuth } from '../utils/auth.js';

const router: Router = Router();
router.get('/api/enclosures', requireAuth, enclosuresController.AllEnclosures);
router.get('/api/enclosures/:n', requireAuth,  enclosuresController.OneEnclosures);
router.post('/api/enclosures/meals', requireAuth, enclosuresController.AddMeal);
router.put('/api/enclosures/meals', requireAuth, enclosuresController.UpdateMeal);
router.delete('/api/enclosures/meals', requireAuth, enclosuresController.DeleteMeal);
router.post('/api/enclosures/animals', requireAuth, enclosuresController.AddAnimal);
router.put('/api/enclosures/animals', requireAuth, enclosuresController.UpdateAnimal);
router.delete('/api/enclosures/animals', requireAuth, enclosuresController.DeleteAnimal);

export default router;