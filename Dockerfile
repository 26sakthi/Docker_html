FROM nginx:alpine

# Remove default nginx static assets
RUN rm -rf /usr/share/nginx/html/*

# Copy your HTML, CSS, JS, and image files into nginx's public folder
COPY . /usr/share/nginx/html/

# Expose port 80
EXPOSE 80
