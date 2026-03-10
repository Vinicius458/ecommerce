import { CategoryInMemoryRepository } from '@/categories/infrastructure/database/in-memory/repositories/category-in-memory.repository';
import { ListCategoriesUseCase } from '../../list-categories.usecase';
import e from 'express';
import { CategoryDataBuilder } from '@/categories/domain/testing/helpers/category-data-builder';
import { CategoryEntity } from '@/categories/domain/entities/category.entity';

describe('ListCategoriesUseCase unit tests', () => {
  let sut: ListCategoriesUseCase.UseCase;
  let categoryRepo: CategoryInMemoryRepository;

  beforeEach(() => {
    categoryRepo = new CategoryInMemoryRepository();
    sut = new ListCategoriesUseCase.UseCase(categoryRepo);
  });

  it('Should return a list of categories', async () => {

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

    categoryRepo.items = [entity1, entity2];

    const spyFind = jest
      .spyOn(categoryRepo, 'findAll')
      .mockResolvedValue([entity1, entity2]);

    const output = await sut.execute();

    expect(spyFind).toHaveBeenCalledTimes(1);

    expect(output.items.length).toBe(2);

    expect(output.items[0]).toMatchObject({
      id: entity1.id,
      name: entity1.name,
    });

    expect(output.items[1]).toMatchObject({
      id: entity2.id,
      name: entity2.name,
    });
  });

  it('Should return an empty list when no categories exist', async () => {
    jest.spyOn(categoryRepo, 'findAll').mockResolvedValue([]);

    const output = await sut.execute();

    expect(output.items).toEqual([]);
  });
});
