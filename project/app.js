import express from 'express';
import cors from 'cors';
import os from 'os';
import pqrsRoutes from './routes/pqrsRoutes.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

function getLocalIP() {
    const interfaces = os.networkInterfaces();

    for (const name of Object.keys(interfaces)) {
        for (const net of interfaces[name]) {
            if (net.family === 'IPv4' && !net.internal) {
                return net.address;
            }
        }
    }

    return 'localhost';
}

// Ruta principal
app.get('/', (req, res) => {
    res.send('Bienvenido a la API');
});

// Rutas informativas
app.get('/usuarios', (req, res) => {
    res.send('Módulo de Usuarios');
});

app.get('/aprendices', (req, res) => {
    res.send('Módulo de Aprendices');
});

app.get('/productos', (req, res) => {
    res.send('Módulo de Productos');
});

app.get('/programas', (req, res) => {
    res.send('Módulo de Programas');
});

// Rutas del módulo PQRS
app.use('/pqrs', pqrsRoutes);

// Error 404
app.use((req, res) => {
    res.status(404).json({
        mensaje: 'Ruta no encontrada'
    });
});

// Manejo de errores
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        mensaje: 'Error interno del servidor'
    });
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
    const ip = getLocalIP();

    console.log('====================================');
    console.log(`Servidor iniciado`);
    console.log(`Local: http://localhost:${PORT}`);
    console.log(`Red:   http://${ip}:${PORT}`);
    console.log('====================================');
});