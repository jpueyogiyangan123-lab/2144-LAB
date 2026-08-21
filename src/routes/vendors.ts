import { Router, Request, Response } from 'express';
import { pool } from '../db';
import { handleDbError } from '../utils/handleDbError';

const router = Router();

// GET /api/v1/vendors
router.get('/', async (_req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM vendor');
    res.status(200).json(result.rows);
  } catch (err) {
    handleDbError(err, res);
  }
});

export default router;
