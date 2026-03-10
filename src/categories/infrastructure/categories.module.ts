import { Module } from '@nestjs/common';
import { PrismaService } from '@/shared/infrastructure/database/prisma/prisma.service';
import { AuthModule } from '@/auth/infrastructure/auth.module';
import { CategoriesController } from './categories.controller';
import { CategoryPrismaRepository } from '@/categories/infrastructure/database/prisma/repositories/category-prisma.repository';
import { ListCategoriesUseCase } from '../application/usecases/list-categories.usecase';
import { CategoryRepository } from '../domain/repositories/category.repository';

@Module({
  imports: [AuthModule],
  controllers: [CategoriesController],
  providers: [
    {
      provide: 'PrismaService',
      useClass: PrismaService,
    },
    {
      provide: 'CategoryRepository',
      useFactory: (prismaService: PrismaService) => {
        return new CategoryPrismaRepository(prismaService);
      },
      inject: ['PrismaService'],
    },
    {
      provide: ListCategoriesUseCase.UseCase,
      useFactory: (categoryRepository: CategoryRepository.Repository) => {
        return new ListCategoriesUseCase.UseCase(categoryRepository);
      },
      inject: ['CategoryRepository'],
    },
  ],
})
export class CategoriesModule { }
