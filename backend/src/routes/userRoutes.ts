// Copyright (c) 2026 Ankan Ghosh
// All rights reserved.

import { Router } from 'express';
import { searchUsers } from '../controllers/userController';
import { requireAuth } from '../middlewares/requireAuth';

const router = Router();

router.use(requireAuth);
router.get('/search', searchUsers);

export default router;
