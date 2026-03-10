import { CategoryEntity, CategoryProps } from '@/categories/domain/entities/category.entity';
import { ProductProps } from '../../entities/product.entity';
import { randomUUID as uuidv4 } from 'node:crypto';
type Props = {
  name?: string;
  description?: string;
  price?: number;
  imageUrl?: string;
  categoryId: string;
  category: CategoryEntity;
  createdAt?: Date;
  updatedAt?: Date;
};
export function ProductDataBuilder(props: Props): ProductProps {
  return {
    id: uuidv4(),
    name: props.name ?? 'Product name test',
    description: props.description ?? 'descrption test',
    price: props.price ?? 20,
    imageUrl: props.imageUrl ?? 'https://example.com/image.jpg',
    categoryId: props.categoryId,
    category: props.category,
    createdAt: props.createdAt ?? new Date(),
    updatedAt: props.updatedAt ?? new Date(),
  };
}
