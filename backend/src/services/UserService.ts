import { IUserRepository } from '../repositories/UserRepository';
import { CreateUserDTO, UpdateUserDTO } from '../dtos/UserDTO';
import { IUser } from '../models/User';

// Service - Contiene la lógica de negocio
export class UserService {
  constructor(private userRepository: IUserRepository) {}

  async getAllUsers(): Promise<IUser[]> {
    return this.userRepository.findAll();
  }

  async getUserById(id: string): Promise<IUser | null> {
    return this.userRepository.findById(id);
  }

  async createUser(dto: CreateUserDTO): Promise<IUser> {
    // Validar que no exista email duplicado
    const existingUser = await this.userRepository.findByEmail(dto.email);
    if (existingUser) {
      throw new Error('Email already in use');
    }

    // En producción: hashear password con bcrypt
    const user = await this.userRepository.create({
      name: dto.name,
      email: dto.email,
      password: dto.password, // TODO: hash password
    });

    return user;
  }

  async updateUser(id: string, dto: UpdateUserDTO): Promise<IUser | null> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error('User not found');
    }

    if (dto.email && dto.email !== user.email) {
      const existingUser = await this.userRepository.findByEmail(dto.email);
      if (existingUser) {
        throw new Error('Email already in use');
      }
    }

    return this.userRepository.update(id, dto);
  }

  async deleteUser(id: string): Promise<boolean> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error('User not found');
    }

    return this.userRepository.delete(id);
  }
}
