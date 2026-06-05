import { Region, Offer } from '../../types';
import { Material } from '../../domain/entities/Material';
import { Order } from '../../domain/entities/Order';
import { ConsolePrinter } from './ConsolePrinter';
import { InputReader } from './InputReader';

export class Menu {
  constructor(
    private readonly printer: ConsolePrinter,
    private readonly reader: InputReader,
  ) {}

  async selectRegion(): Promise<Region> {
    this.printer.printLine('Выберите регион\n');
    const regions = [Region.SPB, Region.MSK, Region.KRD];

    for (let i = 0; i < regions.length; i++) {
      this.printer.printLine(`${i + 1}. ${regions[i]}`);
    }

    this.printer.printLine('');

    while (true) {
      const input = await this.reader.readLine('> ');
      const index = parseInt(input, 10) - 1;

      if (index >= 0 && index < regions.length) {
        return regions[index];
      }

      this.printer.printLine('Некорректный ввод.');
      this.printer.printLine('Попробуйте снова.');
    }
  }

  async selectMaterial(
    materials: Material[],
    region: Region,
  ): Promise<Material> {
    this.printer.printLine('Список товаров:\n');

    for (let i = 0; i < materials.length; i++) {
      const price = this.getPriceForRegion(materials[i], region);
      this.printer.printLine(`${i + 1}. ${materials[i].name} - ${price} руб.`);
    }

    this.printer.printLine('');

    while (true) {
      const input = await this.reader.readLine('> ');
      const index = parseInt(input, 10) - 1;

      if (index >= 0 && index < materials.length) {
        return materials[index];
      }

      this.printer.printLine('Некорректный ввод.');
      this.printer.printLine('Попробуйте снова.');
    }
  }

  async confirmOrder(): Promise<boolean> {
    while (true) {
      const input = await this.reader.readLine('Оформляем заявку? (y/n) ');
      const lower = input.toLowerCase().trim();

      if (lower === 'y' || lower === 'yes') {
        return true;
      }

      if (lower === 'n' || lower === 'no') {
        return false;
      }

      this.printer.printLine('Некорректный ввод.');
      this.printer.printLine('Попробуйте снова.');
    }
  }

  showSelectedMaterial(
    material: Material,
    region: Region,
    price: number,
  ): void {
    this.printer.printLine(`\nВыбран товар:\n`);
    this.printer.printLine(`Наименование: ${material.name}`);
    this.printer.printLine(`Категория: ${material.category}`);
    this.printer.printLine(`Регион: ${region}`);
    this.printer.printLine(`Цена: ${price} руб.\n`);
  }

  showOffer(offer: Offer): void {
    if (offer.isDiscount) {
      this.printer.printLine(`\nВы выбрали самый дешевый товар в категории!`);
      this.printer.printLine(`Применяем скидку 5%:`);
      this.printer.printLine(
        `${offer.originalPrice} руб. -> ${offer.proposedPrice} руб.\n`,
      );
    } else {
      this.printer.printLine(`\nПредлагаем более дешевый аналог:`);
      this.printer.printLine(
        `${offer.originalProduct} (${offer.originalPrice} руб.)`,
      );
      this.printer.printLine(
        `${offer.proposedProduct} (${offer.proposedPrice} руб.)\n`,
      );
    }
  }

  showOrderCreated(order: Order, filePath: string): void {
    this.printer.printLine(`\nЗаявка оформлена!`);
    this.printer.printLine(`Файл: ${filePath}`);
  }

  showGoodbye(): void {
    this.printer.printLine('\nДо свидания!');
  }

  close(): void {
    this.reader.close();
  }

  private getPriceForRegion(material: Material, region: Region): number {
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
