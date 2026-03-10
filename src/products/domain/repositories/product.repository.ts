import { ProductEntity } from "../entities/product.entity";

export interface ProductRepository {
  findAll(page: number, perPage: number): Promise<ProductEntity[]>;
  findById(id: string): Promise<ProductEntity | null>;
  findByCategory(categoryId: string): Promise<ProductEntity[]>;
  search(query: string): Promise<ProductEntity[]>;
}