import React, { useState, useEffect } from 'react';
import {
   StyleSheet,
   View,
   Text,
   Dimensions,
   Platform,
   TouchableOpacity,
   SafeAreaView,
   TextInput,
   ScrollView,
   Image
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

// Custom responsive utilities for cross-platform compatibility
const getResponsiveSize = (size, dimension = 'width') => {
   const { width, height } = Dimensions.get('window');
   const baseWidth = 375; // iPhone 6/7/8 width as base
   const baseHeight = 667; // iPhone 6/7/8 height as base
   
   if (Platform.OS === 'web') {
      // For web, use viewport units but with min/max constraints
      if (dimension === 'width') {
         return Math.max(12, Math.min(size * (width / baseWidth), size * 2));
      } else {
         return Math.max(8, Math.min(size * (height / baseHeight), size * 2));
      }
   }
   
   // For mobile, use percentage-based sizing
   if (dimension === 'width') {
      return (size / baseWidth) * width;
   } else {
      return (size / baseHeight) * height;
   }
};

const wp = (percentage) => {
   const { width } = Dimensions.get('window');
   return (percentage / 100) * width;
};

const hp = (percentage) => {
   const { height } = Dimensions.get('window');
   return (percentage / 100) * height;
};

const { width, height } = Dimensions.get('window');

const isTablet = width >= 768;
const isIOS = Platform.OS === 'ios';
const isAndroid = Platform.OS === 'android';
const isWeb = Platform.OS === 'web';

// Mock data for job listings
const jobListings = [
   {
      id: 1,
      deadline: '2024-04-15',
      company: 'Tech Innovators Inc.',
      position: 'Software Engineer',
      package: '12 LPA',
      cgpaRequired: '8.0',
      backlogs: 'No backlogs',
      logo: 'https://via.placeholder.com/100x100/4A90E2/FFFFFF?text=TI'
   },
   {
      id: 2,
      deadline: '2024-04-20',
      company: 'Data Dynamics Corp.',
      position: 'Data Analyst',
      package: '10 LPA',
      cgpaRequired: '7.5',
      backlogs: 'No backlogs',
      logo: 'https://via.placeholder.com/100x100/50C878/FFFFFF?text=DD'
   },
   {
      id: 3,
      deadline: '2024-04-25',
      company: 'Cyber Solutions Ltd.',
      position: 'Cybersecurity Analyst',
      package: '15 LPA',
      cgpaRequired: '8.5',
      backlogs: 'No backlogs',
      logo: 'https://via.placeholder.com/100x100/FF6B6B/FFFFFF?text=CS'
   },
   {
      id: 4,
      deadline: '2024-04-30',
      company: 'Mobile Apps Inc.',
      position: 'Mobile Developer',
      package: '14 LPA',
      cgpaRequired: '7.8',
      backlogs: 'No backlogs',
      logo: 'https://via.placeholder.com/100x100/9B59B6/FFFFFF?text=MA'
   },
   {
      id: 5,
      deadline: '2024-05-05',
      company: 'Cloud Solutions Ltd.',
      position: 'Cloud Engineer',
      package: '16 LPA',
      cgpaRequired: '8.2',
      backlogs: 'No backlogs',
      logo: 'https://via.placeholder.com/100x100/E74C3C/FFFFFF?text=CL'
   }
];

const JobCard = ({ job, navigation }) => {
   const handleApplyNow = () => {
      if (navigation && navigation.navigate) {
         navigation.navigate('CompanyDetail', { jobId: job.id });
      } else {
         // Fallback for web or when navigation is not available
         console.log(`Applying for job: ${job.id}`);
      }
   };

   return (
      <View style={[styles.jobCard, isWeb && styles.jobCardWeb]}>
         <View style={styles.jobHeader}>
            <View style={styles.jobInfo}>
               <Text style={styles.deadline}>Deadline: {job.deadline}</Text>
               <Text style={styles.companyName}>{job.company}</Text>
               <Text style={styles.position}>{job.position} | {job.package}</Text>
            </View>
            <View style={styles.logoContainer}>
               <Image
                  source={{ uri: job.logo }}
                  style={styles.companyLogo}
                  resizeMode="contain"
                  onError={(error) => console.log('Image load error:', error)}
               />
            </View>
         </View>

         <View style={styles.eligibilitySection}>
            <Text style={styles.eligibilityTitle}>Check Eligibility</Text>
            <Text style={styles.eligibilityText}>
               Eligibility: {job.cgpaRequired} CGPA, {job.backlogs}
            </Text>
         </View>

         <TouchableOpacity style={styles.applyButton} onPress={handleApplyNow}>
            <Text style={styles.applyButtonText}>Apply Now</Text>
         </TouchableOpacity>
      </View>
   );
};

const Home = ({ navigation }) => {
   const [searchText, setSearchText] = useState('');
   const [screenData, setScreenData] = useState(Dimensions.get('window'));

   useEffect(() => {
      const onChange = (result) => {
         setScreenData(result.window);
      };

      const subscription = Dimensions.addEventListener('change', onChange);
      return () => subscription?.remove();
   }, []);

   const filteredJobs = jobListings.filter(job =>
      job.company.toLowerCase().includes(searchText.toLowerCase()) ||
      job.position.toLowerCase().includes(searchText.toLowerCase())
   );

   return (
      <SafeAreaView style={[styles.container, isWeb && styles.containerWeb]}>
         <View style={[styles.contentContainer, isWeb && styles.innerContainer]}>
            <View style={styles.header}>
               <Text style={styles.headerText}>Upcoming Drives</Text>
               <TouchableOpacity style={styles.iconContainer}>
                  <Icon name="notifications-outline" size={getResponsiveSize(24)} color="#000" />
               </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
               <View style={styles.search}>
                  <Icon name="search-outline" size={getResponsiveSize(20)} color="#48579f" />
                  <TextInput
                     style={styles.searchInput}
                     placeholder="Search for companies"
                     placeholderTextColor="#48579f"
                     value={searchText}
                     onChangeText={setSearchText}
                  />
               </View>
            </View>

            <ScrollView
               style={styles.scrollContainer}
               showsVerticalScrollIndicator={false}
               contentContainerStyle={[
                  styles.scrollContent,
                  isWeb && screenData.width > 1200 && styles.scrollContentGrid
               ]}
               nestedScrollEnabled={true}
               keyboardShouldPersistTaps="handled"
            >
               {filteredJobs.map((job) => (
                  <View
                     key={job.id}
                     style={[
                        isWeb && screenData.width > 1200 && styles.gridItem
                     ]}
                  >
                     <JobCard job={job} navigation={navigation} />
                  </View>
               ))}
            </ScrollView>
         </View>
      </SafeAreaView>
   );
};

const styles = StyleSheet.create({
   container: {
      flex: 1,
      backgroundColor: '#f8f9fc',
   },
   containerWeb: {
      minHeight: '100vh',
      alignSelf: 'center',
      width: '100%',
      maxWidth: '100%',
   },
   contentContainer: {
      flex: 1,
      paddingHorizontal: isWeb ? 20 : 16,
      paddingTop: Platform.OS === 'android' ? 10 : 0,
   },
   innerContainer: {
      paddingHorizontal: screenData => screenData.width > 1200 ? 100 : 20,
      maxWidth: 1400,
      alignSelf: 'center',
   },
   header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: isWeb ? 60 : hp('8%'),
      marginBottom: 15,
      paddingTop: isWeb ? 20 : 0,
   },
   headerText: {
      fontSize: isWeb ? 28 : getResponsiveSize(24),
      fontWeight: '700',
      color: '#2d3748',
      flex: 1,
      textAlign: 'center',
   },
   iconContainer: {
      padding: 8,
      borderRadius: 20,
      backgroundColor: 'rgba(96, 122, 251, 0.1)',
   },
   searchContainer: {
      marginBottom: 20,
   },
   search: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#e6e9f4',
      borderRadius: 12,
      paddingHorizontal: 16,
      paddingVertical: isWeb ? 14 : 6,
      borderWidth: 1,
      borderColor: '#e6e9f4',
      ...(isWeb ? {
         boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      marginTop:10,
      } : {
         elevation: 3,
         shadowColor: '#000',
         shadowOffset: { width: 0, height: 2 },
         shadowOpacity: 0.1,
         shadowRadius: 4,
      }),
   },
   searchInput: {
      flex: 1,
      fontSize: getResponsiveSize(16),
      marginLeft: 12,
      color: '#48579f',
      fontWeight: '500',
      ...(isWeb && {
         outlineStyle: 'none',
      }),
   },
   scrollContainer: {
      flex: 1,
   },
   scrollContent: {
      paddingBottom: Platform.OS === 'ios' ? 34 : 20, // Account for home indicator
      flexGrow: 1,
   },
   scrollContentGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
   },
   gridItem: {
      width: '48%',
      marginBottom: 16,
   },
   jobCard: {
      backgroundColor: '#ffffff',
      borderRadius: 16,
      marginBottom: 16,
      padding: isWeb ? 24 : 16,
      borderWidth: 1,
      borderColor: '#e2e8f0',
      ...(isWeb ? {
         boxShadow: '0 4px 6px rgba(0, 0, 0, 0.07)',
         transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      } : {
       
     
      }),
   },
   jobCardWeb: {
      cursor: 'pointer',
      '&:hover': {
         transform: 'translateY(-4px)',
         boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
      },
   },
   jobHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 16,
   },
   jobInfo: {
      flex: 1,
      paddingRight: 12,
   },
   deadline: {
      fontSize: getResponsiveSize(13),
      color: '#718096',
      marginBottom: 4,
      fontWeight: '500',
   },
   companyName: {
      fontSize: getResponsiveSize(18),
      fontWeight: '700',
      color: '#2d3748',
      marginBottom: 4,
      lineHeight: getResponsiveSize(22),
   },
   position: {
      fontSize: getResponsiveSize(15),
      color: '#4a5568',
      fontWeight: '600',
      lineHeight: getResponsiveSize(20),
   },
   logoContainer: {
      width: isWeb ? 64 : 56,
      height: isWeb ? 64 : 56,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#f7fafc',
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#e2e8f0',
   },
   companyLogo: {
      width: isWeb ? 48 : 40,
      height: isWeb ? 48 : 40,
      borderRadius: 6,
   },
   eligibilitySection: {
      backgroundColor: '#f7fafc',
      borderRadius: 8,
      padding: 12,
      marginBottom: 16,
   },
   eligibilityTitle: {
      fontSize: getResponsiveSize(14),
      fontWeight: '600',
      color: '#2d3748',
      marginBottom: 4,
   },
   eligibilityText: {
      fontSize: getResponsiveSize(13),
      color: '#718096',
      lineHeight: getResponsiveSize(18),
      fontWeight: '500',
   },
   applyButton: {
      backgroundColor: '#607afb',
      borderRadius: 10,
      paddingVertical: isWeb ? 16 : 12,
      paddingHorizontal: 24,
      alignItems: 'center',
      justifyContent: 'center',
      ...(isWeb ? {
         cursor: 'pointer',
         transition: 'all 0.2s ease',
         '&:hover': {
            backgroundColor: '#4c63d2',
            transform: 'translateY(-1px)',
         },
      } : {}),
   },
   applyButtonText: {
      color: '#ffffff',
      fontSize: getResponsiveSize(16),
      fontWeight: '700',
   },
});

export default Home;