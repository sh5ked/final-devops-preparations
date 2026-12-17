FROM nginx:1.27-alpine

# Replace the default site with ours (static files plus the /api proxy)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Static frontend files
COPY index.html app.js /usr/share/nginx/html/

EXPOSE 80
