import { Router } from 'express';

const router = Router();

// TODO: Implementar rutas de shifts
router.get('/', (req, res) => {
  res.json({ message: 'Shifts module - GET all' });
});

export default router;
