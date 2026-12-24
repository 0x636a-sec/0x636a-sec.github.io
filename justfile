# Show available commands
default:
    @just --list

# Start the draft preview in the background or show the existing server
start:
    @mise exec -- npm run --silent dev -- --background

# Stop this project's Astro dev server
stop:
    @mise exec -- npm run --silent dev -- stop

# Show the preview URL, process ID and uptime
status:
    @mise exec -- npm run --silent dev -- status

# Restart the preview after configuration changes
restart: stop start

# Show recent background server output
logs:
    @mise exec -- npm run --silent dev -- logs
