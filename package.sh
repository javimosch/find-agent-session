#!/bin/sh
# Build the release assets into dist/.
set -eu
cd "$(dirname "$0")"
./build.sh
rm -rf dist && mkdir -p dist/find-agent-session
cp find-agent-session docs/icon.svg find-agent-session.desktop.in LICENSE dist/find-agent-session/
strip dist/find-agent-session/find-agent-session
tar -C dist -czf dist/find-agent-session-linux-x86_64.tar.gz find-agent-session
cp get.sh dist/
(cd dist && sha256sum find-agent-session-linux-x86_64.tar.gz get.sh > SHA256SUMS)
rm -rf dist/find-agent-session
ls -l dist
