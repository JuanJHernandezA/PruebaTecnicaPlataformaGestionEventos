"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initializeDatabase = initializeDatabase;
exports.closeDatabase = closeDatabase;
const database_1 = __importDefault(require("./database"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
async function initializeDatabase() {
    try {
        // Leer el archivo de esquema
        const schemaPath = path_1.default.join(__dirname, 'schema.sql');
        const schema = fs_1.default.readFileSync(schemaPath, 'utf8');
        // Ejecutar el esquema
        await database_1.default.query(schema);
        console.log('Esquema de base de datos inicializado exitosamente');
        // Verificar que la tabla de eventos existe
        const result = await database_1.default.query(`
      SELECT COUNT(*) as count 
      FROM information_schema.tables 
      WHERE table_name = 'events'
    `);
        if (result.rows[0].count > 0) {
            console.log('Tabla de eventos verificada');
        }
    }
    catch (error) {
        console.error('Error inicializando la base de datos:', error);
        throw error;
    }
}
async function closeDatabase() {
    try {
        await database_1.default.end();
        console.log('Conexión a la base de datos cerrada');
    }
    catch (error) {
        console.error('Error cerrando la conexión a la base de datos:', error);
    }
}
//# sourceMappingURL=init-db.js.map