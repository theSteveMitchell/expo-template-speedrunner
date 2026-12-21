import { useEffect } from 'react'
import * as eva from '@eva-design/eva'
import { ApplicationProvider, IconRegistry } from '@ui-kitten/components'
import { EvaIconsPack } from '@ui-kitten/eva-icons'
import { useFonts } from 'expo-font'
import * as SplashScreen from 'expo-splash-screen'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import theme from 'config/theme.json'
import mapping from 'config/mapping.json'
import { fonts } from 'config/fonts'
import { AppNavigator } from 'app/navigation/AppNavigator'

SplashScreen.preventAutoHideAsync()

export default function App () {
  const [fontsLoaded, fontError] = useFonts(fonts)
  const ready = fontsLoaded || fontError

  useEffect(() => {
    if (fontError) console.warn('Failed to load fonts; falling back to system font.', fontError)
    if (ready) SplashScreen.hideAsync()
  }, [ready, fontError])

  if (!ready) return null

  return (
    <SafeAreaProvider>
      <IconRegistry icons={EvaIconsPack} />
      <ApplicationProvider {...eva} theme={{ ...eva.light, ...theme }} customMapping={mapping}>
        <AppNavigator />
        <StatusBar style='auto' />
      </ApplicationProvider>
    </SafeAreaProvider>
  )
}
