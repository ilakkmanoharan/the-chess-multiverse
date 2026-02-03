#!/usr/bin/env bash
# Run seed and deploy from repo root. Requires:
# - serviceAccountKey.json in repo root (download from Firebase Console → Service accounts → Generate new private key)
# - firebase CLI installed and logged in: npm i -g firebase-tools && firebase login

set -e
cd "$(dirname "$0")/.."

KEY_FILE="${GOOGLE_APPLICATION_CREDENTIALS:-./serviceAccountKey.json}"

echo "=== 1. Seed Firestore ==="
if [[ ! -f "$KEY_FILE" ]]; then
  echo "Service account key not found at: $KEY_FILE"
  echo "Download from: https://console.firebase.google.com/project/the-chess-multiverse/settings/serviceaccounts/adminsdk"
  echo "Save as serviceAccountKey.json in repo root, then run this script again."
  exit 1
fi
GOOGLE_APPLICATION_CREDENTIALS="$KEY_FILE" npm run seed:firestore
echo ""

echo "=== 2. Deploy Firestore & Storage rules ==="
firebase use the-chess-multiverse
firebase deploy --only firestore:rules
firebase deploy --only storage
echo ""
echo "Done."
