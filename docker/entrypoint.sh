#!/bin/bash
echo "🚀 Starting all services..."

# Start supervisord
/usr/bin/supervisord -c /etc/supervisor/conf.d/supervisord.conf -n
