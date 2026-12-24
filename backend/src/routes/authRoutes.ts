// Copyright (c) 2026 Ankan Ghosh
// All rights reserved.

import { Router } from 'express';
import { register, login, me } from '../controllers/authController';
import { requireAuth } from '../middlewares/requireAuth';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', requireAuth, me);

export default router;
