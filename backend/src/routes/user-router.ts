import {Router} from 'express';
import * as userController from '../controllers/users-controller.ts'

const router: Router = Router();
router.get("/api/user/me", userController.getMyInfo);
router.put("/api/user/me", userController.updateMyInfo);
router.get("/api/user/me/security", userController.getMySecurity);
router.put("/api/user/me/security", userController.updateMySecurity);
router.get("/api/user/me/notifications", userController.getNotifications);
router.put("/api/user/me/notifications", userController.updateNotifications);
router.get("/api/user", userController.getAllUser);
router.post("/api/user", userController.createUser);
router.put("/api/user", userController.updateUser);
router.delete("/api/user", userController.deleteUser);

export default router;

