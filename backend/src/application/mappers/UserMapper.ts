import { User } from '../../domain/entities/User';
import { UserResponseDTO } from '../dtos/UserDTO';

// Mapper - Convierte entre entidades y DTOs
export class UserMapper {
  static toPersistence(user: User): any {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      password: user.password,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  static toDomain(raw: any): User {
    return User.create(
      raw.id,
      raw.name,
      raw.email,
      raw.password,
      raw.createdAt,
      raw.updatedAt,
    );
  }

  static toDTO(user: User): UserResponseDTO {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
