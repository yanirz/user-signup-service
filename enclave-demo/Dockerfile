FROM node:22-alpine
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
RUN npm install --no-save ua-parser-js@0.7.29
COPY server.js ./
USER node
CMD ["node", "server.js"]
