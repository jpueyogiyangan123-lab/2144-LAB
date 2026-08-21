import { Router, Request, Response } from 'express';
import { pool } from '../db';
import { handleDbError } from '../utils/handleDbError';

const router = Router();

// GET /api/v1/customers
router.get('/', async (_req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM customer');
    res.status(200).json(result.rows);
  } catch (err) {
    handleDbError(err, res);
  }
});

// GET /api/v1/customers/:id
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT * FROM customer WHERE customer_id = $1',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Customer not found.' });
      return;
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    handleDbError(err, res);
  }
});

// POST /api/v1/customers
router.post('/', async (req: Request, res: Response) => {
  const { customer_id, customer_name, city, membership_level } = req.body;

  if (!customer_id || !customer_name) {
    res.status(400).json({ error: 'customer_id and customer_name are required.' });
    return;
  }

  try {
    const result = await pool.query(
      `INSERT INTO customer (customer_id, customer_name, city, membership_level)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [customer_id, customer_name, city, membership_level]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    handleDbError(err, res);
  }
});

// PUT /api/v1/customers/:id
router.put('/:id', async (req: Request, res: Response) => {
  const { city, membership_level } = req.body;

  try {
    const result = await pool.query(
      `UPDATE customer
       SET city = COALESCE($1, city),
           membership_level = COALESCE($2, membership_level)
       WHERE customer_id = $3
       RETURNING *`,
      [city, membership_level, req.params.id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Customer not found.' });
      return;
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    handleDbError(err, res);
  }
});

// DELETE /api/v1/customers/:id
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      'DELETE FROM customer WHERE customer_id = $1 RETURNING *',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Customer not found.' });
      return;
    }
    res.status(200).json({ message: 'Customer deleted.' });
  } catch (err) {
    handleDbError(err, res);
  }
});

export default router;
