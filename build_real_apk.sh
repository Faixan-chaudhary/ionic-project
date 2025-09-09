#!/bin/bash

echo "Building Real Android APK using Android SDK tools..."

# Set Android SDK paths
export ANDROID_SDK_ROOT=/home/faizan-khalid/Android/Sdk
export ANDROID_HOME=/home/faizan-khalid/Android/Sdk
export PATH=$PATH:$ANDROID_SDK_ROOT/build-tools/36.0.0:$ANDROID_SDK_ROOT/platform-tools

# Create a clean build directory
rm -rf real_apk_build
mkdir -p real_apk_build/app/src/main/{java/com/mtrsolution/eventicscanner,res/{layout,values,mipmap-hdpi,mipmap-mdpi,mipmap-xhdpi,mipmap-xxhdpi,mipmap-xxxhdpi,drawable},assets/www}

# Copy web assets
cp -r www/* real_apk_build/app/src/main/assets/www/ 2>/dev/null || true

# Copy icons
cp resources/android/icon/drawable-hdpi-icon.png real_apk_build/app/src/main/res/mipmap-hdpi/ic_launcher.png 2>/dev/null || true
cp resources/android/icon/drawable-mdpi-icon.png real_apk_build/app/src/main/res/mipmap-mdpi/ic_launcher.png 2>/dev/null || true
cp resources/android/icon/drawable-xhdpi-icon.png real_apk_build/app/src/main/res/mipmap-xhdpi/ic_launcher.png 2>/dev/null || true
cp resources/android/icon/drawable-xxhdpi-icon.png real_apk_build/app/src/main/res/mipmap-xxhdpi/ic_launcher.png 2>/dev/null || true
cp resources/android/icon/drawable-xxxhdpi-icon.png real_apk_build/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png 2>/dev/null || true

# Create AndroidManifest.xml
cat > real_apk_build/app/src/main/AndroidManifest.xml << 'EOF'
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.mtrsolution.eventicscanner"
    android:versionCode="1"
    android:versionName="1.0.0">

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    <uses-permission android:name="android.permission.ACCESS_WIFI_STATE" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="Eventic Scanner"
        android:theme="@android:style/Theme.Black.NoTitleBar"
        android:hardwareAccelerated="true"
        android:usesCleartextTraffic="true">
        
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:configChanges="orientation|screenSize|keyboardHidden"
            android:screenOrientation="portrait">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
EOF

# Create MainActivity.java
cat > real_apk_build/app/src/main/java/com/mtrsolution/eventicscanner/MainActivity.java << 'EOF'
package com.mtrsolution.eventicscanner;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebSettings;
import android.webkit.WebChromeClient;
import android.webkit.PermissionRequest;
import android.os.Build;
import android.Manifest;
import android.content.pm.PackageManager;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;

public class MainActivity extends Activity {
    private WebView webView;
    private static final int PERMISSION_REQUEST_CODE = 1;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        
        requestPermissions();
        
        webView = new WebView(this);
        setContentView(webView);
        
        setupWebView();
        webView.loadUrl("file:///android_asset/www/index.html");
    }
    
    private void requestPermissions() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED ||
                ContextCompat.checkSelfPermission(this, Manifest.permission.WRITE_EXTERNAL_STORAGE) != PackageManager.PERMISSION_GRANTED) {
                ActivityCompat.requestPermissions(this, new String[]{
                    Manifest.permission.CAMERA,
                    Manifest.permission.WRITE_EXTERNAL_STORAGE
                }, PERMISSION_REQUEST_CODE);
            }
        }
    }
    
    private void setupWebView() {
        WebSettings webSettings = webView.getSettings();
        webSettings.setJavaScriptEnabled(true);
        webSettings.setDomStorageEnabled(true);
        webSettings.setAllowFileAccess(true);
        webSettings.setAllowContentAccess(true);
        webSettings.setAllowFileAccessFromFileURLs(true);
        webSettings.setAllowUniversalAccessFromFileURLs(true);
        webSettings.setMediaPlaybackRequiresUserGesture(false);
        webSettings.setGeolocationEnabled(true);
        webSettings.setDatabaseEnabled(true);
        webSettings.setAppCacheEnabled(true);
        
        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(PermissionRequest request) {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                    request.grant(request.getResources());
                }
            }
        });
    }
    
    @Override
    public void onBackPressed() {
        if (webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
EOF

# Create strings.xml
cat > real_apk_build/app/src/main/res/values/strings.xml << 'EOF'
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">Eventic Scanner</string>
</resources>
EOF

# Create layout
cat > real_apk_build/app/src/main/res/layout/activity_main.xml << 'EOF'
<?xml version="1.0" encoding="utf-8"?>
<WebView xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/webview"
    android:layout_width="match_parent"
    android:layout_height="match_parent" />
EOF

# Create build.gradle
cat > real_apk_build/app/build.gradle << 'EOF'
apply plugin: 'com.android.application'

android {
    compileSdkVersion 30
    defaultConfig {
        applicationId "com.mtrsolution.eventicscanner"
        minSdkVersion 21
        targetSdkVersion 30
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
    implementation 'androidx.appcompat:appcompat:1.3.1'
    implementation 'androidx.core:core:1.6.0'
}
EOF

# Create project build.gradle
cat > real_apk_build/build.gradle << 'EOF'
buildscript {
    repositories {
        google()
        mavenCentral()
    }
    dependencies {
        classpath 'com.android.tools.build:gradle:4.2.2'
    }
}

allprojects {
    repositories {
        google()
        mavenCentral()
    }
}
EOF

# Create gradle.properties
cat > real_apk_build/gradle.properties << 'EOF'
android.useAndroidX=true
android.enableJetifier=true
EOF

# Create settings.gradle
cat > real_apk_build/settings.gradle << 'EOF'
include ':app'
EOF

# Create debug keystore
cd real_apk_build
keytool -genkey -v -keystore debug.keystore -storepass android -alias androiddebugkey -keypass android -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Android Debug,O=Android,C=US"

# Create gradle wrapper
cat > gradlew << 'EOF'
#!/bin/sh
exec java -jar gradle/wrapper/gradle-wrapper.jar "$@"
EOF
chmod +x gradlew

mkdir -p gradle/wrapper
cat > gradle/wrapper/gradle-wrapper.properties << 'EOF'
distributionBase=GRADLE_USER_HOME
distributionPath=wrapper/dists
distributionUrl=https\://services.gradle.org/distributions/gradle-6.7.1-bin.zip
zipStoreBase=GRADLE_USER_HOME
zipStorePath=wrapper/dists
EOF

# Download gradle wrapper jar
wget -q https://github.com/gradle/gradle/raw/v6.7.1/gradle/wrapper/gradle-wrapper.jar -O gradle/wrapper/gradle-wrapper.jar

# Build the APK
echo "Building APK with Gradle..."
./gradlew assembleDebug

# Check if build was successful
if [ -f "app/build/outputs/apk/debug/app-debug.apk" ]; then
    echo "APK built successfully!"
    cp "app/build/outputs/apk/debug/app-debug.apk" "../eventic-scanner-real.apk"
    echo "APK copied to: eventic-scanner-real.apk"
    
    # Show APK info
    echo "APK Information:"
    ls -lh "../eventic-scanner-real.apk"
    
    # Verify APK structure
    echo "APK Contents:"
    unzip -l "../eventic-scanner-real.apk" | head -20
    
    # Check for essential components
    echo "Checking for essential Android components:"
    if unzip -l "../eventic-scanner-real.apk" | grep -q "AndroidManifest.xml"; then
        echo "✅ AndroidManifest.xml found"
    else
        echo "❌ AndroidManifest.xml missing"
    fi
    
    if unzip -l "../eventic-scanner-real.apk" | grep -q "classes.dex"; then
        echo "✅ classes.dex found"
        SIZE=$(unzip -l "../eventic-scanner-real.apk" | grep "classes.dex" | awk '{print $1}')
        echo "   Size: $SIZE bytes"
    else
        echo "❌ classes.dex missing"
    fi
    
    if unzip -l "../eventic-scanner-real.apk" | grep -q "resources.arsc"; then
        echo "✅ resources.arsc found"
        SIZE=$(unzip -l "../eventic-scanner-real.apk" | grep "resources.arsc" | awk '{print $1}')
        echo "   Size: $SIZE bytes"
    else
        echo "❌ resources.arsc missing"
    fi
else
    echo "Build failed!"
    exit 1
fi

cd ..
echo "Build process completed!"
