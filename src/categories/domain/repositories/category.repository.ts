import { CategoryEntity } from '../entities/category.entity';

export namespace CategoryRepository {
  export interface Repository {
    findAll(): Promise<CategoryEntity[]>;
  }
}
