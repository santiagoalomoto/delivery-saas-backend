import { PrismaClient } from "@prisma/client";

// --- CONFIGURACIÓN ANTERIOR (COMENTADA) ---
// En desarrollo local, Prisma se conectaba a PostgreSQL en localhost usando el archivo .env anterior.
// export const prisma = new PrismaClient();

// --- NUEVA CONFIGURACIÓN PARA NEON CLOUD ---
// Prisma detecta automáticamente la variable DATABASE_URL de tu archivo .env.
// Al usar la URL de Neon con "?sslmode=require", Prisma maneja de forma transparente
// la conexión segura (SSL) requerida por la nube, sin necesidad de código adicional aquí.
export const prisma = new PrismaClient();