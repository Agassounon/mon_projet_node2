
import { PrismaClient } from "@prisma/client";


const prisma = new PrismaClient(); // Prisma lit DATABASE_URL automatiquement

export default prisma;

