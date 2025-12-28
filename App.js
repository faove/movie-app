import 'react-native-gesture-handler';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import Home from './screens/Home';
import Detail from './screens/Detail';
import './global.css';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded] = useFonts({
    MaterialIcons: require('react-native-vector-icons/Fonts/MaterialIcons.ttf'),
    Zocial: require('react-native-vector-icons/Fonts/Zocial.ttf'),
    Octicons: require('react-native-vector-icons/Fonts/Octicons.ttf'),
    Ionicons: require('react-native-vector-icons/Fonts/Ionicons.ttf'),
    Foundation: require('react-native-vector-icons/Fonts/Foundation.ttf'),
    EvilIcons: require('react-native-vector-icons/Fonts/EvilIcons.ttf'),
    SimpleLineIcons: require('react-native-vector-icons/Fonts/SimpleLineIcons.ttf'),
    Feather: require('react-native-vector-icons/Fonts/Feather.ttf'),
    FontAwesome: require('react-native-vector-icons/Fonts/FontAwesome.ttf'),
    'FontAwesome5_Brands': require('react-native-vector-icons/Fonts/FontAwesome5_Brands.ttf'),
    'FontAwesome5_Regular': require('react-native-vector-icons/Fonts/FontAwesome5_Regular.ttf'),
    'FontAwesome5_Solid': require('react-native-vector-icons/Fonts/FontAwesome5_Solid.ttf'),
    MaterialCommunityIcons: require('react-native-vector-icons/Fonts/MaterialCommunityIcons.ttf'),
    Entypo: require('react-native-vector-icons/Fonts/Entypo.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  const Stack = createStackNavigator();
  function MyStack() {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Detail" component={Detail} />
      </Stack.Navigator>
    )
  }

  return (
    <NavigationContainer>
      <MyStack />
    </NavigationContainer>
  );
}