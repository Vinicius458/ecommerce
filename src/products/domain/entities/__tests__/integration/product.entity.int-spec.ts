import { ProductDataBuilder } from '@/products/domain/testing/helpers/product-data-builder';
import { EntityValidationError } from '@/shared/domain/errors/validation-error';
import { ProductEntity, ProductProps } from '../../product.entity';
import { CategoryDataBuilder } from '@/categories/domain/testing/helpers/category-data-builder';
import { CategoryEntity } from '@/categories/domain/entities/category.entity';

describe('ProductEntity integration tests', () => {
  let categoryEntity: CategoryEntity;
  beforeEach(() => {
    const categoryBuilder = CategoryDataBuilder({});
    categoryEntity = new CategoryEntity(categoryBuilder);
  })
  describe('Constructor method', () => {
    it('Should throw an error when creating a product with invalid name', () => {
      let props: ProductProps = {
        ...ProductDataBuilder({ categoryId: categoryEntity.id, category: categoryEntity }),
        name: null as any,
      };
      expect(() => new ProductEntity(props)).toThrow(EntityValidationError);

      props = {
        ...ProductDataBuilder({ categoryId: categoryEntity.id, category: categoryEntity }),
        name: '',
      };
      expect(() => new ProductEntity(props)).toThrow(EntityValidationError);

      props = {
        ...ProductDataBuilder({ categoryId: categoryEntity.id, category: categoryEntity }),
        name: 'a'.repeat(1001),
      };
      expect(() => new ProductEntity(props)).toThrow(EntityValidationError);
    });

    it('Should throw an error when creating a product with invalid description', () => {
      let props: ProductProps = {
        ...ProductDataBuilder({ categoryId: categoryEntity.id, category: categoryEntity }),
        description: null as any,
      };
      expect(() => new ProductEntity(props)).toThrow(EntityValidationError);

      props = {
        ...ProductDataBuilder({ categoryId: categoryEntity.id, category: categoryEntity }),
        description: '',
      };
      expect(() => new ProductEntity(props)).toThrow(EntityValidationError);

      props = {
        ...ProductDataBuilder({ categoryId: categoryEntity.id, category: categoryEntity }),
        description: 'a'.repeat(1001),
      };
      expect(() => new ProductEntity(props)).toThrow(EntityValidationError);
    });

    it("Should throw an error when creating a product with invalid price", () => {
      let props: ProductProps = {
        ...ProductDataBuilder({ categoryId: categoryEntity.id, category: categoryEntity }),
        price: -1,
      };
      expect(() => new ProductEntity(props)).toThrow(EntityValidationError);

      props = {
        ...ProductDataBuilder({ categoryId: categoryEntity.id, category: categoryEntity }),
        price: 'invalid' as any,
      };
      expect(() => new ProductEntity(props)).toThrow(EntityValidationError);
    });

    it('Should throw an error when creating a product with invalid categoryId', () => {
      let props: ProductProps = {
        ...ProductDataBuilder({ categoryId: categoryEntity.id, category: categoryEntity }),
        categoryId: null as any,
      };
      expect(() => new ProductEntity(props)).toThrow(EntityValidationError);
    });

    it('Should throw an error when creating a product with invalid imageUrl', () => {
      let props: ProductProps = {
        ...ProductDataBuilder({ categoryId: categoryEntity.id, category: categoryEntity }),
        imageUrl: 'invalid-url',
      };
      expect(() => new ProductEntity(props)).toThrow(EntityValidationError);

      props = {
        ...ProductDataBuilder({ categoryId: categoryEntity.id, category: categoryEntity }),
        imageUrl: 10 as any,
      };
      expect(() => new ProductEntity(props)).toThrow(EntityValidationError);
    })

    it('Should throw an error when creating a product with invalid timestamps', () => {
      let props: ProductProps = {
        ...ProductDataBuilder({ categoryId: categoryEntity.id, category: categoryEntity }),
        createdAt: '2023' as any,
      };
      expect(() => new ProductEntity(props)).toThrow(EntityValidationError);

      props = {
        ...ProductDataBuilder({ categoryId: categoryEntity.id, category: categoryEntity }),
        updatedAt: 10 as any,
      };
      expect(() => new ProductEntity(props)).toThrow(EntityValidationError);
    });
  })
});