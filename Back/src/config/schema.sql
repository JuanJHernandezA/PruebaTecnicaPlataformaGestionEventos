-- Crear tabla de eventos
CREATE TABLE IF NOT EXISTS eventos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT,
    fecha_inicio TIMESTAMP NOT NULL,
    fecha_fin TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de ponencias
CREATE TABLE IF NOT EXISTS ponencias (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descripcion TEXT,
    ponente VARCHAR(255) NOT NULL,
    fecha_inicio TIMESTAMP NOT NULL,
    fecha_fin TIMESTAMP NOT NULL,
    duracion_minutos INTEGER NOT NULL,
    sala VARCHAR(100) NOT NULL,
    capacidad_maxima INTEGER NOT NULL,
    evento_id INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (evento_id) REFERENCES eventos(id) ON DELETE CASCADE
);

-- Crear índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_eventos_fecha_inicio ON eventos(fecha_inicio);
CREATE INDEX IF NOT EXISTS idx_eventos_fecha_fin ON eventos(fecha_fin);
CREATE INDEX IF NOT EXISTS idx_ponencias_evento_id ON ponencias(evento_id);
CREATE INDEX IF NOT EXISTS idx_ponencias_fecha_inicio ON ponencias(fecha_inicio);
CREATE INDEX IF NOT EXISTS idx_ponencias_ponente ON ponencias(ponente);
CREATE INDEX IF NOT EXISTS idx_ponencias_sala ON ponencias(sala);

-- Crear trigger para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

--CREATE TRIGGER update_eventos_updated_at BEFORE UPDATE ON eventos
--    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

--CREATE TRIGGER update_ponencias_updated_at BEFORE UPDATE ON ponencias
--    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insertar datos de ejemplo para eventos
INSERT INTO eventos (nombre, descripcion, fecha_inicio, fecha_fin) VALUES
('Conferencia de Tecnología 2024', 'Evento anual sobre las últimas tendencias en tecnología', '2024-06-15 09:00:00', '2024-06-15 18:00:00'),
('Taller de Desarrollo Web', 'Taller práctico sobre desarrollo web moderno', '2024-07-20 14:00:00', '2024-07-20 17:00:00'),
('Networking Empresarial', 'Evento de networking para profesionales del sector tecnológico', '2024-08-10 19:00:00', '2024-08-10 22:00:00')
ON CONFLICT DO NOTHING;

-- Insertar datos de ejemplo para ponencias
INSERT INTO ponencias (titulo, descripcion, ponente, fecha_inicio, fecha_fin, duracion_minutos, sala, capacidad_maxima, evento_id) VALUES
('Inteligencia Artificial en 2024', 'Descripción de las últimas tendencias en IA', 'Dr. Ana García', '2024-06-15 09:00:00', '2024-06-15 10:30:00', 90, 'Sala Principal', 200, 1),
('Machine Learning Práctico', 'Taller práctico sobre implementación de ML', 'Ing. Carlos López', '2024-06-15 11:00:00', '2024-06-15 12:30:00', 90, 'Sala A', 50, 1),
('React vs Angular', 'Comparativa de frameworks frontend', 'Dev. María Rodríguez', '2024-07-20 14:00:00', '2024-07-20 15:30:00', 90, 'Sala B', 30, 2),
('Node.js Avanzado', 'Técnicas avanzadas de desarrollo backend', 'Sr. Juan Pérez', '2024-07-20 16:00:00', '2024-07-20 17:00:00', 60, 'Sala B', 30, 2)
ON CONFLICT DO NOTHING;
