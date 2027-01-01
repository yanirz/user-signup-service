FROM node:22-slim
WORKDIR /app
COPY reports.js package.json ./
RUN npm install --omit=dev
USER node
CMD ["node", "reports.js"]
