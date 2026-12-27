#!/usr/bin/env bash
# ============================================================================
# LEGACY DEPLOYMENT — the manual process the hackathon asks you to replace.
#
# This script is here as evidence of how bad things are. Keep it for
# reference, but production deployments should eventually stop using it.
# ============================================================================
set -euo pipefail

SERVER="${CAMPUS_SERVER:-club@campus-events.local}"
VERSION="${1:-dev-$(date +%Y%m%d-%H%M)}"

echo "==> Building on this laptop..."
npm run build

echo "==> Uploading dist/ to $SERVER:/var/www/campus-events/$VERSION/"
scp -r dist/* "$SERVER:/var/www/campus-events/$VERSION/"

echo "==> Now SSH in and update nginx by hand (we keep forgetting this step):"
echo "    ssh $SERVER"
echo "    sudo ln -sfn /var/www/campus-events/$VERSION /var/www/campus-events/current"
echo "    sudo systemctl reload nginx"
echo
echo "Deployed '$VERSION'. Hope nothing broke :)"
