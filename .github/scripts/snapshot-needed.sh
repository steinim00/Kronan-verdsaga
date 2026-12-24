#!/usr/bin/env bash
# Skrifar "true" ef enn vantar verðmynd dagsins, annars "false".
#
# GitHub seinkar tímasettum keyrslum oft um marga klukkutíma. Þess vegna eru
# nokkrar tilraunir á dag (daily.yml) auk klukkutíma-keyrslunnar (hourly.yml),
# og þetta próf sér til þess að aðeins ein þeirra sæki verðin.
#
# Verðmynd sem var tekin fyrir kl. 06:00 (keyrsla gærdagsins sem dróst fram
# yfir miðnætti) telst bráðabirgða: hún er endurnýjuð eftir kl. 06:00.
set -euo pipefail

now="${NOW:-$(date -u +%FT%TZ)}" # Ísland er á UTC allt árið
today="${now%%T*}"
file="data/snapshots/$today.json"

if [ ! -f "$file" ]; then echo true; exit 0; fi
if [[ "$now" < "${today}T06:00:00Z" ]]; then echo false; exit 0; fi

# Hvenær var hún vistuð? Ef svarið fæst ekki er verðmyndin látin duga.
saved="${SAVED-$(gh api "repos/$GITHUB_REPOSITORY/commits?path=$file&per_page=1" --jq '.[0].commit.committer.date' || true)}"
if [[ -n "$saved" && "$saved" < "${today}T06:00:00Z" ]]; then echo true; else echo false; fi
