# Build stage
FROM node:22-alpine AS build

# Build-time environment variable
ARG VITE_GIPHY_API
ENV VITE_GIPHY_API=$VITE_GIPHY_API


# Set working directory and install dependencies
WORKDIR /client
COPY package*.json .
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=0 /client/dist /usr/share/nginx/html
EXPOSE 80
ENTRYPOINT ["nginx", "-g", "daemon off;"]
