import { Request, Response } from 'express';
import { UserApplicationService } from '../../application/services/UserApplicationService';
import { ApiResponse } from '../../types';

// Controller - Maneja solicitudes HTTP
export class UserController {
  constructor(private userApplicationService: UserApplicationService) {}

  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const users = await this.userApplicationService.getAllUsers();
      const response: ApiResponse = {
        success: true,
        data: users,
      };
      res.json(response);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: {
          message: 'Internal server error',
          code: 'INTERNAL_ERROR',
        },
      });
    }
  }

  async getById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const user = await this.userApplicationService.getUserById(id);

      if (!user) {
        res.status(404).json({
          success: false,
          error: {
            message: 'User not found',
            code: 'NOT_FOUND',
          },
        });
        return;
      }

      res.json({
        success: true,
        data: user,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: {
          message: 'Internal server error',
          code: 'INTERNAL_ERROR',
        },
      });
    }
  }

  async create(req: Request, res: Response): Promise<void> {
    try {
      const user = await this.userApplicationService.createUser(req.body);

      res.status(201).json({
        success: true,
        data: user,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: {
          message: error.message || 'Failed to create user',
          code: 'VALIDATION_ERROR',
        },
      });
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const user = await this.userApplicationService.updateUser(id, req.body);

      if (!user) {
        res.status(404).json({
          success: false,
          error: {
            message: 'User not found',
            code: 'NOT_FOUND',
          },
        });
        return;
      }

      res.json({
        success: true,
        data: user,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: {
          message: error.message || 'Failed to update user',
          code: 'VALIDATION_ERROR',
        },
      });
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await this.userApplicationService.deleteUser(id);

      res.json({
        success: true,
        data: { id },
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: {
          message: error.message || 'Failed to delete user',
          code: 'VALIDATION_ERROR',
        },
      });
    }
  }
}
