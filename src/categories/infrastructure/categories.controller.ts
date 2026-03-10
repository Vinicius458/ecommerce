import {
  Controller,
  Get,
  Inject,
  UseGuards,
  Req,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBearerAuth,
  ApiResponse,
  getSchemaPath,
} from '@nestjs/swagger';

import { AuthGuard } from '@/auth/infrastructure/auth.guard';

import { CategoryCollectionPresenter, CategoryListPresenter } from './presenters/category-list.presenter';
import { ListCategoriesUseCase } from '@/categories/application/usecases/list-categories.usecase';

@ApiTags('api/categories')
@Controller('api/categories')
export class CategoriesController {
  @Inject(ListCategoriesUseCase.UseCase)
  private listCategoryUseCase: ListCategoriesUseCase.UseCase;


  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'array',
          items: { $ref: getSchemaPath(CategoryListPresenter) },
        },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Acesso não autorizado' })
  @ApiResponse({ status: 422, description: 'Query inválida' })
  @UseGuards(AuthGuard)
  @Get()
  async list() {
    const output = await this.listCategoryUseCase.execute();
    const out = new CategoryCollectionPresenter(output);
    return out;
  }
}
