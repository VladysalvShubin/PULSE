#!/bin/bash

set -e

cd "$(dirname "$0")/.."

mkdir -p ios/build/env

BUILD_DIR="$PWD/ios/build/env" ruby \
  node_modules/react-native-config/ios/ReactNativeConfig/BuildDotenvConfig.rb \
  "$PWD" \
  "$PWD/node_modules/react-native-config/ios/ReactNativeConfig"

echo "PULSE environment configuration generated."