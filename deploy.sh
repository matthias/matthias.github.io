#!/bin/sh
# Puts `dist` on the branch gh-pages, as one commit without history. Run `npm run build` first.
set -e
cd "$(dirname "$0")"
export GIT_INDEX_FILE="$(git rev-parse --absolute-git-dir)/pages-index"
rm -f "$GIT_INDEX_FILE"
git --work-tree=dist add -A -f .
commit=$(git commit-tree "$(git write-tree)" -m "Site from $(git rev-parse --short HEAD)")
rm -f "$GIT_INDEX_FILE"
git push --force origin "$commit:refs/heads/gh-pages"
