import { CategoryEntity } from '@/categories/domain/entities/category.entity';
import { CategoryInMemoryRepository } from '../../category-in-memory.repository';

describe('CategoryInMemoryRepository unit tests', () => {
  let sut: CategoryInMemoryRepository;

  const makeEntity = (props?: Partial<CategoryEntity['props']>) =>
    new CategoryEntity({
      name: props?.name ?? 'Example Category',
      createdAt: props?.createdAt ?? new Date(),
    });

  beforeEach(() => {
    sut = new CategoryInMemoryRepository();
  });

  it('Should return all categories - findAll', async () => {
    const items = [
      makeEntity({ name: 'Category 1' }),
      makeEntity({ name: 'Category 2' }),
      makeEntity({ name: 'Category 3' }),
    ];

    for (const i of items) await sut.items.push(i);

    const result = await sut.findAll();

    expect(result).toStrictEqual([items[0], items[1], items[2]]);
  });
});
