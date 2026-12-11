import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.ludomaster.game',
  appName: 'Ludo Master',
  webDir: 'dist',
  backgroundColor: '#071538',
  android: {
    allowMixedContent: false,
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
