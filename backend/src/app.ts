import express from 'express';
import cors from 'cors';
import { config } from './config/env';

// Module Routes
import userRoutes from './modules/users/presentation/routes/userRoutes';
import shiftRoutes from './modules/shifts/presentation/routes/shiftRoutes';
import calendarRoutes from './modules/calendar/presentation/routes/calendarRoutes';
import dashboardRoutes from './modules/dashboard/presentation/routes/dashboardRoutes';

const app = express();

// Middlewares
app.use(cors({ origin: config.cors.origin }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/users', userRoutes);
app.use('/api/shifts', shiftRoutes);
app.use('/api/calendar', calendarRoutes);
app.use('/api/dashboard', dashboardRoutes);

export default app;
