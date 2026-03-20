FROM node:slim

WORKDIR /app

COPY package*.json .

RUN npm i

COPY . .

RUN npx tsc -p tsconfig.json

CMD ["node", "./dist/index.js"]