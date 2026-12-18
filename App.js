import * as eva from '@eva-design/eva'
import { ApplicationProvider, IconRegistry } from '@ui-kitten/components'
import { EvaIconsPack } from '@ui-kitten/eva-icons'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import theme from 'config/theme.json'
import mapping from 'config/mapping.json'
import { AppNavigator } from 'app/navigation/AppNavigator'

export default function App () {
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
