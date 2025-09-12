import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, SafeAreaView, Dimensions, Platform, TextInput, TouchableOpacity, Alert } from 'react-native';
import theme from '../theme';
import Icon from 'react-native-vector-icons/Ionicons';
import {
   widthPercentageToDP as wp,
   heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { ScrollView } from 'react-native';

const { width } = Dimensions.get('window');

const isTablet = width >= 768;
const isIOS = Platform.OS === 'ios';
const isAndroid = Platform.OS === 'android';
const isWeb = Platform.OS === 'web';

const InterviewPreparation = ({ navigation }) => {
   const [searchQuery, setSearchQuery] = useState('');
   const [activeCategory, setActiveCategory] = useState('All');
   const [filteredCompanies, setFilteredCompanies] = useState([]);

   // Mock data for companies with different categories of questions
   const companies = [
      {
         id: 1,
         name: 'Tech Solutions Inc.',
         icon: '💼',
         questionCount: 12,
         color: '#4CAF50',
         technicalQuestions: 8,
         behavioralQuestions: 4,
         category: ['Technical', 'Behavioral']
      },
      {
         id: 2,
         name: 'Global Innovations Ltd.',
         icon: '🌐',
         questionCount: 8,
         color: '#2E7D32',
         technicalQuestions: 3,
         behavioralQuestions: 5,
         category: ['Behavioral', 'Technical']
      },
      {
         id: 3,
         name: 'Future Systems Corp.',
         icon: '🚀',
         questionCount: 15,
         color: '#1976D2',
         technicalQuestions: 12,
         behavioralQuestions: 3,
         category: ['Technical']
      },
      {
         id: 4,
         name: 'Apex Dynamics LLC',
         icon: '⚡',
         questionCount: 10,
         color: '#388E3C',
         technicalQuestions: 4,
         behavioralQuestions: 6,
         category: ['Behavioral', 'Technical']
      }
   ];

   const categories = ['All', 'Technical', 'Behavioral'];

   // Filter companies based on search query and active category
   useEffect(() => {
      let filtered = companies;

      // Filter by search query
      if (searchQuery.trim()) {
         filtered = filtered.filter(company =>
            company.name.toLowerCase().includes(searchQuery.toLowerCase())
         );
      }

      // Filter by category
      if (activeCategory !== 'All') {
         filtered = filtered.filter(company =>
            company.category.includes(activeCategory)
         );
      }

      setFilteredCompanies(filtered);
   }, [searchQuery, activeCategory]);

   // Initialize filtered companies
   useEffect(() => {
      setFilteredCompanies(companies);
   }, []);


   const handleCompanyPress = (company) => {
      Alert.alert(
         company.name,
         `Technical Questions: ${company.technicalQuestions}\nBehavioral Questions: ${company.behavioralQuestions}`,
         [
            { text: 'Cancel', style: 'cancel' },
            {
               text: 'View Questions',
               onPress: () => {
                  // Navigate to company questions screen
                  if (navigation && navigation.navigate) {
                     navigation.navigate('CompanyQuestions', {
                        company: company,
                        category: activeCategory
                     });
                  } else {
                     Alert.alert('Success', `Opening ${company.name} questions...`);
                  }
               }
            }
         ]
      );
   };

   const renderCategoryButton = (category) => {
      const isActive = activeCategory === category;
      return (
         <TouchableOpacity
            key={category}
            style={[
               styles.categoryButton,
               isActive && styles.activeCategoryButton
            ]}
            onPress={() => setActiveCategory(category)}
            activeOpacity={0.7}
         >
            <Text style={[
               styles.categoryButtonText,
               isActive && styles.activeCategoryButtonText
            ]}>
               {category}
            </Text>
         </TouchableOpacity>
      );
   };

   const renderCompanyCard = (company) => {
      const questionText = activeCategory === 'Technical'
         ? `${company.technicalQuestions} technical questions`
         : activeCategory === 'Behavioral'
            ? `${company.behavioralQuestions} behavioral questions`
            : `${company.questionCount} questions`;

      return (
         <TouchableOpacity
            key={company.id}
            style={styles.companyCard}
            onPress={() => handleCompanyPress(company)}
            activeOpacity={0.7}
         >
            <View style={[styles.companyIcon, { backgroundColor: company.color }]}>
               <Text style={styles.companyIconText}>{company.icon}</Text>
            </View>
            <View style={styles.companyInfo}>
               <Text style={styles.companyName}>{company.name}</Text>
               <Text style={styles.questionCount}>{questionText}</Text>
            </View>
            <Icon name="chevron-forward-outline" size={wp('6%')} color="#999" />
         </TouchableOpacity>
      );
   };

   const clearSearch = () => {
      setSearchQuery('');
   };

   return (
      <SafeAreaView style={styles.container}>
         <View style={styles.header}>

            <Text style={styles.headertext}>Interview Questions</Text>
         </View>

         <View style={styles.searchContainer}>
            <View style={styles.search}>
               <Icon name="search-outline" size={wp('6%')} color="#48579f" />
               <TextInput
                  style={styles.searchInput}
                  placeholder="Search questions"
                  placeholderTextColor="#48579f"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  returnKeyType="search"
                  autoCapitalize="none"
                  autoCorrect={false}
               />
               {searchQuery.length > 0 && (
                  <TouchableOpacity onPress={clearSearch} style={styles.clearButton}>
                     <Icon name="close-circle" size={wp('5%')} color="#48579f" />
                  </TouchableOpacity>
               )}
            </View>
         </View>

         {/* Category Filters */}
         <View style={styles.categoriesContainer}>
            {categories.map(category => renderCategoryButton(category))}
         </View>

         {/* Companies Section */}
         <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.sectionTitle}>
               Companies {filteredCompanies.length !== companies.length && `(${filteredCompanies.length})`}
            </Text>

            {filteredCompanies.length > 0 ? (
               <View style={styles.companiesContainer}>
                  {filteredCompanies.map(company => renderCompanyCard(company))}
               </View>
            ) : (
               <View style={styles.noResultsContainer}>
                  <Icon name="search-outline" size={wp('15%')} color="#ccc" />
                  <Text style={styles.noResultsText}>No companies found</Text>
                  <Text style={styles.noResultsSubtext}>
                     Try adjusting your search or category filter
                  </Text>
               </View>
            )}
         </ScrollView>
      </SafeAreaView>
   );
}

