FROM node:22-alpine

WORKDIR /app

# Copy application source (zero external npm dependencies)
COPY package.json server.js ./
COPY lib ./lib
COPY public ./public

# Persistent data directory
RUN mkdir -p /app/data

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=4950
ENV DATA_DIR=/app/data

EXPOSE 4950

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 4950) + '/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "server.js"]
