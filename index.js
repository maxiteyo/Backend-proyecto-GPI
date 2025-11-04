//"npm run dev" para iniciar el servidor en modo desarrollo, sino se inicia con "node index.js"
// 1. Importar Express
const express = require('express');

// 2. Crear una instancia de la aplicación
const app = express();

// 3. Definir el puerto
// Usamos el puerto 3000 como estándar para desarrollo
const PORT = 3000;

// 4. Definir una ruta de prueba
// Esto responde a solicitudes GET en la raíz (ej. http://localhost:3000/)
app.get('/', (req, res) => {
  res.send('¡El backend de Seguridad Web está funcionando!');
});

// 5. Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});