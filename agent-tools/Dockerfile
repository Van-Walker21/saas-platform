FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
COPY portal-api/package*.json ./portal-api/
COPY shared/package*.json ./shared/
COPY agent-tools/package*.json ./agent-tools/
COPY portal-frontend/package*.json ./portal-frontend/

RUN npm install

COPY . .

RUN npm run build -w shared
RUN npm run build -w agent-tools

WORKDIR /app/agent-tools
EXPOSE 3002
CMD ["npm", "start"]
