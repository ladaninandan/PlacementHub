import React, { useState, useEffect } from 'react';
import {
   View,
   Text,
   TextInput,
   TouchableOpacity,
   StyleSheet,
   Alert,
   SafeAreaView,
   StatusBar,
   Dimensions,
   ScrollView,
} from 'react-native';

const Login = () => {
   const [selectedRole, setSelectedRole] = useState('Student');
   const [email, setEmail] = useState('');
   const [password, setPassword] = useState('');
   const [screenData, setScreenData] = useState(Dimensions.get('window'));

   const roles = ['Student', 'TPO', 'Company HR'];

   useEffect(() => {
      const onChange = (result) => {
         setScreenData(result.window);
      };

      const subscription = Dimensions.addEventListener('change', onChange);
      return () => subscription?.remove();
   }, []);

   const { width, height } = screenData;
   const isLandscape = width > height;
   const isTablet = width >= 768;
   const isSmallScreen = width < 350;

   const handleLogin = () => {
      if (!email.trim()) {
         Alert.alert('Error', 'Please enter your email');
         return;
      }
      if (!password.trim()) {
         Alert.alert('Error', 'Please enter your password');
         return;
      }

      Alert.alert(
         'Login Successful',
         `Welcome ${selectedRole}!\nEmail: ${email}`,
         [
            {
               text: 'OK',
               onPress: () => {
                  // Navigate to respective dashboard based on role
                  console.log(`Logging in as ${selectedRole}`);
               }
            }
         ]
      );
   };

   const handleRegister = () => {
      Alert.alert(
         'Register',
         `Create new ${selectedRole} account`,
         [
            {
               text: 'Cancel',
               style: 'cancel'
            },
            {
               text: 'Continue',
               onPress: () => {
                  console.log(`Navigate to ${selectedRole} registration`);
               }
            }
         ]
      );
   };

   const styles = createStyles(width, height, isLandscape, isTablet, isSmallScreen);

   return (
      <SafeAreaView style={styles.safeArea}>
         <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
         <ScrollView
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
         >
            <View style={styles.container}>
               <View style={styles.formContainer}>
                  {/* Header */}
                  <Text style={styles.title}>Welcome to Placement App</Text>
                  <Text style={styles.subtitle}>Select your role to continue</Text>

                  {/* Role Selection */}
                  <View style={styles.roleContainer}>
                     {roles.map((role) => (
                        <TouchableOpacity
                           key={role}
                           style={[
                              styles.roleButton,
                              selectedRole === role && styles.selectedRoleButton
                           ]}
                           onPress={() => setSelectedRole(role)}
                           activeOpacity={0.7}
                        >
                           <Text style={[
                              styles.roleText,
                              selectedRole === role && styles.selectedRoleText
                           ]}>
                              {role}
                           </Text>
                        </TouchableOpacity>
                     ))}
                  </View>

                  {/* Email Input */}
                  <View style={styles.inputContainer}>
                     <TextInput
                        style={styles.input}
                        placeholder="Email"
                        placeholderTextColor="#9CA3AF"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                     />
                  </View>

                  {/* Password Input */}
                  <View style={styles.inputContainer}>
                     <TextInput
                        style={styles.input}
                        placeholder="Password"
                        placeholderTextColor="#9CA3AF"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        autoCapitalize="none"
                        autoCorrect={false}
                     />
                  </View>

                  {/* Login Button */}
                  <TouchableOpacity
                     style={styles.loginButton}
                     onPress={handleLogin}
                     activeOpacity={0.8}
                  >
                     <Text style={styles.loginButtonText}>Login</Text>
                  </TouchableOpacity>

                  {/* Register Link */}
                  <TouchableOpacity
                     onPress={handleRegister}
                     activeOpacity={0.7}
                  >
                     <Text style={styles.registerText}>
                        Don't have an account? Register
                     </Text>
                  </TouchableOpacity>

                  {/* Current Selection Display */}
                  <View style={styles.selectionDisplay}>
                     <Text style={styles.selectionText}>
                        Selected Role: <Text style={styles.selectionHighlight}>{selectedRole}</Text>
                     </Text>
                  </View>
               </View>
            </View>
         </ScrollView>
      </SafeAreaView>
   );
};

