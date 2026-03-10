import { Test, TestingModule } from '@nestjs/testing';
import { PrismaClient } from '@prisma/client';
import { DatabaseModule } from '@/shared/infrastructure/database/database.module';
import { setupPrismaTests } from '@/shared/infrastructure/database/prisma/testing/setup-prisma-tests';
import { ListCategoriesUseCase } from '../../list-categories.usecase';
import { CategoryPrismaRepository } from '@/categories/infrastructure/database/prisma/repositories/category-prisma.repository';
import { CategoryDataBuilder } from '@/categories/domain/testing/helpers/category-data-builder';
import { CategoryEntity } from '@/categories/domain/entities/category.entity';

describe('ListCategoriesUseCase Integration Tests', () => {
  const prisma = new PrismaClient();
  let sut: ListCategoriesUseCase.UseCase;
  let categoryRepository: CategoryPrismaRepository;
  let module: TestingModule;

  beforeAll(async () => {
    setupPrismaTests();

    module = await Test.createTestingModule({
      imports: [DatabaseModule.forTest(prisma)],
    }).compile();

    categoryRepository = new CategoryPrismaRepository(prisma as any);
  });

  beforeEach(async () => {
    await prisma.category.deleteMany();
    sut = new ListCategoriesUseCase.UseCase(categoryRepository);
  });

  afterAll(async () => {
    await module.close();
  });

  it('should return an empty list when no categories exist', async () => {
    const output = await sut.execute();

    expect(output.items).toHaveLength(0);
  });

  it('should return only URLs belonging to the specified user', async () => {
    const entity1 = new CategoryEntity(
      CategoryDataBuilder({
        name: 'Category 1',
      }),
    );
    const entity2 = new CategoryEntity(
      CategoryDataBuilder({
        name: 'Category 2',
      }),
    );
    const entity3 = new CategoryEntity(
      CategoryDataBuilder({
        name: 'Category 3',
      }),
    );

    await prisma.category.createMany({
      data: [entity1.toJSON(), entity2.toJSON(), entity3.toJSON()],
    });

    const output = await sut.execute();
    expect(output.items).toHaveLength(3);

    const shortCodes = output.items.map(i => i.name);

    expect(shortCodes).toContain('Category 1');
    expect(shortCodes).toContain('Category 2');
    expect(shortCodes).toContain('Category 3');
    expect(shortCodes).not.toContain('Category 4');
  });
});
