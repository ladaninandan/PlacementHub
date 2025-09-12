import React from 'react';
import { SafeAreaView, StyleSheet, StatusBar, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

import Home from './Components/Home';
import Setting from './Components/Setting';
import Profile from './Components/Profile';
import Login from './Components/Login';
import CustomTabBar from './Navigation/BottomNavigation';
import InterviewPreparation from './Components/InterviewPreparation';
import CompanyDetailPage from './Components/CompanyDetail';
import Register from './Components/Register';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom tab screens
const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{ headerShown: false }}
    tabBar={(props) => <CustomTabBar {...props} />}
  >
    <Tab.Screen name="Home" component={Home} />
    <Tab.Screen name="Setting" component={Setting} />
    <Tab.Screen name="Profile" component={Profile} />
    <Tab.Screen name='InterviewPreparation' component={InterviewPreparation} />
  </Tab.Navigator>
);

const App = () => (
  <SafeAreaView style={styles.safeArea}>
    <StatusBar
      barStyle="dark-content"
      backgroundColor="#FFFFFF"
      translucent={false}
    />
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Uncomment below if you want login before tabs */}
        {/* <Stack.Screen name="Login" component={Login} /> */}
        {/* <Stack.Screen name='Register' component={Register} /> */}
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="CompanyDetail" component={CompanyDetailPage} />
      </Stack.Navigator>
    </NavigationContainer>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000000ff', // Set this to match your design
    text: 'white',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
});

export default App;
