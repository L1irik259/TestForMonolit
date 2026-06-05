import { Menu } from './presentation/cli/Menu';
import { MaterialService } from './application/services/MaterialService';
import { RetentionService } from './application/services/RetentionService';
import { OrderService } from './application/services/OrderService';
import { JsonExporter } from './infrastructure/export/JsonExporter';
import { Region } from './types';

export class App {
  constructor(
    private readonly menu: Menu,
    private readonly materialService: MaterialService,
    private readonly retentionService: RetentionService,
    private readonly orderService: OrderService,
    private readonly jsonExporter: JsonExporter,
  ) {}

  async run(): Promise<void> {
    try {
      const region = await this.menu.selectRegion();
      const materials = await this.materialService.getMaterials();
      const selectedMaterial = await this.menu.selectMaterial(
        materials,
        region,
      );

      const price = this.materialService.getPriceByRegion(
        selectedMaterial,
        region,
      );
      this.menu.showSelectedMaterial(selectedMaterial, region, price);

      const confirmed = await this.menu.confirmOrder();

      if (confirmed) {
        await this.createAndExportOrder(selectedMaterial.name, region, price);
        return;
      }

      const offer = await this.retentionService.createOffer(
        selectedMaterial,
        region,
      );
      this.menu.showOffer(offer);

      const confirmedAfterOffer = await this.menu.confirmOrder();

      if (confirmedAfterOffer) {
        const orderMaterialName = offer.isDiscount
          ? selectedMaterial.name
          : offer.proposedProduct;

        await this.createAndExportOrder(
          orderMaterialName,
          region,
          offer.proposedPrice,
        );
        return;
      }

      this.menu.showGoodbye();
    } finally {
      this.menu.close();
    }
  }

  private async createAndExportOrder(
    materialName: string,
    region: Region,
    price: number,
  ): Promise<void> {
    const order = this.orderService.createOrder(materialName, region, price);
    const filePath = this.jsonExporter.exportOrder(order);
    this.menu.showOrderCreated(order, filePath);
  }
}
