// import { PrismaClient } from "../generated/prisma/client.js"

// const prisma = new PrismaClient()

// export default prisma
import { config } from "dotenv";
config();

import pg from 'pg';
import { PrismaPg } from "@prisma/adapter-pg";
// Note: Ensure the path points to the generated JS file, not the .ts file
import { PrismaClient } from '../generated/prisma/index.js';

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

// In JS, we just check if the property exists on globalThis
const prisma =
  globalThis.prisma ??
  new PrismaClient({
    adapter,
    log:
      process.env.NODE_ENV === 'development'
        ? ['query', 'info', 'warn', 'error']
        : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalThis.prisma = prisma;
}

export default prisma;