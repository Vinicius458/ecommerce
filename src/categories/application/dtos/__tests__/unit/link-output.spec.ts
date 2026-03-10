import { CategoryOutputMapper } from '../../category-output';
import { CategoryEntity } from '@/categories/domain/entities/category.entity';
import { CategoryDataBuilder } from '@/categories/domain/testing/helpers/category-data-builder';

describe('CategoryOutputMapper unit tests', () => {
  it('should convert a category entity into output', () => {
    const entity = new CategoryEntity(CategoryDataBuilder({}));
    const spyToJson = jest.spyOn(entity, 'toJSON');

    const sut = CategoryOutputMapper.toOutput(entity);

    expect(spyToJson).toHaveBeenCalled();
    expect(sut).toStrictEqual(entity.toJSON());
  });
});
