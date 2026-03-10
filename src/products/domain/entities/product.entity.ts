import { CategoryEntity } from "@/categories/domain/entities/category.entity";
import { Entity } from "@/shared/domain/entities/entity";
import { EntityValidationError } from "@/shared/domain/errors/validation-error";
import { ProductValidatorFactory } from "../validators/product.validator";

export type ProductProps = {
  id?: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  categoryId: string;
  category?: CategoryEntity;
  createdAt?: Date;
  updatedAt?: Date;
};

export class ProductEntity extends Entity<ProductProps> {
  constructor(
    public readonly props: ProductProps,
    id?: string,
  ) {
    ProductEntity.validate(props);
    super(props, id);
    this.props.createdAt = this.props.createdAt ?? new Date();
    this.props.updatedAt = this.props.updatedAt ?? new Date();
  }

  get id() {
    return this.props.id;
  }

  get name() {
    return this.props.name;
  }

  get description() {
    return this.props.description;
  }

  get price() {
    return this.props.price;
  }

  get imageUrl() {
    return this.props.imageUrl;
  }

  get categoryId() {
    return this.props.categoryId;
  }

  get category() {
    return this.props.category;
  }

  get createdAt() {
    return this.props.createdAt;
  }

  get updatedAt() {
    return this.props.updatedAt;
  }

  set category(category: CategoryEntity) {
    this.props.category = category;
  }

  static validate(props: ProductProps) {
    const validator = ProductValidatorFactory.create();
    const isValid = validator.validate(props);
    if (!isValid) {
      throw new EntityValidationError(validator.errors);
    }
  }

  public toJSON() {
    return {
      id: this._id,
      name: this.name,
      description: this.description,
      price: this.price,
      imageUrl: this.imageUrl,
      categoryId: this.categoryId,
      category: this.category,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}