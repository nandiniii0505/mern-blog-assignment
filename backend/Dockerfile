# Use Node.js 22 Alpine (multi-arch: supports linux/arm64 on Apple Silicon M1 & linux/amd64)
FROM node:22-alpine

WORKDIR /app

# Install only production dependencies first for better layer caching
COPY package*.json ./
RUN npm ci --omit=dev

# Copy application source
COPY src ./src

# Run as non-root user provided by the node image
USER node

EXPOSE 5001

HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 5001) + '/api/health').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "src/server.js"]
