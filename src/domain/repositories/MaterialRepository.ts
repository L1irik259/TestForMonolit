import { Material } from '../entities/Material';

export interface MaterialRepository {
  findAll(): Promise<Material[]>;
  findById(id: string): Promise<Material | null>;
  findByCategory(category: string): Promise<Material[]>;
}
