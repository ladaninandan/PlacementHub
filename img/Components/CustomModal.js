import React, { useState, useEffect } from 'react';
import {
   View,
   Text,
   TouchableOpacity,
   Modal,
   Animated,
   Dimensions,
   StyleSheet,
} from 'react-native';

const { width } = Dimensions.get('window');

const CustomModal = ({
   visible,
   onClose,
   title,
   message,
   subMessage,
   type = 'info', // 'success', 'error', 'warning', 'info'
   buttonText = 'OK',
   showCloseButton = true
}) => {
   const [scaleValue] = useState(new Animated.Value(0));

   useEffect(() => {
      if (visible) {
         Animated.spring(scaleValue, {
            toValue: 1,
            useNativeDriver: true,
            tension: 50,
            friction: 3,
         }).start();
      } else {
         scaleValue.setValue(0);
      }
   }, [visible, scaleValue]);

   const getModalStyles = () => {
      switch (type) {
         case 'success':
            return {
               backgroundColor: '#d4edda',
               borderColor: '#28a745',
               titleColor: '#155724',
               messageColor: '#155724',
               buttonColor: '#28a745',
               icon: '✓',
            };
         case 'error':
            return {
               backgroundColor: '#f8d7da',
               borderColor: '#dc3545',
               titleColor: '#721c24',
               messageColor: '#721c24',
               buttonColor: '#dc3545',
               icon: '✕',
            };
         case 'warning':
            return {
               backgroundColor: '#fff3cd',
               borderColor: '#ffc107',
               titleColor: '#856404',
               messageColor: '#856404',
               buttonColor: '#ffc107',
               icon: '⚠',
            };
         default: // info
            return {
               backgroundColor: '#d1ecf1',
               borderColor: '#17a2b8',
               titleColor: '#0c5460',
               messageColor: '#0c5460',
               buttonColor: '#17a2b8',
               icon: 'ℹ',
            };
      }
   };

   const modalStyles = getModalStyles();

   if (!visible) return null;

   return (
      <Modal
         transparent={true}
         visible={visible}
         animationType="fade"
         onRequestClose={onClose}
         statusBarTranslucent={true}
      >
         <View style={styles.modalOverlay}>
            <Animated.View
               style={[
                  styles.modalContainer,
                  {
                     backgroundColor: modalStyles.backgroundColor,
                     borderColor: modalStyles.borderColor,
                     transform: [{ scale: scaleValue }]
                  }
               ]}
            >
               {/* Modal Header */}
               <View style={styles.modalHeader}>
                  <View style={styles.titleContainer}>
                     <Text style={[styles.modalIcon, { color: modalStyles.titleColor }]}>
                        {modalStyles.icon}
                     </Text>
                     <Text style={[styles.modalTitle, { color: modalStyles.titleColor }]}>
                        {title}
                     </Text>
                  </View>
                  {showCloseButton && (
                     <TouchableOpacity
                        style={styles.closeButton}
                        onPress={onClose}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                     >
                        <Text style={[styles.closeButtonText, { color: modalStyles.titleColor }]}>
                           ×
                        </Text>
                     </TouchableOpacity>
                  )}
               </View>

               {/* Modal Body */}
               <View style={styles.modalBody}>
                  <Text style={[styles.modalMessage, { color: modalStyles.messageColor }]}>
                     {message}
                  </Text>
                  {subMessage && (
                     <Text style={[styles.modalSubMessage, { color: modalStyles.messageColor }]}>
                        {subMessage}
                     </Text>
                  )}
               </View>

               {/* Modal Footer */}
               <View style={styles.modalFooter}>
                  <TouchableOpacity
                     style={[styles.modalButton, { backgroundColor: modalStyles.buttonColor }]}
                     onPress={onClose}
                     activeOpacity={0.8}
                  >
                     <Text style={styles.modalButtonText}>{buttonText}</Text>
                  </TouchableOpacity>
               </View>
            </Animated.View>
         </View>
      </Modal>
   );
};

const styles = StyleSheet.create({
   modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
   },
   modalContainer: {
      width: width * 0.9,
      maxWidth: 400,
      borderRadius: 15,
      borderWidth: 2,
      shadowColor: '#000',
      shadowOffset: {
         width: 0,
         height: 4,
      },
      shadowOpacity: 0.3,
      shadowRadius: 5,
      elevation: 8,
   },
   modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 20,
      paddingBottom: 15,
   },
   titleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
   },
   modalIcon: {
      fontSize: 24,
      fontWeight: 'bold',
      marginRight: 10,
   },
   modalTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      flex: 1,
   },
   closeButton: {
      width: 30,
      height: 30,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 15,
   },
   closeButtonText: {
      fontSize: 28,
      fontWeight: 'bold',
      lineHeight: 28,
   },
   modalBody: {
      paddingHorizontal: 20,
      paddingBottom: 15,
   },
   modalMessage: {
      fontSize: 16,
      lineHeight: 22,
      marginBottom: 8,
      fontWeight: '500',
   },
   modalSubMessage: {
      fontSize: 14,
      lineHeight: 20,
      opacity: 0.8,
      fontStyle: 'italic',
   },
   modalFooter: {
      padding: 20,
      paddingTop: 10,
   },
   modalButton: {
      height: 45,
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
         width: 0,
         height: 2,
      },
      shadowOpacity: 0.2,
      shadowRadius: 3,
      elevation: 3,
   },
   modalButtonText: {
      color: '#ffffff',
      fontSize: 16,
      fontWeight: 'bold',
   },
});

export default CustomModal;