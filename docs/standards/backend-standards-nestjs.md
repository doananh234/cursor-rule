# Backend - Coding Standards and Guidelines

## Table of content

* * *

  
## 1\. Naming Rules
  

We follow industry-standard [TypeScript coding guidelines](https://google.github.io/styleguide/tsguide.html) adapted for backend development with NestJS. This document provides comprehensive guidelines for maintaining consistent, readable, and maintainable backend code.

  
### Module/Class/Service Naming
  

*   **Modules**: Use PascalCase with descriptive names ending in `Module`
*   **Controllers**: Use PascalCase ending in `Controller`
*   **Services**: Use PascalCase ending in `Service`
*   **Guards**: Use PascalCase ending in `Guard`
*   **Interceptors**: Use PascalCase ending in `Interceptor`
*   **Middlewares**: Use PascalCase ending in `Middleware`

  

```typescript
// ✅ Good
@Module({})
export class UserManagementModule {}

@Controller('users')
export class UserController {}

@Injectable()
export class UserService {}

@Injectable()
export class JwtAuthGuard implements AuthGuard {}

@Injectable()
export class LoggingInterceptor implements NestInterceptor {}

// ❌ Bad
export class userModule {}
export class usercontroller {}
export class UserSvc {}
```

  
### Interface/Type/DTO Naming
  

*   **Interfaces**: Use PascalCase with `I` prefix for general interfaces
*   **DTOs**: Use PascalCase ending in `Dto`
*   **Types**: Use PascalCase with `T` prefix
*   **Entities**: Use PascalCase without suffix
*   **Enums**: Use PascalCase without suffix

  

```typescript
// ✅ Good
interface IUserRepository {
  findById(id: string): Promise<User>;
}

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string;
}

export class UpdateUserDto extends PartialType(CreateUserDto) {}

type TApiResponse<T> = {
  data: T;
  status: number;
  message: string;
}

export class User {
  id: string;
  name: string;
  email: string;
}

enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  MODERATOR = 'moderator'
}

// ❌ Bad
interface userRepository {}
class createUserDTO {}
type apiResponse<T> = {}
enum userRole {}
```

  
### Method/Function Naming
  

*   Use camelCase for methods and functions
*   Use descriptive verbs that clearly indicate the function's purpose
*   Follow CRUD naming conventions: `create`, `find`, `update`, `remove`

  

```typescript
// ✅ Good
@Injectable()
export class UserService {
  async createUser(createUserDto: CreateUserDto): Promise<User> {}
  
  async findUserById(id: string): Promise<User | null> {}
  
  async updateUserProfile(id: string, updateDto: UpdateUserDto): Promise<User> {}
  
  async removeUser(id: string): Promise<void> {}
  
  async validateUserCredentials(email: string, password: string): Promise<boolean> {}
  
  async generatePasswordResetToken(userId: string): Promise<string> {}
}

// ❌ Bad
async CreateUser() {}
async get_user() {}
async updateUser() {} // Too generic
async validate() {} // Not descriptive enough
```

  
### Variable Naming
  

*   Use camelCase for variables
*   Use descriptive nouns that clearly indicate the variable's purpose
*   Avoid abbreviations unless they are widely understood

  

```typescript
// ✅ Good
const userAccountBalance = 1000;
const isEmailVerified = true;
const selectedCompanyIds = [1, 2, 3];
const databaseConnection = createConnection();
const jwtSecretKey = process.env.JWT_SECRET;

// ❌ Bad
const userAccBal = 1000;
const is_email_verified = true;
const ids = [1, 2, 3];
const dbConn = createConnection();
```

  
### Constant Naming
  

*   Use SCREAMING\_SNAKE\_CASE for constants
*   Group related constants in enums or const objects

  

```typescript
// ✅ Good
export const API_CONFIG = {
  VERSION: 'v1',
  BASE_PATH: '/api',
  TIMEOUT: 30000
} as const;

export const JWT_CONFIG = {
  ACCESS_TOKEN_EXPIRY: '15m',
  REFRESH_TOKEN_EXPIRY: '7d',
  ALGORITHM: 'HS256'
} as const;

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const DEFAULT_PAGE_SIZE = 20;

// ❌ Bad
const apiConfig = { version: 'v1' };
const maxFileSize = 5242880;
```

  
### File Naming
  

*   **Controllers**: Use kebab-case ending with `.controller.ts`
*   **Services**: Use kebab-case ending with `.service.ts`
*   **Modules**: Use kebab-case ending with `.module.ts`
*   **DTOs**: Use kebab-case ending with `.dto.ts`
*   **Entities**: Use kebab-case ending with `.entity.ts`
*   **Guards**: Use kebab-case ending with `.guard.ts`
*   **Interceptors**: Use kebab-case ending with `.interceptor.ts`
*   **Utilities**: Use kebab-case for utility files

  

```plain
// ✅ Good
user-management.controller.ts
user-management.service.ts
user-management.module.ts
create-user.dto.ts
user.entity.ts
jwt-auth.guard.ts
logging.interceptor.ts
password-utils.ts
email-validator.ts

// ❌ Bad
UserController.ts
userService.ts
CreateUserDTO.ts
UserEntity.ts
jwtAuthGuard.ts
```

  
### Database Naming
  

*   **Table names**: Use snake\_case, plural form
*   **Column names**: Use snake\_case
*   **Foreign keys**: Use `{table}_id` format
*   **Junction tables**: Use alphabetically ordered table names

  

```sql
-- ✅ Good
CREATE TABLE users (
  id UUID PRIMARY KEY,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  email VARCHAR(255) UNIQUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE user_roles (
  user_id UUID REFERENCES users(id),
  role_id UUID REFERENCES roles(id),
  PRIMARY KEY (user_id, role_id)
);

-- ❌ Bad
CREATE TABLE User (
  Id UUID PRIMARY KEY,
  FirstName VARCHAR(100),
  Email VARCHAR(255)
);
```

  
### Test Naming
  

*   Test files should end with `.spec.ts` or `.e2e-spec.ts`
*   Test descriptions should be descriptive and follow BDD patterns

  

```typescript
// ✅ Good
describe('UserController', () => {
  describe('POST /users', () => {
    it('should create a new user when valid data is provided', async () => {});
    it('should return 400 when email is invalid', async () => {});
    it('should return 409 when email already exists', async () => {});
  });
  
  describe('GET /users/:id', () => {
    it('should return user details when user exists', async () => {});
    it('should return 404 when user does not exist', async () => {});
  });
});

// ❌ Bad
describe('UserController', () => {
  it('test1', () => {});
  it('works', () => {});
  it('creates user', () => {});
});
```

  
## 2\. Project Structure and Organization
  
### Recommended Project Structure
  

```plain
src/
├── app.module.ts              # Root application module
├── main.ts                    # Application entry point
├── config/                    # Configuration files
│   ├── database.config.ts
│   ├── jwt.config.ts
│   └── redis.config.ts
├── common/                    # Shared utilities and common code
│   ├── decorators/           # Custom decorators
│   ├── guards/               # Authentication and authorization guards
│   ├── interceptors/         # Response transformation interceptors
│   ├── middleware/           # Custom middleware
│   ├── pipes/                # Validation and transformation pipes
│   ├── filters/              # Exception filters
│   └── utils/                # Utility functions
├── modules/                   # Feature modules
│   ├── auth/                 # Authentication module
│   │   ├── auth.module.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── dto/
│   │   ├── guards/
│   │   └── strategies/
│   ├── users/                # User management module
│   │   ├── users.module.ts
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   ├── dto/
│   │   ├── entities/
│   │   └── repositories/
│   └── notifications/        # Notification module
├── database/                 # Database related files
│   ├── migrations/
│   ├── seeds/
│   └── factories/
├── jobs/                     # Background job processors
│   ├── email.processor.ts
│   └── data-sync.processor.ts
└── types/                    # TypeScript type definitions
    ├── global.types.ts
    └── api.types.ts
```

  
### Module Organization
  

Each feature module should follow this structure:

  

```plain
users/
├── users.module.ts           # Module definition
├── users.controller.ts       # HTTP route handlers
├── users.service.ts          # Business logic
├── dto/                      # Data Transfer Objects
│   ├── create-user.dto.ts
│   ├── update-user.dto.ts
│   └── user-response.dto.ts
├── entities/                 # Database entities
│   └── user.entity.ts
├── repositories/             # Custom repository logic
│   └── user.repository.ts
├── guards/                   # Module-specific guards
├── pipes/                    # Module-specific pipes
└── tests/                    # Module tests
    ├── users.controller.spec.ts
    ├── users.service.spec.ts
    └── users.e2e-spec.ts
```

  
### File Size Limits
  

*   **Maximum lines per file**: 400 lines (excluding comments and blank lines)
*   **Controller files**: Should not exceed 300 lines
*   **Service files**: Should not exceed 500 lines
*   **DTO files**: Should not exceed 100 lines per DTO
*   **Entity files**: Should not exceed 200 lines

  

```typescript
// ✅ Good - Keep controllers focused and under 300 lines
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  async create(@Body() createUserDto: CreateUserDto): Promise<UserResponseDto> {
    return this.userService.createUser(createUserDto);
  }
  
  // Additional endpoints (under 300 lines total)
}

// ❌ Bad - Controller with too many responsibilities (over 400 lines)
// Should be split into multiple controllers or extract logic to services
```

  
## 3\. NestJS Specific Guidelines
  
### Module Configuration
  

*   Use `@Module()` decorator with proper imports, providers, controllers, and exports
*   Keep modules focused on a single domain or feature
*   Use forFeature() pattern for database modules

  

```typescript
// ✅ Good
@Module({
  imports: [
    TypeOrmModule.forFeature([User, UserProfile]),
    BullModule.registerQueue({
      name: 'email',
      redis: {
        host: 'localhost',
        port: 6379,
      },
    }),
  ],
  controllers: [UserController],
  providers: [
    UserService,
    UserRepository,
    {
      provide: 'IUserRepository',
      useClass: UserRepository,
    },
  ],
  exports: [UserService, 'IUserRepository'],
})
export class UserModule {}

// ❌ Bad
@Module({
  imports: [TypeOrmModule.forRoot()], // Should use forFeature
  controllers: [UserController, ProductController], // Mixed concerns
  providers: [UserService, EmailService, PaymentService], // Too many unrelated services
})
export class UserModule {}
```

  
### Controller Best Practices
  

*   Use proper HTTP status codes and methods
*   Implement comprehensive error handling
*   Use DTOs for request/response validation
*   Apply guards and interceptors appropriately

  

```typescript
// ✅ Good
@Controller('users')
@UseGuards(JwtAuthGuard)
@UseInterceptors(ClassSerializerInterceptor)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User created successfully', type: UserResponseDto })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  @ApiResponse({ status: 409, description: 'Email already exists' })
  async createUser(@Body() createUserDto: CreateUserDto): Promise<UserResponseDto> {
    try {
      return await this.userService.createUser(createUserDto);
    } catch (error) {
      if (error instanceof ConflictException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to create user');
    }
  }

  @Get(':id')
  @ApiParam({ name: 'id', description: 'User ID' })
  async findUser(@Param('id', ParseUUIDPipe) id: string): Promise<UserResponseDto> {
    const user = await this.userService.findUserById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  @Patch(':id')
  @UseGuards(ResourceOwnerGuard)
  async updateUser(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<UserResponseDto> {
    return this.userService.updateUser(id, updateUserDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(AdminGuard)
  async removeUser(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    await this.userService.removeUser(id);
  }
}

// ❌ Bad
@Controller('users')
export class UserController {
  @Post()
  async createUser(@Body() data: any): Promise<any> { // No DTOs, no validation
    return this.userService.create(data);
  }

  @Get(':id')
  async getUser(@Param('id') id: string) { // No validation, no error handling
    return this.userService.findById(id);
  }
}
```

  
### Service Layer Best Practices
  

*   Keep business logic in services
*   Use dependency injection properly
*   Implement proper error handling
*   Use transactions for complex operations

  

```typescript
// ✅ Good
@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @Inject('IEmailService')
    private readonly emailService: IEmailService,
    @InjectQueue('email')
    private readonly emailQueue: Queue,
    private readonly dataSource: DataSource,
  ) {}

  async createUser(createUserDto: CreateUserDto): Promise<UserResponseDto> {
    // Check if user already exists
    const existingUser = await this.userRepository.findOne({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Use transaction for complex operations
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const user = this.userRepository.create(createUserDto);
      const savedUser = await queryRunner.manager.save(user);

      // Queue welcome email
      await this.emailQueue.add('welcome', {
        userId: savedUser.id,
        email: savedUser.email,
      });

      await queryRunner.commitTransaction();
      return this.mapToResponseDto(savedUser);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException('Failed to create user');
    } finally {
      await queryRunner.release();
    }
  }

  async findUserById(id: string): Promise<UserResponseDto | null> {
    try {
      const user = await this.userRepository.findOne({
        where: { id },
        relations: ['profile'],
      });

      return user ? this.mapToResponseDto(user) : null;
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch user');
    }
  }

  private mapToResponseDto(user: User): UserResponseDto {
    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}

// ❌ Bad
@Injectable()
export class UserService {
  constructor(private userRepository: Repository<User>) {} // Missing proper injection

  async createUser(data: any): Promise<any> { // No DTOs
    const user = await this.userRepository.save(data); // No validation or error handling
    return user;
  }

  async getUser(id: string) { // No error handling
    return this.userRepository.findOne(id);
  }
}
```

  
### API Versioning Strategy

```typescript
// Use URI-based versioning as standard
@Controller({ path: 'users', version: '1' })
export class UserController {
  // Results in /api/v1/users endpoints
}

// Configure in main.ts
app.enableVersioning({
  type: VersioningType.URI,
  prefix: 'api/v',
});
```

## 4\. Database Guidelines (Prisma/TypeORM)
  
### Entity Definitions (TypeORM)
  

*   Use proper decorators and relationships
*   Include audit fields (createdAt, updatedAt)
*   Use UUIDs for primary keys
*   Define proper indexes

  

```typescript
// ✅ Good
@Entity('users')
@Index(['email'], { unique: true })
@Index(['firstName', 'lastName'])
export class User extends BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'first_name', length: 100 })
  firstName: string;

  @Column({ name: 'last_name', length: 100 })
  lastName: string;

  @Column({ unique: true, length: 255 })
  email: string;

  @Column({ name: 'password_hash', length: 255 })
  passwordHash: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  role: UserRole;

  @Column({ name: 'email_verified', default: false })
  emailVerified: boolean;

  @OneToOne(() => UserProfile, profile => profile.user, { cascade: true })
  profile: UserProfile;

  @OneToMany(() => Order, order => order.user)
  orders: Order[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt?: Date;

  @BeforeInsert()
  async hashPassword() {
    if (this.passwordHash) {
      this.passwordHash = await bcrypt.hash(this.passwordHash, 12);
    }
  }
}

// ❌ Bad
@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number; // Should use UUID

  @Column()
  name: string; // Should be split into firstName/lastName

  @Column()
  email: string; // Missing unique constraint

  @Column()
  password: string; // Storing plain password
}
```

  
### Prisma Schema Best Practices
  

```plain
// ✅ Good
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String   @id @default(uuid()) @db.Uuid
  firstName     String   @map("first_name") @db.VarChar(100)
  lastName      String   @map("last_name") @db.VarChar(100)
  email         String   @unique @db.VarChar(255)
  passwordHash  String   @map("password_hash") @db.VarChar(255)
  role          UserRole @default(USER)
  emailVerified Boolean  @default(false) @map("email_verified")
  
  profile UserProfile?
  orders  Order[]
  
  createdAt DateTime  @default(now()) @map("created_at") @db.Timestamptz
  updatedAt DateTime  @updatedAt @map("updated_at") @db.Timestamptz
  deletedAt DateTime? @map("deleted_at") @db.Timestamptz

  @@index([firstName, lastName])
  @@map("users")
}

model UserProfile {
  id     String  @id @default(uuid()) @db.Uuid
  userId String  @unique @map("user_id") @db.Uuid
  bio    String?
  avatar String?
  
  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  createdAt DateTime @default(now()) @map("created_at") @db.Timestamptz
  updatedAt DateTime @updatedAt @map("updated_at") @db.Timestamptz

  @@map("user_profiles")
}

enum UserRole {
  ADMIN
  USER
  MODERATOR
}
```

  
### Repository Pattern
  

```typescript
// ✅ Good
export interface IUserRepository {
  create(userData: CreateUserDto): Promise<User>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  update(id: string, userData: UpdateUserDto): Promise<User>;
  delete(id: string): Promise<void>;
  findWithPagination(page: number, limit: number): Promise<PaginatedResult<User>>;
}

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(
    @InjectRepository(User)
    private readonly repository: Repository<User>,
  ) {}

  async create(userData: CreateUserDto): Promise<User> {
    const user = this.repository.create(userData);
    return this.repository.save(user);
  }

  async findById(id: string): Promise<User | null> {
    return this.repository.findOne({
      where: { id },
      relations: ['profile'],
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.repository.findOne({
      where: { email },
      select: ['id', 'email', 'passwordHash', 'role'],
    });
  }

  async findWithPagination(page: number, limit: number): Promise<PaginatedResult<User>> {
    const [users, total] = await this.repository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      data: users,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}
```

  
## 5\. Authentication & Authorization
  
### JWT Configuration
  

```typescript
// ✅ Good
@Injectable()
export class JwtConfigService implements JwtOptionsFactory {
  createJwtOptions(): JwtModuleOptions {
    return {
      secret: process.env.JWT_SECRET,
      signOptions: {
        expiresIn: process.env.JWT_EXPIRES_IN || '15m',
        issuer: process.env.JWT_ISSUER || 'your-app',
        audience: process.env.JWT_AUDIENCE || 'your-app-users',
      },
      verifyOptions: {
        issuer: process.env.JWT_ISSUER || 'your-app',
        audience: process.env.JWT_AUDIENCE || 'your-app-users',
      },
    };
  }
}
```

  
### Guards Implementation
  

```typescript
// ✅ Good
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super();
  }

  canActivate(context: ExecutionContext): boolean | Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>('isPublic', [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    return super.canActivate(context);
  }

  handleRequest(err: any, user: any, info: any, context: ExecutionContext) {
    if (err || !user) {
      throw err || new UnauthorizedException('Invalid token');
    }
    return user;
  }
}

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    return requiredRoles.some((role) => user.role === role);
  }
}
```

  
### Custom Decorators
  

```typescript
// ✅ Good
export const Public = () => SetMetadata('isPublic', true);

export const Roles = (...roles: UserRole[]) => SetMetadata('roles', roles);

export const CurrentUser = createParamDecorator(
  (data: keyof User | undefined, ctx: ExecutionContext): User | any => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;
    
    return data ? user?.[data] : user;
  },
);

// Usage
@Controller('users')
export class UserController {
  @Post()
  @Public()
  async register(@Body() createUserDto: CreateUserDto) {
    // Public endpoint
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  async getProfile(@CurrentUser() user: User) {
    return user;
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  async deleteUser(@Param('id') id: string) {
    // Admin only endpoint
  }
}
```

  
## 6\. Validation & DTOs
  
### DTO Best Practices
  

```typescript
// ✅ Good
export class CreateUserDto {
  @ApiProperty({ description: 'User first name', example: 'John' })
  @IsString()
  @IsNotEmpty()
  @Length(2, 50)
  @Transform(({ value }) => value?.trim())
  firstName: string;

  @ApiProperty({ description: 'User last name', example: 'Doe' })
  @IsString()
  @IsNotEmpty()
  @Length(2, 50)
  @Transform(({ value }) => value?.trim())
  lastName: string;

  @ApiProperty({ description: 'User email address', example: 'john.doe@example.com' })
  @IsEmail()
  @IsNotEmpty()
  @Transform(({ value }) => value?.toLowerCase().trim())
  email: string;

  @ApiProperty({ description: 'User password', minLength: 8 })
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, {
    message: 'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character',
  })
  password: string;

  @ApiPropertyOptional({ description: 'User role', enum: UserRole })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole = UserRole.USER;
}

export class UpdateUserDto extends PartialType(
  OmitType(CreateUserDto, ['password'] as const),
) {
  @ApiPropertyOptional({ description: 'Current password (required for sensitive updates)' })
  @IsOptional()
  @IsString()
  currentPassword?: string;

  @ApiPropertyOptional({ description: 'New password' })
  @IsOptional()
  @ValidateIf((o) => o.newPassword !== undefined)
  @IsString()
  @MinLength(8)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, {
    message: 'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character',
  })
  newPassword?: string;
}

export class UserResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  firstName: string;

  @ApiProperty()
  lastName: string;

  @ApiProperty()
  email: string;

  @ApiProperty({ enum: UserRole })
  role: UserRole;

  @ApiProperty()
  emailVerified: boolean;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @Exclude()
  passwordHash: string;
}

// ❌ Bad
export class CreateUserDto {
  name: string; // No validation
  email: string; // No validation
  password: string; // No validation
}
```

  
### Custom Validators
  

```typescript
// ✅ Good
import { registerDecorator, ValidationOptions, ValidationArguments } from 'class-validator';

export function IsStrongPassword(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isStrongPassword',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          if (typeof value !== 'string') return false;
          
          const hasUpperCase = /[A-Z]/.test(value);
          const hasLowerCase = /[a-z]/.test(value);
          const hasNumbers = /\d/.test(value);
          const hasSpecialChar = /[@$!%*?&]/.test(value);
          const hasMinLength = value.length >= 8;
          
          return hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar && hasMinLength;
        },
        defaultMessage(args: ValidationArguments) {
          return 'Password must be at least 8 characters long and contain uppercase, lowercase, number and special character';
        },
      },
    });
  };
}

// Usage
export class CreateUserDto {
  @IsStrongPassword()
  password: string;
}
```

  
### Global Validation Pipe Configuration
  

```typescript
// ✅ Good
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strip unknown properties
      forbidNonWhitelisted: true, // Throw error for unknown properties
      transform: true, // Auto-transform payloads
      transformOptions: {
        enableImplicitConversion: true,
      },
      disableErrorMessages: process.env.NODE_ENV === 'production',
    }),
  );
  
  await app.listen(3000);
}
bootstrap();
```

  
## 7\. Error Handling & Logging
  
### Exception Filters
  

```typescript
// ✅ Good
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const { status, message, errorCode } = this.getErrorResponse(exception);

    const errorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      message,
      errorCode,
      ...(process.env.NODE_ENV !== 'production' && { stack: exception instanceof Error ? exception.stack : undefined }),
    };

    // Log the error
    this.logger.error(
      `${request.method} ${request.url} - ${status} - ${message}`,
      exception instanceof Error ? exception.stack : exception,
    );

    response.status(status).json(errorResponse);
  }

  private getErrorResponse(exception: unknown): { status: number; message: string; errorCode?: string } {
    if (exception instanceof HttpException) {
      const response = exception.getResponse();
      return {
        status: exception.getStatus(),
        message: typeof response === 'string' ? response : (response as any).message || exception.message,
        errorCode: (response as any).errorCode,
      };
    }

    if (exception instanceof QueryFailedError) {
      return {
        status: HttpStatus.BAD_REQUEST,
        message: 'Database operation failed',
        errorCode: 'DATABASE_ERROR',
      };
    }

    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Internal server error',
      errorCode: 'INTERNAL_ERROR',
    };
  }
}

// Custom exceptions
export class BusinessLogicException extends HttpException {
  constructor(message: string, errorCode: string, statusCode: HttpStatus = HttpStatus.BAD_REQUEST) {
    super({ message, errorCode }, statusCode);
  }
}

export class UserNotFoundException extends BusinessLogicException {
  constructor(userId: string) {
    super(`User with ID ${userId} not found`, 'USER_NOT_FOUND', HttpStatus.NOT_FOUND);
  }
}

export class DuplicateEmailException extends BusinessLogicException {
  constructor(email: string) {
    super(`User with email ${email} already exists`, 'DUPLICATE_EMAIL', HttpStatus.CONFLICT);
  }
}

// ❌ Bad
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    
    response.status(500).json({ message: 'Something went wrong' }); // No proper error handling
  }
}
```

  
### Logging Best Practices
  

```typescript
// ✅ Good
@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async createUser(createUserDto: CreateUserDto): Promise<UserResponseDto> {
    this.logger.log(`Creating user with email: ${createUserDto.email}`);

    try {
      const existingUser = await this.userRepository.findOne({
        where: { email: createUserDto.email },
      });

      if (existingUser) {
        this.logger.warn(`Attempt to create user with existing email: ${createUserDto.email}`);
        throw new DuplicateEmailException(createUserDto.email);
      }

      const user = await this.userRepository.save(createUserDto);
      
      this.logger.log(`User created successfully with ID: ${user.id}`);
      return this.mapToResponseDto(user);
    } catch (error) {
      if (error instanceof BusinessLogicException) {
        throw error;
      }

      this.logger.error(`Failed to create user: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to create user');
    }
  }

  async findUserById(id: string): Promise<UserResponseDto | null> {
    this.logger.debug(`Finding user by ID: ${id}`);

    try {
      const user = await this.userRepository.findOne({ where: { id } });
      
      if (!user) {
        this.logger.debug(`User not found with ID: ${id}`);
        return null;
      }

      return this.mapToResponseDto(user);
    } catch (error) {
      this.logger.error(`Failed to find user by ID ${id}: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to fetch user');
    }
  }
}

// ❌ Bad
@Injectable()
export class UserService {
  async createUser(createUserDto: CreateUserDto) {
    console.log('Creating user'); // Use proper logger
    const user = await this.userRepository.save(createUserDto);
    return user; // No error handling or logging
  }
}
```

  
### Logging Configuration
  

```typescript
// ✅ Good - Custom Logger
import { LoggerService } from '@nestjs/common';
import * as winston from 'winston';

@Injectable()
export class CustomLogger implements LoggerService {
  private readonly logger: winston.Logger;

  constructor() {
    this.logger = winston.createLogger({
      level: process.env.LOG_LEVEL || 'info',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.json(),
      ),
      transports: [
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.colorize(),
            winston.format.simple(),
          ),
        }),
        new winston.transports.File({
          filename: 'logs/error.log',
          level: 'error',
        }),
        new winston.transports.File({
          filename: 'logs/combined.log',
        }),
      ],
    });
  }

  log(message: string, context?: string) {
    this.logger.info(message, { context });
  }

  error(message: string, trace?: string, context?: string) {
    this.logger.error(message, { trace, context });
  }

  warn(message: string, context?: string) {
    this.logger.warn(message, { context });
  }

  debug(message: string, context?: string) {
    this.logger.debug(message, { context });
  }

  verbose(message: string, context?: string) {
    this.logger.verbose(message, { context });
  }
}
```

  
### Exception monitoring

```typescript
// Exception Monitoring Integration
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  integrations: [new Sentry.Integrations.Http({ tracing: true })]
});

// In main.ts
app.useGlobalFilters(new SentryExceptionFilter());
```

## 8\. API Documentation (OpenAPI/Swagger)
  
### Swagger Configuration
  

```typescript
// ✅ Good
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Your API')
    .setDescription('API documentation for Your Application')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .addTag('auth', 'Authentication endpoints')
    .addTag('users', 'User management endpoints')
    .addServer('http://localhost:3000', 'Development server')
    .addServer('https://api.yourapp.com', 'Production server')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  await app.listen(3000);
}
```

  
### API Documentation Best Practices
  

```typescript
// ✅ Good
@Controller('users')
@ApiTags('users')
@ApiBearerAuth('JWT-auth')
export class UserController {
  @Post()
  @Public()
  @ApiOperation({ 
    summary: 'Create a new user',
    description: 'Register a new user account with email and password' 
  })
  @ApiResponse({ 
    status: 201, 
    description: 'User created successfully',
    type: UserResponseDto 
  })
  @ApiResponse({ 
    status: 400, 
    description: 'Invalid input data',
    schema: {
      example: {
        statusCode: 400,
        message: ['email must be an email'],
        error: 'Bad Request'
      }
    }
  })
  @ApiResponse({ 
    status: 409, 
    description: 'Email already exists',
    schema: {
      example: {
        statusCode: 409,
        message: 'User with email john@example.com already exists',
        errorCode: 'DUPLICATE_EMAIL'
      }
    }
  })
  async createUser(@Body() createUserDto: CreateUserDto): Promise<UserResponseDto> {
    return this.userService.createUser(createUserDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all users with pagination' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number (default: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Items per page (default: 10)' })
  @ApiQuery({ name: 'search', required: false, type: String, description: 'Search by name or email' })
  @ApiResponse({ status: 200, description: 'Users retrieved successfully' })
  async findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('search') search?: string,
  ): Promise<PaginatedResult<UserResponseDto>> {
    return this.userService.findAllUsers({ page, limit, search });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiParam({ name: 'id', description: 'User UUID', type: 'string' })
  @ApiResponse({ status: 200, description: 'User found', type: UserResponseDto })
  @ApiResponse({ status: 404, description: 'User not found' })
  async findOne(@Param('id', ParseUUIDPipe) id: string): Promise<UserResponseDto> {
    const user = await this.userService.findUserById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
}

// ❌ Bad
@Controller('users')
export class UserController {
  @Post() // No API documentation
  async createUser(@Body() data: any) { // No DTOs documented
    return this.userService.create(data);
  }

  @Get(':id') // No parameter documentation
  async getUser(@Param('id') id: string) {
    return this.userService.findById(id);
  }
}
```

  
## 9\. Background Jobs (Bull/Redis)
  
### Queue Configuration
  

```typescript
// ✅ Good
@Module({
  imports: [
    BullModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        redis: {
          host: configService.get('REDIS_HOST'),
          port: configService.get('REDIS_PORT'),
          password: configService.get('REDIS_PASSWORD'),
        },
        defaultJobOptions: {
          removeOnComplete: 100,
          removeOnFail: 50,
          attempts: 3,
          backoff: {
            type: 'exponential',
            delay: 2000,
          },
        },
      }),
      inject: [ConfigService],
    }),
    BullModule.registerQueue(
      { name: 'email' },
      { name: 'data-processing' },
      { name: 'notifications' },
    ),
  ],
})
export class QueueModule {}
```

  
### Job Processors
  

```typescript
// ✅ Good
@Processor('email')
export class EmailProcessor {
  private readonly logger = new Logger(EmailProcessor.name);

  constructor(
    @Inject('IEmailService')
    private readonly emailService: IEmailService,
  ) {}

  @Process('welcome')
  async handleWelcomeEmail(job: Job<{ userId: string; email: string }>) {
    this.logger.log(`Processing welcome email for user: ${job.data.userId}`);

    try {
      await this.emailService.sendWelcomeEmail(job.data.email);
      this.logger.log(`Welcome email sent successfully to: ${job.data.email}`);
    } catch (error) {
      this.logger.error(`Failed to send welcome email: ${error.message}`, error.stack);
      throw error; // Let Bull handle retries
    }
  }

  @Process('password-reset')
  async handlePasswordResetEmail(job: Job<{ email: string; resetToken: string }>) {
    this.logger.log(`Processing password reset email for: ${job.data.email}`);

    try {
      await this.emailService.sendPasswordResetEmail(job.data.email, job.data.resetToken);
      this.logger.log(`Password reset email sent successfully to: ${job.data.email}`);
    } catch (error) {
      this.logger.error(`Failed to send password reset email: ${error.message}`, error.stack);
      throw error;
    }
  }

  @OnQueueCompleted()
  onCompleted(job: Job) {
    this.logger.log(`Job ${job.id} completed successfully`);
  }

  @OnQueueFailed()
  onFailed(job: Job, err: Error) {
    this.logger.error(`Job ${job.id} failed: ${err.message}`, err.stack);
  }
}

// ❌ Bad
@Processor('email')
export class EmailProcessor {
  @Process('welcome')
  async handleWelcomeEmail(job: Job) { // No typing
    console.log('Sending email'); // Use proper logger
    await this.emailService.send(job.data.email); // No error handling
  }
}
```

  
### Job Service
  

```typescript
// ✅ Good
@Injectable()
export class JobService {
  private readonly logger = new Logger(JobService.name);

  constructor(
    @InjectQueue('email') private emailQueue: Queue,
    @InjectQueue('data-processing') private dataProcessingQueue: Queue,
  ) {}

  async queueWelcomeEmail(userId: string, email: string): Promise<void> {
    try {
      await this.emailQueue.add(
        'welcome',
        { userId, email },
        {
          priority: 10, // High priority for welcome emails
          delay: 5000, // 5 second delay
        },
      );
      this.logger.log(`Welcome email queued for user: ${userId}`);
    } catch (error) {
      this.logger.error(`Failed to queue welcome email: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to queue welcome email');
    }
  }

  async queuePasswordResetEmail(email: string, resetToken: string): Promise<void> {
    try {
      await this.emailQueue.add(
        'password-reset',
        { email, resetToken },
        {
          priority: 15, // Higher priority for password reset
          attempts: 5, // More attempts for critical emails
        },
      );
      this.logger.log(`Password reset email queued for: ${email}`);
    } catch (error) {
      this.logger.error(`Failed to queue password reset email: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to queue password reset email');
    }
  }

  async queueDataProcessing(data: any): Promise<void> {
    try {
      await this.dataProcessingQueue.add(
        'process-data',
        data,
        {
          priority: 1, // Lower priority for background processing
          delay: 60000, // 1 minute delay
        },
      );
      this.logger.log('Data processing job queued');
    } catch (error) {
      this.logger.error(`Failed to queue data processing: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to queue data processing');
    }
  }
}
```

  
## 10\. Testing Guidelines
  
### Unit Testing
  

```typescript
// ✅ Good
describe('UserService', () => {
  let service: UserService;
  let userRepository: MockRepository<User>;
  let emailQueue: jest.Mocked<Queue>;

  const mockUser: User = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    passwordHash: 'hashedPassword',
    role: UserRole.USER,
    emailVerified: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  } as User;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: getRepositoryToken(User),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
            findOne: jest.fn(),
            findAndCount: jest.fn(),
          },
        },
        {
          provide: getQueueToken('email'),
          useValue: {
            add: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
    userRepository = module.get(getRepositoryToken(User));
    emailQueue = module.get(getQueueToken('email'));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createUser', () => {
    const createUserDto: CreateUserDto = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      password: 'SecurePass123!',
    };

    it('should create a user successfully when email does not exist', async () => {
      // Arrange
      userRepository.findOne.mockResolvedValue(null);
      userRepository.create.mockReturnValue(mockUser);
      userRepository.save.mockResolvedValue(mockUser);
      emailQueue.add.mockResolvedValue({} as Job);

      // Act
      const result = await service.createUser(createUserDto);

      // Assert
      expect(userRepository.findOne).toHaveBeenCalledWith({
        where: { email: createUserDto.email },
      });
      expect(userRepository.create).toHaveBeenCalledWith(createUserDto);
      expect(userRepository.save).toHaveBeenCalledWith(mockUser);
      expect(emailQueue.add).toHaveBeenCalledWith('welcome', {
        userId: mockUser.id,
        email: mockUser.email,
      });
      expect(result).toEqual({
        id: mockUser.id,
        firstName: mockUser.firstName,
        lastName: mockUser.lastName,
        email: mockUser.email,
        role: mockUser.role,
        emailVerified: mockUser.emailVerified,
        createdAt: mockUser.createdAt,
        updatedAt: mockUser.updatedAt,
      });
    });

    it('should throw ConflictException when email already exists', async () => {
      // Arrange
      userRepository.findOne.mockResolvedValue(mockUser);

      // Act & Assert
      await expect(service.createUser(createUserDto)).rejects.toThrow(
        new DuplicateEmailException(createUserDto.email),
      );
      expect(userRepository.create).not.toHaveBeenCalled();
      expect(userRepository.save).not.toHaveBeenCalled();
    });

    it('should throw InternalServerErrorException when database save fails', async () => {
      // Arrange
      userRepository.findOne.mockResolvedValue(null);
      userRepository.create.mockReturnValue(mockUser);
      userRepository.save.mockRejectedValue(new Error('Database error'));

      // Act & Assert
      await expect(service.createUser(createUserDto)).rejects.toThrow(
        InternalServerErrorException,
      );
    });
  });

  describe('findUserById', () => {
    it('should return user when found', async () => {
      // Arrange
      userRepository.findOne.mockResolvedValue(mockUser);

      // Act
      const result = await service.findUserById(mockUser.id);

      // Assert
      expect(userRepository.findOne).toHaveBeenCalledWith({
        where: { id: mockUser.id },
      });
      expect(result).toEqual({
        id: mockUser.id,
        firstName: mockUser.firstName,
        lastName: mockUser.lastName,
        email: mockUser.email,
        role: mockUser.role,
        emailVerified: mockUser.emailVerified,
```

  

```typescript
        createdAt: mockUser.createdAt,
        updatedAt: mockUser.updatedAt,
      });
    });

    it('should return null when user not found', async () => {
      // Arrange
      userRepository.findOne.mockResolvedValue(null);

      // Act
      const result = await service.findUserById('non-existent-id');

      // Assert
      expect(result).toBeNull();
    });

    it('should throw InternalServerErrorException when database query fails', async () => {
      // Arrange
      userRepository.findOne.mockRejectedValue(new Error('Database error'));

      // Act & Assert
      await expect(service.findUserById(mockUser.id)).rejects.toThrow(
        InternalServerErrorException,
      );
    });
  });
});

