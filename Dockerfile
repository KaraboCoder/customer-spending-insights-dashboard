# Build stage
FROM node:22-alpine AS build

WORKDIR /app

COPY package.json yarn.lock .pnp.cjs .pnp.loader.mjs ./
COPY .yarn ./.yarn

COPY index.html vite.config.ts vitest.config.ts tsconfig.json tsconfig.app.json tsconfig.node.json eslint.config.js ./
COPY public ./public
COPY src ./src

RUN corepack enable && yarn install && yarn build

# Production stage
FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
