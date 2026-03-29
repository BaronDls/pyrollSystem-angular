import { User } from '../entities/User';
import { IUserRepository } from '../interfaces/IUserRepository';

export class CreateUserUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(name: string, email: string, password: string): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error('Email already in use');
    }

    const user = User.create(
      Math.random().toString(36).substr(2, 9),
      name,
      email,
      password,
    );

    if (!user.isValidEmail()) {
      throw new Error('Invalid email format');
    }

    return this.userRepository.create(user);
  }
}

export class GetUserByIdUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(id: string): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      // throw new NotFoundException('User', id);
      throw new Error(`User with id ${id} not found`);
    }
    return user;
  }
}

export class GetAllUsersUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(): Promise<User[]> {
    return this.userRepository.findAll();
  }
}

export class UpdateUserUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(id: string, name?: string, email?: string): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error(`User with id ${id} not found`);
    }

    if (email && email !== user.email) {
      const existingUser = await this.userRepository.findByEmail(email);
      if (existingUser) {
        throw new Error('Email already in use');
      }
    }

    const updated = await this.userRepository.update(id, { name, email });
    if (!updated) {
      throw new Error(`Failed to update user with id ${id}`);
    }
    return updated;
  }
}

export class DeleteUserUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(id: string): Promise<boolean> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error(`User with id ${id} not found`);
    }

    return this.userRepository.delete(id);
  }
}
