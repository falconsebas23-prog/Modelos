import express from 'express';
const router = express.Router();
import * as pqrsController from '../controllers/pqrscontroller.js';

router.get('/', pqrsController.getAll);
router.get('/:id', pqrsController.getById);
router.post('/', pqrsController.create);
router.put('/:id', pqrsController.update);
router.delete('/:id', pqrsController.remove);

export default router;
