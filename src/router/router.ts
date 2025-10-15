
import { Router } from 'express';
import projectRouter from './project.router';
import skillRouter from './project.router';

const router = Router();

router.use('/project', projectRouter);
router.use('/skill', skillRouter);

export default router;
