import dotenv from 'dotenv';

export class Config {
  constructor() {
    dotenv.config();
  }

  getDatabaseUrl(): string {
    return (
      process.env.DATABASE_URL ||
      'postgresql://postgres:postgres@localhost:5432/materials'
    );
  }
}
