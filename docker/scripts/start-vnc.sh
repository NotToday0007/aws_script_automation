#!/bin/bash
# Start virtual display
Xvfb :99 -screen 0 1280x720x24 &
export DISPLAY=:99

# Start window manager
fluxbox &

# Start VNC server
x11vnc -display :99 -nopw -forever -shared