const styles = StyleSheet.create({
   container: {
      flex: 1,
      paddingHorizontal: 20,
      backgroundColor: theme.colors.MainBackroundColor,
   },
   header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 10,
      marginBottom: 20,
      position: 'relative',
      justifyContent: 'center',
   },
   headertext: {
      fontSize: theme.fontSize.HeaderFontSize,
      fontWeight: theme.fontWeight.HeaderFontWeigtht,
   },
   searchContainer: {
      marginBottom: 20,
   },
   search: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#e6e9f4',
      borderRadius: 10,
      paddingHorizontal: 15,
      paddingVertical: 5,
      borderWidth: 1,
      borderColor: '#e6e9f4',
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
   },
   searchInput: {
      flex: 1,
      fontSize: wp('4%'),
      marginLeft: 10,
      color: '#48579f',
      fontWeight: '500',
      // height: 20,
   },
   clearButton: {
      padding: 4,
   },
   categoriesContainer: {
      flexDirection: 'row',
      marginBottom: 25,
      gap: 10,
   },
   categoryButton: {
      paddingHorizontal: 20,
      paddingVertical: 8,
      borderRadius: 10,
      backgroundColor: '#f5f7fa',
      borderWidth: 1,
      borderColor: '#e2e8f0',
   },
   activeCategoryButton: {
      backgroundColor: '#667eea',
      borderColor: '#667eea',
   },
   categoryButtonText: {
      fontSize: 14,
      fontWeight: '500',
      color: '#64748b',
   },
   activeCategoryButtonText: {
      color: '#ffffff',
   },
   sectionTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: '#1e293b',
      marginBottom: 15,
   },
   companiesContainer: {
      gap: 5,
      // paddingBottom: 10,
   },
   companyCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#ffffff',
      paddingVertical: 13,
      paddingHorizontal: 13,
      borderRadius: 12,
      elevation: 1,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 12,
      borderWidth: 0.1,
      borderColor: '#f1f5f9',
      margin: 2
   },
   companyIcon: {
      width: 50,
      height: 50,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 15,
   },
   companyIconText: {
      fontSize: 24,
   },
   companyInfo: {
      flex: 1,
   },
   companyName: {
      fontSize: 16,
      fontWeight: '600',
      color: '#1e293b',
      marginBottom: 4,
   },
   questionCount: {
      fontSize: 14,
      color: '#64748b',
      fontWeight: '500',
   },
   noResultsContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 40,
   },
   noResultsText: {
      fontSize: 18,
      fontWeight: '600',
      color: '#64748b',
      marginTop: 16,
      marginBottom: 8,
   },
   noResultsSubtext: {
      fontSize: 14,
      color: '#94a3b8',
      textAlign: 'center',
   },
});

export default InterviewPreparation;