import * as fs from 'fs';
import * as path from 'path';
import { Order } from '../../domain/entities/Order';

export class JsonExporter {
  exportOrder(order: Order): string {
    const ordersDir = path.join(process.cwd(), 'orders');

    if (!fs.existsSync(ordersDir)) {
      fs.mkdirSync(ordersDir, { recursive: true });
    }

    const filePath = path.join(ordersDir, `order-${order.id}.json`);
    const data = JSON.stringify(order, null, 2);
    fs.writeFileSync(filePath, data, 'utf-8');

    return filePath;
  }
}
