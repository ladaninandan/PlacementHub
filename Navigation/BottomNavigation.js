import React, { useState, useRef, useEffect } from 'react';
import {
   View,
   TouchableOpacity,
   StyleSheet,
   Dimensions,
   Animated,
   Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // or react-native-vector-icons
// import Ionicons from '@expo/vector-icons/AntDesign';

const { width } = Dimensions.get('window');

const BottomNavigation = ({ navigation }) => {
   const [activeTab, setActiveTab] = useState('Home');

   // Animation values for each tab
   const homeScale = useRef(new Animated.Value(1)).current;
   const SettingScale = useRef(new Animated.Value(1)).current;
   const profileScale = useRef(new Animated.Value(1)).current;

   const tabs = [
      {
         name: 'Home',
         iconName: 'home',
         iconNameOutline: 'home-outline',
         scaleValue: homeScale
      },
      {
         name: 'Setting',
         iconName: 'settings',
         iconNameOutline: 'settings-outline',
         scaleValue: SettingScale
      },
      {
         name: 'Profile',
         iconName: 'person',
         iconNameOutline: 'person-outline',
         scaleValue: profileScale
      },
      {
         name: 'InterviewPreparation',
         iconName: 'briefcase',
         iconNameOutline: 'briefcase-outline',
         scaleValue: profileScale
      }
   ];

   const animateTab = (tabName) => {
      tabs.forEach((tab) => {
         const toValue = tab.name === tabName ? 1.1 : 1;

         Animated.spring(tab.scaleValue, {
            toValue,
            useNativeDriver: true,
            tension: 100,
            friction: 8,
         }).start();
      });
   };

   const handleTabPress = (tabName) => {
      setActiveTab(tabName);
      animateTab(tabName);

      if (tabName === 'Profile') {
         navigation.navigate('Profile');
      } else if (tabName === 'Home') {
         navigation.navigate('Home');
      } else if (tabName === 'Setting') {
         navigation.navigate('Setting');
      } else if (tabName === "InterviewPreparation") {
         navigation.navigate("InterviewPreparation")
      }
   };

   useEffect(() => {
      animateTab(activeTab);
   }, []);

   return (
      // Removed SafeAreaView and container styling - just return the navigation bar
      <View style={styles.bottomNavContainer}>
         <View style={styles.navWrapper}>
            {tabs.map((tab) => {
               const isActive = activeTab === tab.name;

               return (
                  <TouchableOpacity
                     key={tab.name}
                     onPress={() => handleTabPress(tab.name)}
                     style={styles.tabButton}
                     activeOpacity={0.7}
                  >
                     <Animated.View
                        style={[
                           styles.tabContainer,
                           { transform: [{ scale: tab.scaleValue }] }
                        ]}
                     >
                        {/* Icon Container */}
                        <View style={[
                           styles.iconContainer,
                           isActive ? styles.iconContainerActive : styles.iconContainerInactive
                        ]}>
                           <Ionicons
                              name={isActive ? tab.iconName : tab.iconNameOutline}
                              size={30}
                              color={isActive ? '#FFFFFF' : '#6B7280'}
                           />
                        </View>
                     </Animated.View>
                  </TouchableOpacity>
               );
            })}
         </View>
      </View>
   );
};

const styles = StyleSheet.create({
   // Removed container style that was causing the issue
   bottomNavContainer: {
      position: 'reletive', // better for fixed bottom nav
      bottom: Platform.OS === 'ios' ? 20 : 4,
      left: 4,
      right: 0,
      zIndex: 1000,
      backgroundColor: '#f8f9fc',
      // alignItems: 'center', // optional, centers nav items horizontally
   },
   navWrapper: {
      backgroundColor: '#FFFFFF',
      borderRadius: 50,
      paddingHorizontal: 5,
      paddingVertical: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      minWidth: width * 0.6,
      maxWidth: width * 0.98,
      shadowColor: '#000',
      shadowOffset: {
         width: 0,
         height: 4,
      },
      shadowOpacity: 0.1,
      shadowRadius: 10,
      elevation: 8,
      borderWidth: 1,
      borderColor: '#E5E7EB',
   },
   tabButton: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
   },
   tabContainer: {
      alignItems: 'center',
      justifyContent: 'center',
   },
   iconContainer: {
      padding: 12,
      borderRadius: 50,
      alignItems: 'center',
      justifyContent: 'center',
   },
   iconContainerActive: {
      backgroundColor: '#6366F1',
      shadowColor: '#6366F1',
      shadowOffset: {
         width: 0,
         height: 2,
      },
      shadowOpacity: 0.3,
      shadowRadius: 10,
      borderRadius: 60,
      elevation: 4,
   },
   iconContainerInactive: {
      backgroundColor: 'transparent',
   },
});

export default BottomNavigation;