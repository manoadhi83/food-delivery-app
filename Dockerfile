# Stage 1: Build the Angular app

FROM node:20 as build

# Add metadata label
LABEL version="0.0.2"
LABEL description="server REST port changed to 90xx"

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve the Angular app using Nginx
FROM nginx:alpine
COPY --from=build /app/dist/food-delivery-app /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

