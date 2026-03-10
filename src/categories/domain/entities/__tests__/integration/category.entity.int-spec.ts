import { CategoryDataBuilder } from '@/categories/domain/testing/helpers/category-data-builder';
import { CategoryEntity, CategoryProps } from '../../category.entity';
import { EntityValidationError } from '@/shared/domain/errors/validation-error';

describe('CategoryEntity integration tests', () => {
  describe('Constructor method', () => {
    it('Should throw an error when creating a category with invalid name', () => {
      let props: CategoryProps = {
        ...CategoryDataBuilder({}),
        name: null as any,
      };
      expect(() => new CategoryEntity(props)).toThrow(EntityValidationError);

      props = {
        ...CategoryDataBuilder({}),
        name: '',
      };
      expect(() => new CategoryEntity(props)).toThrow(EntityValidationError);

      props = {
        ...CategoryDataBuilder({}),
        name: 10 as any,
      };
      expect(() => new CategoryEntity(props)).toThrow(EntityValidationError);
    });


    it('Should throw an error when creating a link with invalid timestamps', () => {
      let props: CategoryProps = {
        ...CategoryDataBuilder({}),
        createdAt: '2023' as any,
      };
      expect(() => new CategoryEntity(props)).toThrow(EntityValidationError);

      props = {
        ...CategoryDataBuilder({}),
        updatedAt: 10 as any,
      };
      expect(() => new CategoryEntity(props)).toThrow(EntityValidationError);
    });

    it('Should create a valid category', () => {
      expect.assertions(0);

      const props: CategoryProps = {
        ...CategoryDataBuilder({}),
      };

      new CategoryEntity(props);
    });
  });
});
