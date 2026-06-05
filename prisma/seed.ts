import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const materials = [
    {
      name: 'Утеплитель Rockwool Лайт Баттс',
      category: 'Утеплитель',
      priceSpb: 1200,
      priceMsk: 1250,
      priceKrd: 1100,
    },
    {
      name: 'Утеплитель ISOVER Теплый Дом',
      category: 'Утеплитель',
      priceSpb: 950,
      priceMsk: 1000,
      priceKrd: 900,
    },
    {
      name: 'Утеплитель Пеноплэкс Комфорт',
      category: 'Утеплитель',
      priceSpb: 1500,
      priceMsk: 1550,
      priceKrd: 1400,
    },
    {
      name: 'Газобетон D400',
      category: 'Газобетон',
      priceSpb: 4300,
      priceMsk: 4500,
      priceKrd: 4000,
    },
    {
      name: 'Газобетон D500',
      category: 'Газобетон',
      priceSpb: 4800,
      priceMsk: 5000,
      priceKrd: 4500,
    },
    {
      name: 'Кирпич керамический полнотелый',
      category: 'Кирпич',
      priceSpb: 25,
      priceMsk: 27,
      priceKrd: 22,
    },
    {
      name: 'Кирпич силикатный',
      category: 'Кирпич',
      priceSpb: 18,
      priceMsk: 20,
      priceKrd: 16,
    },
    {
      name: 'Цемент М500',
      category: 'Цемент',
      priceSpb: 600,
      priceMsk: 620,
      priceKrd: 550,
    },
    {
      name: 'Цемент М400',
      category: 'Цемент',
      priceSpb: 500,
      priceMsk: 520,
      priceKrd: 480,
    },
    {
      name: 'Гипсокартон обычный',
      category: 'Гипсокартон',
      priceSpb: 350,
      priceMsk: 370,
      priceKrd: 320,
    },
    {
      name: 'Гипсокартон влагостойкий',
      category: 'Гипсокартон',
      priceSpb: 450,
      priceMsk: 470,
      priceKrd: 410,
    },
  ];

  for (const material of materials) {
    await prisma.material.create({ data: material });
  }

  console.log('Seed completed successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
