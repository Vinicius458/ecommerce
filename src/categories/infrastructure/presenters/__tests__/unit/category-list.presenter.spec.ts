import { instanceToPlain } from 'class-transformer';
import {
  CategoryListPresenter,
  CategoryCollectionPresenter,
} from '../../category-list.presenter';

describe('CategoryListPresenter unit tests', () => {
  const createdAt = new Date();
  const props = {
    id: '123',
    name: `category example`,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  let sut: CategoryListPresenter;

  beforeEach(() => {
    sut = new CategoryListPresenter(props);
  });

  describe('constructor', () => {
    it('should set values', () => {
      expect(sut.id).toEqual(props.id);
      expect(sut.name).toEqual(
        `category example`,
      );
      expect(sut.createdAt).toEqual(props.createdAt);
    });
  });

  it('should presenter data', () => {
    const output = instanceToPlain(sut);
    expect(output).toStrictEqual({
      id: '123',
      name: `category example`,
      createdAt: createdAt.toISOString(),
    });
  });
});

describe('CategoryListCollectionPresenter unit tests', () => {
  const createdAt = new Date();
  const props = {
    id: '123',
    name: 'category example',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  it('should presenter data without meta', () => {
    let sut = new CategoryCollectionPresenter({
      items: [props],
    });

    const output = instanceToPlain(sut);
    expect(output).toStrictEqual({
      data: [
        {
          id: '123',
          name: 'category example',
          createdAt: createdAt.toISOString(),
        },
      ],
    });
  });
});
