#!/usr/bin/env bash
# Writes the change request for the site agent into .issue/.
#   .issue/request.md    the issue title, the issue text, and comments from approved users only
#   .issue/attachment-N  each image or file attached to that text
# Needs: GH_TOKEN, REPO (owner/name), ISSUE_NUMBER, ALLOWED_USERS (JSON list of GitHub logins).
set -euo pipefail

mkdir -p .issue

# Comments from other people are left out. The repository is public, so any person can comment.
{
  gh api "repos/$REPO/issues/$ISSUE_NUMBER" \
    | jq -r '"# " + .title + "\n\n" + (.body // "")'
  gh api --paginate "repos/$REPO/issues/$ISSUE_NUMBER/comments" \
    | jq -r --argjson allowed "$ALLOWED_USERS" \
      '.[] | select(.user.login as $login | $allowed | index($login)) | "\n\n## Later comment\n\n" + (.body // "")'
} > .issue/request.md

# Download only files that were uploaded to GitHub.
count=0
{ grep -oE 'https://github\.com/user-attachments/(assets|files)/[A-Za-z0-9./_-]+' .issue/request.md || true; } | sort -u | while read -r url; do
  count=$((count + 1))
  file=".issue/attachment-$count"
  curl --fail --silent --show-error --location --max-filesize 20000000 --output "$file" "$url"
  case "$(file --brief --mime-type "$file")" in
    image/png) mv "$file" "$file.png" && file="$file.png" ;;
    image/jpeg) mv "$file" "$file.jpg" && file="$file.jpg" ;;
    image/webp) mv "$file" "$file.webp" && file="$file.webp" ;;
    image/gif) mv "$file" "$file.gif" && file="$file.gif" ;;
  esac
  printf '\n- %s is saved as %s\n' "$url" "$file" >> .issue/attachments.md
done

if [ -f .issue/attachments.md ]; then
  { printf '\n\n## Attached files\n'; cat .issue/attachments.md; } >> .issue/request.md
  rm .issue/attachments.md
fi
