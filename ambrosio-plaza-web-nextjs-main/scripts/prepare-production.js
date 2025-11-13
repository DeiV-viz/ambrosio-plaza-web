#!/usr/bin/env node

/**
 * Script para preparar el proyecto para producción
 * Cambia el provider de Prisma de SQLite a PostgreSQL
 */

const fs = require('fs');
const path = require('path');

const schemaPath = path.join(__dirname, '..', 'prisma', 'schema.prisma');

console.log('🔄 Preparando Prisma para producción (PostgreSQL)...');

try {
  let schema = fs.readFileSync(schemaPath, 'utf8');
  
  // Cambiar provider de sqlite a postgresql
  schema = schema.replace(
    /provider\s*=\s*"sqlite"/,
    'provider = "postgresql"'
  );
  
  fs.writeFileSync(schemaPath, schema, 'utf8');
  
  console.log('✅ Schema actualizado a PostgreSQL');
  console.log('📝 Recuerda configurar la variable DATABASE_URL en tu plataforma de despliegue');
  console.log('📝 Ejemplo: postgresql://usuario:password@host:5432/database?schema=public');
  
} catch (error) {
  console.error('❌ Error al actualizar el schema:', error.message);
  process.exit(1);
}

