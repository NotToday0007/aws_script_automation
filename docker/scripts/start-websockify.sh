#!/bin/bash
# Run websockify to expose VNC over HTTP
python3 /websockify/run --web /novnc 6080 localhost:5900
