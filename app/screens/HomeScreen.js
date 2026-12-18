import { SafeAreaView } from 'react-native-safe-area-context'
import { Button, Layout } from '@ui-kitten/components'
import { styles } from 'app/screens/styles'

export const HomeScreen = ({ navigation }) => (
  <Layout style={styles.screen}>
    <SafeAreaView style={styles.centered}>
      <Button onPress={() => navigation.navigate('Profile')}>OPEN PROFILE</Button>
    </SafeAreaView>
  </Layout>
)
