#!/usr/bin/env bash
# Upload site/ to the Amplify app's main branch (manual deploy).
# Run after `npx cdk deploy`, with credentials for the target account.
set -euo pipefail
cd "$(dirname "$0")"

REGION=us-west-2
STACK=FeelingWheel
BRANCH=main

APP_ID=$(aws cloudformation describe-stacks --region "$REGION" --stack-name "$STACK" \
  --query "Stacks[0].Outputs[?OutputKey=='AppId'].OutputValue" --output text)

ZIP="$(mktemp -d)/site.zip"
(cd site && zip -qr "$ZIP" .)

read -r JOB_ID UPLOAD_URL < <(aws amplify create-deployment --region "$REGION" \
  --app-id "$APP_ID" --branch-name "$BRANCH" \
  --query '[jobId, zipUploadUrl]' --output text)

curl -sSf -X PUT -H "Content-Type: application/zip" --data-binary "@$ZIP" "$UPLOAD_URL" > /dev/null

aws amplify start-deployment --region "$REGION" --app-id "$APP_ID" \
  --branch-name "$BRANCH" --job-id "$JOB_ID" --query 'jobSummary.status' --output text
