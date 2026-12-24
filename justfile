# Show available commands
default:
    @just --list

# Start the draft preview in the background or show the existing server
start:
    @mise exec node@24 -- npm run --silent dev -- --background

# Stop this project's Astro dev server
stop:
    @mise exec node@24 -- npm run --silent dev -- stop

# Show the preview URL, process ID and uptime
status:
    @mise exec node@24 -- npm run --silent dev -- status

# Restart the preview after configuration changes
restart: stop start

# Show recent background server output
logs:
    @mise exec node@24 -- npm run --silent dev -- logs

# Install Node 24 and the locked site dependencies
setup:
    @mise where node@24 >/dev/null 2>&1 || mise install node@24
    @mise exec node@24 -- npm ci

# Copy the vault to a new private directory outside this checkout
backup destination:
    @python3 scripts/vault.py backup {{quote(destination)}}

# Recover missing files from a trusted backup without overwriting files
restore source:
    @python3 scripts/vault.py restore {{quote(source)}}

# Provision a fresh vault, or check an existing one without changing it
obsidian:
    @python3 scripts/obsidian.py install

# Compare local preferences and plugin files with the publishing profile
obsidian-check:
    @python3 scripts/obsidian.py check

# Set up both site dependencies and a new Obsidian profile
bootstrap: setup obsidian
