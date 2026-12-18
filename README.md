<p align="center"><img src="docs/icon.svg" width="112" alt="find-agent-session icon"></p>

# find-agent-session

A small Linux desktop app: search your Claude Code and Devin CLI sessions,
newest first, and copy the command that resumes one.

**[Website](https://javimosch.github.io/find-agent-session/)** ·
early software, daily use tried on one machine (Ubuntu 22.04,
GNOME on X11); the release also installed and rendered on a clean Ubuntu 24.04.

![Searching for "webhook" (demo data)](docs/search.png)

## Install

Linux x86_64 with glibc 2.34+ and WebKitGTK 4.1 (Ubuntu 22.04 or newer).

    sudo apt install ripgrep libwebkit2gtk-4.1-0 libgtk-3-0 libsqlite3-0
    curl -fsSL https://github.com/javimosch/find-agent-session/releases/latest/download/get.sh | sh

The script needs no sudo. It checks the archive against `SHA256SUMS`, installs
`~/.local/bin/find-agent-session`, and adds a menu entry and a desktop icon.

**For agents:** the two commands above are the whole install. Exit codes of
`get.sh`: 0 installed, 2 unsupported platform, 3 checksum mismatch, 4 missing
packages (named on stderr). Check it without opening a window:
`~/.local/bin/find-agent-session --version`.

**Uninstall:** delete `~/.local/bin/find-agent-session`,
`~/.local/share/applications/find-agent-session.desktop`,
`~/.local/share/icons/hicolor/scalable/apps/find-agent-session.svg`, the desktop
icon and `~/.cache/find-agent-session`.

### From source

Needs [`machin`](https://github.com/javimosch/machin) (built with 0.153.0),
[`zig`](https://ziglang.org), `rg`, `libwebkit2gtk-4.1-dev`, `libsqlite3-dev`
and `libssl-dev`, then `./install.sh`.

## Use

- Type words or regexes (case-insensitive): all must match, in any order; "quotes" keep a phrase. An empty box lists recent sessions.
- Filter on All, Claude or Devin.
- **Copy** gives you `cd <folder> && claude --resume <id>` or `devin -r <id>`.
- `find-agent-session "some words"` opens with the search filled in. Words match
  separately, in any order; quote a phrase to keep it together.
- `find-agent-session search <words> [--source claude|devin]` prints the matches as
  JSON and opens no window (run `find-agent-session index` first to refresh).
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
