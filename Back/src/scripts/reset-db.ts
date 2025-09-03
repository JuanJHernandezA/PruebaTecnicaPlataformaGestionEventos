#!/usr/bin/env ts-node

import { clearDatabase } from '../config/db-utils';
import { initializeDatabase } from '../config/init-db';
import { closeDatabase } from '../config/init-db';

async function resetDatabase() {
  try {
    console.log('=== REINICIALIZANDO BASE DE DATOS ===');
    
    // Limpiar la base de datos
    await clearDatabase();
    
    // Reinicializar con el esquema y datos
    await initializeDatabase();
    
    console.log('=== BASE DE DATOS REINICIALIZADA EXITOSAMENTE ===');
  } catch (error) {
    console.error('Error durante la reinicialización:', error);
    process.exit(1);
  } finally {
    await closeDatabase();
  }
}

// Ejecutar si se llama directamente
if (require.main === module) {
  resetDatabase();
}

export { resetDatabase };
