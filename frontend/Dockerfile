# Stage 1: Build the Vite React application (multi-arch: supports linux/arm64 & linux/amd64)
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY index.html vite.config.js ./
COPY src ./src

# Default to /api so Nginx proxies API requests to the backend service inside Docker
ARG VITE_API_URL=/api
ENV VITE_API_URL=${VITE_API_URL}

RUN npm run build

# Stage 2: Serve static assets with lightweight Nginx (multi-arch: linux/arm64 & linux/amd64)
FROM nginx:1.27-alpine AS runtime

# Remove default Nginx site config and install our SPA + API proxy config
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy compiled static files from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=15s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:80/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
