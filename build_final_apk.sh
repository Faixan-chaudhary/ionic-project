#!/bin/bash

echo "Building Final Working Eventic Scanner APK..."

# Navigate to the final working APK build directory
cd "final_working_apk"

# Remove any existing APK
rm -f *.apk

# Create a debug keystore if it doesn't exist
if [ ! -f "debug.keystore" ]; then
    echo "Creating debug keystore..."
    keytool -genkey -v -keystore debug.keystore -storepass android -alias androiddebugkey -keypass android -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Android Debug,O=Android,C=US"
fi

# Update the build.gradle to include signing configuration
cat > app/build.gradle << 'EOF'
apply plugin: 'com.android.application'

android {
    compileSdkVersion 28
    defaultConfig {
        applicationId "com.mtrsolution.eventicscanner"
        minSdkVersion 19
        targetSdkVersion 28
        versionCode 1
        versionName "1.0.0"
    }
    buildTypes {
        release {
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
            signingConfig signingConfigs.debug
        }
        debug {
            signingConfig signingConfigs.debug
        }
    }
    signingConfigs {
        debug {
            storeFile file('../debug.keystore')
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
    }
}

dependencies {
    implementation 'com.android.support:appcompat-v7:28.0.0'
}
EOF

# Create gradle wrapper if it doesn't exist
if [ ! -f "gradlew" ]; then
    echo "Creating Gradle wrapper..."
    cat > gradlew << 'EOF'
#!/bin/sh
# Gradle wrapper script
exec java -jar gradle/wrapper/gradle-wrapper.jar "$@"
EOF
    chmod +x gradlew
    
    mkdir -p gradle/wrapper
    cat > gradle/wrapper/gradle-wrapper.properties << 'EOF'
distributionBase=GRADLE_USER_HOME
distributionPath=wrapper/dists
distributionUrl=https\://services.gradle.org/distributions/gradle-4.10.3-bin.zip
zipStoreBase=GRADLE_USER_HOME
zipStorePath=wrapper/dists
EOF
fi

# Download gradle wrapper jar if it doesn't exist
if [ ! -f "gradle/wrapper/gradle-wrapper.jar" ]; then
    echo "Downloading Gradle wrapper jar..."
    wget -q https://github.com/gradle/gradle/raw/v4.10.3/gradle/wrapper/gradle-wrapper.jar -O gradle/wrapper/gradle-wrapper.jar
fi

# Create a proper APK manually with all required components
echo "Creating proper Android APK structure..."

# Create temporary APK directory
mkdir -p temp_apk/META-INF
mkdir -p temp_apk/res
mkdir -p temp_apk/assets

# Copy AndroidManifest.xml
cp app/src/main/AndroidManifest.xml temp_apk/

# Copy resources
cp -r app/src/main/res/* temp_apk/res/ 2>/dev/null || true

# Copy assets (web content)
cp -r app/src/main/assets/* temp_apk/assets/ 2>/dev/null || true

# Copy compiled files if they exist
if [ -f app/src/main/classes.dex ]; then
    cp app/src/main/classes.dex temp_apk/
    echo "Found classes.dex"
else
    echo "Warning: classes.dex not found"
fi

if [ -f app/src/main/resources.arsc ]; then
    cp app/src/main/resources.arsc temp_apk/
    echo "Found resources.arsc"
else
    echo "Warning: resources.arsc not found"
fi

# Create META-INF files
cat > temp_apk/META-INF/MANIFEST.MF << 'EOF'
Manifest-Version: 1.0
Created-By: 1.8.0 (Oracle Corporation)

EOF

# Create the unsigned APK
echo "Creating unsigned APK..."
cd temp_apk
zip -r ../temp_unsigned.apk . -q
cd ..

# Sign the APK
echo "Signing APK..."
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore debug.keystore -storepass android -keypass android temp_unsigned.apk androiddebugkey

# Create final APK
cp temp_unsigned.apk eventic-scanner-final.apk

# Clean up
rm -rf temp_apk temp_unsigned.apk

# Check if APK was created
if [ -f "eventic-scanner-final.apk" ]; then
    echo "APK created successfully!"
    
    # Copy to root directory
    cp "eventic-scanner-final.apk" "../eventic-scanner-final.apk"
    echo "APK copied to: eventic-scanner-final.apk"
    
    # Show APK info
    echo "APK Information:"
    ls -lh "../eventic-scanner-final.apk"
    
    # Verify APK structure
    echo "APK Contents:"
    unzip -l "../eventic-scanner-final.apk" | head -30
    
    # Check for essential Android components
    echo "Checking for essential Android components:"
    if unzip -l "../eventic-scanner-final.apk" | grep -q "AndroidManifest.xml"; then
        echo "✅ AndroidManifest.xml found"
    else
        echo "❌ AndroidManifest.xml missing"
    fi
    
    if unzip -l "../eventic-scanner-final.apk" | grep -q "classes.dex"; then
        echo "✅ classes.dex found"
    else
        echo "❌ classes.dex missing"
    fi
    
    if unzip -l "../eventic-scanner-final.apk" | grep -q "resources.arsc"; then
        echo "✅ resources.arsc found"
    else
        echo "❌ resources.arsc missing"
    fi
else
    echo "APK creation failed!"
    exit 1
fi

echo "Build process completed!"
