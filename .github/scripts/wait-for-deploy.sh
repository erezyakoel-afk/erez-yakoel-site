#!/usr/bin/env bash
# Waits until Cloudflare has deployed commit $SHA of $REPO, and writes ready=true or ready=false.
# Cloudflare reports each build as a check on the exact commit. Needs gh, with GH_TOKEN in CI.
set -euo pipefail

check="Workers Builds: erez-yakoel-site"
output="${GITHUB_OUTPUT:-/dev/stdout}"
deadline=$((SECONDS + ${MAX_WAIT:-1200}))

while true; do
  # A failed request counts as "not known yet", so a short network problem doesn't end the wait.
  head=$(gh api "repos/$REPO/commits/main" --jq .sha) || head=""
  if [[ -n "$head" && "$head" != "$SHA" ]]; then
    echo "A newer commit is on main; its own run checks the site."
    echo "ready=false" >>"$output"
    exit 0
  fi

  result=$(gh api --method GET "repos/$REPO/commits/$SHA/check-runs" -f check_name="$check" \
    --jq '[.check_runs[] | select(.app.slug == "cloudflare-workers-and-pages")][0].conclusion // ""') || result=""
  case "$result" in
    success)
      echo "Cloudflare deployed $SHA."
      # The new version takes a moment to reach all of Cloudflare's locations.
      sleep "${SETTLE:-30}"
      echo "ready=true" >>"$output"
      exit 0
      ;;
    "") ;;
    *)
      echo "::error::Cloudflare's build of $SHA ended with: $result"
      exit 1
      ;;
  esac

  if ((SECONDS >= deadline)); then
    echo "::error::Cloudflare didn't report a finished build of $SHA in time."
    exit 1
  fi
  sleep 10
done
