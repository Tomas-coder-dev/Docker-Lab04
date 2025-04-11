const express = require('express');
const app = express();
const PORT = 5000;

app.get('/', (req, res) => {
  res.send('Bienvenido a la página principal');
});

app.get('/clientes', (req, res) => {
  res.json([
    { id: 1, nombre: 'Cliente Uno' },
    { id: 2, nombre: 'Cliente Dos' },
    { id: 3, nombre: 'Cliente Tres' }
  ]);
});

app.get('/productos', (req, res) => {
  res.json([
    { id: 1, nombre: 'Producto A' },
    { id: 2, nombre: 'Producto B' },
    { id: 3, nombre: 'Producto C' }
  ]);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
