#!/bin/bash
set -e
cd "$(dirname "$0")"

echo "========================================================="
echo "  Kurd Bid — Direct Standalone Kurd-Bid.ipa Builder      "
echo "========================================================="

if [ ! -d "node_modules/@capacitor/ios" ]; then
  if command -v npm >/dev/null 2>&1; then
    npm install
  else
    echo "ERROR: Node.js/npm is required. Install from https://nodejs.org"
    exit 1
  fi
fi

cd ios/App
if command -v pod >/dev/null 2>&1; then
  pod install
else
  echo "ERROR: CocoaPods is required. Run: brew install cocoapods"
  exit 1
fi

echo "Compiling ARM64 iOS binary..."
xcodebuild clean build \
  -workspace App.xcworkspace \
  -scheme App \
  -configuration Release \
  -sdk iphoneos \
  -destination 'generic/platform=iOS' \
  -derivedDataPath build \
  ENABLE_USER_SCRIPT_SANDBOXING=NO \
  CODE_SIGN_IDENTITY="" \
  CODE_SIGNING_REQUIRED=NO \
  CODE_SIGNING_ALLOWED=NO \
  AD_HOC_CODE_SIGNING_ALLOWED=YES

rm -rf Payload
mkdir -p Payload
cp -R build/Build/Products/Release-iphoneos/App.app Payload/
OUT_IPA="$HOME/Desktop/Kurd-Bid.ipa"
rm -f "$OUT_IPA"
zip -qry "$OUT_IPA" Payload
rm -rf Payload

echo "SUCCESS! Standalone IPA saved to: $OUT_IPA"
