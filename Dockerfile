# ============================
# Stage 1: Builder
# ============================

FROM node:24 AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build


# ============================
# Stage 2: Production
# ============================

FROM node:24-slim AS production

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./

RUN npm ci --omit=dev

# Copy generated frontend files from builder
COPY --from=builder /app/dist ./dist

# Copy backend server from build context
COPY server.js app.js ./

# Run application as non-root user
USER node

EXPOSE 5000

CMD ["npm", "start"]