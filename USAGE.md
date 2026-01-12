# Quick Usage Guide - Test Website Docker Container

## Simple Commands

From the **root directory** of the project:

### Start the Website

```bash
# Start and watch logs (foreground)
./start_test_website.sh

# Start in background (detached)
./start_test_website.sh -d
```

### Stop the Website

```bash
./start_test_website.sh down
```

### View Logs

```bash
./start_test_website.sh logs
```

### Check Status

```bash
./start_test_website.sh ps
```

### Restart Container

```bash
./start_test_website.sh restart
```

### Rebuild Image

```bash
./start_test_website.sh build
```

## Access the Website

Once started, access at:

- **Home**: http://localhost:8080
- **Advanced Features**: http://localhost:8080/advanced-features.html
- **Services**: http://localhost:8080/services.html
- **Contact**: http://localhost:8080/contact.html
- **About**: http://localhost:8080/about.html
- **Blog**: http://localhost:8080/blog.html

## Documentation

- **README**: http://localhost:8080/README.md
- **Quick Start**: http://localhost:8080/QUICKSTART.md
- **Testing Checklist**: http://localhost:8080/SCRAPING_CHALLENGE_CHECKLIST.md

## Common Workflows

### Quick Test

```bash
# Start container
./start_test_website.sh -d

# Test with curl
curl http://localhost:8080/

# Stop when done
./start_test_website.sh down
```

### Development Workflow

```bash
# Start and watch logs
./start_test_website.sh

# Make changes to test-website/*.html files
# Rebuild and restart
# Ctrl+C to stop
./start_test_website.sh build
./start_test_website.sh
```

### Background Running

```bash
# Start in background
./start_test_website.sh -d

# Check it's running
./start_test_website.sh ps

# View logs if needed
./start_test_website.sh logs

# Stop when done
./start_test_website.sh down
```

## Troubleshooting

### Container won't start

```bash
# Check Docker is running
docker info

# Check logs
./start_test_website.sh logs

# Rebuild image
./start_test_website.sh build
```

### Port already in use

Edit `docker-compose.test-website.yml` and change:
```yaml
ports:
  - "9000:80"  # Use port 9000 instead
```

### Can't access website

```bash
# Check container status
./start_test_website.sh ps

# Should show "Up X seconds (healthy)"
docker ps | grep velocity-test-website

# Test from inside container
docker exec velocity-test-website wget -O- http://localhost/
```

## Integration with Extraction Pipeline

### From Backend Container

If running in the same Docker network:

```python
import requests
response = requests.get('http://test-website/')
```

### From Host Machine

```bash
curl http://localhost:8080/ | your-extraction-tool
```

### From Chrome Extension

Point your extension at:
```
http://localhost:8080/advanced-features.html
```

## Script Options

```bash
./start_test_website.sh --help
```

Shows:
- Available commands
- Usage examples
- Access information

---

**That's it!** Just run `./start_test_website.sh` to start testing.
