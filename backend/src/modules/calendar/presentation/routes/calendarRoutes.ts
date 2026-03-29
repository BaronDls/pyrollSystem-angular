import { Router } from 'express';

const router = Router();

// TODO: Implementar rutas de calendario
router.get('/', (req, res) => {
  res.json({ message: 'Calendar module - GET all events' });
});

export default router;
