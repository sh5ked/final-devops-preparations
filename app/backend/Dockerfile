FROM node:22-alpine

# Working directory inside the container
WORKDIR /app

# Production mode: Express hides error details (stack traces) from clients
ENV NODE_ENV=production

# Copy only the package files first so the install layer is cached
COPY package*.json ./

# Install exact locked production dependencies
RUN npm ci --omit=dev

# Copy the application source (.dockerignore keeps secrets and node_modules out)
COPY . .

# Run as the unprivileged user that ships with the node image
USER node

# Port the app listens on (PORT env var, default 3000)
EXPOSE 3000

CMD ["node", "app.js"]
