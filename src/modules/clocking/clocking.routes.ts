import { Router } from 'express';
import { clockIn, clockOut, listAttendance } from './clocking.service.js';

export const clockingRouter = Router();
clockingRouter.get('/', (_req, res) => res.json(listAttendance()));
clockingRouter.post('/clock-in', (req, res) => { try { res.status(201).json(clockIn(req.body)); } catch (error) { res.status(400).json({ message: (error as Error).message }); } });
clockingRouter.post('/:id/clock-out', (req, res) => { try { res.json(clockOut(req.params.id, Number(req.body.closingMileage))); } catch (error) { res.status(400).json({ message: (error as Error).message }); } });
