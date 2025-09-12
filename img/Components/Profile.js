import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, SafeAreaView, Platform, Dimensions, Alert, Image, TouchableOpacity, TextInput, ScrollView, Button } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import axios from 'axios';

// Theme object (simplified version)
const theme = {
   fontSize: {
      HeaderFontSize: 24,
   },
   fontWeight: {
      HeaderFontWeigtht: '700',
   },
   colors: {
      MainBackroundColor: '#f8f9fc',
      ButtonColor: '#667eea',
      IconsBg: '#718096'
   }
};

const { width, height } = Dimensions.get("window");

const isTablet = width >= 768;
const IsWebView = Platform.OS === "web";
const isAndroid = Platform.OS === "android";
const IsApple = Platform.OS === "ios";

// Responsive utilities
const getResponsiveSize = (size) => {
   if (IsWebView) {
      return Math.max(size * 0.8, size * (width / 1200));
   }
   return size;
};

const getResponsiveWidth = () => {
   if (IsWebView) {
      if (width > 1200) return '60%';
      if (width > 768) return '75%';
      return '90%';
   }
   return '100%';
};

const Profile = () => {
   // Individual state for each field
   const [imageUri, setImageUri] = useState(null);
   const [name, setName] = useState("");
   const [selectedBranch, setSelectedBranch] = useState('');
   const [cgpa, setCgpa] = useState("");
   const [selectedSemester, setSelectedSemester] = useState('');
   const [tenthPercentage, setTenthPercentage] = useState("");
   const [twelfthPercentage, setTwelfthPercentage] = useState("");
   const [diplomaCgpa, setDiplomaCgpa] = useState("");
   const [pdfFile, setPdfFile] = useState(null);

   // Existing fields
   const [collegeEmail, setCollegeEmail] = useState("");
   const [personalEmail, setPersonalEmail] = useState("");
   const [phoneNumber, setPhoneNumber] = useState("");
   const [collegeId, setCollegeId] = useState("");
   const [placementStatus, setPlacementStatus] = useState(""); // "done" or "in-process"

   // New fields
   const [birthDate, setBirthDate] = useState("");
   const [country, setCountry] = useState("");
   const [state, setState] = useState("");
   const [city, setCity] = useState("");
   const [district, setDistrict] = useState("");
   const [skills, setSkills] = useState([]);
   const [newSkill, setNewSkill] = useState("");

   // State to track if form has been submitted
   const [isSubmitted, setIsSubmitted] = useState(false);
   const [submittedData, setSubmittedData] = useState(null);

   // Screen dimensions state
   const [screenData, setScreenData] = useState(Dimensions.get('window'));

   // Ask for permission when the component mounts
   useEffect(() => {
      (async () => {
         const mediaLibraryStatus = await ImagePicker.requestMediaLibraryPermissionsAsync();
         const cameraStatus = await ImagePicker.requestCameraPermissionsAsync();

         if (mediaLibraryStatus.status !== 'granted' || cameraStatus.status !== 'granted') {
            Alert.alert('Permissions Required', 'We need access to your camera and gallery.');
         }
      })();
   }, []);

   // Listen to dimension changes
   useEffect(() => {
      const onChange = (result) => {
         setScreenData(result.window);
      };

      const subscription = Dimensions.addEventListener('change', onChange);
      return () => subscription?.remove();
   }, []);

   // Open camera
   const openCamera = async () => {
      try {
         const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
         });

         if (!result.canceled) {
            const uri = result.assets?.[0]?.uri;
            setImageUri(uri);
         }
      } catch (error) {
         console.error('Camera error:', error);
      }
   };

   // Open gallery
   const pickImageFromGallery = async () => {
      try {
         const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
         });

         if (!result.canceled) {
            const uri = result.assets?.[0]?.uri;
            setImageUri(uri);
         }
      } catch (error) {
         console.error('Gallery error:', error);
      }
   };

   // Show option to choose between camera or gallery
   const chooseImage = () => {
      Alert.alert(
         'Choose Option',
         'Take a photo or choose from gallery',
         [
            { text: 'Camera', onPress: openCamera },
            { text: 'Gallery', onPress: pickImageFromGallery },
            { text: 'Cancel', style: 'cancel' },
         ],
         { cancelable: true }
      );
   };

   // PDF picker function
   const pickAndUploadPdf = async () => {
      try {
         const result = await DocumentPicker.getDocumentAsync({
            type: 'application/pdf',
            copyToCacheDirectory: true,
         });

         console.log('DocumentPicker result:', result);

         if (!result.canceled && result.assets && result.assets.length > 0) {
            const selectedFile = result.assets[0];
            console.log('Selected PDF:', selectedFile);

            setPdfFile({
               name: selectedFile.name,
               uri: selectedFile.uri,
               size: selectedFile.size,
               type: selectedFile.mimeType
            });

            Alert.alert(
               'PDF Selected Successfully!',
               `File: ${selectedFile.name}\nSize: ${(selectedFile.size / 1024 / 1024).toFixed(2)} MB`,
               [{ text: 'OK' }]
            );
         } else if (result.canceled) {
            console.log('User canceled the picker');
         } else {
            Alert.alert('Error', 'Failed to select PDF file');
         }
      } catch (err) {
         console.error('Error picking PDF:', err);
         Alert.alert('Error', 'Failed to pick PDF file');
      }
   };

   // Skills management functions
   const addSkill = () => {
      if (newSkill.trim() && !skills.includes(newSkill.trim())) {
         setSkills([...skills, newSkill.trim()]);
         setNewSkill("");
      } else if (skills.includes(newSkill.trim())) {
         Alert.alert('Duplicate Skill', 'This skill is already added.');
      }
   };

   const removeSkill = (skillToRemove) => {
      setSkills(skills.filter(skill => skill !== skillToRemove));
   };

   // Email validation function
   const validateEmail = (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
   };

   // Phone number validation function
   const validatePhoneNumber = (phone) => {
      const phoneRegex = /^[0-9]{10}$/;
      return phoneRegex.test(phone);
   };

   // Date validation function
   const validateDate = (date) => {
      const dateRegex = /^\d{2}\/\d{2}\/\d{4}$/;
      if (!dateRegex.test(date)) return false;

      const [day, month, year] = date.split('/').map(Number);
      const dateObj = new Date(year, month - 1, day);

      return dateObj.getDate() === day &&
         dateObj.getMonth() === month - 1 &&
         dateObj.getFullYear() === year;
   };

   // Validation function
   const validateForm = () => {
      const errors = [];

      if (!name.trim()) errors.push('Name is required');
      if (!selectedBranch) errors.push('Branch is required');
      if (!cgpa.trim()) errors.push('CGPA is required');
      if (!selectedSemester) errors.push('Semester is required');
      if (!tenthPercentage.trim()) errors.push('10th percentage is required');
      if (!twelfthPercentage.trim()) errors.push('12th percentage is required');
      if (!collegeEmail.trim()) errors.push('College email is required');
      if (!personalEmail.trim()) errors.push('Personal email is required');
      if (!phoneNumber.trim()) errors.push('Phone number is required');
      if (!collegeId.trim()) errors.push('College ID is required');
      if (!placementStatus) errors.push('Placement status is required');

      // New field validations
      if (!birthDate.trim()) errors.push('Birth date is required');
      if (!country.trim()) errors.push('Country is required');
      if (!state.trim()) errors.push('State is required');
      if (!city.trim()) errors.push('City is required');
      if (!district.trim()) errors.push('District is required');
      if (skills.length === 0) errors.push('At least one skill is required');

      // Validate CGPA (should be between 0-10)
      if (cgpa && (isNaN(cgpa) || parseFloat(cgpa) < 0 || parseFloat(cgpa) > 10)) {
         errors.push('CGPA should be between 0-10');
      }

      // Validate percentages (should be between 0-100)
      if (tenthPercentage && (isNaN(tenthPercentage) || parseFloat(tenthPercentage) < 0 || parseFloat(tenthPercentage) > 100)) {
         errors.push('10th percentage should be between 0-100');
      }

      if (twelfthPercentage && (isNaN(twelfthPercentage) || parseFloat(twelfthPercentage) < 0 || parseFloat(twelfthPercentage) > 100)) {
         errors.push('12th percentage should be between 0-100');
      }

      if (diplomaCgpa && (isNaN(diplomaCgpa) || parseFloat(diplomaCgpa) < 0 || parseFloat(diplomaCgpa) > 10)) {
         errors.push('Diploma CGPA should be between 0-10');
      }

      // Validate emails
      if (collegeEmail && !validateEmail(collegeEmail)) {
         errors.push('Please enter a valid college email address');
      }

      if (personalEmail && !validateEmail(personalEmail)) {
         errors.push('Please enter a valid personal email address');
      }

      // Validate phone number
      if (phoneNumber && !validatePhoneNumber(phoneNumber)) {
         errors.push('Please enter a valid 10-digit phone number');
      }

      // Validate birth date
      if (birthDate && !validateDate(birthDate)) {
         errors.push('Please enter a valid birth date in DD/MM/YYYY format');
      }

      return errors;
   };

   // Submit function
   const handleSubmit = async () => {
      const errors = validateForm();

      if (errors.length > 0) {
         Alert.alert('Validation Error', errors.join('\n'));
         return;
      }

      // Prepare data to match your Mongoose schema structure
      const formData = {
         // Direct fields matching your schema
         name: name.trim(),
         branch: selectedBranch,
         cgpa: parseFloat(cgpa),
         semester: parseInt(selectedSemester),
         percentage10: parseFloat(tenthPercentage),
         percentage12: parseFloat(twelfthPercentage),
         diplomaCgpa: diplomaCgpa ? parseFloat(diplomaCgpa) : undefined,
         collegeEmail: collegeEmail.trim(),
         personalEmail: personalEmail.trim(),
         phoneNumber: phoneNumber.trim(),
         collegeId: collegeId.trim(),
         placementStatus: placementStatus,

         // Convert date string to Date object
         birthDate: convertDateStringToDate(birthDate.trim()),

         country: country.trim(),
         state: state.trim(),
         city: city.trim(),
         district: district.trim(),
         skills: skills,

         // Store image URI directly as string
         profileImageUri: imageUri,

         // PDF file object structure
         pdfFile: pdfFile ? {
            name: pdfFile.name,
            size: pdfFile.size,
            type: pdfFile.type,
            uri: pdfFile.uri
         } : undefined
      };

      console.log('=== SENDING DATA TO API ===');
      console.log('Form Data:', JSON.stringify(formData, null, 2));
      console.log('===============================');

      try {
         const response = await axios.post('http://172.29.173.95:5000/api/studentsProfile', formData, {
            headers: {
               'Content-Type': 'application/json',
            },
            timeout: 10000
         });

         console.log('✅ Success:', response.data);
         Alert.alert('Success', 'Student data submitted successfully!');

         // Set submission state
         setSubmittedData(formData);
         setIsSubmitted(true);

      } catch (error) {
         console.error('❌ Full Error:', error);

         if (error.response) {
            console.error('Response Error:', error.response.data);
            console.error('Status Code:', error.response.status);
            Alert.alert('Error', `Server Error: ${error.response.data.message || 'Unknown error'}`);
         } else if (error.request) {
            console.error('Network Error - No Response:', error.request);
            Alert.alert('Network Error', 'Could not connect to server. Please check your internet connection and server status.');
         } else {
            console.error('Request Setup Error:', error.message);
            Alert.alert('Error', `Request failed: ${error.message}`);
         }
      }
   };

   // Helper function to convert DD/MM/YYYY string to Date object
   const convertDateStringToDate = (dateString) => {
      const [day, month, year] = dateString.split('/').map(Number);
      return new Date(year, month - 1, day);
   };

   // Clear form function
   const clearForm = () => {
      setName("");
      setSelectedBranch("");
      setCgpa("");
      setSelectedSemester("");
      setTenthPercentage("");
      setTwelfthPercentage("");
      setDiplomaCgpa("");
      setImageUri(null);
      setPdfFile(null);
      setCollegeEmail("");
      setPersonalEmail("");
      setPhoneNumber("");
      setCollegeId("");
      setPlacementStatus("");
      setBirthDate("");
      setCountry("");
      setState("");
      setCity("");
      setDistrict("");
      setSkills([]);
      setNewSkill("");
      setIsSubmitted(false);
      setSubmittedData(null);

      Alert.alert('Form Cleared', 'All fields have been reset.');
   };

   // Function to render submitted data
   const renderSubmittedData = () => {
      if (!isSubmitted || !submittedData) return null;

      return (
         <View style={[styles.submittedDataContainer, IsWebView && styles.submittedDataContainerWeb]}>
            <Text style={styles.submittedDataTitle}>Submitted Data</Text>

            <View style={[styles.dataSection, IsWebView && styles.dataSectionWeb]}>
               <Text style={styles.dataSectionTitle}>Personal Information</Text>
               <Text style={styles.dataItem}>Name: {submittedData.name}</Text>
               <Text style={styles.dataItem}>Branch: {submittedData.branch}</Text>
               <Text style={styles.dataItem}>CGPA: {submittedData.cgpa}</Text>
               <Text style={styles.dataItem}>Semester: {submittedData.semester}</Text>
               <Text style={styles.dataItem}>10th Percentage: {submittedData.percentage10}%</Text>
               <Text style={styles.dataItem}>12th Percentage: {submittedData.percentage12}%</Text>
               {submittedData.diplomaCgpa && (
                  <Text style={styles.dataItem}>Diploma CGPA: {submittedData.diplomaCgpa}</Text>
               )}
               <Text style={styles.dataItem}>Birth Date: {submittedData.birthDate instanceof Date ? submittedData.birthDate.toLocaleDateString() : submittedData.birthDate}</Text>
            </View>

            <View style={[styles.dataSection, IsWebView && styles.dataSectionWeb]}>
               <Text style={styles.dataSectionTitle}>Contact Information</Text>
               <Text style={styles.dataItem}>College Email: {submittedData.collegeEmail}</Text>
               <Text style={styles.dataItem}>Personal Email: {submittedData.personalEmail}</Text>
               <Text style={styles.dataItem}>Phone: {submittedData.phoneNumber}</Text>
               <Text style={styles.dataItem}>College ID: {submittedData.collegeId}</Text>
            </View>

            <View style={[styles.dataSection, IsWebView && styles.dataSectionWeb]}>
               <Text style={styles.dataSectionTitle}>Location</Text>
               <Text style={styles.dataItem}>Country: {submittedData.country}</Text>
               <Text style={styles.dataItem}>State: {submittedData.state}</Text>
               <Text style={styles.dataItem}>City: {submittedData.city}</Text>
               <Text style={styles.dataItem}>District: {submittedData.district}</Text>
            </View>

            <View style={[styles.dataSection, IsWebView && styles.dataSectionWeb]}>
               <Text style={styles.dataSectionTitle}>Skills</Text>
               <View style={styles.submittedSkillsContainer}>
                  {submittedData.skills && submittedData.skills.map((skill, index) => (
                     <View key={index} style={styles.submittedSkillTag}>
                        <Text style={styles.submittedSkillText}>{skill}</Text>
                     </View>
                  ))}
               </View>
            </View>

            <View style={[styles.dataSection, IsWebView && styles.dataSectionWeb]}>
               <Text style={styles.dataSectionTitle}>Placement Status</Text>
               <Text style={styles.dataItem}>Status: {submittedData.placementStatus === 'done' ? 'Placement Done' : 'Placement in Process'}</Text>
            </View>

            {submittedData.pdfFile && (
               <View style={[styles.dataSection, IsWebView && styles.dataSectionWeb]}>
                  <Text style={styles.dataSectionTitle}>Documents</Text>
                  <Text style={styles.dataItem}>Resume: {submittedData.pdfFile.name}</Text>
               </View>
            )}
         </View>
      );
   };

   const currentStyles = StyleSheet.create({
      ...styles,
      // Dynamic responsive styles
      containerResponsive: {
         ...styles.container,
         ...(IsWebView && {
            paddingHorizontal: screenData.width > 1200 ? 100 : screenData.width > 768 ? 50 : 20,
            maxWidth: screenData.width > 1200 ? 1200 : '100%',
            alignSelf: 'center',
         })
      },
      inputContainerResponsive: {
         ...styles.Inputcontainer,
         ...(IsWebView && screenData.width > 768 && {
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
         })
      }
   });

   return (
      <SafeAreaView style={currentStyles.containerResponsive}>
         <View style={[styles.contentWrapper, IsWebView && styles.contentWrapperWeb]}>
            <View style={styles.header}>
               <Text style={styles.headertext}>Profile</Text>
            </View>
            
            <ScrollView 
               showsVerticalScrollIndicator={false}
               contentContainerStyle={[
                  styles.scrollContent,
                  IsWebView && styles.scrollContentWeb
               ]}
            >
               <View style={[styles.profile, IsWebView && styles.profileWeb]}>
                  <TouchableOpacity onPress={chooseImage}>
                     <Image
                        source={
                           imageUri
                              ? { uri: imageUri }
                              : require("../img/freepik__an-abstract-placementhub-logo-featuring-interconne__28289.png")
                        }
                        resizeMode="cover"
                        style={[styles.image, IsWebView && styles.imageWeb]}
                     />
                  </TouchableOpacity>
                  <View style={styles.namesection}>
                     <Text style={[styles.StudentName, IsWebView && styles.StudentNameWeb]}>
                        {name || "Nandan Ladani"}
                     </Text>
                     <Text style={[styles.StudentBranch, IsWebView && styles.StudentBranchWeb]}>
                        {selectedBranch || "Information Technology"}
                     </Text>
                     <Text style={[styles.who, IsWebView && styles.whoWeb]}>Student</Text>
                  </View>
               </View>

               <View style={[styles.Inputcontainer, IsWebView && screenData.width > 768 && styles.InputcontainerWeb]}>
                  {/* Form sections in grid layout for web */}
                  <View style={[styles.formSection, IsWebView && screenData.width > 768 && styles.formSectionWeb]}>
                     <Text style={[styles.inputTitle, IsWebView && styles.inputTitleWeb]}>Personal Details</Text>

                     <Text style={styles.lable}>Name: </Text>
                     <TextInput
                        style={[styles.input, IsWebView && styles.inputWeb]}
                        placeholder="Enter your name"
                        value={name}
                        onChangeText={setName}
                        placeholderTextColor="#48579f"
                     />

                     <Text style={styles.lable}>Birth Date: </Text>
                     <TextInput
                        style={[styles.input, IsWebView && styles.inputWeb]}
                        placeholder="DD/MM/YYYY"
                        value={birthDate}
                        onChangeText={setBirthDate}
                        placeholderTextColor="#48579f"
                        maxLength={10}
                     />

                     <Text style={styles.lable}>Branch: </Text>
                     <View style={[styles.input, IsWebView && styles.inputWeb]}>
                        <Picker
                           selectedValue={selectedBranch}
                           onValueChange={(itemValue) => setSelectedBranch(itemValue)}
                           style={IsWebView && styles.pickerWeb}
                        >
                           <Picker.Item label="-- Select Branch --" value="" />
                           <Picker.Item label="Computer Science" value="Computer Science" />
                           <Picker.Item label="Information Technology" value="Information Technology" />
                           <Picker.Item label="Electronics" value="Electronics" />
                           <Picker.Item label="Mechanical" value="Mechanical" />
                           <Picker.Item label="Civil" value="Civil" />
                           <Picker.Item label="Electrical" value="Electrical" />
                        </Picker>
                     </View>

                     <Text style={styles.lable}>CGPA: </Text>
                     <TextInput
                        style={[styles.input, IsWebView && styles.inputWeb]}
                        placeholder="Enter your CGPA (0-10)"
                        value={cgpa}
                        onChangeText={setCgpa}
                        placeholderTextColor="#48579f"
                        keyboardType="numeric"
                     />

                     <Text style={styles.lable}>Semester: </Text>
                     <View style={[styles.input, IsWebView && styles.inputWeb]}>
                        <Picker
                           selectedValue={selectedSemester}
                           onValueChange={(itemValue) => setSelectedSemester(itemValue)}
                           style={IsWebView && styles.pickerWeb}
                        >
                           <Picker.Item label="-- Select Semester --" value="" />
                           <Picker.Item label="1st Semester" value="1" />
                           <Picker.Item label="2nd Semester" value="2" />
                           <Picker.Item label="3rd Semester" value="3" />
                           <Picker.Item label="4th Semester" value="4" />
                           <Picker.Item label="5th Semester" value="5" />
                           <Picker.Item label="6th Semester" value="6" />
                           <Picker.Item label="7th Semester" value="7" />
                           <Picker.Item label="8th Semester" value="8" />
                        </Picker>
                     </View>

                     <Text style={styles.lable}>10th Percentage: </Text>
                     <TextInput
                        style={[styles.input, IsWebView && styles.inputWeb]}
                        placeholder="Enter your 10th percentage"
                        value={tenthPercentage}
                        onChangeText={setTenthPercentage}
                        placeholderTextColor="#48579f"
                        keyboardType="numeric"
                     />

                     <Text style={styles.lable}>12th Percentage: </Text>
                     <TextInput
                        style={[styles.input, IsWebView && styles.inputWeb]}
                        placeholder="Enter your 12th percentage"
                        value={twelfthPercentage}
                        onChangeText={setTwelfthPercentage}
                        placeholderTextColor="#48579f"
                        keyboardType="numeric"
                     />

                     <Text style={styles.lable}>Diploma CGPA (Optional): </Text>
                     <TextInput
                        style={[styles.input, IsWebView && styles.inputWeb]}
                        placeholder="Enter your Diploma CGPA (if applicable)"
                        value={diplomaCgpa}
                        onChangeText={setDiplomaCgpa}
                        placeholderTextColor="#48579f"
                        keyboardType="numeric"
                     />
                  </View>

                  {/* Location Information Section */}
                  <View style={[styles.formSection, IsWebView && screenData.width > 768 && styles.formSectionWeb]}>
                     <Text style={[styles.inputTitle, IsWebView && styles.inputTitleWeb]}>Location Information</Text>

                     <Text style={styles.lable}>Country: </Text>
                     <TextInput
                        style={[styles.input, IsWebView && styles.inputWeb]}
                        placeholder="Enter your country"
                        value={country}
                        onChangeText={setCountry}
                        placeholderTextColor="#48579f"
                     />

                     <Text style={styles.lable}>State: </Text>
                     <TextInput
                        style={[styles.input, IsWebView && styles.inputWeb]}
                        placeholder="Enter your state"
                        value={state}
                        onChangeText={setState}
                        placeholderTextColor="#48579f"
                     />

                     <Text style={styles.lable}>City: </Text>
                     <TextInput
                        style={[styles.input, IsWebView && styles.inputWeb]}
                        placeholder="Enter your city"
                        value={city}
                        onChangeText={setCity}
                        placeholderTextColor="#48579f"
                     />

                     <Text style={styles.lable}>District: </Text>
                     <TextInput
                        style={[styles.input, IsWebView && styles.inputWeb]}
                        placeholder="Enter your district"
                        value={district}
                        onChangeText={setDistrict}
                        placeholderTextColor="#48579f"
                     />

                     {/* Contact Information Section */}
                     <Text style={[styles.inputTitle, IsWebView && styles.inputTitleWeb]}>Contact Information</Text>

                     <Text style={styles.lable}>College Email: </Text>
                     <TextInput
                        style={[styles.input, IsWebView && styles.inputWeb]}
                        placeholder="Enter your college email"
                        value={collegeEmail}
                        onChangeText={setCollegeEmail}
                        placeholderTextColor="#48579f"
                        keyboardType="email-address"
                        autoCapitalize="none"
                     />

                     <Text style={styles.lable}>Personal Email: </Text>
                     <TextInput
                        style={[styles.input, IsWebView && styles.inputWeb]}
                        placeholder="Enter your personal email"
                        value={personalEmail}
                        onChangeText={setPersonalEmail}
                        placeholderTextColor="#48579f"
                        keyboardType="email-address"
                        autoCapitalize="none"
                     />

                     <Text style={styles.lable}>Phone Number: </Text>
                     <TextInput
                        style={[styles.input, IsWebView && styles.inputWeb]}
                        placeholder="Enter your 10-digit phone number"
                        value={phoneNumber}
                        onChangeText={setPhoneNumber}
                        placeholderTextColor="#48579f"
                        keyboardType="phone-pad"
                        maxLength={10}
                     />

                     <Text style={styles.lable}>College ID: </Text>
                     <TextInput
                        style={[styles.input, IsWebView && styles.inputWeb]}
                        placeholder="Enter your college ID"
                        value={collegeId}
                        onChangeText={setCollegeId}
                        placeholderTextColor="#48579f"
                     />
                  </View>

                  {/* Skills and Status Section */}
                  <View style={[styles.formSection, IsWebView && screenData.width > 768 && styles.formSectionFullWidth]}>
                     {/* Skills Section */}
                     <Text style={[styles.inputTitle, IsWebView && styles.inputTitleWeb]}>Skills</Text>

                     <Text style={styles.lable}>Add Skills: </Text>
                     <View style={[styles.skillInputContainer, IsWebView && styles.skillInputContainerWeb]}>
                        <TextInput
                           style={[styles.skillInput, IsWebView && styles.skillInputWeb]}
                           placeholder="Enter a skill"
                           value={newSkill}
                           onChangeText={setNewSkill}
                           placeholderTextColor="#48579f"
                        />
                        <TouchableOpacity style={[styles.addSkillButton, IsWebView && styles.addSkillButtonWeb]} onPress={addSkill}>
                           <Text style={styles.addSkillButtonText}>Add</Text>
                        </TouchableOpacity>
                     </View>

                     {skills.length > 0 && (
                        <View style={[styles.skillsContainer, IsWebView && styles.skillsContainerWeb]}>
                           {skills.map((skill, index) => (
                              <View key={index} style={[styles.skillTag, IsWebView && styles.skillTagWeb]}>
                                 <Text style={styles.skillText}>{skill}</Text>
                                 <TouchableOpacity
                                    onPress={() => removeSkill(skill)}
                                    style={styles.removeSkillButton}
                                 >
                                    <Text style={styles.removeSkillText}>×</Text>
                                 </TouchableOpacity>
                              </View>
                           ))}
                        </View>
                     )}

                     {/* Placement Status Section */}
                     <Text style={[styles.inputTitle, IsWebView && styles.inputTitleWeb]}>Placement Status</Text>

                     <View style={[styles.radioContainer, IsWebView && styles.radioContainerWeb]}>
                        <TouchableOpacity
                           style={[styles.radioButton, IsWebView && styles.radioButtonWeb]}
                           onPress={() => setPlacementStatus("done")}
                        >
                           <View style={[styles.radioCircle, placementStatus === "done" && styles.radioCircleSelected]}>
                              {placementStatus === "done" && <View style={styles.radioDot} />}
                           </View>
                           <Text style={[styles.radioText, IsWebView && styles.radioTextWeb]}>Placement Done</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                           style={[styles.radioButton, IsWebView && styles.radioButtonWeb]}
                           onPress={() => setPlacementStatus("in-process")}
                        >
                           <View style={[styles.radioCircle, placementStatus === "in-process" && styles.radioCircleSelected]}>
                              {placementStatus === "in-process" && <View style={styles.radioDot} />}
                           </View>
                           <Text style={[styles.radioText, IsWebView && styles.radioTextWeb]}>Placement in Process</Text>
                        </TouchableOpacity>
                     </View>

                     {/* Resume/CV Upload Section */}
                     <Text style={[styles.inputTitle, IsWebView && styles.inputTitleWeb]}>Documents</Text>

                     <Text style={styles.lable}>Resume/CV: </Text>
                     <TouchableOpacity 
                        style={[styles.resumeUploadContainer, IsWebView && styles.resumeUploadContainerWeb]} 
                        onPress={pickAndUploadPdf}
                     >
                        <View style={styles.uploadIconContainer}>
                           <Text style={styles.uploadIcon}>📄</Text>
                        </View>
                        <View style={styles.uploadTextContainer}>
                           {pdfFile ? (
                              <>
                                 <Text style={[styles.uploadedFileName, IsWebView && styles.uploadedFileNameWeb]}>{pdfFile.name}</Text>
                                 <Text style={[styles.uploadedFileSize, IsWebView && styles.uploadedFileSizeWeb]}>
                                    {(pdfFile.size / 1024 / 1024).toFixed(2)} MB • PDF
                                 </Text>
                                 <Text style={styles.changeFileText}>Tap to change file</Text>
                              </>
                           ) : (
                              <>
                                 <Text style={[styles.uploadTitle, IsWebView && styles.uploadTitleWeb]}>Upload your Resume/CV</Text>
                                 <Text style={[styles.uploadSubtitle, IsWebView && styles.uploadSubtitleWeb]}>Tap to browse and select PDF file</Text>
                                 <Text style={styles.uploadHint}>Supported format: PDF (Max 10MB)</Text>
                              </>
                           )}
                        </View>
                        <View style={styles.uploadStatusContainer}>
                           {pdfFile ? (
                              <View style={styles.successIndicator}>
                                 <Text style={styles.checkmark}>✓</Text>
                              </View>
                           ) : (
                              <View style={styles.uploadArrow}>
                                 <Text style={styles.arrowText}>⬆</Text>
                              </View>
                           )}
                        </View>
                     </TouchableOpacity>

                     {/* Submit and Clear Buttons */}
                     <View style={[styles.buttonContainer, IsWebView && styles.buttonContainerWeb]}>
                        <TouchableOpacity style={[styles.submitButton, IsWebView && styles.submitButtonWeb]} onPress={handleSubmit}>
                           <Text style={[styles.submitButtonText, IsWebView && styles.submitButtonTextWeb]}>Submit Profile</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={[styles.clearButton, IsWebView && styles.clearButtonWeb]} onPress={clearForm}>
                           <Text style={[styles.clearButtonText, IsWebView && styles.clearButtonTextWeb]}>Clear Form</Text>
                        </TouchableOpacity>
                     </View>
                  </View>

                  {/* Render submitted data */}
                  {renderSubmittedData()}

               </View>
            </ScrollView>
         </View>
      </SafeAreaView>
   );
}

