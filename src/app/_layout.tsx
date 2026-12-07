import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    'Roboto': require('../../assets/fonts/Roboto-Variable.ttf'),
    'Roboto-Italic': require('../../assets/fonts/Roboto-Variable-Italic.ttf'),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <Stack>
      <Stack.Screen name="index" options={{headerShown: false}}/>
      <Stack.Screen name="patient/home" options={{headerShown: false}}/>
      <Stack.Screen name="patient/calendar" options={{headerShown: false}}/>
      <Stack.Screen name="patient/profiles" options={{headerShown: false}}/>
      <Stack.Screen name="patient/settings" options={{headerShown: false}}/>
    </Stack>
  );
}