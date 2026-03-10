import { CategoryProps } from '../../entities/category.entity';
import { randomUUID as uuidv4 } from 'node:crypto';
type Props = {
  name?: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export function CategoryDataBuilder(props: Props): CategoryProps {
  return {
    id: uuidv4(),
    name: props.name ?? 'category',
    createdAt: props.createdAt ?? new Date(),
    updatedAt: props.updatedAt ?? new Date(),
  };
}
