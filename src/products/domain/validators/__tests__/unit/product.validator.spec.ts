import { ProductDataBuilder } from '@/products/domain/testing/helpers/product-data-builder';
import {
  ProductRules,
  ProductValidator,
  ProductValidatorFactory,
} from '../../product.validator';
import { ProductProps } from '@/products/domain/entities/product.entity';
import { CategoryEntity, CategoryProps } from '@/categories/domain/entities/category.entity';
import { CategoryDataBuilder } from '@/categories/domain/testing/helpers/category-data-builder';

let sut: ProductValidator;
let categoryProps: CategoryEntity
let props: ProductProps;

describe('ProductValidator unit tests', () => {
  beforeEach(() => {
    sut = ProductValidatorFactory.create();
    categoryProps = new CategoryEntity(CategoryDataBuilder({}));
    props = ProductDataBuilder({ categoryId: categoryProps.id, category: categoryProps });
  });

  it('Invalidation cases for name field', () => {
    let isValid = sut.validate(null as any);
    expect(isValid).toBeFalsy();
    expect(sut.errors!['name']).toEqual(
      expect.arrayContaining([
        'name should not be empty',
        'name must be a string',
        'name must be longer than or equal to 2 characters',
      ]),
    );

    isValid = sut.validate({ ...props, name: '' });
    expect(isValid).toBeFalsy();
    expect(sut.errors!['name']).toEqual(
      expect.arrayContaining([
        'name should not be empty',
        'name must be longer than or equal to 2 characters',
      ]),
    );

    isValid = sut.validate({ ...props, name: 10 as any });
    expect(isValid).toBeFalsy();
    expect(sut.errors!['name']).toEqual(
      expect.arrayContaining(["name must be a string", "name must be longer than or equal to 2 and shorter than or equal to 255 characters"]),
    );
  });

  it('Invalidation cases for description field', () => {
    let isValid = sut.validate({ ...props, description: '' });
    expect(isValid).toBeFalsy();
    expect(sut.errors!['description']).toEqual(
      expect.arrayContaining([
        'description should not be empty',
        'description must be longer than or equal to 2 characters',
      ]),
    );

    isValid = sut.validate({ ...props, description: 10 as any });
    expect(isValid).toBeFalsy();
    expect(sut.errors!['description']).toEqual(
      expect.arrayContaining([
        'description must be a string',
      ]),
    );
  });

  it('Invalidation cases for price field', () => {
    let isValid = sut.validate({ ...props, price: -1 });
    expect(isValid).toBeFalsy();
    expect(sut.errors!['price']).toStrictEqual([
      'price must not be less than 0',
    ]);

    isValid = sut.validate({ ...props, price: 'abc' as any });
    expect(isValid).toBeFalsy();
    expect(sut.errors!['price']).toEqual(
      expect.arrayContaining([
        'price must be a number conforming to the specified constraints',
        'price must not be less than 0',
      ]),
    );
  });

  it('Invalidation cases for categoryId field', () => {
    let isValid = sut.validate({ ...props, categoryId: '' });
    expect(isValid).toBeFalsy();
    expect(sut.errors!['categoryId']).toEqual(
      expect.arrayContaining([
        'categoryId should not be empty',
        'categoryId must be a UUID',
      ]),
    );

    isValid = sut.validate({ ...props, categoryId: 'invalid-id' });
    expect(isValid).toBeFalsy();
    expect(sut.errors!['categoryId']).toStrictEqual([
      'categoryId must be a UUID',
    ]);
  });

  it('Invalidation cases for imageUrl field', () => {
    const isValid = sut.validate({ ...props, imageUrl: 'invalid-url' });
    expect(isValid).toBeFalsy();
    expect(sut.errors!['imageUrl']).toStrictEqual([
      'imageUrl must be a URL address',
    ]);
  });

  it('Invalidation cases for date fields', () => {
    let isValid = sut.validate({ ...props, createdAt: 123 as any });
    expect(isValid).toBeFalsy();
    expect(sut.errors!['createdAt']).toStrictEqual([
      'createdAt must be a Date instance',
    ]);

    isValid = sut.validate({ ...props, updatedAt: 'abc' as any });
    expect(isValid).toBeFalsy();
    expect(sut.errors!['updatedAt']).toStrictEqual([
      'updatedAt must be a Date instance',
    ]);
  });

  it('Valid case for product rules', () => {
    const isValid = sut.validate(props);
    expect(isValid).toBeTruthy();
    expect(sut.validatedData).toStrictEqual(new ProductRules(props));
  });
});