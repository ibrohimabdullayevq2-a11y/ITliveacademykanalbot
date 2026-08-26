# 1-bosqich: Loyihani build qilish (Node.js)
FROM node:20-alpine AS builder

WORKDIR /app

# Bog'liqliklarni o'rnatish
COPY package.json package-lock.json ./
RUN npm install

# Barcha kodlarni nusxalash va build qilish
COPY . .
RUN npm run build

# 2-bosqich: Nginx orqali static fayllarni tarqatish
FROM nginx:alpine

# Nginx konfiguratsiyasini nusxalash
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Build qilingan fayllarni Nginx papkasiga nusxalash
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
