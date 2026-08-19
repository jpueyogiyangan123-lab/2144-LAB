import { Router, Request, Response } from 'express';
import { pool } from '../db';
import { handleDbError } from '../utils/handleDbError';

const router = Router();

// GET /api/v1/orders
router.get('/', async (_req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM orders');
    res.status(200).json(result.rows);
  } catch (err) {
    handleDbError(err, res);
  }
});

// GET /api/v1/orders/customer/:customerId
router.get('/customer/:customerId', async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT * FROM orders WHERE customer_id = $1',
      [req.params.customerId]
    );
    res.status(200).json(result.rows);
  } catch (err) {
    handleDbError(err, res);
  }
});

// POST /api/v1/orders
router.post('/', async (req: Request, res: Response) => {
  const { order_id, customer_id, order_date, shipping_city } = req.body;

  if (!order_id) {
    res.status(400).json({ error: 'order_id is required.' });
    return;
  }

  try {
    const result = await pool.query(
      `INSERT INTO orders (order_id, customer_id, order_date, shipping_city)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [order_id, customer_id, order_date, shipping_city]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    handleDbError(err, res);
  }
});

// DELETE /api/v1/orders/:id
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      'DELETE FROM orders WHERE order_id = $1 RETURNING *',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }
    res.status(200).json({ message: 'Order deleted.' });
  } catch (err) {
    handleDbError(err, res);
  }
});

export default router;
