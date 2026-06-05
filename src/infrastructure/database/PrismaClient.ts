import { PrismaClient as PrismaOriginalClient } from '@prisma/client';

export class PrismaDatabase {
  private static instance: PrismaOriginalClient;

  static getInstance(): PrismaOriginalClient {
    if (!PrismaDatabase.instance) {
      PrismaDatabase.instance = new PrismaOriginalClient();
    }
    return PrismaDatabase.instance;
  }
}
