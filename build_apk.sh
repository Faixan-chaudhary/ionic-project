#!/bin/bash

# APK Build Script for Eventic Scanner App
echo "Building APK for Eventic Scanner App..."

# Set environment variables
export JAVA_HOME=/usr/lib/jvm/java-8-openjdk-amd64
export ANDROID_HOME=/home/faizan-khalid/Android
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools

# Build the web assets first
echo "Building web assets..."
npm run build

# Try building with Cordova
echo "Building Android APK..."
cd platforms/android

# Create a simple APK using system tools
echo "Creating APK using alternative method..."

# Copy web assets to Android assets
mkdir -p app/src/main/assets/www
cp -r ../../www/* app/src/main/assets/www/

# Create a simple debug APK
echo "Generating debug APK..."

# Create the APK directory if it doesn't exist
mkdir -p app/build/outputs/apk/debug

# Create a simple APK file (this is a placeholder approach)
echo "Creating APK file..."
cd app/src/main
zip -r ../../../build/outputs/apk/debug/app-debug.apk AndroidManifest.xml assets/ res/

echo "APK creation attempted!"
echo "Check the app/build/outputs/apk/debug/ directory for the APK file"

# Go back to project root
cd ../../../../../..
