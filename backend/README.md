# PyRoll System - Backend

Backend para PyRoll System construido con **Express**, **TypeScript** y **Modular Clean Architecture**.

## 📁 Estructura del Proyecto

```
src/
├── 🏗️ modules/                       (Módulos independientes)
│   ├── users/                        (Feature: Usuarios)
│   │   ├── domain/
│   │   │   ├── entities/User.ts
│   │   │   ├── interfaces/IUserRepository.ts
│   │   │   └── use-cases/UserUseCases.ts
│   │   ├── application/
│   │   │   ├── dtos/UserDTO.ts
│   │   │   ├── services/UserApplicationService.ts
│   │   │   └── mappers/UserMapper.ts
│   │   ├── infrastructure/
│   │   │   └── repositories/UserRepository.ts
│   │   ├── presentation/
│   │   │   ├── controllers/UserController.ts
│   │   │   ├── routes/userRoutes.ts
│   │   │   └── validators/
│   │   └── index.ts
│   │
│   ├── shifts/                       (Feature: Turnos)
│   ├── calendar/                     (Feature: Calendario)
│   └── dashboard/                    (Feature: Dashboard)
│
├── 🔗 shared/                        (Código compartido)
├── ⚙️ config/                        (Configuración)
├── 📝 types/                         (Tipos globales)
├── app.ts                            (Express app)
└── index.ts                          (Entry point)
```

## 🏗️ Arquitectura Modular Clean

### Estructura por Feature

Cada módulo es **completamente independiente**:

```
módulo/
├── domain/                  (Lógica pura)
│   ├── entities/           
│   ├── interfaces/         
│   └── use-cases/          
├── application/             (Orquestación)
│   ├── dtos/               
│   ├── services/           
│   └── mappers/            
├── infrastructure/          (BD, APIs externas)
│   └── repositories/       
├── presentation/            (HTTP REST)
│   ├── controllers/        
│   ├── routes/             
│   └── validators/         
└── index.ts
```

## ✅ Ventajas

✅ Independencia total - Cada módulo es autónomo
✅ Escalabilidad - Fácil agregar nuevos módulos
✅ Mantenibilidad - Código organizado por feature
✅ Testabilidad - Cada capa es testeable
✅ Reusabilidad - Servicios compartidos

## 🚀 Para empezar

```bash
npm install
npm run dev
```

Ver detalles en commits anteriores con arquitectura completa.


