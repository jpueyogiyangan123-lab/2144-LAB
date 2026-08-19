import { Router, Request, Response } from 'express';
import { pool } from '../db';
import { handleDbError } from '../utils/handleDbError';

const router = Router();

// GET /api/v1/products?category=Electronics
router.get('/', async (req: Request, res: Response) => {
  const { category } = req.query;

  try {
    if (category) {
      const result = await pool.query(
        'SELECT * FROM product WHERE category = $1',
        [category]
      );
      res.status(200).json(result.rows);
      return;
    }
    const result = await pool.query('SELECT * FROM product');
    res.status(200).json(result.rows);
  } catch (err) {
    handleDbError(err, res);
  }
});

// GET /api/v1/products/:id
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT * FROM product WHERE product_id = $1',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    handleDbError(err, res);
  }
});

// POST /api/v1/products
router.post('/', async (req: Request, res: Response) => {
  const { product_id, product_name, category, unit_price } = req.body;

  if (!product_id || !product_name) {
    res.status(400).json({ error: 'product_id and product_name are required.' });
    return;
  }

  try {
    const result = await pool.query(
      `INSERT INTO product (product_id, product_name, category, unit_price)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [product_id, product_name, category, unit_price]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    handleDbError(err, res);
  }
});

// PATCH /api/v1/products/:id/price
router.patch('/:id/price', async (req: Request, res: Response) => {
  const { unit_price } = req.body;

  if (unit_price === undefined) {
    res.status(400).json({ error: 'unit_price is required.' });
    return;
  }

  try {
    const result = await pool.query(
      'UPDATE product SET unit_price = $1 WHERE product_id = $2 RETURNING *',
      [unit_price, req.params.id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    handleDbError(err, res);
  }
});

export default router;
