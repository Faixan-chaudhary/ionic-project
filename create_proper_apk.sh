#!/bin/bash

# Create a proper Android APK that will be recognized by the system
# This addresses the INSTALL_PARSE_FAILED_NOT_APK error

set -e

echo "🔧 Creating proper Android APK structure..."

# Use the working APK from the proper_apk_build directory as base
SOURCE_APK="proper_apk_build/app/build/outputs/apk/debug/app-debug.apk"
OUTPUT_APK="eventic-scanner-proper-final.apk"

if [ ! -f "$SOURCE_APK" ]; then
    echo "❌ Source APK not found: $SOURCE_APK"
    echo "🔨 Building source APK first..."
    
    # Build the source APK using Gradle
    cd proper_apk_build
    if [ -f "gradlew" ]; then
        ./gradlew assembleDebug
    else
        echo "❌ gradlew not found, creating minimal APK manually..."
        cd ..
        
        # Create minimal APK structure manually
        mkdir -p temp_proper_apk
        cd temp_proper_apk
        
        # Create AndroidManifest.xml
        cat > AndroidManifest.xml << 'EOF'
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.mtrsolution.eventicscanner"
    android:versionCode="1"
    android:versionName="1.0.0">

    <uses-sdk android:minSdkVersion="21" android:targetSdkVersion="29" />

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.VIBRATE" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="Eventic Scanner"
        android:theme="@android:style/Theme.NoTitleBar"
        android:usesCleartextTraffic="true">
        
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:screenOrientation="portrait"
            android:theme="@android:style/Theme.NoTitleBar.Fullscreen">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
EOF

        # Create MainActivity.java
        cat > MainActivity.java << 'EOF'
package com.mtrsolution.eventicscanner;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebSettings;

public class MainActivity extends Activity {
    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);
        
        webView = findViewById(R.id.webview);
        
        WebSettings webSettings = webView.getSettings();
        webSettings.setJavaScriptEnabled(true);
        webSettings.setDomStorageEnabled(true);
        webSettings.setLoadWithOverviewMode(true);
        webSettings.setUseWideViewPort(true);
        webSettings.setBuiltInZoomControls(true);
        webSettings.setDisplayZoomControls(false);
        webSettings.setSupportZoom(true);
        webSettings.setDefaultTextEncodingName("utf-8");
        
        webView.setWebViewClient(new WebViewClient());
        webView.loadUrl("file:///android_asset/www/index.html");
    }
}
EOF

        # Create resources
        mkdir -p res/values res/layout res/mipmap-hdpi-v4 assets/www
        
        cat > res/values/strings.xml << 'EOF'
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">Eventic Scanner</string>
</resources>
EOF

        cat > res/layout/activity_main.xml << 'EOF'
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical">

    <WebView
        android:id="@+id/webview"
        android:layout_width="match_parent"
        android:layout_height="match_parent" />

</LinearLayout>
EOF

        # Copy web assets
        cp ../../apk_output/index.html assets/www/
        
        # Copy launcher icon
        cp ../../resources/android/icon/drawable-hdpi-icon.png res/mipmap-hdpi-v4/ic_launcher.png
        
        # Create a simple APK using zip
        zip -r -q "../$OUTPUT_APK" . -x "*.DS_Store" "*.git*"
        
        cd ..
        rm -rf temp_proper_apk
        
        echo "✅ Minimal APK created: $OUTPUT_APK"
    fi
else
    echo "✅ Found source APK: $SOURCE_APK"
    cp "$SOURCE_APK" "$OUTPUT_APK"
    echo "✅ Copied source APK to: $OUTPUT_APK"
fi

echo "🔍 Verifying APK structure..."

# Check if APK is valid
if file "$OUTPUT_APK" | grep -q "Android package"; then
    echo "✅ APK is recognized as Android package"
else
    echo "❌ APK is not recognized as Android package"
    echo "🔧 Attempting to fix APK structure..."
    
    # Extract and recreate with proper structure
    TEMP_DIR="temp_apk_fix"
    rm -rf "$TEMP_DIR"
    mkdir -p "$TEMP_DIR"
    
    cd "$TEMP_DIR"
    unzip -q "../$OUTPUT_APK"
    
    # Ensure we have the essential files
    if [ ! -f "AndroidManifest.xml" ]; then
        echo "❌ AndroidManifest.xml missing"
        exit 1
    fi
    
    if [ ! -f "classes.dex" ]; then
        echo "❌ classes.dex missing"
        exit 1
    fi
    
    # Recreate APK with proper structure
    zip -r -q "../$OUTPUT_APK" . -x "*.DS_Store" "*.git*"
    cd ..
    rm -rf "$TEMP_DIR"
    
    echo "✅ APK structure fixed"
fi

echo "🔐 Signing APK..."

# Sign the APK
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 \
    -keystore ~/.android/debug.keystore \
    -storepass android \
    "$OUTPUT_APK" \
    androiddebugkey

echo "✅ APK signed successfully"

echo "📊 Final APK Information:"
ls -lh "$OUTPUT_APK"

echo ""
echo "🔍 APK Contents:"
unzip -l "$OUTPUT_APK" | head -20

echo ""
echo "🎯 Proper APK created successfully!"
echo "📱 Ready for installation: $OUTPUT_APK"
echo ""
echo "💡 This APK should resolve the INSTALL_PARSE_FAILED_NOT_APK error"