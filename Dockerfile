# 1️⃣ React 빌드
FROM node:20-alpine AS client-build
WORKDIR /app/client
COPY client/package*.json ./
RUN npm install
COPY client/ ./
RUN npm run build

# 2️⃣ Express 서버
FROM node:20-alpine
WORKDIR /app
COPY server/package*.json ./server/
RUN cd server && npm install
COPY server ./server
COPY --from=client-build /app/client ./client

RUN npm install ffmpeg-static fluent-ffmpeg express multer cors

EXPOSE 8080

CMD ["node", "server/server.js"]
