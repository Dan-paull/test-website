# Dockerfile for Velocity Digital Solutions Test Website
# Lightweight static file server using nginx

FROM nginx:alpine

# Set maintainer
LABEL maintainer="test-infrastructure@velocitydigital.com"
LABEL description="Test website for content extraction pipeline testing"

# Copy website files to nginx html directory
COPY *.html /usr/share/nginx/html/
COPY *.css /usr/share/nginx/html/
COPY *.js /usr/share/nginx/html/
COPY *.md /usr/share/nginx/html/

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy startup script
COPY start_web.sh /start_web.sh
RUN chmod +x /start_web.sh

# Expose port 80 for the web server
EXPOSE 80

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost/ || exit 1

# Set working directory
WORKDIR /usr/share/nginx/html

# Use startup script as entrypoint
ENTRYPOINT ["/start_web.sh"]
