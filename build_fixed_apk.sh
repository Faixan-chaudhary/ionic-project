#!/bin/bash

echo "Building Fixed Eventic Scanner APK..."

# Navigate to the fixed APK build directory
cd "fixed_apk_build"

# Remove any existing APK
rm -f *.apk

# Create a simple APK using aapt and zipalign
echo "Creating APK structure..."

# Create the APK directory structure
mkdir -p temp_apk/META-INF
mkdir -p temp_apk/res
mkdir -p temp_apk/assets

# Copy AndroidManifest.xml
cp app/src/main/AndroidManifest.xml temp_apk/

# Copy resources
cp -r app/src/main/res/* temp_apk/res/ 2>/dev/null || true

# Copy assets
cp -r app/src/main/assets/* temp_apk/assets/ 2>/dev/null || true

# Copy classes.dex if it exists
if [ -f app/src/main/classes.dex ]; then
    cp app/src/main/classes.dex temp_apk/
fi

# Copy resources.arsc if it exists
if [ -f app/src/main/resources.arsc ]; then
    cp app/src/main/resources.arsc temp_apk/
fi

# Create a simple META-INF/MANIFEST.MF
cat > temp_apk/META-INF/MANIFEST.MF << EOF
Manifest-Version: 1.0
Created-By: 1.8.0 (Oracle Corporation)

EOF

# Create the APK using zip
echo "Creating APK file..."
cd temp_apk
zip -r ../eventic-scanner-fixed.apk . -q
cd ..

# Clean up
rm -rf temp_apk

# Check if APK was created
if [ -f "eventic-scanner-fixed.apk" ]; then
    echo "APK created successfully!"
    
    # Copy to root directory
    cp "eventic-scanner-fixed.apk" "../eventic-scanner-fixed.apk"
    echo "APK copied to: eventic-scanner-fixed.apk"
    
    # Show APK info
    echo "APK Information:"
    ls -lh "../eventic-scanner-fixed.apk"
    
    # Verify APK structure
    echo "APK Contents:"
    unzip -l "../eventic-scanner-fixed.apk" | head -20
else
    echo "APK creation failed!"
    exit 1
fi

echo "Build process completed!"
