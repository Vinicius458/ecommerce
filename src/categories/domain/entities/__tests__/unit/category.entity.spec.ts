import { CategoryDataBuilder } from '@/categories/domain/testing/helpers/category-data-builder';
import { CategoryEntity, CategoryProps } from '../../category.entity';

describe('CategoryEntity unit tests', () => {
  let props: CategoryProps;
  let sut: CategoryEntity;

  beforeEach(() => {
    CategoryEntity.validate = jest.fn();
    props = CategoryDataBuilder({});
    sut = new CategoryEntity(props);
  });

  it('Constructor method', () => {
    expect(CategoryEntity.validate).toHaveBeenCalled();
    expect(sut.props.name).toEqual(props.name);
    expect(sut.props.createdAt).toBeInstanceOf(Date);
    expect(sut.props.updatedAt).toBeInstanceOf(Date);
  });

  it('Getter of name field', () => {
    expect(sut.name).toBeDefined();
    expect(sut.name).toEqual(props.name);
  });

  it('Setter of name field (private setter)', () => {
    sut['name'] = 'Updated Category';
    expect(sut.props.name).toEqual('Updated Category');
  });

  it('Getter of createdAt field', () => {
    expect(sut.createdAt).toBeInstanceOf(Date);
  });

  it('Getter of updatedAt field', () => {
    expect(sut.updatedAt).toBeInstanceOf(Date);
  });;
});
