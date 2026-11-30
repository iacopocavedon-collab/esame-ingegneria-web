import {Router} from 'express';
import * as dispencersController from '../controllers/dispencer-controller.js'

const router: Router = Router();

router.get('/api/dispencers',dispencersController.AllDispencers);
router.get('/api/dispencers/:n',dispencersController.OneDispencer);


export default router;