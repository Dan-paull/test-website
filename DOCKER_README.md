# Docker Setup for Velocity Digital Solutions Test Website

## Overview

This test website runs in a lightweight Docker container using **nginx Alpine** as the web server. The container is completely isolated from the main application and can be run standalone or alongside the main app.

## Quick Start

### Option 1: Standalone Container (Recommended for Testing)

```bash
# From the project root directory
docker-compose -f docker-compose.test-website.yml up --build

# Access the website
open http://localhost:8080
```

### Option 2: With Main Application (Optional Profile)

```bash
# From the project root directory
docker-compose --profile testing up --build

# This starts the main app AND the test website
# Test website accessible at: http://localhost:8080
# Main app accessible at: http://localhost (or configured port)
```

### Option 3: Standalone Docker Build

```bash
# Build the image
cd test-website
docker build -t velocity-test-website:latest .

# Run the container
docker run -d \
  --name velocity-test-website \
  -p 8080:80 \
  velocity-test-website:latest

# Access the website
open http://localhost:8080
```

## Container Details

### Base Image
- **Image**: `nginx:alpine`
- **Size**: ~20MB (ultra-lightweight)
- **Web Server**: nginx 1.25+

### Exposed Ports
- **Container Port**: 80
- **Host Port**: 8080 (default, configurable)

### Resource Limits
- **CPU**: 0.5 cores max, 0.1 cores reserved
- **Memory**: 128MB max, 64MB reserved

Perfect for a static website serving HTML, CSS, and JavaScript.

## Directory Structure

```
test-website/
├── Dockerfile              # Container definition
├── docker-compose.yml      # Standalone compose file (symlink)
├── start_web.sh           # Container startup script
├── nginx.conf             # Nginx web server configuration
├── .dockerignore          # Files to exclude from build
├── *.html                 # Website pages (6 files)
├── *.css                  # Stylesheets
├── *.js                   # JavaScript files
└── *.md                   # Documentation files
```

## Build Process

The Dockerfile:
1. Starts with `nginx:alpine` base image
2. Copies all website files to `/usr/share/nginx/html/`
3. Copies custom nginx configuration
4. Copies and sets up startup script
5. Exposes port 80
6. Configures health check
7. Uses `start_web.sh` as entrypoint

## Container Startup Sequence

When the container starts, `start_web.sh`:
1. ✅ Displays environment information
2. ✅ Verifies all website files are present
3. ✅ Counts HTML, CSS, JS, and MD files
4. ✅ Tests nginx configuration validity
5. ✅ Starts nginx in foreground mode
6. ✅ Displays access URLs

## Nginx Configuration

The custom `nginx.conf` provides:

### Features
- ✅ Static file serving with caching
- ✅ CORS headers (allow extraction from any origin)
- ✅ Security headers (X-Frame-Options, X-Content-Type-Options, etc.)
- ✅ Gzip compression
- ✅ Custom error pages
- ✅ Logging (access + error logs)
- ✅ No-cache for HTML (for testing changes)
- ✅ 1-hour cache for CSS/JS

### Log Files
- Access log: `/var/log/nginx/test-website-access.log`
- Error log: `/var/log/nginx/test-website-error.log`

## Available Pages

Once running, access these URLs:

### Main Pages
- **Home**: http://localhost:8080/index.html
- **Services**: http://localhost:8080/services.html
- **Contact**: http://localhost:8080/contact.html
- **About**: http://localhost:8080/about.html
- **Blog**: http://localhost:8080/blog.html
- **Advanced Features**: http://localhost:8080/advanced-features.html ⚠️

### Documentation
- **README**: http://localhost:8080/README.md
- **Quick Start**: http://localhost:8080/QUICKSTART.md
- **Testing Checklist**: http://localhost:8080/SCRAPING_CHALLENGE_CHECKLIST.md
- **Edge Cases**: http://localhost:8080/EDGE_CASES_ANALYSIS.md

## Docker Commands

### Build and Run
```bash
# Build the image
docker-compose -f docker-compose.test-website.yml build

# Start container (detached)
docker-compose -f docker-compose.test-website.yml up -d

# View logs
docker-compose -f docker-compose.test-website.yml logs -f

# Stop container
docker-compose -f docker-compose.test-website.yml down
```

### Management
```bash
# Check container status
docker ps | grep velocity-test-website

# View container logs
docker logs velocity-test-website

# Access container shell
docker exec -it velocity-test-website sh

# Restart container
docker restart velocity-test-website

# Remove container
docker rm -f velocity-test-website
```

### Health Check
```bash
# Manual health check
curl http://localhost:8080/

# Check Docker health status
docker inspect velocity-test-website | grep -A 5 Health
```

## Environment Variables

The container doesn't require any environment variables. However, you can customize:

```yaml
# In docker-compose.test-website.yml
environment:
  - NGINX_WORKER_PROCESSES=1
  - NGINX_WORKER_CONNECTIONS=1024
```

## Port Configuration

Change the host port by editing `docker-compose.test-website.yml`:

```yaml
ports:
  - "9000:80"  # Use port 9000 instead of 8080
```

Or with standalone Docker:

```bash
docker run -d -p 9000:80 velocity-test-website:latest
```

## Networking

### Standalone Mode
Uses dedicated network: `velocity-test-network`

### With Main App
Uses shared network: `web` (same as main application)

