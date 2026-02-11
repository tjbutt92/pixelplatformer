import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.pixelplatformer.game',
  appName: 'Pixel Platformer',
  webDir: 'www',
  android: {
    // Minimum WebView version corresponds to Chrome version
    // Chrome 55+ is available on Android 7.0+ (API 24)
    minWebViewVersion: 55,
    buildOptions: {
      keystorePath: undefined,
      keystorePassword: undefined,
      keystoreAlias: undefined,
      keystoreAliasPassword: undefined,
      signingType: 'apksigner',
    },
  },
  server: {
    // Allow loading local files
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: '#222222',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
    },
  },
};

export default config;
