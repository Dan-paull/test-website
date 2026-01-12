#!/bin/sh
# start_web.sh - Startup script for Velocity Digital Solutions Test Website

set -e  # Exit on error

echo "=============================================="
echo "  Velocity Digital Solutions Test Website"
echo "  Starting Web Server..."
echo "=============================================="

# Display environment info
echo ""
echo "Environment Information:"
echo "  - Container: test-website"
echo "  - Web Server: nginx (Alpine)"
echo "  - Port: 80"
echo "  - Root: /usr/share/nginx/html"
echo ""

# Check if files exist
echo "Verifying website files..."
if [ ! -f "/usr/share/nginx/html/index.html" ]; then
    echo "❌ ERROR: index.html not found!"
    exit 1
fi

# Count HTML files
HTML_COUNT=$(ls -1 /usr/share/nginx/html/*.html 2>/dev/null | wc -l || echo "0")
echo "  ✓ Found $HTML_COUNT HTML files"

# Count CSS files
CSS_COUNT=$(ls -1 /usr/share/nginx/html/*.css 2>/dev/null | wc -l || echo "0")
echo "  ✓ Found $CSS_COUNT CSS files"

# Count JS files
JS_COUNT=$(ls -1 /usr/share/nginx/html/*.js 2>/dev/null | wc -l || echo "0")
echo "  ✓ Found $JS_COUNT JS files"

# Count MD files
MD_COUNT=$(ls -1 /usr/share/nginx/html/*.md 2>/dev/null | wc -l || echo "0")
echo "  ✓ Found $MD_COUNT documentation files"

echo ""
echo "File listing:"
ls -lh /usr/share/nginx/html/ | grep -E '\.(html|css|js|md)$' || echo "  (none)"

echo ""
echo "=============================================="
echo "  Starting nginx..."
echo "=============================================="

# Test nginx configuration
echo "Testing nginx configuration..."
nginx -t

if [ $? -eq 0 ]; then
    echo "  ✓ Configuration valid"
else
    echo "  ❌ Configuration invalid!"
    exit 1
fi

echo ""
echo "=============================================="
echo "  ✓ Server starting successfully!"
echo ""
echo "  Access website at:"
echo "    - http://localhost"
echo "    - http://localhost/index.html"
echo "    - http://localhost/advanced-features.html"
echo ""
echo "  Documentation:"
echo "    - http://localhost/README.md"
echo "    - http://localhost/QUICKSTART.md"
echo "    - http://localhost/SCRAPING_CHALLENGE_CHECKLIST.md"
echo ""
echo "  Health check: http://localhost/"
echo "=============================================="
echo ""

# Start nginx in foreground
exec nginx -g 'daemon off;'
