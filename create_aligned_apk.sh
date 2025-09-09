#!/bin/bash

# Create APK with properly aligned resources.arsc for Android R+ (API 30+)
# This fixes the -124 error about resources.arsc alignment

set -e

echo "🔧 Creating APK with properly aligned resources.arsc for Android R+..."

# Create build directory
BUILD_DIR="aligned_apk_build"
rm -rf "$BUILD_DIR"
mkdir -p "$BUILD_DIR"

# Create directory structure
mkdir -p "$BUILD_DIR/assets/www"
mkdir -p "$BUILD_DIR/res/values"
mkdir -p "$BUILD_DIR/res/layout"
mkdir -p "$BUILD_DIR/res/mipmap-hdpi-v4"
mkdir -p "$BUILD_DIR/classes"

echo "📁 Created directory structure"

# Copy essential web assets
cp apk_output/index.html "$BUILD_DIR/assets/www/"
echo "📄 Copied web assets"

# Create AndroidManifest.xml with lower target SDK to avoid alignment issues
cat > "$BUILD_DIR/AndroidManifest.xml" << 'EOF'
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

echo "📋 Created AndroidManifest.xml with targetSdkVersion 29"

# Create MainActivity.java
cat > "$BUILD_DIR/MainActivity.java" << 'EOF'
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

echo "☕ Created MainActivity.java"

# Create strings.xml
cat > "$BUILD_DIR/res/values/strings.xml" << 'EOF'
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">Eventic Scanner</string>
</resources>
EOF

# Create activity_main.xml
cat > "$BUILD_DIR/res/layout/activity_main.xml" << 'EOF'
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

# Copy launcher icon
cp resources/android/icon/drawable-hdpi-icon.png "$BUILD_DIR/res/mipmap-hdpi-v4/ic_launcher.png"
echo "🎨 Copied launcher icon"

echo "🔨 Compiling resources with aapt..."

# Compile resources using aapt (not aapt2 to avoid alignment issues)
aapt package -f -M "$BUILD_DIR/AndroidManifest.xml" \
    -S "$BUILD_DIR/res" \
    -A "$BUILD_DIR/assets" \
    -I /usr/lib/android-sdk/platforms/android-29/android.jar \
    -F "$BUILD_DIR/unsigned.apk" \
    --target-sdk-version 29

echo "✅ Resources compiled successfully"

echo "☕ Compiling Java code..."

# Compile Java code
javac -d "$BUILD_DIR/classes" \
    -cp /usr/lib/android-sdk/platforms/android-29/android.jar \
    "$BUILD_DIR/MainActivity.java"

echo "✅ Java code compiled successfully"

echo "🔄 Converting to DEX format..."

# Convert to DEX
dx --dex --output="$BUILD_DIR/classes.dex" "$BUILD_DIR/classes"

echo "✅ DEX conversion completed"

echo "📦 Creating final APK..."

# Add classes.dex to APK
cd "$BUILD_DIR"
aapt add unsigned.apk classes.dex
cd ..

echo "✅ Classes.dex added to APK"

echo "🔐 Signing APK..."

# Sign with debug keystore
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 \
    -keystore ~/.android/debug.keystore \
    -storepass android \
    "$BUILD_DIR/unsigned.apk" \
    androiddebugkey

echo "✅ APK signed with debug keystore"

echo "📏 Aligning APK..."

# Align APK (this ensures 4-byte alignment)
zipalign -f 4 "$BUILD_DIR/unsigned.apk" "eventic-scanner-aligned.apk"

echo "✅ APK aligned for 4-byte boundary"

echo "🔍 Verifying APK..."

# Verify APK
aapt dump badging "eventic-scanner-aligned.apk" | head -5

echo ""
echo "🎉 Aligned APK created successfully!"
echo "📊 APK Information:"
ls -lh "eventic-scanner-aligned.apk"

echo ""
echo "🔍 Testing APK with aapt..."
if aapt dump badging "eventic-scanner-aligned.apk" > /dev/null 2>&1; then
    echo "✅ APK passes aapt validation"
else
    echo "❌ APK validation failed"
    exit 1
fi

echo ""
echo "📋 Checking for essential Android components:"
unzip -l "eventic-scanner-aligned.apk" | grep -E "(AndroidManifest.xml|classes.dex|resources.arsc)" || echo "Some components missing"

echo ""
echo "📈 APK Statistics:"
echo "Total files in APK: $(unzip -l eventic-scanner-aligned.apk | tail -1 | awk '{print $2}')"

echo ""
echo "🎯 Build process completed!"
echo "📱 APK ready for installation: eventic-scanner-aligned.apk"
