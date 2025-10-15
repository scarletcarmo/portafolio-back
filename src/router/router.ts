
import { Router } from 'express';
import projectRouter from './project.router';
import skillRouter from './project.router';
import experienceRouter from './experience.router';

const router = Router();

router.use('/project', projectRouter);
router.use('/skill', skillRouter);
router.use('/experience', experienceRouter);

export default router;
