import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../../types';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.error(err);

  const response: ApiResponse = {
    success: false,
    error: {
      message: err.message || 'Internal server error',
      code: err.code || 'INTERNAL_ERROR',
    },
  };

  res.status(err.status || 500).json(response);
};
