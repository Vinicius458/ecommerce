import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaClient } from '@prisma/client';
import request from 'supertest';
import { applyGlobalConfig } from '@/global-config';
import { setupPrismaTests } from '@/shared/infrastructure/database/prisma/testing/setup-prisma-tests';
import { EnvConfigModule } from '@/shared/infrastructure/env-config/env-config.module';
import { DatabaseModule } from '@/shared/infrastructure/database/database.module';
import { UsersModule } from '@/users/infrastructure/users.module';
import { AuthModule } from '@/auth/infrastructure/auth.module';
import { AuthService } from '@/auth/infrastructure/auth.service';
import { instanceToPlain } from 'class-transformer';
import { SignupDto } from '@/users/infrastructure/dtos/signup.dto';
import { SigninDto } from '@/users/infrastructure/dtos/signin.dto';
import { CategoryModelMapper } from '../../database/prisma/models/category-model.mapper';
import { CategoryRepository } from '@/categories/domain/repositories/category.repository';
import { CategoriesModule } from '../../categories.module';
import { CategoryEntity } from '@/categories/domain/entities/category.entity';
import { CategoryDataBuilder } from '@/categories/domain/testing/helpers/category-data-builder';
import { CategoryCollectionPresenter } from '../../presenters/category-list.presenter';

describe('CategoriesController e2e tests - list categories', () => {
  let app: INestApplication;
  let module: TestingModule;
  let prisma: PrismaClient;
  let auth: AuthService;
  let repository: CategoryRepository.Repository;

  const signupDto: SignupDto = {
    name: 'Test',
    email: 'test@test.com',
    password: '12345678Ab',
  };

  const signinDto: SigninDto = {
    email: signupDto.email,
    password: signupDto.password,
  };

  beforeAll(async () => {
    prisma = new PrismaClient();
    setupPrismaTests();

    module = await Test.createTestingModule({
      imports: [
        EnvConfigModule,
        CategoriesModule,
        UsersModule,
        AuthModule,
        DatabaseModule.forTest(prisma),
      ],
    }).compile();

    app = module.createNestApplication();
    applyGlobalConfig(app);
    await app.init();

    auth = module.get<AuthService>(AuthService);
    repository = module.get<CategoryRepository.Repository>('CategoryRepository');
  });

  beforeEach(async () => {
    await prisma.category.deleteMany();
    await prisma.user.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('GET /api/categories', () => {
    it('should return 401 when no token is sent', async () => {
      const res = await request(app.getHttpServer()).get('/api/categories').expect(401);
      expect(res.body.message).toBe('Unauthorized');
    });

    it('should return an empty list when user has no URLs', async () => {
      await request(app.getHttpServer())
        .post('/api/register')
        .send(signupDto)
        .expect(201);

      const resSign = await request(app.getHttpServer())
        .post('/api/login')
        .send(signinDto)
        .expect(200);

      const token = resSign.body.accessToken;
      const res = await request(app.getHttpServer())
        .get('/api/categories')
        .set('Authorization', `Bearer ${token}`)
        .expect(200);

      expect(res.body).toEqual({ data: [] });
    });

    it('should list of categories', async () => {
      await request(app.getHttpServer())
        .post('/api/register')
        .send(signupDto)
        .expect(201);

      const resSign = await request(app.getHttpServer())
        .post('/api/login')
        .send(signinDto)
        .expect(200);

      const token = resSign.body.accessToken;
      const jwt = await auth.verifyJwt(token);

      const category1 = new CategoryEntity(
        CategoryDataBuilder({
          name: 'Category 1',
        }),
      );
      const category2 = new CategoryEntity(
        CategoryDataBuilder({
          name: 'Category 2',
        }),
      );


      await prisma.category.create({ data: category1.toJSON() });
      await prisma.category.create({ data: category2.toJSON() });

      const res = await request(app.getHttpServer())
        .get('/api/categories')
        .set('Authorization', `Bearer ${token}`)
        .expect(200);
      const dbCategories = await prisma.category.findMany({});

      const entities = dbCategories.map(link =>
        CategoryModelMapper.toEntity(link).toJSON(),
      );

      const presenter = new CategoryCollectionPresenter({
        items: entities,
      } as any);

      expect(res.body).toStrictEqual(instanceToPlain(presenter));
    });
  });
});
