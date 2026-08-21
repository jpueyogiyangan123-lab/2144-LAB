import { Response } from 'express';

interface PgError extends Error {
  code?: string;
}

// Maps common PostgreSQL error codes to HTTP responses.
// Reference: https://www.postgresql.org/docs/current/errcodes-appendix.html
export function handleDbError(err: unknown, res: Response): void {
  const pgErr = err as PgError;

  switch (pgErr.code) {
    case '23505': // unique_violation (includes primary key conflicts)
      res.status(400).json({ error: 'Record already exists (unique/primary key violation).' });
      return;
    case '23503': // foreign_key_violation
      res.status(400).json({ error: 'Foreign key constraint violation.' });
      return;
    case '23502': // not_null_violation
      res.status(400).json({ error: 'Missing required field.' });
      return;
    case '22P02': // invalid_text_representation (bad input syntax)
      res.status(400).json({ error: 'Invalid input value.' });
      return;
    default:
      console.error(err);
      res.status(500).json({ error: 'Internal server error.' });
  }
}
