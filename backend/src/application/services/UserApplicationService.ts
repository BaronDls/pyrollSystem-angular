import { IUserRepository } from '../../domain/interfaces/IUserRepository';
import {
  CreateUserUseCase,
  GetUserByIdUseCase,
  GetAllUsersUseCase,
  UpdateUserUseCase,
  DeleteUserUseCase,
} from '../../domain/use-cases/UserUseCases';
import { CreateUserDTO, UpdateUserDTO } from '../dtos/UserDTO';
import { UserMapper } from '../mappers/UserMapper';

// Application Service - Orquesta Use Cases
export class UserApplicationService {
  private createUserUseCase: CreateUserUseCase;
  private getUserByIdUseCase: GetUserByIdUseCase;
  private getAllUsersUseCase: GetAllUsersUseCase;
  private updateUserUseCase: UpdateUserUseCase;
  private deleteUserUseCase: DeleteUserUseCase;

  constructor(private userRepository: IUserRepository) {
    this.createUserUseCase = new CreateUserUseCase(userRepository);
    this.getUserByIdUseCase = new GetUserByIdUseCase(userRepository);
    this.getAllUsersUseCase = new GetAllUsersUseCase(userRepository);
    this.updateUserUseCase = new UpdateUserUseCase(userRepository);
    this.deleteUserUseCase = new DeleteUserUseCase(userRepository);
  }

  async getAllUsers() {
    const users = await this.getAllUsersUseCase.execute();
    return users.map((user) => UserMapper.toDTO(user));
  }

  async getUserById(id: string) {
    const user = await this.getUserByIdUseCase.execute(id);
    if (!user) return null;
    return UserMapper.toDTO(user);
  }

  async createUser(dto: CreateUserDTO) {
    const user = await this.createUserUseCase.execute(dto.name, dto.email, dto.password);
    return UserMapper.toDTO(user);
  }

  async updateUser(id: string, dto: UpdateUserDTO) {
    const user = await this.updateUserUseCase.execute(id, dto.name, dto.email);
    if (!user) return null;
    return UserMapper.toDTO(user);
  }

  async deleteUser(id: string) {
    return this.deleteUserUseCase.execute(id);
  }
}
