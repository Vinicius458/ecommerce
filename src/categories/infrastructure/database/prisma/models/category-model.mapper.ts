import { ValidationError } from '@/shared/domain/errors/validation-error';
import { CategoryEntity } from '@/categories/domain/entities/category.entity';
import { Category } from '@prisma/client';

export class CategoryModelMapper {
  static toEntity(model: Category) {
    const data = {
      name: model.name,
      createdAt: model.createdAt,
      updatedAt: model.updatedAt,
    };

    try {
      return new CategoryEntity(data, model.id);
    } catch {
      throw new ValidationError('An entity not be loaded');
    }
  }
}
