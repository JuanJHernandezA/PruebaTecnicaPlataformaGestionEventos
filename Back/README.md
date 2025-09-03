# Backend - API de Gestión de Eventos

## Cómo ejecutar

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm o yarn
- PostgreSQL (opcional, se puede usar SQLite para desarrollo)

### Instalación
Situarse en la dirección del BackEnd (Carpeta) y digitar en la terminal el siguiente comando:
```bash
npm install
```

### Configuración
1. Crear una base de datos en postgress llamada "manejo_eventos"

2. Copia el archivo de ejemplo de variables de entorno:
```bash
cp env.example .env
```

3. Edita el archivo `.env` con tu configuración de base de datos (contraseña, puerto, nombre de base de datos).

### Ejecutar en modo desarrollo
Digita el siguiente comando en la terminal (estar situado en el BackEnd)
```bash
npm run dev
```

La API estará disponible en: `http://localhost:3000`

### Comandos disponibles
- `npm run dev` - Ejecutar en modo desarrollo con nodemon
- `npm start` - Ejecutar en modo producción
- `npm run build` - Compilar TypeScript a JavaScript
- `npm run reset-db` - Reiniciar la base de datos

### Endpoints principales
- `GET /api/eventos` - Obtener todos los eventos
- `POST /api/eventos` - Crear nuevo evento
- `GET /api/ponencias` - Obtener todas las ponencias
- `POST /api/ponencias` - Crear nueva ponencia