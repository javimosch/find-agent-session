<p align="center"><img src="docs/icon.svg" width="112" alt="find-agent-session icon"></p>

# find-agent-session

A small Linux desktop app: regex-search your Claude Code and Devin CLI sessions,
newest first, and copy the command that resumes one.

**[Website](https://javimosch.github.io/find-agent-session/)** ·
early software, tried on one machine (Ubuntu 22.04, GNOME on X11).

![Searching for "webhook" (demo data)](docs/search.png)

## Install

Needs [`machin`](https://github.com/javimosch/machin) (built with 0.153.0),
[`zig`](https://ziglang.org) for the wasm UI, `rg`, and the development packages
for WebKitGTK 4.1, SQLite and OpenSSL:

    sudo apt install ripgrep libwebkit2gtk-4.1-dev libsqlite3-dev libssl-dev
    git clone https://github.com/javimosch/find-agent-session
    cd find-agent-session && ./install.sh

This installs `~/.local/bin/find-agent-session`, a menu entry and a desktop icon.

## Use

- Type a regex (case-insensitive). An empty box lists recent sessions.
- Filter on All, Claude or Devin.
- **Copy** gives you `cd <folder> && claude --resume <id>` or `devin -r <id>`.
- `find-agent-session "some regex"` opens with the search filled in.
- Ctrl+Q or Ctrl+W closes the window.

## Limits

- Search covers what you typed and what the assistant answered, **not** command
  output or file contents.
- Only the 100 newest matches are shown.
- New messages are picked up at launch or with **Refresh**.
- It reads the tools' local files, whose format is not a public contract: an
  update to Claude Code or Devin CLI can break indexing.

## How it works, and your data

One [machin](https://github.com/javimosch/machin) binary: a GTK/WebKit window, a
server bound to `127.0.0.1` with a per-launch token, and a UI compiled to wasm.
The app sends nothing off your machine.

It keeps a plain-text copy of your conversations in
`~/.cache/find-agent-session` (owner-only). **Sessions can contain secrets.**
Delete that folder at any time; it is rebuilt at the next launch. The first
build took about 2 minutes for 23 GB of session data and left a 288 MB cache.

Not affiliated with Anthropic or Cognition. MIT license.
