import pool from './database';

export async function clearDatabase() {
  try {
    console.log('Limpiando base de datos...');
    
    // Eliminar datos en orden correcto (primero ponencias, luego eventos)
    await pool.query('DELETE FROM ponencias');
    await pool.query('DELETE FROM eventos');
    
    // Resetear las secuencias de ID
    await pool.query('ALTER SEQUENCE ponencias_id_seq RESTART WITH 1');
    await pool.query('ALTER SEQUENCE eventos_id_seq RESTART WITH 1');
    
    console.log('Base de datos limpiada exitosamente');
  } catch (error) {
    console.error('Error limpiando la base de datos:', error);
    throw error;
  }
}

export async function checkDatabaseIntegrity() {
  try {
    console.log('Verificando integridad de la base de datos...');
    
    // Verificar que no hay ponencias sin eventos válidos
    const orphanPonencias = await pool.query(`
      SELECT p.id, p.titulo, p.evento_id 
      FROM ponencias p 
      LEFT JOIN eventos e ON p.evento_id = e.id 
      WHERE e.id IS NULL
    `);
    
    if (orphanPonencias.rows.length > 0) {
      console.error('Se encontraron ponencias sin eventos válidos:');
      orphanPonencias.rows.forEach(row => {
        console.error(`- Ponencia ID ${row.id}: "${row.titulo}" (evento_id: ${row.evento_id})`);
      });
      return false;
    }
    
    console.log('Integridad de la base de datos verificada correctamente');
    return true;
  } catch (error) {
    console.error('Error verificando integridad de la base de datos:', error);
    return false;
  }
}

export async function getDatabaseStats() {
  try {
    const eventosCount = await pool.query('SELECT COUNT(*) as count FROM eventos');
    const ponenciasCount = await pool.query('SELECT COUNT(*) as count FROM ponencias');
    
    return {
      eventos: parseInt(eventosCount.rows[0].count),
      ponencias: parseInt(ponenciasCount.rows[0].count)
    };
  } catch (error) {
    console.error('Error obteniendo estadísticas de la base de datos:', error);
    throw error;
  }
}
