import { Config } from './config';
import { PrismaDatabase } from './infrastructure/database/PrismaClient';
import { PrismaMaterialRepository } from './infrastructure/repositories/PrismaMaterialRepository';
import { MaterialService } from './application/services/MaterialService';
import { RetentionService } from './application/services/RetentionService';
import { OrderService } from './application/services/OrderService';
import { JsonExporter } from './infrastructure/export/JsonExporter';
import { ConsolePrinter } from './presentation/cli/ConsolePrinter';
import { InputReader } from './presentation/cli/InputReader';
import { Menu } from './presentation/cli/Menu';
import { App } from './app';

class Bootstrap {
  static async run(): Promise<void> {
    const config = new Config();
    PrismaDatabase.getInstance();

    const printer = new ConsolePrinter();
    const reader = new InputReader();
    const menu = new Menu(printer, reader);

    const materialRepository = new PrismaMaterialRepository();
    const materialService = new MaterialService(materialRepository);
    const retentionService = new RetentionService(materialService);
    const orderService = new OrderService();
    const jsonExporter = new JsonExporter();

    const app = new App(
      menu,
      materialService,
      retentionService,
      orderService,
      jsonExporter,
    );

    await app.run();
  }
}

Bootstrap.run().catch((error: Error) => {
  console.error('Application error:', error);
  process.exit(1);
});
