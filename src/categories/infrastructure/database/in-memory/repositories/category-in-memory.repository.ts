import { CategoryRepository } from '@/categories/domain/repositories/category.repository';
import { CategoryEntity } from '@/categories/domain/entities/category.entity';

export class CategoryInMemoryRepository implements CategoryRepository.Repository {
  public items: CategoryEntity[] = [];


  async findAll(): Promise<CategoryEntity[]> {
    return this.items;
  }
}
