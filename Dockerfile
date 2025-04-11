# Imagen base
FROM node:18

# Crear directorio de trabajo en el contenedor
WORKDIR /app

# Copiar los archivos al contenedor
COPY package.json ./
COPY index.js ./

# Instalar dependencias
RUN npm install

# Exponer el puerto de la app (Express escucha en el puerto 5000)
EXPOSE 5000

# Comando para iniciar la aplicación
CMD ["npm", "start"]
