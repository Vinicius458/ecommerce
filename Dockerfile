# Imagem base
FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json* ./

RUN npm install

RUN apk add --no-cache postgresql-client

COPY . .

EXPOSE 3000

ENV NODE_ENV=development
ENV PORT=3000

CMD ["npm", "run", "start:dev"]
