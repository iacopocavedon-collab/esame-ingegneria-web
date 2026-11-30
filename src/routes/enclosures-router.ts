import {Router} from 'express';
import * as enclosuresController from '../controllers/enclosures-controller.js'

const router: Router = Router();
router.get('/api/enclosures', enclosuresController.AllEnclosures);
router.get('/api/enclosures/:n',  enclosuresController.OneEnclosures);

export default router;