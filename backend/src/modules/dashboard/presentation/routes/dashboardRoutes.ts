import { Router } from 'express';

const router = Router();

// TODO: Implementar rutas del dashboard
router.get('/', (req, res) => {
  res.json({ message: 'Dashboard module - GET stats' });
});

export default router;