// ❌ Bad
describe('UserService', () => {
  let service: UserService;

  it('should work', async () => {
    // No proper setup, mocking, or assertions
    expect(true).toBe(true);
  });
});
```

  
### Integration Testing
  

```typescript
// ✅ Good
describe('UserController (e2e)', () => {
  let app: INestApplication;
  let userRepository: Repository<User>;
  let jwtService: JwtService;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [
        AppModule,
        TypeOrmModule.forRoot({
          type: 'sqlite',
          database: ':memory:',
          entities: [User],
          synchronize: true,
        }),
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();

    userRepository = moduleFixture.get<Repository<User>>(getRepositoryToken(User));
    jwtService = moduleFixture.get<JwtService>(JwtService);
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(async () => {
    await userRepository.clear();
  });

  describe('POST /users', () => {
    const createUserDto = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      password: 'SecurePass123!',
    };

    it('should create a user with valid data', () => {
      return request(app.getHttpServer())
        .post('/users')
        .send(createUserDto)
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.email).toBe(createUserDto.email);
          expect(res.body.firstName).toBe(createUserDto.firstName);
          expect(res.body).not.toHaveProperty('passwordHash');
        });
    });

    it('should return 400 for invalid email', () => {
      return request(app.getHttpServer())
        .post('/users')
        .send({ ...createUserDto, email: 'invalid-email' })
        .expect(400)
        .expect((res) => {
          expect(res.body.message).toContain('email must be an email');
        });
    });

    it('should return 409 for duplicate email', async () => {
      // Create first user
      await request(app.getHttpServer())
        .post('/users')
        .send(createUserDto)
        .expect(201);

      // Try to create user with same email
      return request(app.getHttpServer())
        .post('/users')
        .send(createUserDto)
        .expect(409)
        .expect((res) => {
          expect(res.body.errorCode).toBe('DUPLICATE_EMAIL');
        });
    });
  });

  describe('GET /users/:id', () => {
    let createdUser: User;
    let authToken: string;

    beforeEach(async () => {
      createdUser = await userRepository.save({
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        passwordHash: 'hashedPassword',
        role: UserRole.USER,
      });

      authToken = jwtService.sign({ sub: createdUser.id, email: createdUser.email });
    });

    it('should return user details when authenticated', () => {
      return request(app.getHttpServer())
        .get(`/users/${createdUser.id}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.id).toBe(createdUser.id);
          expect(res.body.email).toBe(createdUser.email);
        });
    });

    it('should return 401 when not authenticated', () => {
      return request(app.getHttpServer())
        .get(`/users/${createdUser.id}`)
        .expect(401);
    });

    it('should return 404 when user does not exist', () => {
      return request(app.getHttpServer())
        .get('/users/00000000-0000-0000-0000-000000000000')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(404);
    });
  });
});
```

  
### Test Utilities
  

```typescript
// ✅ Good
export class TestUtils {
  static createMockUser(overrides: Partial<User> = {}): User {
    return {
      id: '123e4567-e89b-12d3-a456-426614174000',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      passwordHash: 'hashedPassword',
      role: UserRole.USER,
      emailVerified: false,
      createdAt: new Date('2023-01-01'),
      updatedAt: new Date('2023-01-01'),
      ...overrides,
    } as User;
  }

  static createMockCreateUserDto(overrides: Partial<CreateUserDto> = {}): CreateUserDto {
    return {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      password: 'SecurePass123!',
      ...overrides,
    };
  }

  static generateJwtToken(jwtService: JwtService, payload: any): string {
    return jwtService.sign(payload);
  }
}

// Usage in tests
describe('UserService', () => {
  let service: UserService;
  let mockUser: User;

  beforeEach(() => {
    mockUser = TestUtils.createMockUser();
  });

  it('should create user', async () => {
    const createUserDto = TestUtils.createMockCreateUserDto();
    // Test implementation
  });
});
```

  
## 11\. Performance & Security Guidelines
  
### Database Query Optimization
  

```typescript
// ✅ Good
@Injectable()
export class UserService {
  async findUsersWithPagination(
    page: number,
    limit: number,
    search?: string,
  ): Promise<PaginatedResult<UserResponseDto>> {
    const queryBuilder = this.userRepository
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.profile', 'profile')
      .select([
        'user.id',
        'user.firstName',
        'user.lastName',
        'user.email',
        'user.role',
        'user.emailVerified',
        'user.createdAt',
        'profile.avatar',
      ]);

    if (search) {
      queryBuilder.where(
        'user.firstName ILIKE :search OR user.lastName ILIKE :search OR user.email ILIKE :search',
        { search: `%${search}%` },
      );
    }

    const [users, total] = await queryBuilder
      .orderBy('user.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return {
      data: users.map(user => this.mapToResponseDto(user)),
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Use indexes for frequently queried fields
  async findUsersByRole(role: UserRole): Promise<User[]> {
    return this.userRepository.find({
      where: { role },
      select: ['id', 'firstName', 'lastName', 'email'],
      cache: 60000, // Cache for 1 minute
    });
  }

  // ❌ Bad - N+1 problem
  async findUsersWithProfiles(): Promise<User[]> {
    const users = await this.userRepository.find();
    for (const user of users) {
      user.profile = await this.profileRepository.findOne({ where: { userId: user.id } });
    }
    return users; // This creates N+1 queries
  }
}
```

  
### Security Best Practices
  

```typescript
// ✅ Good
@Injectable()
export class SecurityService {
  private readonly logger = new Logger(SecurityService.name);

  // API Gateway Level Rate Limiting (Recommended)
// Configure in Azure API Management or Kong Gateway
{
  "rateLimiting": {
    "policies": [
      { "type": "user", "limit": 1000, "window": "1h" },
      { "type": "ip", "limit": 100, "window": "1m" },
      { "type": "endpoint", "limit": 50, "window": "1m" }
    ]
  }
}

  // Input sanitization
  sanitizeInput(input: string): string {
    return input
      .trim()
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove script tags
      .replace(/[<>]/g, ''); // Remove angle brackets
  }

  // Password hashing
  async hashPassword(password: string): Promise<string> {
    const saltRounds = 12;
    return bcrypt.hash(password, saltRounds);
  }

  async comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  // Secure token generation
  generateSecureToken(length: number = 32): string {
    return crypto.randomBytes(length).toString('hex');
  }

  // Data encryption for sensitive fields
  encryptSensitiveData(data: string): string {
    const algorithm = 'aes-256-gcm';
    const key = Buffer.from(process.env.ENCRYPTION_KEY, 'hex');
    const iv = crypto.randomBytes(16);
    
    const cipher = crypto.createCipher(algorithm, key);
    cipher.setAAD(Buffer.from('additional-data'));
    
    let encrypted = cipher.update(data, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    const tag = cipher.getAuthTag();
    
    return `${iv.toString('hex')}:${tag.toString('hex')}:${encrypted}`;
  }
}

// CORS Configuration
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  });

  // Security headers
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "https:"],
      },
    },
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true,
    },
  }));

  await app.listen(3000);
}

// ❌ Bad
@Injectable()
export class InsecureService {
  async createUser(data: any) {
    const password = data.password; // Storing plain text password
    return this.userRepository.save(data);
  }

  async findUser(query: string) {
    // SQL injection vulnerability
    return this.database.query(`SELECT * FROM users WHERE name = '${query}'`);
  }
}
```

  
### Performance Monitoring
  

```typescript
// ✅ Good
@Injectable()
export class PerformanceInterceptor implements NestInterceptor {
  private readonly logger = new Logger(PerformanceInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, url } = request;
    const startTime = Date.now();

    return next.handle().pipe(
      tap(() => {
        const endTime = Date.now();
        const duration = endTime - startTime;
        
        if (duration > 1000) { // Log slow requests
          this.logger.warn(
            `Slow request detected: ${method} ${url} took ${duration}ms`,
          );
        }
        
        this.logger.debug(`${method} ${url} - ${duration}ms`);
      }),
    );
  }
}

@Injectable()
export class CacheService {
  constructor(
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  async get<T>(key: string): Promise<T | null> {
    return this.cacheManager.get<T>(key);
  }

  async set<T>(key: string, value: T, ttl: number = 3600): Promise<void> {
    await this.cacheManager.set(key, value, ttl);
  }

  async del(key: string): Promise<void> {
    await this.cacheManager.del(key);
  }

  generateKey(prefix: string, ...args: (string | number)[]): string {
    return `${prefix}:${args.join(':')}`;
  }
}

// Usage in service
@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: Repository<User>,
    private readonly cacheService: CacheService,
  ) {}

  async findUserById(id: string): Promise<UserResponseDto | null> {
    const cacheKey = this.cacheService.generateKey('user', id);
    
    // Try cache first
    let user = await this.cacheService.get<UserResponseDto>(cacheKey);
    
    if (!user) {
      const dbUser = await this.userRepository.findOne({ where: { id } });
      if (dbUser) {
        user = this.mapToResponseDto(dbUser);
        await this.cacheService.set(cacheKey, user, 300); // Cache for 5 minutes
      }
    }
    
    return user;
  }
}
```

  
## 12\. Environment Configuration
  
### Configuration Management
  

```typescript
// ✅ Good
export interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
  ssl: boolean;
}

export interface JwtConfig {
  secret: string;
  expiresIn: string;
  refreshSecret: string;
  refreshExpiresIn: string;
}

export interface RedisConfig {
  host: string;
  port: number;
  password?: string;
  db: number;
}

@Injectable()
export class ConfigValidationService {
  @IsString()
  @IsNotEmpty()
  NODE_ENV: string;

  @IsString()
  @IsNotEmpty()
  DATABASE_URL: string;

  @IsString()
  @IsNotEmpty()
  JWT_SECRET: string;

  @IsString()
  @IsOptional()
  JWT_EXPIRES_IN?: string = '15m';

  @IsString()
  @IsNotEmpty()
  REDIS_HOST: string;

  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  REDIS_PORT?: number = 6379;

  @IsString()
  @IsOptional()
  REDIS_PASSWORD?: string;

  @IsString()
  @IsNotEmpty()
  ENCRYPTION_KEY: string;

  @IsString()
  @IsOptional()
  ALLOWED_ORIGINS?: string = 'http://localhost:3000';
}

@Injectable()
export class AppConfigService {
  constructor(private configService: ConfigService) {}

  get database(): DatabaseConfig {
    return {
      host: this.configService.get<string>('DATABASE_HOST')!,
      port: this.configService.get<number>('DATABASE_PORT')!,
      username: this.configService.get<string>('DATABASE_USERNAME')!,
      password: this.configService.get<string>('DATABASE_PASSWORD')!,
      database: this.configService.get<string>('DATABASE_NAME')!,
      ssl: this.configService.get<boolean>('DATABASE_SSL', false),
    };
  }

  get jwt(): JwtConfig {
    return {
      secret: this.configService.get<string>('JWT_SECRET')!,
      expiresIn: this.configService.get<string>('JWT_EXPIRES_IN', '15m'),
      refreshSecret: this.configService.get<string>('JWT_REFRESH_SECRET')!,
      refreshExpiresIn: this.configService.get<string>('JWT_REFRESH_EXPIRES_IN', '7d'),
    };
  }

  get redis(): RedisConfig {
    return {
      host: this.configService.get<string>('REDIS_HOST')!,
      port: this.configService.get<number>('REDIS_PORT', 6379),
      password: this.configService.get<string>('REDIS_PASSWORD'),
      db: this.configService.get<number>('REDIS_DB', 0),
    };
  }

  get isDevelopment(): boolean {
    return this.configService.get<string>('NODE_ENV') === 'development';
  }

  get isProduction(): boolean {
    return this.configService.get<string>('NODE_ENV') === 'production';
  }
}

// Module configuration
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
      validate: (config) => {
        const validatedConfig = plainToClass(ConfigValidationService, config);
        const errors = validateSync(validatedConfig);
        
        if (errors.length > 0) {
          throw new Error(`Configuration validation error: ${errors.toString()}`);
        }
        
        return validatedConfig;
      },
    }),
  ],
  providers: [AppConfigService],
  exports: [AppConfigService],
})
export class AppConfigModule {}

// ❌ Bad
@Injectable()
export class BadConfigService {
  getDatabaseConfig() {
    return {
      host: process.env.DB_HOST, // No validation
      port: process.env.DB_PORT, // String instead of number
      // Missing required fields
    };
  }
}
```

  
### Environment Files
  

```bash
# ✅ Good - .env.example
# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/database_name
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=username
DATABASE_PASSWORD=password
DATABASE_NAME=database_name
DATABASE_SSL=false

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=your-super-secret-refresh-key-here
JWT_REFRESH_EXPIRES_IN=7d

# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_DB=0

# Security
ENCRYPTION_KEY=your-32-character-encryption-key-here

# CORS
ALLOWED_ORIGINS=http://localhost:3000,https://yourapp.com

# Logging
LOG_LEVEL=info

# External Services
EMAIL_SERVICE_API_KEY=your-email-service-api-key
STRIPE_SECRET_KEY=your-stripe-secret-key

# ❌ Bad - .env
SECRET=123
DB=postgres://localhost/db
```

  
## 13\. Code Quality & Best Practices
  
### Linting and Formatting Configuration
  

```json
// ✅ Good - .eslintrc.js
module.exports = {
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: 'tsconfig.json',
    tsconfigRootDir: __dirname,
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint/eslint-plugin'],
  extends: [
    '@nestjs/eslint-config',
    '@typescript-eslint/recommended',
    'plugin:prettier/recommended',
  ],
  root: true,
  env: {
    node: true,
    jest: true,
  },
  ignorePatterns: ['.eslintrc.js'],
  rules: {
    '@typescript-eslint/interface-name-prefix': 'off',
    '@typescript-eslint/explicit-function-return-type': 'error',
    '@typescript-eslint/explicit-module-boundary-types': 'error',
    '@typescript-eslint/no-explicit-any': 'error',
    '@typescript-eslint/no-unused-vars': 'error',
    '@typescript-eslint/prefer-readonly': 'error',
    'prefer-const': 'error',
    'no-console': 'warn',
    'max-len': ['error', { code: 120 }],
    'complexity': ['error', 10],
    'max-lines-per-function': ['error', { max: 50 }],
  },
};

// .prettierrc
{
  "singleQuote": true,
  "trailingComma": "all",
  "tabWidth": 2,
  "semi": true,
  "printWidth": 120,
  "endOfLine": "lf"
}
```

  
### Code Quality Rules
  

```typescript
// ✅ Good - Clean code principles
@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly emailService: EmailService,
  ) {}

  // Single responsibility - only creates users
  async createUser(createUserDto: CreateUserDto): Promise<UserResponseDto> {
    await this.validateUniqueEmail(createUserDto.email);
    
    const hashedPassword = await this.hashPassword(createUserDto.password);
    const userData = { ...createUserDto, passwordHash: hashedPassword };
    
    const user = await this.saveUser(userData);
    await this.sendWelcomeEmail(user);
    
    return this.mapToResponseDto(user);
  }

  // Small, focused methods
  private async validateUniqueEmail(email: string): Promise<void> {
    const existingUser = await this.userRepository.findOne({ where: { email } });
    if (existingUser) {
      throw new DuplicateEmailException(email);
    }
  }

  private async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12);
  }

  private async saveUser(userData: Partial<User>): Promise<User> {
    const user = this.userRepository.create(userData);
    return this.userRepository.save(user);
  }

  private async sendWelcomeEmail(user: User): Promise<void> {
    try {
      await this.emailService.sendWelcomeEmail(user.email);
    } catch (error) {
      this.logger.warn(`Failed to send welcome email to ${user.email}: ${error.message}`);
      // Don't throw - email failure shouldn't prevent user creation
    }
  }

  private mapToResponseDto(user: User): UserResponseDto {
    return {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      emailVerified: user.emailVerified,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}

// ❌ Bad - Violates multiple principles
@Injectable()
export class BadUserService {
  async createUser(data: any): Promise<any> { // No types
    // Long method with multiple responsibilities
    const existingUser = await this.userRepository.findOne({ where: { email: data.email } });
    if (existingUser) {
      throw new Error('User exists'); // Generic error
    }
    
    const user = await this.userRepository.save(data); // No password hashing
    
    // Email logic mixed in
    try {
      await fetch('https://api.emailservice.com/send', {
        method: 'POST',
        body: JSON.stringify({ to: user.email, template: 'welcome' }),
      });
    } catch (e) {
      console.log('Email failed'); // Poor logging
    }
    
    return user; // Returns sensitive data
  }
}
```

  
### Documentation Standards
  

```typescript
// ✅ Good
/**
 * Service responsible for user management operations including
 * creation, retrieval, updates, and authentication.
 * 
 * @example
 * ```typescript
 * const userService = new UserService(userRepository, emailService);
 * const user = await userService.createUser(createUserDto);
 * ```
 */
@Injectable()
export class UserService {
  /**
   * Creates a new user account with the provided information.
   * 
   * @param createUserDto - The user data for account creation
   * @returns Promise resolving to the created user's public information
   * @throws {DuplicateEmailException} When email already exists in the system
   * @throws {InternalServerErrorException} When user creation fails
   * 
   * @example
   * ```typescript
   * const newUser = await userService.createUser({
   *   firstName: 'John',
   *   lastName: 'Doe',
   *   email: 'john@example.com',
   *   password: 'SecurePass123!'
   * });
   * ```
   */
  async createUser(createUserDto: CreateUserDto): Promise<UserResponseDto> {
    // Implementation
  }

  /**
   * Retrieves a user by their unique identifier.
   * 
   * @param id - The UUID of the user to retrieve
   * @returns Promise resolving to user data or null if not found
   * @throws {InternalServerErrorException} When database query fails
   */
  async findUserById(id: string): Promise<UserResponseDto | null> {
    // Implementation
  }
}

// ❌ Bad
@Injectable()
export class UserService {
  // Creates user
  async createUser(data: any) { // No documentation, unclear parameters
    // Implementation
  }

  // Gets user
  async getUser(id: string) { // Minimal comment, no error documentation
    // Implementation
  }
}
```

  
## 14\. Deployment & DevOps Guidelines
  
### Docker Configuration
  

```plain
# ✅ Good - Multi-stage Dockerfile
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY prisma ./prisma/

# Install dependencies
RUN npm ci --only=production && npm cache clean --force

# Copy source code
COPY . .

# Build application
RUN npm run build

# Production stage
FROM node:20-alpine AS production

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nestjs -u 1001

WORKDIR /app

# Copy built application
COPY --from=builder --chown=nestjs:nodejs /app/dist ./dist
COPY --from=builder --chown=nestjs:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=nestjs:nodejs /app/package*.json ./

# Switch to non-root user
USER nestjs

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node ./dist/health-check.js

# Start application
CMD ["node", "dist/main"]
```

  
### Health Checks
  

```typescript
// ✅ Good
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly db: TypeOrmHealthIndicator,
    private readonly redis: MemoryHealthIndicator,
  ) {}

  @Get()
  @HealthCheck()
  @Public()
  @ApiOperation({ summary: 'Health check endpoint' })
  @ApiResponse({ status: 200, description: 'Service is healthy' })
  @ApiResponse({ status: 503, description: 'Service is unhealthy' })
  check(): Promise<HealthCheckResult> {
    return this.health.check([
      () => this.db.pingCheck('database'),
      () => this.redis.checkHeap('memory_heap', 150 * 1024 * 1024),
      () => this.checkExternalServices(),
    ]);
  }

  private async checkExternalServices(): Promise<HealthIndicatorResult> {
    // Check external API connectivity
    try {
      await fetch('https://api.external-service.com/health', {
        timeout: 5000,
      });
      return { 'external-service': { status: 'up' } };
    } catch (error) {
      return { 'external-service': { status: 'down', error: error.message } };
    }
  }
}
```

  
### Environment-Specific Configuration
  

```typescript
// ✅ Good - config/app.config.ts
export default () => ({
  port: parseInt(process.env.PORT, 10) || 3000,
  environment: process.env.NODE_ENV || 'development',
  database: {
    url: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production',
    logging: process.env.NODE_ENV === 'development',
    synchronize: process.env.NODE_ENV !== 'production',
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '15m',
  },
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT, 10) || 6379,
    password: process.env.REDIS_PASSWORD,
  },
  cors: {
    origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
  },
  rateLimit: {
    ttl: parseInt(process.env.RATE_LIMIT_TTL, 10) || 60,
    limit: parseInt(process.env.RATE_LIMIT_MAX, 10) || 100,
  },
});
```

  
  
## 15\. Monitoring & Observability
  
### Application Metrics
  

```typescript
// ✅ Good
@Injectable()
export class MetricsService {
  private readonly httpRequestDuration = new prometheus.Histogram({
    name: 'http_request_duration_seconds',
    help: 'Duration of HTTP requests in seconds',
    labelNames: ['method', 'route', 'status_code'],
  });

  private readonly activeConnections = new prometheus.Gauge({
    name: 'active_connections',
    help: 'Number of active connections',
  });

  private readonly businessMetrics = {
    usersCreated: new prometheus.Counter({
      name: 'users_created_total',
      help: 'Total number of users created',
    }),
    loginAttempts: new prometheus.Counter({
      name: 'login_attempts_total',
      help: 'Total number of login attempts',
      labelNames: ['status'],
    }),
  };

  recordHttpRequest(method: string, route: string, statusCode: number, duration: number): void {
    this.httpRequestDuration
      .labels(method, route, statusCode.toString())
      .observe(duration);
  }

  incrementUserCreated(): void {
    this.businessMetrics.usersCreated.inc();
  }

  recordLoginAttempt(success: boolean): void {
    this.businessMetrics.loginAttempts
      .labels(success ? 'success' : 'failure')
      .inc();
  }

  setActiveConnections(count: number): void {
    this.activeConnections.set(count);
  }
}

@Injectable()
export class MetricsInterceptor implements NestInterceptor {
  constructor(private readonly metricsService: MetricsService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();
    const startTime = Date.now();

    return next.handle().pipe(
      tap(() => {
        const duration = (Date.now() - startTime) / 1000;
        this.metricsService.recordHttpRequest(
          request.method,
          request.route?.path || request.url,
          response.statusCode,
          duration,
        );
      }),
    );
  }
}
```