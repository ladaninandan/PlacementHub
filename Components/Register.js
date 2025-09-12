import React, { useState, useEffect } from 'react';
import {
   View,
   Text,
   TextInput,
   TouchableOpacity,
   ScrollView,
   StyleSheet,
   SafeAreaView,
   Dimensions,
   StatusBar,
   Platform,
   KeyboardAvoidingView
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import CustomModal from './CustomModal'; // Import the modal component

const Register = () => {
   // Screen dimensions state for responsive design
   const [screenData, setScreenData] = useState(Dimensions.get('window'));
   const [orientation, setOrientation] = useState('portrait');

   // Individual useState for each field
   const [fullName, setFullName] = useState('');
   const [enrollmentNumber, setEnrollmentNumber] = useState('');
   const [branch, setBranch] = useState('');
   const [email, setEmail] = useState('');
   const [semester, setSemester] = useState('');
   const [mobileNumber, setMobileNumber] = useState('');
   const [password, setPassword] = useState('');
   const [confirmPassword, setConfirmPassword] = useState('');

   // Modal state
   const [modalVisible, setModalVisible] = useState(false);
   const [modalData, setModalData] = useState({
      title: '',
      message: '',
      subMessage: '',
      type: 'info',
      buttonText: 'OK'
   });

   // Update screen dimensions and orientation on change
   useEffect(() => {
      const onChange = (result) => {
         setScreenData(result.window);
         setOrientation(result.window.width > result.window.height ? 'landscape' : 'portrait');
      };

      const subscription = Dimensions.addEventListener('change', onChange);

      // Set initial orientation
      const { width, height } = Dimensions.get('window');
      setOrientation(width > height ? 'landscape' : 'portrait');

      return () => subscription?.remove();
   }, []);

   // Responsive values based on screen size and device type
   const { width, height } = screenData;

   // Device type detection
   const isSmallPhone = width < 350; // Very small phones (iPhone SE, etc.)
   const isPhone = width < 600; // Regular phones
   const isTablet = width >= 600 && width < 900; // Small tablets
   const isLargeTablet = width >= 900; // Large tablets/iPad Pro
   const isLandscape = orientation === 'landscape';

   // Dynamic sizing based on device
   const getResponsiveSize = (small, medium, large, xlarge) => {
      if (isSmallPhone) return small;
      if (isPhone) return medium;
      if (isTablet) return large;
      return xlarge;
   };

   // Form layout configuration
   const shouldUseMultiColumn = (isTablet || isLargeTablet) && isLandscape;
   const formPadding = getResponsiveSize(16, 20, 30, 40);
   const inputSpacing = getResponsiveSize(16, 20, 24, 28);

   const branches = [
      'Computer Science Engineering',
      'Information Technology',
      'Electronics and Communication',
      'Mechanical Engineering',
      'Civil Engineering',
      'Electrical Engineering'
   ];

   const semesters = [
      '1st Semester',
      '2nd Semester',
      '3rd Semester',
      '4th Semester',
      '5th Semester',
      '6th Semester',
      '7th Semester',
      '8th Semester'
   ];

   // Function to show modal with different types
   const showModal = (title, message, subMessage = '', type = 'info', buttonText = 'OK') => {
      setModalData({
         title,
         message,
         subMessage,
         type,
         buttonText
      });
      setModalVisible(true);
   };

   const closeModal = () => {
      setModalVisible(false);
   };

   const validateForm = () => {
      // Check if full name is empty
      if (!fullName.trim()) {
         showModal(
            'Validation Error',
            'Full name is required',
            'Please enter your complete name as per official records',
            'error'
         );
         return false;
      }

      // Check if full name is too short
      if (fullName.trim().length < 2) {
         showModal(
            'Invalid Name',
            'Full name is too short',
            'Please enter at least 2 characters for your name',
            'error'
         );
         return false;
      }

      // Check enrollment number
      if (!enrollmentNumber.trim()) {
         showModal(
            'Validation Error',
            'Enrollment number is required',
            'Please enter your official enrollment number',
            'error'
         );
         return false;
      }

      // Check if enrollment number is valid format
      if (enrollmentNumber.trim().length < 4) {
         showModal(
            'Invalid Enrollment Number',
            'Enrollment number is too short',
            'Please enter a valid enrollment number (minimum 4 characters)',
            'error'
         );
         return false;
      }

      // Check branch selection
      if (!branch) {
         showModal(
            'Selection Required',
            'Branch selection is required',
            'Please select your academic branch from the dropdown menu',
            'error'
         );
         return false;
      }

      // Check email
      if (!email.trim()) {
         showModal(
            'Validation Error',
            'Email address is required',
            'Please enter your valid email address for communication',
            'error'
         );
         return false;
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
         showModal(
            'Invalid Email Format',
            'Please enter a valid email address',
            'Email should be in format: username@domain.com',
            'error'
         );
         return false;
      }

      // Check semester selection
      if (!semester) {
         showModal(
            'Selection Required',
            'Semester selection is required',
            'Please select your current semester from the dropdown',
            'error'
         );
         return false;
      }

      // Check mobile number
      if (!mobileNumber.trim()) {
         showModal(
            'Validation Error',
            'Mobile number is required',
            'Please enter your 10-digit mobile number for verification',
            'error'
         );
         return false;
      }

      // Validate mobile number format
      const mobileRegex = /^[0-9]{10}$/;
      if (!mobileRegex.test(mobileNumber.trim())) {
         showModal(
            'Invalid Mobile Number',
            'Please enter a valid mobile number',
            'Mobile number should be exactly 10 digits without spaces or special characters',
            'error'
         );
         return false;
      }

      // Check password
      if (!password.trim()) {
         showModal(
            'Validation Error',
            'Password is required',
            'Please create a strong password to secure your account',
            'error'
         );
         return false;
      }

      // Check password strength
      if (password.length < 6) {
         showModal(
            'Weak Password',
            'Password is too short',
            'Password must be at least 6 characters long for security',
            'warning'
         );
         return false;
      }

      // Check password strength (additional validation)
      if (password.length < 8) {
         showModal(
            'Security Warning',
            'Consider using a stronger password',
            'For better security, use at least 8 characters with numbers and symbols',
            'warning'
         );
      }

      // Check confirm password
      if (!confirmPassword.trim()) {
         showModal(
            'Validation Error',
            'Password confirmation is required',
            'Please re-enter your password to confirm it matches',
            'error'
         );
         return false;
      }

      // Check if passwords match
      if (password !== confirmPassword) {
         showModal(
            'Password Mismatch',
            'Passwords do not match',
            'Please make sure both password fields contain identical text',
            'error'
         );
         return false;
      }

      return true;
   };

   const handleRegister = () => {
      if (validateForm()) {
         const formData = {
            fullName: fullName.trim(),
            enrollmentNumber: enrollmentNumber.trim(),
            branch,
            email: email.trim().toLowerCase(),
            semester,
            mobileNumber: mobileNumber.trim(),
            password
         };

         console.log('Registration Data:', formData);


         // Simulate API call delay
         setTimeout(() => {
            // Show success modal
            showModal(
               'Registration Successful!',
               'Your account has been created successfully',
               'You will receive a confirmation email shortly. You can now login with your credentials.',
               'success',
               'Continue'
            );
         }, 1000);
      }
   };

   // Render form field with responsive layout
   const renderFormField = (label, value, onChangeText, props = {}, isFullWidth = false) => {
      const fieldWidth = shouldUseMultiColumn && !isFullWidth ? '48%' : '100%';

      return (
         <View style={[styles.inputContainer, { width: fieldWidth }]}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
               style={styles.input}
               value={value}
               onChangeText={onChangeText}
               {...props}
            />
         </View>
      );
   };

   // Render picker field with responsive layout
   const renderPickerField = (label, value, onValueChange, items, isFullWidth = false) => {
      const fieldWidth = shouldUseMultiColumn && !isFullWidth ? '48%' : '100%';

      return (
         <View style={[styles.inputContainer, { width: fieldWidth }]}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.pickerContainer}>
               <Picker
                  selectedValue={value}
                  onValueChange={onValueChange}
                  style={styles.picker}
                  mode="dropdown"
               >
                  <Picker.Item label={`Select your ${label.toLowerCase()}`} value="" color="#999" />
                  {items.map((item) => (
                     <Picker.Item key={item} label={item} value={item} />
                  ))}
               </Picker>
            </View>
         </View>
      );
   };

   // Dynamic styles based on device size
   const styles = StyleSheet.create({
      container: {
         flex: 1,
         backgroundColor: '#ffffff',
      },
      statusBarContainer: {
         backgroundColor: '#000000',
         height: Platform.OS === 'ios' ? (width > 400 ? 44 : 20) : StatusBar.currentHeight || 0,
      },
      header: {
         backgroundColor: '#166cce',
         paddingVertical: getResponsiveSize(15, 20, 30, 10),
         paddingHorizontal: formPadding,
         borderBottomRightRadius: getResponsiveSize(15, 20, 25, 30),
         borderBottomLeftRadius: getResponsiveSize(15, 20, 25, 30),
         alignItems: 'center',
         elevation: 8,
         shadowColor: '#166cce',
         shadowOffset: {
            width: 0,
            height: 4,
         },
         shadowOpacity: 0.3,
         shadowRadius: 8,
      },
      headerTitle: {
         fontSize: getResponsiveSize(18, 22, 28, 32),
         fontWeight: 'bold',
         color: '#ffffff',
         textAlign: 'center',
         letterSpacing: 0.5,
      },
      scrollView: {
         flex: 1,
      },
      scrollContent: {
         flexGrow: 1,
         paddingBottom: getResponsiveSize(30, 40, 50, 60),
      },
      formContainer: {
         paddingHorizontal: formPadding,
         paddingTop: getResponsiveSize(20, 25, 35, 40),
         maxWidth: isLargeTablet ? 800 : '100%',
         alignSelf: 'center',
         width: '100%',
      },
      formRow: {
         flexDirection: shouldUseMultiColumn ? 'row' : 'column',
         justifyContent: 'space-between',
         flexWrap: 'wrap',
      },
      inputContainer: {
         marginBottom: inputSpacing,
      },
      label: {
         fontSize: getResponsiveSize(13, 14, 16, 18),
         fontWeight: '600',
         color: '#374151',
         marginBottom: getResponsiveSize(6, 8, 10, 12),
         letterSpacing: 0.3,
      },
      input: {
         height: getResponsiveSize(44, 48, 54, 60),
         backgroundColor: '#f8fafc',
         borderRadius: getResponsiveSize(8, 10, 12, 14),
         paddingHorizontal: getResponsiveSize(12, 14, 16, 20),
         fontSize: getResponsiveSize(13, 14, 16, 18),
         color: '#1f2937',
         borderWidth: 1.5,
         borderColor: '#e2e8f0',
         shadowColor: '#000',
         shadowOffset: {
            width: 0,
            height: 1,
         },
         shadowOpacity: 0.05,
         shadowRadius: 3,
         elevation: 2,
      },
      pickerContainer: {
         height: getResponsiveSize(44, 48, 54, 60),
         backgroundColor: '#f8fafc',
         borderRadius: getResponsiveSize(8, 10, 12, 14),
         borderWidth: 1.5,
         borderColor: '#e2e8f0',
         justifyContent: 'center',
         shadowColor: '#000',
         shadowOffset: {
            width: 0,
            height: 1,
         },
         shadowOpacity: 0.05,
         shadowRadius: 3,
         elevation: 2,
      },
      picker: {
         height: getResponsiveSize(44, 48, 54, 60),
         color: '#1f2937',
      },
      registerButton: {
         backgroundColor: '#166cce',
         height: getResponsiveSize(46, 50, 56, 62),
         borderRadius: getResponsiveSize(8, 10, 12, 14),
         justifyContent: 'center',
         alignItems: 'center',
         marginTop: getResponsiveSize(20, 25, 30, 35),
         shadowColor: '#166cce',
         shadowOffset: {
            width: 0,
            height: 4,
         },
         shadowOpacity: 0.4,
         shadowRadius: 8,
         elevation: 8,
      },
      registerButtonText: {
         color: '#ffffff',
         fontSize: getResponsiveSize(15, 16, 18, 20),
         fontWeight: 'bold',
         letterSpacing: 0.5,
      },
   });

   return (
      <View style={styles.container}>
         {/* Fixed StatusBar Implementation */}
         <View style={styles.statusBarContainer}>
            <StatusBar
               barStyle="light-content"
               backgroundColor="#000000"
               translucent={false}
               hidden={false}
            />
         </View>

         <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1 }}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
         >
            <SafeAreaView style={{ flex: 1 }}>
               {/* Header */}
               <View style={styles.header}>
                  <Text style={styles.headerTitle}>Student Registration</Text>
               </View>

               <ScrollView
                  style={styles.scrollView}
                  contentContainerStyle={styles.scrollContent}
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled"
                  bounces={true}
               >
                  {/* Registration Form */}
                  <View style={styles.formContainer}>
                     <View style={styles.formRow}>
                        {/* Row 1: Full Name & Enrollment Number */}
                        {renderFormField(
                           'Full Name *',
                           fullName,
                           setFullName,
                           {
                              placeholder: 'Enter your complete name',
                              autoCapitalize: 'words',
                              returnKeyType: 'next',
                           }
                        )}

                        {renderFormField(
                           'Enrollment Number *',
                           enrollmentNumber,
                           setEnrollmentNumber,
                           {
                              placeholder: 'Enter your enrollment number',
                              autoCapitalize: 'characters',
                              returnKeyType: 'next',
                           }
                        )}
                     </View>

                     <View style={styles.formRow}>
                        {/* Row 2: Branch & Semester */}
                        {renderPickerField('Academic Branch *', branch, setBranch, branches)}
                        {renderPickerField('Current Semester *', semester, setSemester, semesters)}
                     </View>

                     {/* Row 3: Email (Full Width) */}
                     {renderFormField(
                        'Email Address *',
                        email,
                        setEmail,
                        {
                           placeholder: 'Enter your email address',
                           keyboardType: 'email-address',
                           autoCapitalize: 'none',
                           autoCorrect: false,
                           returnKeyType: 'next',
                        },
                        true
                     )}

                     <View style={styles.formRow}>
                        {/* Row 4: Mobile & Password */}
                        {renderFormField(
                           'Mobile Number *',
                           mobileNumber,
                           setMobileNumber,
                           {
                              placeholder: 'Enter 10-digit mobile number',
                              keyboardType: 'phone-pad',
                              maxLength: 10,
                              returnKeyType: 'next',
                           }
                        )}

                        {renderFormField(
                           'Password *',
                           password,
                           setPassword,
                           {
                              placeholder: 'Create a strong password',
                              secureTextEntry: true,
                              autoCapitalize: 'none',
                              returnKeyType: 'next',
                           }
                        )}
                     </View>

                     {/* Row 5: Confirm Password (Full Width) */}
                     {renderFormField(
                        'Confirm Password *',
                        confirmPassword,
                        setConfirmPassword,
                        {
                           placeholder: 'Re-enter your password',
                           secureTextEntry: true,
                           autoCapitalize: 'none',
                           returnKeyType: 'done',
                           onSubmitEditing: handleRegister,
                        },
                        true
                     )}

                     {/* Register Button */}
                     <TouchableOpacity
                        style={styles.registerButton}
                        onPress={handleRegister}
                        activeOpacity={0.8}
                     >
                        <Text style={styles.registerButtonText}>Create Account</Text>
                     </TouchableOpacity>
                  </View>
               </ScrollView>

               {/* Reusable Custom Modal */}
               <CustomModal
                  visible={modalVisible}
                  onClose={closeModal}
                  title={modalData.title}
                  message={modalData.message}
                  subMessage={modalData.subMessage}
                  type={modalData.type}
                  buttonText={modalData.buttonText}
               />
            </SafeAreaView>
         </KeyboardAvoidingView>
      </View>
   );
};

export default Register;