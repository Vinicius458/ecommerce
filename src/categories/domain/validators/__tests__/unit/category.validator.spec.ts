import {
  CategoryRules,
  CategoryValidator,
  CategoryValidatorFactory,
} from '../../category.validator';
import { CategoryDataBuilder } from '@/categories/domain/testing/helpers/category-data-builder';
import { CategoryProps } from '@/categories/domain/entities/category.entity';

let sut: CategoryValidator;
let props: CategoryProps;

describe('CategoryValidator unit tests', () => {
  beforeEach(() => {
    sut = CategoryValidatorFactory.create();
    props = CategoryDataBuilder({});
  });

  it('Invalidation cases for name field', () => {
    let isValid = sut.validate(null as any);
    expect(isValid).toBeFalsy();
    expect(sut.errors!['name']).toStrictEqual([
      'name should not be empty',
      'name must be a string',
    ]);

    isValid = sut.validate({ ...props, name: '' });
    expect(isValid).toBeFalsy();
    expect(sut.errors!['name']).toStrictEqual([
      'name should not be empty',
    ]);

    isValid = sut.validate({ ...props, name: 10 as any });
    expect(isValid).toBeFalsy();
    expect(sut.errors!['name']).toStrictEqual([
      'name must be a string',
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

  it('Valid case for category rules', () => {
    const isValid = sut.validate(props);
    expect(isValid).toBeTruthy();
    expect(sut.validatedData).toStrictEqual(new CategoryRules(props));
  });
});
