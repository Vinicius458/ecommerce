import { PrismaService } from '@/shared/infrastructure/database/prisma/prisma.service';
import { CategoryModelMapper } from '../models/category-model.mapper';
import { CategoryRepository } from '@/categories/domain/repositories/category.repository';
import { CategoryEntity } from '@/categories/domain/entities/category.entity';

export class CategoryPrismaRepository implements CategoryRepository.Repository {
  constructor(private prismaService: PrismaService) { }
  async findAll(): Promise<CategoryEntity[]> {
    const models = await this.prismaService.category.findMany();

    if (!models) {
      return [];
    }
    return models.map(model => CategoryModelMapper.toEntity(model));
  }
}
