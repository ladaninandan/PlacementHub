import React, { useState } from 'react';
import {
   StyleSheet,
   View,
   Text,
   ScrollView,
   TouchableOpacity,
   SafeAreaView,
   TextInput,
   Image,
   Modal,
   Alert,
   Linking,
   Dimensions,
   Platform
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {
   widthPercentageToDP as wp,
   heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const { width } = Dimensions.get('window');

// Mock detailed company data
const companyDetails = {
   1: {
      id: 1,
      company: 'Tech Innovators Inc.',
      position: 'Software Engineer',
      package: '12 LPA',
      deadline: '2024-04-15',
      logo: require('../img/freepik__an-abstract-placementhub-logo-featuring-interconne__28289.png'),
      website: 'https://www.techinnovators.com',
      linkedin: 'https://www.linkedin.com/company/tech-innovators-inc',
      aboutCompany: 'Tech Innovators Inc. is a leading technology company specializing in cutting-edge software solutions. We are committed to innovation and excellence in delivering world-class products.',
      companySize: '500-1000 employees',
      founded: '2010',
      headquarters: 'Bangalore, India',
      industry: 'Information Technology',
      jobDescription: 'We are looking for a passionate Software Engineer to join our dynamic team. You will be responsible for developing high-quality software solutions and working with cross-functional teams.',
      requirements: [
         'Bachelor\'s degree in Computer Science or related field',
         'Proficiency in Java, Python, or JavaScript',
         'Experience with databases and web technologies',
         'Strong problem-solving skills',
         'Excellent communication skills'
      ],
      benefits: [
         'Competitive salary and benefits',
         'Health insurance',
         'Flexible working hours',
         'Professional development opportunities',
         'Modern office environment'
      ],
      eligibility: {
         cgpa: '8.0',
         backlogs: 'No backlogs',
         branch: 'CSE, IT, ECE',
         passingYear: '2024'
      },
      workEnvironment: [
         // require('../img/office1.jpg'),
         // require('../img/office2.jpg'),
         // require('../img/office3.jpg')
      ],
      reviews: [
         {
            id: 1,
            name: 'Rahul Sharma',
            rating: 4,
            review: 'Great company culture and learning opportunities. Management is supportive.',
            date: '2024-03-15'
         },
         {
            id: 2,
            name: 'Priya Patel',
            rating: 5,
            review: 'Excellent work-life balance and innovative projects. Highly recommend!',
            date: '2024-03-10'
         }
      ],
      jdPdf: 'https://example.com/job-description.pdf'
   },
   2: {
      id: 2,
      company: 'Data Dynamics Corp.',
      position: 'Data Analyst',
      package: '10 LPA',
      deadline: '2024-04-20',
      logo: require('../img/freepik__an-abstract-placementhub-logo-featuring-interconne__28289.png'),
      website: 'https://www.datadynamics.com',
      linkedin: 'https://www.linkedin.com/company/data-dynamics-corp',
      aboutCompany: 'Data Dynamics Corp. is a data-driven company that helps businesses make informed decisions through advanced analytics and business intelligence solutions.',
      companySize: '200-500 employees',
      founded: '2015',
      headquarters: 'Mumbai, India',
      industry: 'Data Analytics',
      jobDescription: 'Join our analytics team as a Data Analyst. You will work with large datasets, create insights, and help drive business decisions.',
      requirements: [
         'Bachelor\'s degree in Statistics, Mathematics, or related field',
         'Proficiency in SQL, Python, R',
         'Experience with data visualization tools',
         'Strong analytical thinking',
         'Attention to detail'
      ],
      benefits: [
         'Competitive compensation',
         'Performance bonuses',
         'Learning and development budget',
         'Remote work options',
         'Team outings and events'
      ],
      eligibility: {
         cgpa: '7.5',
         backlogs: 'No backlogs',
         branch: 'CSE, IT, Mathematics, Statistics',
         passingYear: '2024'
      },
      workEnvironment: [
         // require('../img/office1.jpg'),
         // require('../img/office2.jpg')
      ],
      reviews: [
         {
            id: 1,
            name: 'Amit Kumar',
            rating: 4,
            review: 'Good learning environment with experienced mentors. Challenging projects.',
            date: '2024-03-12'
         }
      ],
      jdPdf: 'https://example.com/data-analyst-jd.pdf'
   },
   3: {
      id: 3,
      company: 'Cyber Solutions Ltd.',
      position: 'Cybersecurity Analyst',
      package: '15 LPA',
      deadline: '2024-04-25',
      logo: require('../img/freepik__an-abstract-placementhub-logo-featuring-interconne__28289.png'),
      website: 'https://www.cybersolutions.com',
      linkedin: 'https://www.linkedin.com/company/cyber-solutions-ltd',
      aboutCompany: 'Cyber Solutions Ltd. is a premier cybersecurity firm providing comprehensive security services to enterprises worldwide. We specialize in threat detection, incident response, vulnerability assessment, and security consulting services.',
      companySize: '100-300 employees',
      founded: '2018',
      headquarters: 'Hyderabad, India',
      industry: 'Cybersecurity & Information Security',
      jobDescription: 'We are seeking a skilled Cybersecurity Analyst to join our security operations center. You will monitor security events, analyze threats, conduct incident response, and help strengthen our clients\' security posture.',
      requirements: [
         'Bachelor\'s degree in Cybersecurity, Computer Science, or related field',
         'Knowledge of security frameworks and compliance standards',
         'Experience with SIEM tools and threat analysis',
         'Understanding of network security and penetration testing',
         'Security certifications (CISSP, CEH, CompTIA Security+) preferred'
      ],
      benefits: [
         'Highly competitive salary package',
         'Premium health insurance coverage',
         'Certification and training sponsorship',
         'Work-from-home flexibility',
         'Stock options and profit sharing',
         'State-of-the-art security lab access'
      ],
      eligibility: {
         cgpa: '8.5',
         backlogs: 'No backlogs',
         branch: 'CSE, IT, ECE, Cybersecurity',
         passingYear: '2024'
      },
      workEnvironment: [
         // require('../img/cyber-office1.jpg'),
         // require('../img/cyber-lab.jpg'),
         // require('../img/cyber-soc.jpg')
      ],
      reviews: [
         {
            id: 1,
            name: 'Karthik Reddy',
            rating: 5,
            review: 'Excellent exposure to latest cybersecurity tools and techniques. Great mentorship and career growth opportunities.',
            date: '2024-03-18'
         },
         {
            id: 2,
            name: 'Sneha Agarwal',
            rating: 4,
            review: 'Challenging work environment with real-world security scenarios. Good work-life balance and supportive team.',
            date: '2024-03-14'
         },
         {
            id: 3,
            name: 'Rohan Gupta',
            rating: 5,
            review: 'Top-notch security infrastructure to work with. Company invests heavily in employee development and certifications.',
            date: '2024-03-05'
         }
      ],
      jdPdf: 'https://example.com/cyber-solutions-analyst-jd.pdf'
   }
};

const CompanyDetailPage = ({ route, navigation }) => {
   const { jobId } = route.params;
   const company = companyDetails[jobId];

   const [applicationForm, setApplicationForm] = useState({
      fullName: '',
      email: '',
      phone: '',
      cgpa: '',
      resume: '',
      coverLetter: ''
   });

   const [showForm, setShowForm] = useState(false);
   const [showImages, setShowImages] = useState(false);
   const [selectedImage, setSelectedImage] = useState(null);

   const handleInputChange = (field, value) => {
      setApplicationForm(prev => ({
         ...prev,
         [field]: value
      }));
   };

   const handleSubmitApplication = () => {
      if (!applicationForm.fullName || !applicationForm.email || !applicationForm.phone) {
         Alert.alert('Error', 'Please fill all required fields');
         return;
      }

      Alert.alert(
         'Application Submitted!',
         `Your application for ${company.position} at ${company.company} has been submitted successfully. The company will review your application and get back to you soon.`,
         [{ text: 'OK', onPress: () => setShowForm(false) }]
      );

      // Reset form
      setApplicationForm({
         fullName: '',
         email: '',
         phone: '',
         cgpa: '',
         resume: '',
         coverLetter: ''
      });
   };

   const openLink = (url) => {
      Linking.openURL(url).catch(err => console.error('Failed to open URL:', err));
   };

   const renderStars = (rating) => {
      return Array.from({ length: 5 }, (_, index) => (
         <Icon
            key={index}
            name={index < rating ? 'star' : 'star-outline'}
            size={16}
            color="#FFD700"
         />
      ));
   };

   if (!company) {
      return (
         <SafeAreaView style={styles.container}>
            <Text>Company not found</Text>
         </SafeAreaView>
      );
   }

   return (
      <SafeAreaView style={styles.container}>
         {/* Header */}
         <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
               <Icon name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Company Details</Text>
            <View style={{ width: 24 }} />
         </View>

         <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            {/* Company Header */}
            <View style={styles.companyHeader}>
               <Image source={company.logo} style={styles.companyLogo} resizeMode="contain" />
               <View style={styles.companyInfo}>
                  <Text style={styles.companyName}>{company.company}</Text>
                  <Text style={styles.position}>{company.position}</Text>
                  <Text style={styles.package}>Package: {company.package}</Text>
                  <Text style={styles.deadline}>Deadline: {company.deadline}</Text>
               </View>
            </View>

            {/* Company Links */}
            <View style={styles.linksContainer}>
               <TouchableOpacity style={styles.linkButton} onPress={() => openLink(company.website)}>
                  <Icon name="globe-outline" size={20} color="#607afb" />
                  <Text style={styles.linkText}>Website</Text>
               </TouchableOpacity>
               <TouchableOpacity style={styles.linkButton} onPress={() => openLink(company.linkedin)}>
                  <Icon name="logo-linkedin" size={20} color="#607afb" />
                  <Text style={styles.linkText}>LinkedIn</Text>
               </TouchableOpacity>
               <TouchableOpacity style={styles.linkButton} onPress={() => openLink(company.jdPdf)}>
                  <Icon name="document-text-outline" size={20} color="#607afb" />
                  <Text style={styles.linkText}>Job Description PDF</Text>
               </TouchableOpacity>
            </View>

            {/* About Company */}
            <View style={styles.section}>
               <Text style={styles.sectionTitle}>About Company</Text>
               <Text style={styles.aboutText}>{company.aboutCompany}</Text>
               <View style={styles.companyStats}>
                  <Text style={styles.statText}>Company Size: {company.companySize}</Text>
                  <Text style={styles.statText}>Founded: {company.founded}</Text>
                  <Text style={styles.statText}>Headquarters: {company.headquarters}</Text>
                  <Text style={styles.statText}>Industry: {company.industry}</Text>
               </View>
            </View>

            {/* Job Description */}
            <View style={styles.section}>
               <Text style={styles.sectionTitle}>Job Description</Text>
               <Text style={styles.descriptionText}>{company.jobDescription}</Text>
            </View>

            {/* Requirements */}
            <View style={styles.section}>
               <Text style={styles.sectionTitle}>Requirements</Text>
               {company.requirements.map((req, index) => (
                  <View key={index} style={styles.requirementItem}>
                     <Text style={styles.bulletPoint}>•</Text>
                     <Text style={styles.requirementText}>{req}</Text>
                  </View>
               ))}
            </View>

            {/* Eligibility */}
            <View style={styles.section}>
               <Text style={styles.sectionTitle}>Eligibility Criteria</Text>
               <Text style={styles.eligibilityText}>CGPA: {company.eligibility.cgpa}+</Text>
               <Text style={styles.eligibilityText}>Backlogs: {company.eligibility.backlogs}</Text>
               <Text style={styles.eligibilityText}>Branch: {company.eligibility.branch}</Text>
               <Text style={styles.eligibilityText}>Passing Year: {company.eligibility.passingYear}</Text>
            </View>

            {/* Benefits */}
            <View style={styles.section}>
               <Text style={styles.sectionTitle}>Benefits & Perks</Text>
               {company.benefits.map((benefit, index) => (
                  <View key={index} style={styles.requirementItem}>
                     <Text style={styles.bulletPoint}>•</Text>
                     <Text style={styles.requirementText}>{benefit}</Text>
                  </View>
               ))}
            </View>

            {/* Work Environment Photos */}
            <View style={styles.section}>
               <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Work Environment</Text>
                  <TouchableOpacity onPress={() => setShowImages(true)}>
                     <Text style={styles.viewAllText}>View All</Text>
                  </TouchableOpacity>
               </View>
               <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {company.workEnvironment.map((image, index) => (
                     <TouchableOpacity
                        key={index}
                        onPress={() => {
                           setSelectedImage(image);
                           setShowImages(true);
                        }}
                     >
                        <Image source={image} style={styles.environmentImage} />
                     </TouchableOpacity>
                  ))}
               </ScrollView>
            </View>

            {/* Reviews */}
            <View style={styles.section}>
               <Text style={styles.sectionTitle}>Employee Reviews</Text>
               {company.reviews.map((review) => (
                  <View key={review.id} style={styles.reviewCard}>
                     <View style={styles.reviewHeader}>
                        <Text style={styles.reviewerName}>{review.name}</Text>
                        <View style={styles.starsContainer}>
                           {renderStars(review.rating)}
                        </View>
                     </View>
                     <Text style={styles.reviewText}>{review.review}</Text>
                     <Text style={styles.reviewDate}>{review.date}</Text>
                  </View>
               ))}
            </View>

            {/* Apply Button */}
            <TouchableOpacity
               style={styles.applyButton}
               onPress={() => setShowForm(true)}
            >
               <Text style={styles.applyButtonText}>Apply Now</Text>
            </TouchableOpacity>
         </ScrollView>

         {/* Application Form Modal */}
         <Modal
            visible={showForm}
            animationType="slide"
            presentationStyle="pageSheet"
         >
            <SafeAreaView style={styles.modalContainer}>
               <View style={styles.modalHeader}>
                  <TouchableOpacity onPress={() => setShowForm(false)}>
                     <Icon name="close" size={24} color="#000" />
                  </TouchableOpacity>
                  <Text style={styles.modalTitle}>Apply for {company.position}</Text>
                  <View style={{ width: 24 }} />
               </View>

               <ScrollView style={styles.formContainer}>
                  <View style={styles.inputGroup}>
                     <Text style={styles.inputLabel}>Full Name *</Text>
                     <TextInput
                        style={styles.textInput}
                        value={applicationForm.fullName}
                        onChangeText={(text) => handleInputChange('fullName', text)}
                        placeholder="Enter your full name"
                     />
                  </View>

                  <View style={styles.inputGroup}>
                     <Text style={styles.inputLabel}>Email *</Text>
                     <TextInput
                        style={styles.textInput}
                        value={applicationForm.email}
                        onChangeText={(text) => handleInputChange('email', text)}
                        placeholder="Enter your email"
                        keyboardType="email-address"
                     />
                  </View>

                  <View style={styles.inputGroup}>
                     <Text style={styles.inputLabel}>Phone Number *</Text>
                     <TextInput
                        style={styles.textInput}
                        value={applicationForm.phone}
                        onChangeText={(text) => handleInputChange('phone', text)}
                        placeholder="Enter your phone number"
                        keyboardType="phone-pad"
                     />
                  </View>

                  <View style={styles.inputGroup}>
                     <Text style={styles.inputLabel}>CGPA</Text>
                     <TextInput
                        style={styles.textInput}
                        value={applicationForm.cgpa}
                        onChangeText={(text) => handleInputChange('cgpa', text)}
                        placeholder="Enter your CGPA"
                        keyboardType="decimal-pad"
                     />
                  </View>

                  <View style={styles.inputGroup}>
                     <Text style={styles.inputLabel}>Resume Link</Text>
                     <TextInput
                        style={styles.textInput}
                        value={applicationForm.resume}
                        onChangeText={(text) => handleInputChange('resume', text)}
                        placeholder="Paste your resume link (Google Drive, etc.)"
                     />
                  </View>

                  <View style={styles.inputGroup}>
                     <Text style={styles.inputLabel}>Cover Letter</Text>
                     <TextInput
                        style={[styles.textInput, styles.textArea]}
                        value={applicationForm.coverLetter}
                        onChangeText={(text) => handleInputChange('coverLetter', text)}
                        placeholder="Write a brief cover letter..."
                        multiline
                        numberOfLines={4}
                     />
                  </View>

                  <TouchableOpacity
                     style={styles.submitButton}
                     onPress={handleSubmitApplication}
                  >
                     <Text style={styles.submitButtonText}>Submit Application</Text>
                  </TouchableOpacity>
               </ScrollView>
            </SafeAreaView>
         </Modal>

         {/* Image Gallery Modal */}
         <Modal
            visible={showImages}
            animationType="slide"
            presentationStyle="fullScreen"
         >
            <SafeAreaView style={styles.imageModalContainer}>
               <View style={styles.imageModalHeader}>
                  <TouchableOpacity onPress={() => setShowImages(false)}>
                     <Icon name="close" size={24} color="#fff" />
                  </TouchableOpacity>
                  <Text style={styles.imageModalTitle}>Work Environment</Text>
                  <View style={{ width: 24 }} />
               </View>
               <ScrollView
                  horizontal
                  pagingEnabled
                  showsHorizontalScrollIndicator={false}
                  style={styles.imageGallery}
               >
                  {company.workEnvironment.map((image, index) => (
                     <View key={index} style={styles.imageContainer}>
                        <Image source={image} style={styles.fullImage} resizeMode="contain" />
                     </View>
                  ))}
               </ScrollView>
            </SafeAreaView>
         </Modal>
      </SafeAreaView>
   );
};

const styles = StyleSheet.create({
   container: {
      flex: 1,
      backgroundColor: '#f8f9fc',
   },
   header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingVertical: 15,
      backgroundColor: '#fff',
      borderBottomWidth: 1,
      borderBottomColor: '#e7e7e7',
   },
   headerTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: '#2d3748',
   },
   scrollContainer: {
      flex: 1,
      paddingHorizontal: 20,
   },
   companyHeader: {
      flexDirection: 'row',
      backgroundColor: '#fff',
      padding: 20,
      borderRadius: 12,
      marginVertical: 15,
      alignItems: 'center',
   },
   companyLogo: {
      width: 80,
      height: 80,
      marginRight: 15,
   },
   companyInfo: {
      flex: 1,
   },
   companyName: {
      fontSize: 20,
      fontWeight: '700',
      color: '#2d3748',
      marginBottom: 5,
   },
   position: {
      fontSize: 16,
      color: '#4a5568',
      fontWeight: '600',
      marginBottom: 3,
   },
   package: {
      fontSize: 14,
      color: '#607afb',
      fontWeight: '600',
      marginBottom: 3,
   },
   deadline: {
      fontSize: 14,
      color: '#e53e3e',
      fontWeight: '500',
   },
   linksContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      backgroundColor: '#fff',
      padding: 15,
      borderRadius: 12,
      marginBottom: 15,
   },
   linkButton: {
      alignItems: 'center',
      padding: 10,
   },
   linkText: {
      fontSize: 12,
      color: '#607afb',
      fontWeight: '500',
      marginTop: 5,
   },
   section: {
      backgroundColor: '#fff',
      padding: 20,
      borderRadius: 12,
      marginBottom: 15,
   },
   sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 15,
   },
   sectionTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: '#2d3748',
      marginBottom: 15,
   },
   aboutText: {
      fontSize: 14,
      color: '#4a5568',
      lineHeight: 22,
      marginBottom: 15,
   },
   companyStats: {
      borderTopWidth: 1,
      borderTopColor: '#e7e7e7',
      paddingTop: 15,
   },
   statText: {
      fontSize: 14,
      color: '#718096',
      marginBottom: 5,
   },
   descriptionText: {
      fontSize: 14,
      color: '#4a5568',
      lineHeight: 22,
   },
   requirementItem: {
      flexDirection: 'row',
      marginBottom: 8,
   },
   bulletPoint: {
      fontSize: 16,
      color: '#607afb',
      marginRight: 10,
   },
   requirementText: {
      flex: 1,
      fontSize: 14,
      color: '#4a5568',
      lineHeight: 20,
   },
   eligibilityText: {
      fontSize: 14,
      color: '#4a5568',
      marginBottom: 5,
   },
   viewAllText: {
      fontSize: 14,
      color: '#607afb',
      fontWeight: '600',
   },
   environmentImage: {
      width: 120,
      height: 80,
      borderRadius: 8,
      marginRight: 10,
   },
   reviewCard: {
      borderBottomWidth: 1,
      borderBottomColor: '#e7e7e7',
      paddingBottom: 15,
      marginBottom: 15,
   },
   reviewHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
   },
   reviewerName: {
      fontSize: 16,
      fontWeight: '600',
      color: '#2d3748',
   },
   starsContainer: {
      flexDirection: 'row',
   },
   reviewText: {
      fontSize: 14,
      color: '#4a5568',
      lineHeight: 20,
      marginBottom: 5,
   },
   reviewDate: {
      fontSize: 12,
      color: '#718096',
   },
   applyButton: {
      backgroundColor: '#607afb',
      borderRadius: 8,
      paddingVertical: 15,
      alignItems: 'center',
      marginVertical: 20,
   },
   applyButtonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '700',
   },
   modalContainer: {
      flex: 1,
      backgroundColor: '#f8f9fc',
   },
   modalHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingVertical: 15,
      backgroundColor: '#fff',
      borderBottomWidth: 1,
      borderBottomColor: '#e7e7e7',
   },
   modalTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: '#2d3748',
   },
   formContainer: {
      flex: 1,
      paddingHorizontal: 20,
      paddingTop: 20,
   },
   inputGroup: {
      marginBottom: 20,
   },
   inputLabel: {
      fontSize: 14,
      fontWeight: '600',
      color: '#2d3748',
      marginBottom: 8,
   },
   textInput: {
      backgroundColor: '#fff',
      borderRadius: 8,
      paddingHorizontal: 15,
      paddingVertical: 12,
      fontSize: 14,
      borderWidth: 1,
      borderColor: '#e7e7e7',
   },
   textArea: {
      height: 80,
      textAlignVertical: 'top',
   },
   submitButton: {
      backgroundColor: '#607afb',
      borderRadius: 8,
      paddingVertical: 15,
      alignItems: 'center',
      marginTop: 20,
      marginBottom: 40,
   },
   submitButtonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '700',
   },
   imageModalContainer: {
      flex: 1,
      backgroundColor: '#000',
   },
   imageModalHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingVertical: 15,
      backgroundColor: 'rgba(0,0,0,0.5)',
   },
   imageModalTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: '#fff',
   },
   imageGallery: {
      flex: 1,
   },
   imageContainer: {
      width: width,
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
   },
   fullImage: {
      width: '90%',
      height: '80%',
   },
});

export default CompanyDetailPage;