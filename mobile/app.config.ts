import { ExpoConfig, ConfigContext } from 'expo/config';

// ==============================================================================
// SHOPFUSION MOBILE: PRODUCTION EAS CONFIGURATION
// ==============================================================================

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'ShopFusion',
  slug: 'shopfusion-app',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'dark', // Native dark mode enforcement
  splash: {
    image: './assets/splash.png',
    resizeMode: 'contain',
    backgroundColor: '#050816', // Core brand dark mode
  },
  updates: {
    url: 'https://u.expo.dev/PROJECT-UUID-HERE', // OTA Updates endpoint
    fallbackToCacheTimeout: 0,
  },
  assetBundlePatterns: ['**/*'],
  
  // iOS Production Config
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.shopfusion.global',
    buildNumber: '1',
    infoPlist: {
      UIBackgroundModes: ['location', 'fetch', 'remote-notification'], // Required for Realtime Rider Tracking
      NSLocationWhenInUseUsageDescription: 'ShopFusion uses your location to connect you with the fastest hyperlocal delivery agents.',
      NSCameraUsageDescription: 'ShopFusion requires camera access for AI Visual Search and QR code scanning.',
    },
  },

  // Android Production Config
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#050816',
    },
    package: 'com.shopfusion.global',
    versionCode: 1,
    permissions: [
      'ACCESS_COARSE_LOCATION',
      'ACCESS_FINE_LOCATION',
      'CAMERA',
      'VIBRATE',
    ],
  },

  // Native Plugins (Push Notifications, Location Services, Reanimated)
  plugins: [
    'expo-location',
    'expo-notifications',
    [
      'expo-build-properties',
      {
        ios: {
          useFrameworks: 'static',
        },
      },
    ],
  ],

  // Production API Routing (Overridden via EAS secrets during cloud build)
  extra: {
    eas: {
      projectId: 'PROJECT-UUID-HERE',
    },
    apiUrl: process.env.EXPO_PUBLIC_API_URL || 'https://api.shopfusion.com',
    supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL,
    supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
  },
});
