import { ClassValidatorFields } from '@/shared/domain/validators/class-validator-fields';
import { ProductProps } from '../entities/product.entity';
import {
  IsDate,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  IsNumber,
  Min,
  IsUUID,
  IsUrl,
} from 'class-validator';

export class ProductRules {
  @IsString()
  @IsNotEmpty()
  @Length(2, 255)
  name: string;

  @IsString()
  @IsNotEmpty()
  @Length(2, 1000)
  description: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsUUID()
  @IsNotEmpty()
  categoryId: string;

  @IsOptional()
  @IsUrl()
  imageUrl?: string;

  @IsOptional()
  @IsDate()
  createdAt?: Date;

  @IsOptional()
  @IsDate()
  updatedAt?: Date;

  constructor({
    name,
    description,
    price,
    categoryId,
    imageUrl,
    createdAt,
    updatedAt,
  }: ProductProps) {
    Object.assign(this, {
      name,
      description,
      price,
      categoryId,
      imageUrl,
      createdAt,
      updatedAt,
    });
  }
}

export class ProductValidator extends ClassValidatorFields<ProductRules> {
  validate(data: ProductRules): boolean {
    return super.validate(new ProductRules(data ?? ({} as ProductProps)));
  }
}

export class ProductValidatorFactory {
  static create(): ProductValidator {
    return new ProductValidator();
  }
}