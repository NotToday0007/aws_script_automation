FROM ubuntu:22.04

# Install dependencies
RUN apt-get update && apt-get install -y \
    wget curl git sudo unzip xvfb python3 python3-pip supervisor \
    fluxbox x11vnc net-tools novnc && \
    rm -rf /var/lib/apt/lists/*

# Install Node
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && \
    apt-get install -y nodejs

# Set workdir
WORKDIR /usr/src/app

# Copy runner files
COPY runner/ ./runner
COPY docker/novnc ./novnc
COPY docker/websockify ./websockify
COPY docker/scripts ./scripts

# Install npm packages
RUN cd runner && npm install

# Copy supervisord config
COPY docker/supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# Expose ports
EXPOSE 3000 5901 6080

CMD ["/usr/bin/supervisord", "-n"]