This allows:
- Backend can scrape the test website via `http://test-website/`
- Internal communication between containers
- Isolated from host network

## Testing the Website

### 1. Verify Container is Running
```bash
docker ps | grep velocity-test-website
```

Expected output:
```
CONTAINER ID   IMAGE                          STATUS                    PORTS
abc123def456   velocity-test-website:latest   Up 2 minutes (healthy)   0.0.0.0:8080->80/tcp
```

### 2. Test HTTP Access
```bash
curl http://localhost:8080/
```

Should return the index.html content.

### 3. Test Health Check
```bash
curl http://localhost:8080/ -I
```

Should return `200 OK`.

### 4. View Startup Logs
```bash
docker logs velocity-test-website
```

Should show:
```
==============================================
  Velocity Digital Solutions Test Website
  Starting Web Server...
==============================================
  ✓ Found 6 HTML files
  ✓ Found 1 CSS files
  ✓ Found 1 JS files
  ...
```

## Troubleshooting

### Container Won't Start

**Check logs**:
```bash
docker logs velocity-test-website
```

**Common issues**:
- Port 8080 already in use → Change port in docker-compose
- Files missing → Verify files exist in test-website/ directory
- Permission issues → Check file permissions with `ls -la`

### Can't Access Website

**Check container is running**:
```bash
docker ps | grep velocity-test-website
```

**Check port mapping**:
```bash
docker port velocity-test-website
```

**Check from inside container**:
```bash
docker exec velocity-test-website wget -O- http://localhost/
```

### Nginx Configuration Issues

**Test configuration**:
```bash
docker exec velocity-test-website nginx -t
```

**Reload nginx**:
```bash
docker exec velocity-test-website nginx -s reload
```

### Health Check Failing

**Manual test**:
```bash
docker exec velocity-test-website wget --quiet --tries=1 --spider http://localhost/
echo $?  # Should be 0
```

## Development Workflow

### Making Changes to Website

1. Edit files in `test-website/` directory
2. Rebuild container:
   ```bash
   docker-compose -f docker-compose.test-website.yml up --build
   ```
3. Test changes at http://localhost:8080

### No Need to Rebuild for HTML Changes

Since HTML is cached with `no-cache` headers, you can:
1. Copy files into running container:
   ```bash
   docker cp index.html velocity-test-website:/usr/share/nginx/html/
   ```
2. Refresh browser (Ctrl+Shift+R to bypass cache)

## Production Deployment

### Build for Production
```bash
docker build -t velocity-test-website:v1.0.0 .
docker tag velocity-test-website:v1.0.0 your-registry/velocity-test-website:v1.0.0
docker push your-registry/velocity-test-website:v1.0.0
```

### Run in Production
```bash
docker run -d \
  --name velocity-test-website \
  --restart unless-stopped \
  -p 8080:80 \
  your-registry/velocity-test-website:v1.0.0
```

## Security Considerations

### Included Security Headers
- `X-Frame-Options: SAMEORIGIN` - Prevents clickjacking
- `X-Content-Type-Options: nosniff` - Prevents MIME sniffing
- `X-XSS-Protection: 1; mode=block` - XSS protection
- `Referrer-Policy: no-referrer-when-downgrade` - Privacy

### CORS Configuration
- **Enabled** for testing purposes
- Allows extraction from any origin
- **Disable in production** if not needed

### Nginx Hardening
- Denies access to hidden files (`.` prefix)
- Custom error pages (no information disclosure)
- Gzip compression for performance
- Rate limiting (can be added if needed)

## Monitoring

### View Access Logs
```bash
docker exec velocity-test-website tail -f /var/log/nginx/test-website-access.log
```

### View Error Logs
```bash
docker exec velocity-test-website tail -f /var/log/nginx/test-website-error.log
```

### Container Stats
```bash
docker stats velocity-test-website
```

Shows real-time CPU, memory, and network usage.

## Integration with Extraction Pipeline

### From Backend Container

The backend can access the test website via container name:

```python
import requests

# Access test website from backend container
response = requests.get('http://test-website/')
# or
response = requests.get('http://test-website/advanced-features.html')
```

### From Host Machine

```bash
# Test extraction locally
curl http://localhost:8080/ | your-extraction-tool
```

### From Chrome Extension

Configure extension to scrape:
```
http://localhost:8080/index.html
http://localhost:8080/advanced-features.html
```

## Cleanup

### Remove Container and Image
```bash
# Stop and remove container
docker-compose -f docker-compose.test-website.yml down

# Remove image
docker rmi velocity-test-website:latest

# Remove network (if standalone)
docker network rm velocity-test-network
```

### Remove All Related Data
```bash
# Remove everything
docker-compose -f docker-compose.test-website.yml down -v --rmi all

# Prune unused data
docker system prune -a
```

## Summary

- ✅ Lightweight container (~20MB)
- ✅ Fast startup (<2 seconds)
- ✅ Minimal resource usage (64-128MB RAM)
- ✅ Isolated from main application
- ✅ Easy to build and deploy
- ✅ Comprehensive logging
- ✅ Health checks included
- ✅ CORS enabled for testing
- ✅ Security headers configured

---

**Ready to test?**

```bash
docker-compose -f docker-compose.test-website.yml up --build
```

Then visit: http://localhost:8080

---

**Created**: January 2026
**Maintained By**: Test Infrastructure Team
