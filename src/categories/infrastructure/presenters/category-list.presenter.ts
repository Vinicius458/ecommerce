import { CategoryOutput } from '@/categories/application/dtos/category-output';
import { ListCategoriesUseCase } from '@/categories/application/usecases/list-categories.usecase';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';

export class CategoryListPresenter {
  @ApiProperty({ description: 'Identificador único da categoria' })
  id: string;

  @ApiProperty({
    description: 'Nome da categoria',
  })
  name: string;


  @ApiProperty({ description: 'Data de criação do registro (ISO 8601)' })
  @Transform(({ value }: { value: Date }) => value.toISOString())
  createdAt: Date;

  constructor(output: CategoryOutput) {
    this.id = output.id;
    this.name = output.name;
    this.createdAt = output.createdAt;
  }
}

export class CategoryCollectionPresenter {
  data: CategoryListPresenter[];

  constructor(output: ListCategoriesUseCase.Output) {
    const { items } = output;
    this.data = items?.map(item => new CategoryListPresenter(item));
  }
}
