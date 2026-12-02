#!/bin/sh
# Rebuild and publish: main keeps the source, gh-pages serves dist/ on GitHub Pages.
set -e
cd "$(dirname "$0")"
python3 -I build.py
git add -A
git commit -m "${1:-Ενημέρωση site}" || true
git push origin main
git push origin "$(git subtree split --prefix dist main)":refs/heads/gh-pages --force
