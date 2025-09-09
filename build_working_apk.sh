#!/bin/bash

# Build Working APK Script
echo "Building Eventic Scanner Working APK..."

# Navigate to the proper APK build directory
cd "proper_apk_build"

# Clean previous builds
echo "Cleaning previous builds..."
./gradlew clean

# Build debug APK
echo "Building debug APK..."
./gradlew assembleDebug

# Check if build was successful
if [ -f "app/build/outputs/apk/debug/app-debug.apk" ]; then
    echo "APK built successfully!"
    
    # Copy to root directory with a descriptive name
    cp "app/build/outputs/apk/debug/app-debug.apk" "../eventic-scanner-working-fixed.apk"
    echo "APK copied to: eventic-scanner-working-fixed.apk"
    
    # Show APK info
    echo "APK Information:"
    ls -lh "../eventic-scanner-working-fixed.apk"
else
    echo "Build failed! Check the error messages above."
    exit 1
fi

echo "Build process completed!"

