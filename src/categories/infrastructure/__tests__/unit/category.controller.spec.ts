import { CategoriesController } from '../../categories.controller';
import { CategoryCollectionPresenter } from '../../presenters/category-list.presenter';

describe('CategoriesController unit tests', () => {
  let sut: CategoriesController;

  const id = 'df96ae94-6128-486e-840c-b6f78abb4801';

  const outputCategory = {
    id,
    name: 'Category 1',
    createdAt: new Date(),
  };

  beforeEach(() => {
    sut = new CategoriesController();
  });

  it('should be defined', () => {
    expect(sut).toBeDefined();
  });


  it('should list categories', async () => {
    const outputItems = { items: [outputCategory] };
    const mockListUseCase = {
      execute: jest.fn().mockResolvedValue(outputItems),
    };
    sut['listCategoryUseCase'] = mockListUseCase as any;

    const presenter = await sut.list();
    expect(presenter).toBeInstanceOf(CategoryCollectionPresenter);
  });


});
