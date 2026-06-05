# TestForMonolitCompany

Консольное приложение на TypeScript для формирования заявок на строительные материалы.

## Краткое описание
- Приложение предоставляет CLI для выбора региона и товара, предлагает альтернативы/скидки и экспортирует оформленные заявки в JSON-файлы.
- Использует `Prisma` для работы с БД, экспорт формируется в папку `orders/`.

## Технологии
- Node.js + TypeScript
- Prisma + PostgreSQL (настроено через `DATABASE_URL`)
- ts-node для запуска в режиме разработки

## Быстрый старт
1. Установите зависимости:

```bash
npm install
```

2. Настройте переменные окружения (пример `.env`):

```
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
```

3. Выполните сидирование (если нужно):

```bash
npm run seed
```

4. Запустите приложение:

```bash
npm start
```

## Скрипты
- `npm start` — запускает приложение через `ts-node` (`src/main.ts`)
- `npm run build` — компиляция TypeScript
- `npm run seed` — запускает `prisma/seed.ts`
- `npm run format` — форматирование через Prettier
- `npm run lint` — ESLint с автофиксом

## Структура проекта (основное)
- [src/main.ts](src/main.ts) — точка входа, инициализация зависимостей и запуск `App`
- [src/app.ts](src/app.ts) — основной сценарий работы CLI и логика оформления заявки
- [src/application/services](src/application/services) — бизнес-логика: `MaterialService`, `RetentionService`, `OrderService`
- [src/infrastructure/database/PrismaClient.ts](src/infrastructure/database/PrismaClient.ts) — одиночный экземпляр Prisma Client
- [src/infrastructure/repositories/PrismaMaterialRepository.ts](src/infrastructure/repositories/PrismaMaterialRepository.ts) — репозиторий материалов (Prisma)
- [src/infrastructure/export/JsonExporter.ts](src/infrastructure/export/JsonExporter.ts) — экспорт заявки в `orders/`
- [src/presentation/cli](src/presentation/cli) — консольный интерфейс (`Menu`, `ConsolePrinter`, `InputReader`)
- [prisma/schema.prisma](prisma/schema.prisma) — модель `Material`

## Конфигурация
- Файл настроек в `src/config/index.ts` (используется `Config` в `main.ts`).
- Убедитесь, что `DATABASE_URL` корректно установлен в окружении.

## Особенности реализации
- Выбор региона влияет на вычисление цены (SPB/MSK/KRD).
- При попытке оформления система может предложить более дешёвый аналог или скидку 5% для удержания клиента.
- Оформлённые заказы сохраняются в формате JSON в `orders/order-<id>.json`.

## Что можно улучшить
- Добавить unit-тесты для сервисов и репозиториев.
- Обработку ошибок доступа к БД и более дружелюбные сообщения при отказе подключения.
- Возможность конфигурировать путь для экспорта заявок.

## Контакты
Проект подготовлен как тестовое задание. Для вопросов открывайте issue или свяжитесь с автором репозитория.
# Заявка на строительные материалы

Консольное приложение для формирования заявки на строительные материалы.

## Технологии

- TypeScript
- Node.js
- PostgreSQL 17
- Prisma ORM
- Docker
- dotenv


## Команды запуска

```bash
docker compose up -d
npm install
npx prisma migrate dev
npm run start
```

## Пример работы

```
Выберите регион

1. SPB
2. MSK
3. KRD

> 1

Список товаров:

1. Утеплитель Rockwool Лайт Баттс - 1200 руб.
2. Утеплитель ISOVER Теплый Дом - 950 руб.
...

> 2

Выбран товар:

Наименование: Утеплитель ISOVER Теплый Дом
Категория: Утеплитель
Регион: SPB
Цена: 950 руб.

Оформляем заявку? (y/n)
```
