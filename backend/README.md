# PyRoll System - Backend

Backend para PyRoll System construido con **Express**, **TypeScript** y **Clean Architecture Completa**.

## 📁 Estructura del Proyecto

```
src/
├── domain/                    # Core del negocio (independiente)
│   ├── entities/              # Modelos del dominio (User, etc)
│   ├── interfaces/            # Contratos (IUserRepository, etc)
│   └── use-cases/             # Casos de uso del dominio
│
├── application/               # Lógica de aplicación
│   ├── dtos/                  # Data Transfer Objects
│   ├── services/              # Servicios de aplicación
│   └── mappers/               # Convertir entities ↔ DTOs
│
├── infrastructure/            # Implementaciones externas
│   ├── repositories/          # Implementación de interfaces
│   ├── database/              # Conexiones BD, etc
│   └── http/                  # Clientes HTTP externos
│
├── presentation/              # API REST
│   ├── controllers/           # Manejo de solicitudes HTTP
│   ├── middlewares/           # Middlewares Express
│   ├── routes/                # Definición de rutas
│   └── validators/            # Validadores de entrada
│
├── config/                    # Configuración global
├── utils/                     # Funciones utilitarias
├── types/                     # Tipos TypeScript
├── app.ts                     # Instancia Express
└── index.ts                   # Punto de entrada
```

## 🏗️ Arquitectura Clean Completa

### Las 4 Capas:

#### 1️⃣ **DOMAIN** (Capa de Dominio)
- **Propósito**: Contiene la lógica de negocio pura
- **Independencia**: Sin dependencias externas
- **Componentes**:
  - **Entities**: Modelos con métodos de negocio
  - **Interfaces**: Contratos (IUserRepository)
  - **Use Cases**: Casos de uso (CreateUser, DeleteUser, etc)

#### 2️⃣ **APPLICATION** (Capa de Aplicación)
- **Propósito**: Orquesta los Use Cases y servicios
- **Responsabilidad**: Coordinar operaciones complejas
- **Componentes**:
  - **DTOs**: Transferencia de datos
  - **Services**: Servicios de aplicación
  - **Mappers**: Conversión Entity ↔ DTO

#### 3️⃣ **INFRASTRUCTURE** (Capa de Infraestructura)
- **Propósito**: Implementaciones técnicas
- **Responsabilidad**: Acceso a BD, APIs externas, etc
- **Componentes**:
  - **Repositories**: Implementación de IRepository
  - **Database**: Conexión a BD
  - **HTTP**: Clientes HTTP

#### 4️⃣ **PRESENTATION** (Capa de Presentación)
- **Propósito**: API REST
- **Responsabilidad**: Manejo HTTP
- **Componentes**:
  - **Controllers**: Manejo de solicitudes
  - **Routes**: Definición de rutas
  - **Middlewares**: Procesamiento de requests

### 📊 Flujo de una Solicitud:

```
HTTP Request
    ↓
Controller (presentation)
    ↓
ApplicationService (application)
    ↓
UseCase (domain)
    ↓
Repository Interface (domain)
    ↓
Repository Implementation (infrastructure)
    ↓
Database
    ↓
Response (con Mapper)
```

## 🚀 Instalación

```bash
# Instalar dependencias
npm install

# Crear archivo .env
cp .env.example .env
```

## 🎯 Scripts

```bash
# Desarrollo (con hot reload)
npm run dev

# Build
npm run build

# Producción
npm run start

# Tests
npm run test
npm run test:ci
```

## 📝 Ejemplo: Crear nuevo módulo (Product)

### 1. Entity (`src/domain/entities/Product.ts`)
```typescript
export class Product {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly price: number,
    public readonly createdAt: Date,
  ) {}

  isExpensive(): boolean {
    return this.price > 1000;
  }

  static create(id: string, name: string, price: number): Product {
    return new Product(id, name, price, new Date());
  }
}
```

### 2. Repository Interface (`src/domain/interfaces/IProductRepository.ts`)
```typescript
export interface IProductRepository {
  create(product: Product): Promise<Product>;
  findAll(): Promise<Product[]>;
  findById(id: string): Promise<Product | null>;
}
```

### 3. Use Cases (`src/domain/use-cases/ProductUseCases.ts`)
```typescript
export class CreateProductUseCase {
  constructor(private productRepository: IProductRepository) {}

  async execute(name: string, price: number): Promise<Product> {
    const product = Product.create(id, name, price);
    return this.productRepository.create(product);
  }
}
```

### 4. DTO (`src/application/dtos/ProductDTO.ts`)
```typescript
export interface CreateProductDTO {
  name: string;
  price: number;
}

export interface ProductResponseDTO {
  id: string;
  name: string;
  price: number;
}
```

### 5. Mapper (`src/application/mappers/ProductMapper.ts`)
```typescript
export class ProductMapper {
  static toDTO(product: Product): ProductResponseDTO {
    return {
      id: product.id,
      name: product.name,
      price: product.price,
    };
  }
}
```

### 6. Application Service (`src/application/services/ProductApplicationService.ts`)
```typescript
export class ProductApplicationService {
  constructor(private productRepository: IProductRepository) {}

  async createProduct(dto: CreateProductDTO) {
    const useCase = new CreateProductUseCase(this.productRepository);
    const product = await useCase.execute(dto.name, dto.price);
    return ProductMapper.toDTO(product);
  }
}
```

### 7. Repository Implementation (`src/infrastructure/repositories/ProductRepository.ts`)
```typescript
export class ProductRepository implements IProductRepository {
  // Implementación...
}
```

### 8. Controller (`src/presentation/controllers/ProductController.ts`)
```typescript
export class ProductController {
  constructor(private productApplicationService: ProductApplicationService) {}

  async create(req: Request, res: Response): Promise<void> {
    const product = await this.productApplicationService.createProduct(req.body);
    res.status(201).json({ success: true, data: product });
  }
}
```

### 9. Routes (`src/presentation/routes/productRoutes.ts`)
```typescript
const repository = new ProductRepository();
const service = new ProductApplicationService(repository);
const controller = new ProductController(service);

router.post('/', (req, res) => controller.create(req, res));
```

### 10. Registrar en `app.ts`
```typescript
app.use('/api/products', productRoutes);
```

## ✅ Beneficios de Clean Architecture

✅ **Independencia de frameworks** - Fácil cambiar Express por Fastify
✅ **Independencia de BD** - Cambiar MongoDB sin afectar lógica de negocio
✅ **Testeable** - Cada capa se puede testear por separado
✅ **Escalable** - Fácil agregar nuevas características
✅ **Mantenible** - Código organizado y separado por responsabilidades
✅ **Reutilizable** - Use Cases se pueden usar en CLI, cron jobs, etc

## 🔐 Variables de Entorno

Ver `.env.example` para todas las variables disponibles.

## 📚 Dependencias principales

- **express** - Framework web
- **typescript** - Tipado estático
- **mongoose** - ODM MongoDB
- **jsonwebtoken** - Autenticación
- **bcrypt** - Hash de contraseñas
- **zod** - Validación de esquemas
- **cors** - CORS middleware

## 📄 Licencia

ISC

