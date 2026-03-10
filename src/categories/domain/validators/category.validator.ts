import { ClassValidatorFields } from '@/shared/domain/validators/class-validator-fields';
import { CategoryProps } from '../entities/category.entity';
import {
  IsDate,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CategoryRules {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsDate()
  createdAt?: Date;

  @IsOptional()
  @IsDate()
  updatedAt?: Date;


  constructor({
    name,
    createdAt,
    updatedAt,
  }: CategoryProps) {
    Object.assign(this, {
      name,
      createdAt,
      updatedAt,
    });
  }
}

export class CategoryValidator extends ClassValidatorFields<CategoryRules> {
  validate(data: CategoryRules): boolean {
    return super.validate(new CategoryRules(data ?? ({} as CategoryProps)));
  }
}

export class CategoryValidatorFactory {
  static create(): CategoryValidator {
    return new CategoryValidator();
  }
}
