import { Router } from 'express';
import { createItem, getItems, updateItem, deleteItem } from '../controllers/itemController';
import { authenticateToken } from '../middleware/auth';
import { validateCreateItem, validateUpdateItem } from '../middleware/validation';

const router = Router();

// All item routes require authentication
router.use(authenticateToken);

router.post('/', validateCreateItem, createItem);
router.get('/', getItems);
router.put('/:id', validateUpdateItem, updateItem);
router.delete('/:id', deleteItem);

export default router;
