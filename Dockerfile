FROM node:24.22.1-bookworm-slim
WORKDIR /app
COPY lambda/package*.json ./
RUN npm ci --omit=dev
COPY lambda/index.js lambda/server.js ./
COPY lambda/lib ./lib
USER node
EXPOSE 8080
CMD ["node", "server.js"]
