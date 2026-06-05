import { Material } from '../../domain/entities/Material';
import { MaterialRepository } from '../../domain/repositories/MaterialRepository';
import { Region } from '../../types';

export class MaterialService {
  constructor(private readonly repository: MaterialRepository) {}

  async getMaterials(): Promise<Material[]> {
    return this.repository.findAll();
  }

  async getMaterialById(id: string): Promise<Material | null> {
    return this.repository.findById(id);
  }

  async getMaterialsByCategory(category: string): Promise<Material[]> {
    return this.repository.findByCategory(category);
  }

  getPriceByRegion(material: Material, region: Region): number {
    switch (region) {
      case Region.SPB:
        return material.priceSpb;
      case Region.MSK:
        return material.priceMsk;
      case Region.KRD:
        return material.priceKrd;
    }
  }
}
