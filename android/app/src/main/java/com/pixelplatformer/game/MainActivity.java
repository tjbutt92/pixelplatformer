package com.pixelplatformer.game;

import android.os.Bundle;
import android.webkit.ConsoleMessage;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;

import com.getcapacitor.BridgeActivity;
import com.google.firebase.crashlytics.FirebaseCrashlytics;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Configure WebView settings after the bridge is initialized
        configureWebViewSettings();
    }

    private void configureWebViewSettings() {
        // Get the WebView from the Capacitor bridge
        WebView webView = getBridge().getWebView();

        if (webView != null) {
            WebSettings webSettings = webView.getSettings();

            // Enable JavaScript for game functionality (Requirement 9.2)
            webSettings.setJavaScriptEnabled(true);

            // Enable DOM storage for game data persistence (Requirement 9.2)
            webSettings.setDomStorageEnabled(true);

            // Enable hardware acceleration for better performance
            webView.setLayerType(WebView.LAYER_TYPE_HARDWARE, null);

            // Disable unnecessary features to reduce overhead (Requirement 9.6)
            webSettings.setGeolocationEnabled(false);
            webSettings.setAllowFileAccess(false);
            webSettings.setAllowContentAccess(false);
            webSettings.setAllowFileAccessFromFileURLs(false);
            webSettings.setAllowUniversalAccessFromFileURLs(false);

            // Additional performance optimizations
            webSettings.setCacheMode(WebSettings.LOAD_DEFAULT);
            webSettings.setDatabaseEnabled(true);

            // Configure WebChromeClient to capture JavaScript errors (Requirements 12.2, 12.3, 12.4)
            webView.setWebChromeClient(new WebChromeClient() {
                @Override
                public boolean onConsoleMessage(ConsoleMessage consoleMessage) {
                    if (consoleMessage.messageLevel() == ConsoleMessage.MessageLevel.ERROR) {
                        String message = consoleMessage.message();
                        String source = consoleMessage.sourceId();
                        int line = consoleMessage.lineNumber();

                        // Log the JavaScript error to Crashlytics with source location
                        FirebaseCrashlytics crashlytics = FirebaseCrashlytics.getInstance();
                        crashlytics.log("JS Error: " + message + " at " + source + ":" + line);
                        crashlytics.recordException(new Exception("JavaScript Error: " + message));
                    }
                    return super.onConsoleMessage(consoleMessage);
                }
            });
        }
    }
}
