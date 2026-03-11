FROM node:20-alpine

WORKDIR /app

# Installer les dépendances
RUN npm install express @rohitaryal/whisk-api

# Copier le serveur
COPY server.js .

# Exposer le port
EXPOSE 3000

# Lancer le serveur
CMD ["node", "server.js"]
