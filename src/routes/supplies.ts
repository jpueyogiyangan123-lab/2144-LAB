import { Router, Request, Response } from 'express';
import { pool } from '../db';
import { handleDbError } from '../utils/handleDbError';

const router = Router();

// GET /api/v1/supplies/vendor/:vendorId
router.get('/vendor/:vendorId', async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT * FROM supplies WHERE vendor_id = $1',
      [req.params.vendorId]
    );
    res.status(200).json(result.rows);
  } catch (err) {
    handleDbError(err, res);
  }
});

// PUT /api/v1/supplies/:vendorId/:productId
router.put('/:vendorId/:productId', async (req: Request, res: Response) => {
  const { stock_quantity } = req.body;

  if (stock_quantity === undefined) {
    res.status(400).json({ error: 'stock_quantity is required.' });
    return;
  }

  try {
    const result = await pool.query(
      `UPDATE supplies SET stock_quantity = $1
       WHERE vendor_id = $2 AND product_id = $3
       RETURNING *`,
      [stock_quantity, req.params.vendorId, req.params.productId]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Supply record not found.' });
      return;
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    handleDbError(err, res);
  }
});

export default router;
