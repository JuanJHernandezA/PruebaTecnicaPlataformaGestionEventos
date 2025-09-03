# Proceso de Aprendizaje - Plataforma de Gestión de Eventos

## Juan José Hernández - 202259500

### Documentación Oficial
- **Angular Documentation**: Guía oficial de Angular para componentes, servicios, routing y formularios reactivos
- **Angular Material**: Documentación de componentes UI como MatDialog..
- **TypeScript Handbook**: Para entender mejor los tipos, interfaces y DTOs


### Recursos de Desarrollo

- **Angular DevTools**: Herramientas de debugging del navegador: 
- **MDN Web Docs**: Para entender mejor las APIs del navegador y formatos de fecha


### Herramientas de Desarrollo
- **VS Code**: Editor principal con las extensiones de Angular necesarias
- **Angular CLI**: Para generar componentes, servicios y módulos necesarios para el funcionamiento
- **GitHub Copilot**: Inteligencia artifical para mi acompañamiento en el desarrollo

## Dificultades

### 1. **Manejo de Fechas y Validaciones**
- **Problema**: Dificultad para formatear fechas correctamente entre frontend y backend
- **Solución**: Implementar conversiones consistentes usando `toISOString()` y `new Date()`
- **Aprendizaje**: Se debe de mantener una consistencia en el manejo de los datos porque puede generar un error

### 2. **Validaciones de Formularios Reactivos**
- **Problema**: Crear validadores personalizados para fechas (fecha_fin > fecha_inicio)
- **Solución**: Implementar `ValidatorFn` personalizados en el servicio de validación
- **Aprendizaje**: Sin estas validaciones, un sistema no puede progresar, ya que el usuario puede equivocarse al digitar una fecha

### 3. **Manejo de Estado y Loading**
- **Problema**: Indicadores de carga inconsistentes y UX confusa durante operaciones
- **Solución**: Implementar estados de loading globales con mensajes específicos
- **Aprendizaje**: La importancia del feedback visual para la experiencia de usuario, así me dí cuenta de el tiempo de espera para realizar algunas tareas

### 4. **Integración Frontend-Backend**
- **Problema**: Errores de CORS y formato de datos entre frontend y backend
- **Solución**: Configurar correctamente los DTOs y manejar respuestas de la API
- **Aprendizaje**: Comunicación efectiva entre capas de la aplicación, manejar bien lo que son las rutas para obtener una mejor respuesta del back

## Qué lograría con más tiempo

- **Sistema de autenticación**: Login, registro y manejo de sesiones
- **Roles y permisos**: Diferentes tipos de usuarios 
- **Sistema de reservas**: Permitir a usuarios inscribirse a eventos y ponencias
- **Diseño responsivo completo**: Optimización para móviles y tablets
- **Gestión de recursos**: Salas, equipos, catering
- **APIs de calendario**: Google Calendar, Outlook
- **Email marketing**: Integración con Mailchimp o similar
- **Redes sociales**: Compartir eventos automáticamente

## Conceptos que no entendiste completamente

### 1. **Arquitectura de Angular**
- **Dudas**: Diferencias entre módulos standalone y tradicionales
- **Necesito estudiar**: Cuándo usar cada enfoque y mejores prácticas
- **Impacto**: Afecta la organización y escalabilidad del código

### 2. **RxJS Avanzado**
- **Dudas**: Operadores complejos como `switchMap`, `mergeMap`, `combineLatest`
- **Necesito estudiar**: Manejo de streams complejos y cancelación de suscripciones
- **Impacto**: Optimización de rendimiento y manejo de memoria

### 3. **Testing en Angular**
- **Dudas**: Cómo escribir tests efectivos para componentes complejos
- **Necesito estudiar**: Jasmine, Karma, y testing de servicios
- **Impacto**: Calidad del código y confianza en los cambios





## Reflexiones Finales

Esta prueba técnica me ayudó para familiarizarme ás con estas tecnologias, aprendí rápido en estas tres horas y sé que puedo aprender más. Tuve un excelente rendimiento y puedo realizar las actividades trabajando bajo presión. Algunas conclusiones son:

- Es importante planificar la arquitectura antes de empezar a codificar
- El feedback del usuario es crucial para identificar problemas de UX
- Se necesitan validaciones robustas tanto en frontend como backend

## Compromiso

Si en dado caso me aceptan para las prácticas webcloser, me comprometo a:

- Tener un aprendizaje continuo sobre las tecnologias a utilizar y profundizar más sobre ellas.
- Ser responsable con las actividades propuestas por el equipo
- Mantener una comunicación clara y constante con los miembros del equipo, utilizando las herramientas asignadas.
- Respetar los tiempos de entrega y adaptarme a los cambios que surjan durante el desarrollo del proyecto.
- Aplicar buenas prácticas de desarrollo en el stack definido, buscando siempre mejorar la calidad del código.
