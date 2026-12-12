#!/usr/bin/env bash
# Read-only Hostinger VPS preflight. Does not change services or print environment secrets.
set -u
section(){ printf '\n===== %s =====\n' "$1"; }
section "Host"
date -Is 2>/dev/null || date
hostname
uname -a
if [ -r /etc/os-release ]; then . /etc/os-release; printf '%s %s\n' "$PRETTY_NAME" "$VERSION_ID"; fi

section "CPU and memory"
if command -v nproc >/dev/null 2>&1; then printf 'CPU cores: '; nproc; fi
if command -v free >/dev/null 2>&1; then free -h; fi

section "Disk"
df -h / 2>/dev/null
[ ! -d /opt ] || df -h /opt 2>/dev/null

section "Docker"
if command -v docker >/dev/null 2>&1; then
  docker --version
  docker compose version 2>/dev/null || true
  printf '\nRunning containers (names/images/ports only; no env):\n'
  docker ps --format 'table {{.Names}}\t{{.Image}}\t{{.Ports}}' 2>/dev/null || echo "Docker daemon not accessible to this user."
  printf '\nDocker disk use:\n'
  docker system df 2>/dev/null || true
else
  echo "Docker is not installed."
fi

section "Listening TCP ports"
if command -v ss >/dev/null 2>&1; then ss -lnt 2>/dev/null || true; else echo "ss not installed."; fi

section "Web server"
if command -v nginx >/dev/null 2>&1; then
  nginx -v 2>&1
  nginx -t 2>&1 || echo "Nginx config test needs elevated permissions or has errors."
  if [ -d /etc/nginx/sites-enabled ]; then
    echo "Enabled Nginx site filenames:"
    find /etc/nginx/sites-enabled -maxdepth 1 -type l -printf '%f\n' 2>/dev/null | sort
  fi
elif command -v apache2 >/dev/null 2>&1; then
  apache2 -v 2>&1 | head -n 2
else
  echo "No Nginx or Apache binary found."
fi

section "Existing THEORY path (presence only)"
if [ -d /opt/theory ]; then echo "/opt/theory exists; contents and secrets intentionally not displayed."; else echo "/opt/theory not found."; fi

section "End"
echo "Read-only preflight complete. Review output before sharing; it may include hostnames, ports and site filenames."
