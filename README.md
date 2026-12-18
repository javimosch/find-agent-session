# find-agent-session

A small Linux desktop app: regex-search your Claude Code and Devin CLI sessions,
newest first, and copy the command that resumes one.

    ./install.sh      # build, install, add the desktop shortcut

Needs `machin`, `zig` (wasm UI), `rg`, `libwebkit2gtk-4.1-dev`.

- One binary: a GTK/WebKit window, a localhost server, and a wasm UI.
- Search covers what you typed and what the assistant answered, not tool output.
- The text cache is in `~/.cache/find-agent-session` (owner-only; safe to delete,
  it is rebuilt on the next launch, which takes about 2 minutes on ~23 GB of
  sessions).
- `find-agent-session "some regex"` opens with the search filled in.
- Ctrl+Q or Ctrl+W closes the window.
