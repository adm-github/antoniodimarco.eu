FROM nginx:alpine

COPY site /var/share/nginx/html
COPY config/nginx/default.conf /etc/nginx/conf.d/default.conf
