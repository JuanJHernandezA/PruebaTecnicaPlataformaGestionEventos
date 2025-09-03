import pool from './database';
import fs from 'fs';
import path from 'path';
import { checkDatabaseIntegrity, getDatabaseStats } from './db-utils';

export async function initializeDatabase() {
  try {
    // Leer el archivo de esquema
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    // Ejecutar el esquema
    await pool.query(schema);
    console.log('Esquema de base de datos inicializado exitosamente');
    
    // Verificar que las tablas se crearon correctamente
    const eventosResult = await pool.query(`
      SELECT COUNT(*) as count 
      FROM information_schema.tables 
      WHERE table_name = 'eventos'
    `);
    
    const ponenciasResult = await pool.query(`
      SELECT COUNT(*) as count 
      FROM information_schema.tables 
      WHERE table_name = 'ponencias'
    `);
    
    if (eventosResult.rows[0].count > 0) {
      console.log('Tabla de eventos verificada');
    }
    
    if (ponenciasResult.rows[0].count > 0) {
      console.log('Tabla de ponencias verificada');
    }
    
    // Verificar que se insertaron los datos correctamente
    const stats = await getDatabaseStats();
    console.log(`Eventos insertados: ${stats.eventos}`);
    console.log(`Ponencias insertadas: ${stats.ponencias}`);
    
    // Verificar integridad de la base de datos
    const isIntegrityValid = await checkDatabaseIntegrity();
    if (!isIntegrityValid) {
      throw new Error('La base de datos no tiene integridad referencial válida');
    }
    
  } catch (error) {
    console.error('Error inicializando la base de datos:', error);
    throw error;
  }
}

export async function closeDatabase() {
  try {
    await pool.end();
    console.log('Conexión a la base de datos cerrada');
  } catch (error) {
    console.error('Error cerrando la conexión a la base de datos:', error);
  }
}
