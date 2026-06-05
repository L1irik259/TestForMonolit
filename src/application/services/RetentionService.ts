import { Material } from '../../domain/entities/Material';
import { MaterialService } from './MaterialService';
import { Region, Offer } from '../../types';

export class RetentionService {
  constructor(private readonly materialService: MaterialService) {}

  async createOffer(
    selectedMaterial: Material,
    region: Region,
  ): Promise<Offer> {
    const category = selectedMaterial.category;
    const categoryMaterials =
      await this.materialService.getMaterialsByCategory(category);

    const cheapest = this.findCheapest(categoryMaterials, region);
    const selectedPrice = this.materialService.getPriceByRegion(
      selectedMaterial,
      region,
    );
    const cheapestPrice = this.materialService.getPriceByRegion(
      cheapest,
      region,
    );

    if (cheapest.id !== selectedMaterial.id) {
      return {
        originalProduct: selectedMaterial.name,
        proposedProduct: cheapest.name,
        originalPrice: selectedPrice,
        proposedPrice: cheapestPrice,
        isDiscount: false,
      };
    }

    const discountedPrice = Math.round(selectedPrice * 0.95);

    return {
      originalProduct: selectedMaterial.name,
      proposedProduct: selectedMaterial.name,
      originalPrice: selectedPrice,
      proposedPrice: discountedPrice,
      isDiscount: true,
    };
  }

  private findCheapest(materials: Material[], region: Region): Material {
    return materials.reduce((cheapest, material) => {
      const cheapestPrice = this.materialService.getPriceByRegion(
        cheapest,
        region,
      );
      const currentPrice = this.materialService.getPriceByRegion(
        material,
        region,
      );

      return currentPrice < cheapestPrice ? material : cheapest;
    });
  }
}
