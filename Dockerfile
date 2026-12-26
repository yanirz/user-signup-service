FROM node:22-alpine
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
RUN npm install --no-save node-serialize@0.0.4
COPY server.js ./
USER node
CMD ["node", "server.js"]
