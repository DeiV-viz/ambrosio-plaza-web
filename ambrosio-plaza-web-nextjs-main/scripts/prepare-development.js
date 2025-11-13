#!/usr/bin/env node

/**
 * Script para volver a desarrollo
 * Cambia el provider de Prisma de PostgreSQL a SQLite
 */

const fs = require('fs');
const path = require('path');

const schemaPath = path.join(__dirname, '..', 'prisma', 'schema.prisma');

console.log('🔄 Preparando Prisma para desarrollo (SQLite)...');

try {
  let schema = fs.readFileSync(schemaPath, 'utf8');
  
  // Cambiar provider de postgresql a sqlite
  schema = schema.replace(
    /provider\s*=\s*"postgresql"/,
    'provider = "sqlite"'
  );
  
  fs.writeFileSync(schemaPath, schema, 'utf8');
  
  console.log('✅ Schema actualizado a SQLite');
  console.log('📝 Recuerda configurar DATABASE_URL="file:./dev.db" en tu .env local');
  
} catch (error) {
  console.error('❌ Error al actualizar el schema:', error.message);
  process.exit(1);
}

