#!/usr/bin/env bash
# The quick round, a first small version. Leg 1 grows it into the full round (docs/RELAY.md).
set -u
cd "$(dirname "$0")/.."
fail=0
say() { echo "FAIL  $1"; fail=1; }
ok() { echo "PASS  $1"; }
[ -f public/index.html ] && ok "The front page is there." || say "public/index.html is missing."
grep -q 'content="BUILD_ID"' public/index.html && ok "The page carries the build stamp." || say "public/index.html has lost its build stamp."
if grep -rIl $'\xe2\x80\x94' public docs tools .github ./*.md >/dev/null 2>&1; then say "An em dash was found: $(grep -rIl $'\xe2\x80\x94' public docs tools .github ./*.md | tr '\n' ' ')"; else ok "No em dashes."; fi
if grep -rEqi '(buy|purchase) credits|checkout|stripe|paypal' public; then say "Something in public/ looks like selling credits. Credits are never sold."; else ok "Nothing sells credits."; fi
if find . -path ./.git -prune -o \( -name '*.sqlite' -o -name '*.sqlite3' -o -name '*.db' \) -print | grep -q .; then say "A database file is in the repo."; else ok "No database file in the repo."; fi
if command -v php >/dev/null; then for f in $(find public -name '*.php'); do php -l "$f" >/dev/null || say "$f does not pass php -l."; done; fi
[ "$fail" -eq 0 ] && echo "The quick round passed." || { echo "The quick round FAILED."; exit 1; }
