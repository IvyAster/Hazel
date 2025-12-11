FROM nginx:alpine
ARG PROJECT
COPY default.conf /etc/nginx/conf.d
COPY /${PROJECT}/dist /usr/share/nginx/html
