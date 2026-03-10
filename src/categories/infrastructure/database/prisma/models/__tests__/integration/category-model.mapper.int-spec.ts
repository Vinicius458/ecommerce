import { PrismaClient } from '@prisma/client';
import { ValidationError } from '@/shared/domain/errors/validation-error';
import { setupPrismaTests } from '@/shared/infrastructure/database/prisma/testing/setup-prisma-tests';
import { Test } from '@nestjs/testing';
import { DatabaseModule } from '@/shared/infrastructure/database/database.module';
import { CategoryModelMapper } from '../../category-model.mapper';
import { CategoryEntity } from '@/categories/domain/entities/category.entity';

describe('CategoryModelMapper integration tests', () => {
  let prismaService: PrismaClient;
  let module: any;
  let props: any;

  beforeAll(async () => {
    setupPrismaTests();

    prismaService = new PrismaClient();
    await prismaService.$connect();

    module = await Test.createTestingModule({
      imports: [DatabaseModule.forTest(prismaService)],
    }).compile();
  });

  beforeEach(async () => {
    await prismaService.category.deleteMany();

    props = {
      id: '2a190c8e-989e-4e3b-b399-926a4f4e9c32',
      name: 'Example Category',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  });

  afterAll(async () => {
    await prismaService.$disconnect();
  });

  it('should throw error when category model is invalid', () => {
    const model = Object.assign({}, props, { name: null });

    expect(() => CategoryModelMapper.toEntity(model)).toThrow(ValidationError);
  });

  it('should convert a category model to a category entity', async () => {
    const model = await prismaService.category.create({
      data: props,
    });

    const sut = CategoryModelMapper.toEntity(model);

    expect(sut).toBeInstanceOf(CategoryEntity);

    expect(sut.toJSON()).toStrictEqual({
      id: props.id,
      name: props.name,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
    });
  });
});
