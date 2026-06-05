import { v4 as uuidv4 } from 'uuid';
import { Order } from '../../domain/entities/Order';
import { Region } from '../../types';

export class OrderService {
  createOrder(materialName: string, region: Region, price: number): Order {
    return {
      id: uuidv4(),
      materialName,
      region: region.toString(),
      price,
      createdAt: new Date(),
    };
  }
}
