# ==========================================
# Build Stage
# ==========================================

FROM node:20-alpine AS build

WORKDIR /app

# Install dependencies first
# This improves Docker layer caching
COPY package*.json ./

RUN npm install

# Copy frontend source
COPY . .

# Build React/Vite application
RUN npm run build


# ==========================================
# Production Stage
# ==========================================

FROM nginx:alpine

# Remove default Nginx files
RUN rm -rf /usr/share/nginx/html/*

# Copy Vite production build
COPY --from=build /app/dist /usr/share/nginx/html

# Nginx configuration will be added later
COPY ../docker/nginx.conf /etc/nginx/conf.d/default.conf

# Expose HTTP port
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]