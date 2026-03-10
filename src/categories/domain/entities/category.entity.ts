import { Entity } from '@/shared/domain/entities/entity';
import { EntityValidationError } from '@/shared/domain/errors/validation-error';
import { CategoryValidatorFactory } from '../validators/category.validator';

export type CategoryProps = {
  id?: string
  name: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export class CategoryEntity extends Entity<CategoryProps> {
  constructor(
    public readonly props: CategoryProps,
    id?: string,
  ) {
    CategoryEntity.validate(props);
    super(props, id);
    this.props.createdAt = this.props.createdAt ?? new Date();
    this.props.updatedAt = this.props.updatedAt ?? new Date();
  }
  get name() {
    return this.props.name;
  }

  private set name(value: string) {
    this.props.name = value;
  }

  get createdAt() {
    return this.props.createdAt;
  }

  get updatedAt() {
    return this.props.updatedAt;
  }

  private set updatedAt(value: Date) {
    this.props.updatedAt = value;
  }

  static validate(props: CategoryProps) {
    const validator = CategoryValidatorFactory.create();
    const isValid = validator.validate(props);
    if (!isValid) {
      throw new EntityValidationError(validator.errors);
    }
  }

  public toJSON() {
    return {
      id: this._id,
      name: this.name,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
