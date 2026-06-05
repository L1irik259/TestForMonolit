import { MaterialRepository } from '../../domain/repositories/MaterialRepository';
import { Material } from '../../domain/entities/Material';
import { PrismaDatabase } from '../database/PrismaClient';

export class PrismaMaterialRepository implements MaterialRepository {
  async findAll(): Promise<Material[]> {
    const prisma = PrismaDatabase.getInstance();
    return prisma.material.findMany();
  }

  async findById(id: string): Promise<Material | null> {
    const prisma = PrismaDatabase.getInstance();
    return prisma.material.findUnique({ where: { id } });
  }

  async findByCategory(category: string): Promise<Material[]> {
    const prisma = PrismaDatabase.getInstance();
    return prisma.material.findMany({ where: { category } });
  }
}
