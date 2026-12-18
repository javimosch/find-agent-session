#!/bin/sh
# Build, install to ~/.local/bin, and add menu + desktop shortcuts.
set -eu
cd "$(dirname "$0")"
./build.sh
mkdir -p "$HOME/.local/bin" "$HOME/.local/share/applications"
install -m 755 find-agent-session "$HOME/.local/bin/find-agent-session"
entry="$HOME/.local/share/applications/find-agent-session.desktop"
icon="$HOME/.local/share/icons/hicolor/scalable/apps/find-agent-session.svg"
mkdir -p "$(dirname "$icon")"
cp docs/icon.svg "$icon"
sed -e "s|@BIN@|$HOME/.local/bin/find-agent-session|" -e "s|@ICON@|$icon|" find-agent-session.desktop.in > "$entry"
desktop=$(xdg-user-dir DESKTOP 2>/dev/null || echo "$HOME/Desktop")
install -m 755 "$entry" "$desktop/find-agent-session.desktop"
# GNOME only launches desktop icons marked as trusted
gio set "$desktop/find-agent-session.desktop" metadata::trusted true 2>/dev/null || true
echo "installed: $desktop/find-agent-session.desktop"
