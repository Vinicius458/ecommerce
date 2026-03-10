import { CategoryOutput, CategoryOutputMapper } from '../dtos/category-output';
import { UseCase as DefaultUseCase } from '@/shared/application/usecases/use-case';
import { CategoryRepository } from '@/categories/domain/repositories/category.repository';

export namespace ListCategoriesUseCase {
  export type Input = null;

  export type Output = {
    items: CategoryOutput[];
  };

  export class UseCase implements DefaultUseCase<Input, Output> {
    constructor(private categoryRepository: CategoryRepository.Repository) { }

    async execute(): Promise<Output> {
      const result = await this.categoryRepository.findAll();

      return {
        items: result.map(CategoryOutputMapper.toOutput),
      };
    }
  }
}