const createStyles = (width, height, isLandscape, isTablet, isSmallScreen) => {
   const horizontalPadding = isTablet ? width * 0.15 : isSmallScreen ? 16 : 20;
   const formMaxWidth = isTablet ? 400 : width - (horizontalPadding * 2);
   const titleFontSize = isTablet ? 32 : isSmallScreen ? 24 : 28;
   const subtitleFontSize = isTablet ? 18 : isSmallScreen ? 14 : 16;
   const buttonHeight = isTablet ? 56 : isSmallScreen ? 44 : 50;
   const inputHeight = isTablet ? 56 : isSmallScreen ? 44 : 50;
   const roleButtonHeight = isTablet ? 48 : isSmallScreen ? 40 : 44;

   return StyleSheet.create({
      safeArea: {
         flex: 1,
         backgroundColor: '#ffffffff',
      },
      scrollContainer: {
         flexGrow: 1,
         justifyContent: isLandscape ? 'center' : 'center',
         paddingVertical: isLandscape ? 20 : 0,
      },
      container: {
         flex: isLandscape ? 0 : 1,
         justifyContent: 'center',
         paddingHorizontal: horizontalPadding,
         alignItems: 'center',
      },
      formContainer: {
         borderRadius: isTablet ? 20 : 16,

         maxWidth: formMaxWidth
      },
      title: {
         fontSize: titleFontSize,
         fontWeight: 'bold',
         textAlign: 'center',
         color: '#1F2937',
         marginBottom: 8,
         lineHeight: titleFontSize * 1.2,
      },
      subtitle: {
         fontSize: subtitleFontSize,
         textAlign: 'center',
         color: '#6B7280',
         marginBottom: isTablet ? 40 : isSmallScreen ? 24 : 32,
         lineHeight: subtitleFontSize * 1.4,
      },
      roleContainer: {
         flexDirection: isSmallScreen ? 'column' : 'row',
         marginBottom: isTablet ? 32 : 24,
         backgroundColor: '#F3F4F6',
         borderRadius: 12,
         padding: 4,
      },
      roleButton: {
         flex: isSmallScreen ? 0 : 1,
         paddingVertical: isSmallScreen ? 12 : roleButtonHeight / 4,
         paddingHorizontal: 8,
         borderRadius: 8,
         alignItems: 'center',
         justifyContent: 'center',
         minHeight: roleButtonHeight,
         marginBottom: isSmallScreen ? 4 : 0,
      },
      selectedRoleButton: {
         backgroundColor: 'white',
         shadowColor: '#000',
         shadowOffset: {
            width: 0,
            height: 2,
         },
         shadowOpacity: 0.1,
         shadowRadius: 4,
         elevation: 3,
      },
      roleText: {
         fontSize: isTablet ? 16 : isSmallScreen ? 12 : 14,
         color: '#6B7280',
         fontWeight: '500',
         textAlign: 'center',
      },
      selectedRoleText: {
         color: '#1F2937',
         fontWeight: '600',
      },
      inputContainer: {
         marginBottom: isTablet ? 20 : 16,
      },
      input: {
         borderWidth: 1,
         borderColor: '#D1D5DB',
         borderRadius: 12,
         paddingHorizontal: isTablet ? 20 : 16,
         paddingVertical: isTablet ? 18 : 14,
         fontSize: isTablet ? 18 : isSmallScreen ? 14 : 16,
         backgroundColor: '#F9FAFB',
         color: '#1F2937',
         minHeight: inputHeight,
      },
      loginButton: {
         backgroundColor: '#6366F1',
         borderRadius: 12,
         paddingVertical: isTablet ? 18 : 16,
         alignItems: 'center',
         marginBottom: isTablet ? 20 : 16,
         shadowColor: '#6366F1',
         shadowOffset: {
            width: 0,
            height: 4,
         },
         shadowOpacity: 0.3,
         shadowRadius: 8,
         elevation: 6,
         minHeight: buttonHeight,
         justifyContent: 'center',
      },
      loginButtonText: {
         color: 'white',
         fontSize: isTablet ? 20 : isSmallScreen ? 16 : 18,
         fontWeight: '600',
      },
      registerText: {
         textAlign: 'center',
         color: '#6366F1',
         fontSize: isTablet ? 18 : isSmallScreen ? 14 : 16,
         fontWeight: '500',
         textDecorationLine: 'underline',
      },
      selectionDisplay: {
         marginTop: isTablet ? 24 : 20,
         padding: isTablet ? 16 : 12,
         backgroundColor: '#EEF2FF',
         borderRadius: 8,
         borderLeftWidth: 4,
         borderLeftColor: '#6366F1',
      },
      selectionText: {
         fontSize: isTablet ? 16 : 14,
         color: '#4338CA',
         textAlign: 'center',
      },
      selectionHighlight: {
         fontWeight: '600',
         color: '#3730A3',
      },
   });
};

export default Login;