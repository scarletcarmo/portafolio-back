
import { Router } from 'express';
import projectRouter from './project.router';
import skillRouter from './project.router';
import experienceRouter from './experience.router';
import educationRouter from './education.router';
import contactRouter from './contact.router';

const router = Router();

router.use('/project', projectRouter);
router.use('/skill', skillRouter);
router.use('/experience', experienceRouter);
router.use('/eduaction', educationRouter);
router.use('/contact', contactRouter);

export default router;
