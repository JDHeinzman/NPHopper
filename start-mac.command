#!/bin/sh
# Shows NPHopper in the browser on this computer, using whichever of these is already here: Node.js, Python, Ruby or PHP.
cd "$(dirname "$0")" || exit 1
port="${PORT:-8064}"; url="http://localhost:$port/"
has() { command -v "$1" >/dev/null 2>&1; }
show() { [ -n "$NO_BROWSER" ] && return; if has open; then open "$url"; elif has xdg-open; then xdg-open "$url" >/dev/null 2>&1; fi; }
finish() { echo; echo "  $1"; echo; [ -t 0 ] && { printf '  Press Return to close. '; read -r _; }; exit "$2"; }
[ -f app.js ] || finish "Please unzip the whole NPHopper folder first, then open this file from inside it." 1
if has curl; then
  case "$(curl -s -m 3 "${url}manifest.webmanifest")" in *NPHopper*) echo "NPHopper is already running at $url"; show; exit 0 ;; esac
  curl -s -m 3 -o /dev/null "$url" && finish "Another program on this computer is using $url, so NPHopper could not start. Close that program and try again." 1
fi
# On a Mac without Apple's developer tools, python3 is only a stand-in that offers to install them
python_ready() { has python3 && { [ "$(uname)" != Darwin ] || [ "$(command -v python3)" != /usr/bin/python3 ] || xcode-select -p >/dev/null 2>&1; } && python3 -c 'import http.server' 2>/dev/null; }
if has node; then set -- env PORT="$port" node tools/serve.js
elif python_ready; then set -- python3 -m http.server "$port" --bind 127.0.0.1
elif has ruby && ruby -e 'require "webrick"' 2>/dev/null; then set -- ruby -run -e httpd . -p "$port" -b 127.0.0.1
elif has php; then set -- php -S "127.0.0.1:$port"
else finish "This computer needs one free helper first. Install Node.js from https://nodejs.org, then open this file again." 1
fi
echo; echo "  NPHopper will open at $url"; echo "  Leave this window open while you use it. Close it to stop."; echo
(sleep 1.5; show) &
exec "$@"
