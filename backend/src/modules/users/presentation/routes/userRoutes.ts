import { Router } from 'express';
import { UserController } from '../controllers/UserController';
import { UserApplicationService } from '../../application/services/UserApplicationService';
import { UserRepository } from '../../infrastructure/repositories/UserRepository';

const router = Router();

// Dependency Injection
const userRepository = new UserRepository();
const userApplicationService = new UserApplicationService(userRepository);
const userController = new UserController(userApplicationService);

// Routes
router.get('/', (req, res) => userController.getAll(req, res));
router.get('/:id', (req, res) => userController.getById(req, res));
router.post('/', (req, res) => userController.create(req, res));
router.put('/:id', (req, res) => userController.update(req, res));
router.delete('/:id', (req, res) => userController.delete(req, res));

export default router;
