import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'com.sonicwave.music',
  appName: 'SonicWave Music',
  webDir: 'dist',
  server: { androidScheme: 'https', cleartext: false }
};
export default config;
