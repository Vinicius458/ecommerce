import { PrismaClient } from '@prisma/client';
import { Test, TestingModule } from '@nestjs/testing';
import { setupPrismaTests } from '@/shared/infrastructure/database/prisma/testing/setup-prisma-tests';
import { DatabaseModule } from '@/shared/infrastructure/database/database.module';
import { CategoryPrismaRepository } from '../../category-prisma.repository';
import { CategoryDataBuilder } from '@/categories/domain/testing/helpers/category-data-builder';
import { CategoryEntity } from '@/categories/domain/entities/category.entity';

describe('CategoryPrismaRepository integration tests', () => {
  const prismaService = new PrismaClient();
  let sut: CategoryPrismaRepository;
  let module: TestingModule;

  beforeAll(async () => {
    setupPrismaTests();
    module = await Test.createTestingModule({
      imports: [DatabaseModule.forTest(prismaService)],
    }).compile();
  });

  beforeEach(async () => {
    sut = new CategoryPrismaRepository(prismaService as any);
    await prismaService.category.deleteMany();
  });

  afterAll(async () => {
    await prismaService.$disconnect();
  });

  it('should return all categories', async () => {
    const entity = new CategoryEntity(CategoryDataBuilder({ name: 'Category 1' }));
    await prismaService.category.create({ data: entity.toJSON() });

    const categories = await sut.findAll();

    expect(categories).toHaveLength(1);
    expect(categories[0].toJSON()).toStrictEqual(entity.toJSON());
  });
});
