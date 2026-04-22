import express from 'express';
import { 
  getStats, createProject, getProjects, updateProject, deleteProject, 
  createClass, getClasses, getAllOrders, updateOrderStatus 
} from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect, admin);

router.get('/stats', getStats);

router.route('/projects')
  .get(getProjects)
  .post(createProject);

router.route('/projects/:id')
  .patch(updateProject)
  .delete(deleteProject);

router.route('/classes')
  .get(getClasses)
  .post(createClass);

router.route('/orders')
  .get(getAllOrders);

router.route('/orders/:id')
  .patch(updateOrderStatus);

export default router;