const styles = StyleSheet.create({
   container: {
      flex: 1,
      backgroundColor: theme.colors.MainBackroundColor,
   },
   contentWrapper: {
      flex: 1,
      paddingHorizontal: 20,
   },
   contentWrapperWeb: {
      paddingHorizontal: 0,
      maxWidth: 1200,
      alignSelf: 'center',
      width: '100%',
   },
   scrollContent: {
      paddingBottom: 30,
   },
   scrollContentWeb: {
      paddingHorizontal: 40,
      paddingBottom: 50,
   },
   header: {
      paddingVertical: IsWebView ? 20 : 10,
      alignItems: 'center',
      marginBottom: IsWebView ? 30 : 20,
   },
   headertext: {
      fontSize: IsWebView ? 32 : theme.fontSize.HeaderFontSize,
      fontWeight: theme.fontWeight.HeaderFontWeigtht,
      color: '#2d3748',
   },
   profile: {
      alignItems: 'center',
      marginBottom: IsWebView ? 40 : 25,
   },
   profileWeb: {
      paddingVertical: 20,
      backgroundColor: '#ffffff',
      borderRadius: 16,
      marginBottom: 30,
      ...Platform.select({
         web: {
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
         },
         default: {
            elevation: 4,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
         }
      }),
   },
   image: {
      height: 120,
      width: 120,
      borderRadius: 100,
      borderWidth: 4,
      borderColor: theme.colors.ButtonColor,
   },
   imageWeb: {
      height: 150,
      width: 150,
      borderRadius: 75,
      borderWidth: 5,
      ...Platform.select({
         web: {
            cursor: 'pointer',
            transition: 'transform 0.2s ease',
            '&:hover': {
               transform: 'scale(1.05)',
            },
         }
      }),
   },
   namesection: {
      marginTop: 10,
      alignItems: 'center',
   },
   StudentName: {
      fontSize: 20,
      textAlign: 'center',
      fontWeight: '800',
      color: '#2d3748',
   },
   StudentNameWeb: {
      fontSize: 28,
      marginBottom: 5,
   },
   StudentBranch: {
      fontSize: 18,
      textAlign: 'center',
      fontWeight: '600',
      color: theme.colors.IconsBg,
   },
   StudentBranchWeb: {
      fontSize: 20,
      marginBottom: 3,
   },
   who: {
      fontSize: 17,
      textAlign: 'center',
      fontWeight: '600',
      color: theme.colors.IconsBg,
   },
   whoWeb: {
      fontSize: 18,
   },
   Inputcontainer: {
      flex: 1,
   },
   InputcontainerWeb: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      gap: 20,
   },
   formSection: {
      marginBottom: 20,
   },
   formSectionWeb: {
      flex: 1,
      minWidth: '48%',
      backgroundColor: '#ffffff',
      borderRadius: 16,
      padding: 24,
      ...Platform.select({
         web: {
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
         },
         default: {
            elevation: 3,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 6,
         }
      }),
   },
   formSectionFullWidth: {
      minWidth: '100%',
   },
   inputTitle: {
      fontSize: 20,
      fontWeight: '700',
      marginBottom: 20,
      marginTop: 10,
      color: '#2d3748',
   },
   inputTitleWeb: {
      fontSize: 24,
      marginBottom: 25,
      borderBottomWidth: 2,
      borderBottomColor: '#e2e8f0',
      paddingBottom: 10,
   },
   lable: {
      fontSize: 16,
      fontWeight: '600',
      paddingVertical: 8,
      color: '#4a5568',
   },
   input: {
      backgroundColor: '#ffffff',
      borderRadius: 8,
      paddingHorizontal: 15,
      borderWidth: 1.6,
      borderColor: '#e6e9f4',
      fontSize: 16,
      fontWeight: '500',
      marginBottom: 15,
      height: 48,
   },
   inputWeb: {
      height: 52,
      borderRadius: 12,
      paddingHorizontal: 18,
      fontSize: 16,
      borderWidth: 2,
      ...Platform.select({
         web: {
            outlineStyle: 'none',
            transition: 'all 0.2s ease',
            '&:focus': {
               borderColor: theme.colors.ButtonColor,
               boxShadow: `0 0 0 3px ${theme.colors.ButtonColor}20`,
            },
            '&:hover': {
               borderColor: '#cbd5e0',
            },
         }
      }),
   },
   pickerWeb: {
      ...Platform.select({
         web: {
            color: '#2d3748',
            fontSize: 16,
         }
      }),
   },
   // Skills input styles
   skillInputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 15,
   },
   skillInputContainerWeb: {
      marginBottom: 20,
   },
   skillInput: {
      flex: 1,
      backgroundColor: '#ffffff',
      borderRadius: 8,
      paddingHorizontal: 15,
      borderWidth: 1.6,
      borderColor: '#e6e9f4',
      fontSize: 16,
      fontWeight: '500',
      height: 48,
      marginRight: 12,
   },
   skillInputWeb: {
      height: 52,
      borderRadius: 12,
      paddingHorizontal: 18,
      borderWidth: 2,
      ...Platform.select({
         web: {
            outlineStyle: 'none',
            transition: 'all 0.2s ease',
            '&:focus': {
               borderColor: theme.colors.ButtonColor,
               boxShadow: `0 0 0 3px ${theme.colors.ButtonColor}20`,
            },
         }
      }),
   },
   addSkillButton: {
      backgroundColor: '#667eea',
      borderRadius: 8,
      paddingVertical: 14,
      paddingHorizontal: 24,
      justifyContent: 'center',
      alignItems: 'center',
   },
   addSkillButtonWeb: {
      borderRadius: 12,
      paddingVertical: 16,
      paddingHorizontal: 28,
      ...Platform.select({
         web: {
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            '&:hover': {
               backgroundColor: '#5a67d8',
               transform: 'translateY(-1px)',
            },
         }
      }),
   },
   addSkillButtonText: {
      color: '#ffffff',
      fontSize: 16,
      fontWeight: '600',
   },
   skillsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom: 20,
   },
   skillsContainerWeb: {
      marginBottom: 25,
   },
   skillTag: {
      backgroundColor: '#f0f4ff',
      borderRadius: 20,
      paddingVertical: 8,
      paddingHorizontal: 16,
      margin: 4,
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#667eea',
   },
   skillTagWeb: {
      paddingVertical: 10,
      paddingHorizontal: 18,
      margin: 6,
      borderRadius: 25,
      ...Platform.select({
         web: {
            transition: 'all 0.2s ease',
            '&:hover': {
               backgroundColor: '#e6edff',
               transform: 'translateY(-1px)',
            },
         }
      }),
   },
   skillText: {
      fontSize: 14,
      fontWeight: '500',
      color: '#667eea',
      marginRight: 8,
   },
   removeSkillButton: {
      width: 18,
      height: 18,
      borderRadius: 9,
      backgroundColor: '#667eea',
      justifyContent: 'center',
      alignItems: 'center',
   },
   removeSkillText: {
      color: '#ffffff',
      fontSize: 12,
      fontWeight: 'bold',
   },
   // Radio button styles
   radioContainer: {
      marginBottom: 20,
   },
   radioContainerWeb: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginBottom: 25,
   },
   radioButton: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
      paddingVertical: 8,
   },
   radioButtonWeb: {
      marginBottom: 0,
      paddingVertical: 12,
      paddingHorizontal: 20,
      backgroundColor: '#f7fafc',
      borderRadius: 12,
      borderWidth: 2,
      borderColor: '#e2e8f0',
      minWidth: '45%',
      justifyContent: 'center',
      ...Platform.select({
         web: {
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            '&:hover': {
               backgroundColor: '#edf2f7',
               borderColor: '#cbd5e0',
            },
         }
      }),
   },
   radioCircle: {
      width: 22,
      height: 22,
      borderRadius: 11,
      borderWidth: 2,
      borderColor: '#e6e9f4',
      backgroundColor: '#ffffff',
      marginRight: 12,
      justifyContent: 'center',
      alignItems: 'center',
   },
   radioCircleSelected: {
      borderColor: '#667eea',
      backgroundColor: '#667eea',
   },
   radioDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: '#ffffff',
   },
   radioText: {
      fontSize: 16,
      fontWeight: '500',
      color: '#2d3748',
   },
   radioTextWeb: {
      fontSize: 16,
      textAlign: 'center',
   },
   // Resume/CV Upload styles
   resumeUploadContainer: {
      backgroundColor: '#ffffff',
      borderRadius: 12,
      borderWidth: 2,
      borderColor: '#e6e9f4',
      borderStyle: 'dashed',
      marginBottom: 25,
      paddingVertical: 20,
      paddingHorizontal: 15,
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: 80,
   },
   resumeUploadContainerWeb: {
      borderRadius: 16,
      paddingVertical: 30,
      paddingHorizontal: 25,
      minHeight: 120,
      ...Platform.select({
         web: {
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            '&:hover': {
               borderColor: theme.colors.ButtonColor,
               backgroundColor: '#f8faff',
            },
         }
      }),
   },
   uploadIconContainer: {
      width: 50,
      height: 50,
      backgroundColor: '#f0f4ff',
      borderRadius: 25,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 15,
   },
   uploadIcon: {
      fontSize: 24,
   },
   uploadTextContainer: {
      flex: 1,
   },
   uploadTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: '#2d3748',
      marginBottom: 4,
   },
   uploadTitleWeb: {
      fontSize: 18,
   },
   uploadSubtitle: {
      fontSize: 14,
      color: '#718096',
      marginBottom: 4,
   },
   uploadSubtitleWeb: {
      fontSize: 16,
   },
   uploadHint: {
      fontSize: 12,
      color: '#a0aec0',
   },
   uploadedFileName: {
      fontSize: 16,
      fontWeight: '600',
      color: '#2d3748',
      marginBottom: 4,
   },
   uploadedFileNameWeb: {
      fontSize: 18,
   },
   uploadedFileSize: {
      fontSize: 14,
      color: '#4a5568',
      marginBottom: 4,
   },
   uploadedFileSizeWeb: {
      fontSize: 16,
   },
   changeFileText: {
      fontSize: 12,
      color: '#667eea',
      fontStyle: 'italic',
   },
   uploadStatusContainer: {
      width: 40,
      height: 40,
      justifyContent: 'center',
      alignItems: 'center',
   },
   successIndicator: {
      width: 35,
      height: 35,
      backgroundColor: '#48bb78',
      borderRadius: 17.5,
      justifyContent: 'center',
      alignItems: 'center',
   },
   checkmark: {
      color: '#ffffff',
      fontSize: 18,
      fontWeight: 'bold',
   },
   uploadArrow: {
      width: 35,
      height: 35,
      backgroundColor: '#e6e9f4',
      borderRadius: 17.5,
      justifyContent: 'center',
      alignItems: 'center',
   },
   arrowText: {
      color: '#667eea',
      fontSize: 16,
      fontWeight: 'bold',
   },
   // Button styles
   buttonContainer: {
      marginTop: 25,
      marginBottom: 30,
   },
   buttonContainerWeb: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 20,
      marginTop: 35,
   },
   submitButton: {
      backgroundColor: '#667eea',
      borderRadius: 12,
      paddingVertical: 16,
      paddingHorizontal: 20,
      alignItems: 'center',
      marginBottom: 15,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
   },
   submitButtonWeb: {
      flex: 1,
      paddingVertical: 18,
      borderRadius: 16,
      marginBottom: 0,
      ...Platform.select({
         web: {
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            '&:hover': {
               backgroundColor: '#5a67d8',
               transform: 'translateY(-2px)',
               boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
            },
         }
      }),
   },
   submitButtonText: {
      color: '#ffffff',
      fontSize: 18,
      fontWeight: '700',
   },
   submitButtonTextWeb: {
      fontSize: 20,
   },
   clearButton: {
      backgroundColor: '#f7fafc',
      borderRadius: 12,
      paddingVertical: 16,
      paddingHorizontal: 20,
      alignItems: 'center',
      borderWidth: 2,
      borderColor: '#e2e8f0',
   },
   clearButtonWeb: {
      flex: 1,
      paddingVertical: 18,
      borderRadius: 16,
      ...Platform.select({
         web: {
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            '&:hover': {
               backgroundColor: '#edf2f7',
               borderColor: '#cbd5e0',
               transform: 'translateY(-1px)',
            },
         }
      }),
   },
   clearButtonText: {
      color: '#718096',
      fontSize: 16,
      fontWeight: '600',
   },
   clearButtonTextWeb: {
      fontSize: 18,
   },
   // Submitted data display styles
   submittedDataContainer: {
      backgroundColor: '#f8fafc',
      borderRadius: 12,
      padding: 20,
      marginTop: 25,
      borderWidth: 1,
      borderColor: '#e2e8f0',
   },
   submittedDataContainerWeb: {
      borderRadius: 16,
      padding: 30,
      marginTop: 35,
      ...Platform.select({
         web: {
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
         }
      }),
   },
   submittedDataTitle: {
      fontSize: 22,
      fontWeight: '700',
      color: '#2d3748',
      marginBottom: 25,
      textAlign: 'center',
   },
   dataSection: {
      marginBottom: 20,
   },
   dataSectionWeb: {
      marginBottom: 25,
   },
   dataSectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: '#4a5568',
      marginBottom: 12,
      borderBottomWidth: 1,
      borderBottomColor: '#e2e8f0',
      paddingBottom: 8,
   },
   dataItem: {
      fontSize: 16,
      color: '#2d3748',
      marginBottom: 6,
      paddingLeft: 15,
      lineHeight: 24,
   },
   submittedSkillsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      paddingLeft: 15,
   },
   submittedSkillTag: {
      backgroundColor: '#667eea',
      borderRadius: 15,
      paddingVertical: 6,
      paddingHorizontal: 12,
      margin: 3,
   },
   submittedSkillText: {
      color: '#ffffff',
      fontSize: 14,
      fontWeight: '500',
   },
});

export default Profile;