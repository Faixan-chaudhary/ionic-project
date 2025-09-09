#!/bin/bash

echo "Re-signing Eventic Scanner APK..."

# Create a debug keystore if it doesn't exist
if [ ! -f "debug.keystore" ]; then
    echo "Creating debug keystore..."
    keytool -genkey -v -keystore debug.keystore -storepass android -alias androiddebugkey -keypass android -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Android Debug,O=Android,C=US"
fi

# Remove any existing signed APK
rm -f eventic-scanner-proper-signed.apk

# Extract the APK
echo "Extracting APK..."
mkdir -p temp_apk
cd temp_apk
unzip -q ../eventic-scanner-proper-working.apk

# Remove existing signature files
rm -rf META-INF

# Re-create the APK
echo "Re-creating APK..."
zip -r ../temp_unsigned.apk . -q
cd ..

# Sign the APK
echo "Signing APK..."
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore debug.keystore -storepass android -keypass android temp_unsigned.apk androiddebugkey

# Align the APK (if zipalign is available)
if command -v zipalign &> /dev/null; then
    echo "Aligning APK..."
    zipalign -v 4 temp_unsigned.apk eventic-scanner-proper-signed.apk
else
    echo "zipalign not available, using unsigned APK..."
    cp temp_unsigned.apk eventic-scanner-proper-signed.apk
fi

# Clean up
rm -rf temp_apk temp_unsigned.apk

# Check if APK was created
if [ -f "eventic-scanner-proper-signed.apk" ]; then
    echo "APK re-signed successfully!"
    echo "APK Information:"
    ls -lh "eventic-scanner-proper-signed.apk"
    
    # Verify APK structure
    echo "APK Contents:"
    unzip -l "eventic-scanner-proper-signed.apk" | head -20
else
    echo "APK re-signing failed!"
    exit 1
fi

echo "Re-signing process completed!"
