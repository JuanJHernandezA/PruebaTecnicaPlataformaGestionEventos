"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const eventRoutes_1 = __importDefault(require("./routes/eventRoutes"));
const ponenciaRoutes_1 = __importDefault(require("./routes/ponenciaRoutes"));
const init_db_1 = require("./config/init-db");
// Cargar variables de entorno
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
// Middleware
app.use((0, cors_1.default)({
    origin: process.env.NODE_ENV === 'production'
        ? ['https://tudominio.com']
        : ['http://localhost:4200', 'http://localhost:3000'],
    credentials: true
}));
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '10mb' }));
// Middleware de logging de peticiones
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});
// Endpoint de verificación de estado
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});
// Rutas de la API
app.use('/api/eventos', eventRoutes_1.default);
app.use('/api/ponencias', ponenciaRoutes_1.default);
// Manejador global de errores
app.use((error, req, res, next) => {
    console.error('Manejador global de errores:', error);
    res.status(error.status || 500).json({
        success: false,
        message: error.message || 'Error interno del servidor',
        ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    });
});
// Cierre graceful
process.on('SIGTERM', () => {
    console.log('SIGTERM recibido, cerrando gracefulmente');
    process.exit(0);
});
process.on('SIGINT', () => {
    console.log('SIGINT recibido, cerrando gracefulmente');
    process.exit(0);
});
// Iniciar servidor
async function startServer() {
    try {
        // Inicializar base de datos
        await (0, init_db_1.initializeDatabase)();
        // Iniciar escucha
        app.listen(PORT, () => {
            console.log(`🚀 Servidor ejecutándose en el puerto ${PORT}`);
            console.log(`📊 Entorno: ${process.env.NODE_ENV || 'development'}`);
            console.log(`🔗 Verificación de estado: http://localhost:${PORT}/health`);
            console.log(`📅 API de Eventos: http://localhost:${PORT}/api/eventos`);
        });
    }
    catch (error) {
        console.error('Error al iniciar el servidor:', error);
        process.exit(1);
    }
}
startServer();
//# sourceMappingURL=index.js.map