# Etapa 1: Construcción
FROM node:20-alpine AS build

WORKDIR /app

# Copiamos package.json e instalamos dependencias
COPY package*.json ./
RUN npm ci

# Copiamos el resto del proyecto y construimos Angular
COPY . .
RUN npm run build -- --configuration=production

# Etapa 2: Servir con Nginx
FROM nginx:alpine

# Copiamos los archivos compilados desde la etapa anterior
COPY --from=build /app/dist/* /usr/share/nginx/html

# Copiamos configuración personalizada de Nginx (opcional)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exponemos el puerto 80
EXPOSE 80

# Comando por defecto
CMD ["nginx", "-g", "daemon off;"]