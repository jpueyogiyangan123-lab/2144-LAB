import { Router, Request, Response } from 'express';
import { pool } from '../db';
import { handleDbError } from '../utils/handleDbError';

const router = Router();

// GET /api/v1/order-items/:orderId
router.get('/:orderId', async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT * FROM order_item WHERE order_id = $1',
      [req.params.orderId]
    );
    res.status(200).json(result.rows);
  } catch (err) {
    handleDbError(err, res);
  }
});

// POST /api/v1/order-items
router.post('/', async (req: Request, res: Response) => {
  const { order_id, product_id, quantity, discount } = req.body;

  if (!order_id || !product_id) {
    res.status(400).json({ error: 'order_id and product_id are required.' });
    return;
  }

  try {
    const result = await pool.query(
      `INSERT INTO order_item (order_id, product_id, quantity, discount)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [order_id, product_id, quantity, discount]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    handleDbError(err, res);
  }
});

export default router;
