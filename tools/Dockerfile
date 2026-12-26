FROM node:22-alpine
RUN apk add --no-cache curl
WORKDIR /app
COPY summary.js ./
USER node
CMD ["node", "summary.js"]
