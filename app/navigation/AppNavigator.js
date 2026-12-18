import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { BottomNavigation, BottomNavigationTab, Icon } from '@ui-kitten/components'
import { HomeScreen } from 'app/screens/HomeScreen'
import { ProfileScreen } from 'app/screens/ProfileScreen'

const HomeIcon = (props) => <Icon name='home-outline' {...props} />
const PersonIcon = (props) => <Icon name='person-outline' {...props} />

const { Navigator, Screen } = createBottomTabNavigator()

const BottomTabBar = ({ navigation, state }) => (
  <BottomNavigation
    selectedIndex={state.index}
    onSelect={index => navigation.navigate(state.routeNames[index])}
  >
    <BottomNavigationTab title='Home' icon={HomeIcon} />
    <BottomNavigationTab title='Profile' icon={PersonIcon} />
  </BottomNavigation>
)

const TabNavigator = () => (
  <Navigator
    tabBar={props => <BottomTabBar {...props} />}
    screenOptions={{ headerShown: false }}
  >
    <Screen name='Home' component={HomeScreen} />
    <Screen name='Profile' component={ProfileScreen} />
  </Navigator>
)

export const AppNavigator = () => (
  <NavigationContainer>
    <TabNavigator />
  </NavigationContainer>
)
