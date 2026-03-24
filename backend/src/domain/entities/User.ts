// Entity - Objeto puro del dominio sin dependencias
export class User {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: string,
    public readonly password: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  // Métodos de dominio (lógica de negocio pura)
  isValidEmail(): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.email);
  }

  static create(
    id: string,
    name: string,
    email: string,
    password: string,
    createdAt: Date = new Date(),
    updatedAt: Date = new Date(),
  ): User {
    return new User(id, name, email, password, createdAt, updatedAt);
  }
}
