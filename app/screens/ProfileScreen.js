import { SafeAreaView } from 'react-native-safe-area-context'
import { Layout, Text } from '@ui-kitten/components'
import { styles } from 'app/screens/styles'

export const ProfileScreen = () => (
  <Layout style={styles.screen}>
    <SafeAreaView style={styles.centered}>
      <Text category='h1'>Profile</Text>
    </SafeAreaView>
  </Layout>
)
