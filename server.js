const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Conexión a Base de Datos
const db = new sqlite3.Database('./inventario.db', (err) => {
    if (err) console.error(err.message);
    console.log('Conectado a la base de datos SQLite.');
});

// Crear tabla si no existe
db.run(`CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT,
    precio REAL,
    stock INTEGER
)`);

// Rutas API
app.get('/productos', (req, res) => {
    db.all("SELECT * FROM productos", [], (err, rows) => {
        res.json(rows);
    });
});

app.post('/productos', (req, res) => {
    const { nombre, precio, stock } = req.body;
    db.run(`INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)`, 
    [nombre, precio, stock], function(err) {
        res.json({ id: this.lastID });
    });
});

app.delete('/productos/:id', (req, res) => {
    db.run(`DELETE FROM productos WHERE id = ?`, req.params.id, (err) => {
        res.json({ message: "Eliminado" });
    });
});

app.listen(3000, () => console.log('Servidor corriendo en http://localhost:3000'));
// Esta línea le dice a Express que muestre los archivos de la carpeta actual
app.use(express.static('.'));