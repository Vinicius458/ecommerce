import { ProductDataBuilder } from '@/products/domain/testing/helpers/product-data-builder';
import { ProductEntity, ProductProps } from '../../product.entity';
import { CategoryEntity } from '@/categories/domain/entities/category.entity';
import { CategoryDataBuilder } from '@/categories/domain/testing/helpers/category-data-builder';

describe('ProductEntity unit tests', () => {
  let props: ProductProps;
  let categoryEntity: CategoryEntity;
  let sut: ProductEntity;

  beforeEach(() => {
    ProductEntity.validate = jest.fn();
    const categoryBuilder = CategoryDataBuilder({});
    categoryEntity = new CategoryEntity(categoryBuilder);
    props = ProductDataBuilder({ categoryId: categoryBuilder.id, category: categoryEntity });
    sut = new ProductEntity(props);
  });

  it('Constructor method', () => {
    expect(ProductEntity.validate).toHaveBeenCalled();
    expect(sut.props.name).toEqual(props.name);
    expect(sut.props.description).toEqual(props.description);
    expect(sut.props.price).toEqual(props.price);
    expect(sut.props.imageUrl).toEqual(props.imageUrl);
    expect(sut.props.categoryId).toEqual(props.categoryId);
    expect(sut.props.category).toEqual(props.category);
    expect(sut.props.updatedAt).toBeInstanceOf(Date);
  });

  it('Getter of name field', () => {
    expect(sut.name).toEqual(props.name);
  });


  it('Getter of description field', () => {
    expect(sut.description).toEqual(props.description);
  });

  it('Getter of price field', () => {
    expect(sut.price).toEqual(props.price);
  });

  it('Getter of imageUrl field', () => {
    expect(sut.imageUrl).toEqual(props.imageUrl);
  });

  it('Getter of categoryId field', () => {
    expect(sut.categoryId).toEqual(props.categoryId);
  });

  it('Getter of category field', () => {
    expect(sut.category).toEqual(props.category);
  });

  it('Getter of createdAt field', () => {
    expect(sut.createdAt).toBeInstanceOf(Date);
  });

  it('Getter of updatedAt field', () => {
    expect(sut.updatedAt).toBeInstanceOf(Date);
  });

  it('set category', () => {
    sut.category = new CategoryEntity(CategoryDataBuilder({}));
    expect(sut.category).toBeInstanceOf(CategoryEntity);
  });
});