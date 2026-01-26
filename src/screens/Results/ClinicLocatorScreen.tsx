// src/screens/Results/ClinicLocatorScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, TextInput, Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackScreenProps } from '@react-navigation/stack';
import { MainStackParamList } from '../../navigation/AppNavigator';
import HeaderMenu from '../../components/common/HeaderMenu'; 

interface ClinicLocatorProps extends StackScreenProps<MainStackParamList, 'ClinicLocator'> {
    onSignOut: () => void;
}

interface Clinic {
    id: number;
    name: string;
    doctor: string;
    address: string;
    image: number; 
}

const ClinicImageSource = require('../../assets/images/clinic-images.jpeg');

// Mock Clinic Data
const mockClinics: Clinic[] = [
    { id: 1, name: "Smile Clinic", doctor: "Dr Ramchand Advani", address: "Dental Clinic Opp Water Tank - Thane West", image: ClinicImageSource },
    { id: 2, name: "White & Bright Dental Clinic", doctor: "Dr. Neha Sharma", address: "Next to XYZ Mall, Thane East", image: ClinicImageSource },
    { id: 3, name: "Happy Teeth Clinic", doctor: "Dr. Arjun Mehta", address: "Station Road, Thane", image: ClinicImageSource },
    { id: 4, name: "Pearl Dental Care", doctor: "Dr. Sneha Deshpande", address: "Near Ghodbunder Road, Thane West", image: ClinicImageSource },
];

const ClinicListItem: React.FC<{ clinic: Clinic }> = ({ clinic }) => (
    <View style={itemStyles.container}>
        <Image 
            source={clinic.image} 
            style={itemStyles.image}
            onError={() => console.log('Image failed to load')}
        />
        <View style={itemStyles.details}>
            <Text style={itemStyles.name}>{clinic.name}</Text>
            <Text style={itemStyles.doctor}>{clinic.doctor}</Text>
            <Text style={itemStyles.address}>{clinic.address}</Text>
        </View>
    </View>
);

const ClinicLocatorScreen: React.FC<ClinicLocatorProps> = ({ navigation, onSignOut }) => {
    const { t } = useTranslation();
    const [location, setLocation] = useState(t('enter_location_placeholder'));
    const [clinics, setClinics] = useState<Clinic[]>(mockClinics); 

    const handleBackToDashboard = () => {
        // ✅ UPDATED: Navigates back to Home instead of Report
        navigation.navigate('Home');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                
                {/* Reusable Header with Dropdown Menu */}
                <HeaderMenu 
                    title={t('clinic_locator_header')}
                    navigation={navigation as any}
                    onSignOut={onSignOut}
                />

                <View style={styles.content}>
                    {/* Location Input */}
                    <TextInput
                        style={styles.locationInput}
                        value={location}
                        onChangeText={setLocation}
                        placeholder={t('enter_location_placeholder')}
                    />

                    {/* Clinic List */}
                    <View style={styles.listContainer}>
                        {clinics.map(clinic => (
                            <ClinicListItem key={clinic.id} clinic={clinic} />
                        ))}
                    </View>
                </View>

                {/* Updated Back Button logic */}
                <TouchableOpacity 
                    style={styles.backButton} 
                    onPress={handleBackToDashboard}
                >
                    <Text style={styles.backButtonText}>Back to Dashboard</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
};

const itemStyles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 15,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 10,
        marginRight: 15,
        backgroundColor: '#ddd',
    },
    details: {
        flex: 1,
        justifyContent: 'center',
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    doctor: {
        fontSize: 14,
        color: '#FA8072',
        marginTop: 2,
    },
    address: {
        fontSize: 13,
        color: '#666',
        marginTop: 2,
    }
});

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContainer: {
        flexGrow: 1,
        paddingBottom: 40,
    },
    content: {
        paddingHorizontal: 20,
        marginTop: -60, 
        zIndex: 2,
    },
    locationInput: {
        height: 50,
        borderColor: '#ccc',
        borderBottomWidth: 1,
        paddingHorizontal: 10,
        fontSize: 18,
        marginBottom: 20,
        fontWeight: '500',
        color: '#333',
    },
    listContainer: {
        marginTop: 10,
    },
    backButton: {
        height: 50,
        backgroundColor: '#FA8072',
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 20,
        marginTop: 30,
        elevation: 10,
    },
    backButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 18,
    },
});

export default ClinicLocatorScreen;