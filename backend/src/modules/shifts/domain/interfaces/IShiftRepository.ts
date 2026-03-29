import { Shift } from '../entities/Shift';

export interface IShiftRepository {
  create(shift: Shift): Promise<Shift>;
  findAll(): Promise<Shift[]>;
  findById(id: string): Promise<Shift | null>;
  findByUserId(userId: string): Promise<Shift[]>;
  update(id: string, shift: Partial<Shift>): Promise<Shift | null>;
  delete(id: string): Promise<boolean>;
}
