// src/screens/Scan/ScanSetupScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MainStackParamList } from '../../navigation/AppNavigator';
import { StackScreenProps } from '@react-navigation/stack';

// Define the props for this screen (it receives scanType from HomeScreen)
type ScanSetupProps = StackScreenProps<MainStackParamList, 'ScanSetup'>;

const ScanSetupScreen: React.FC<ScanSetupProps> = ({ navigation, route }) => {
    const { t } = useTranslation();
    const { scanType } = route.params;

    const instructionItems = [
        t('scan_setup_instruction_1'),
        t('scan_setup_instruction_2'),
        t('scan_setup_instruction_3'),
    ];

    const handleStartScan = () => {
        // Future: Check camera permissions here
        console.log(`Starting camera for: ${scanType}`);
        // Navigate to the live camera screen
        navigation.navigate('Camera', { scanType });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.headerContainer}>
                    <Text style={styles.headerTitle}>{t('scan_setup_header')}</Text>
                    <Text style={styles.headerSubtitle}>
                        {scanType === 'teeth' 
                            ? t('check_my_teeth')
                            : t('check_oral_cavity')}
                    </Text>
                </View>

                <View style={styles.instructionBox}>
                    <Text style={styles.instructionTitle}>
                        {t('scan_setup_header')}
                    </Text>
                    {instructionItems.map((instruction, index) => (
                        <View key={index} style={styles.instructionItem}>
                            <Text style={styles.instructionText}>{instruction}</Text>
                        </View>
                    ))}
                </View>

                <TouchableOpacity style={styles.startButton} onPress={handleStartScan}>
                    <Text style={styles.startButtonText}>{t('start_scan')}</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={styles.backButton} 
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.backButtonText}>Back</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContainer: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingVertical: 30,
        alignItems: 'center',
    },
    headerContainer: {
        width: '100%',
        alignItems: 'center',
        marginBottom: 40,
    },
    headerTitle: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#E9574A',
        marginBottom: 5,
    },
    headerSubtitle: {
        fontSize: 18,
        color: '#333',
        textAlign: 'center',
        fontWeight: '500',
    },
    instructionBox: {
        width: '100%',
        backgroundColor: '#f9f9f9',
        borderRadius: 15,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
        marginBottom: 40,
    },
    instructionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#333',
        marginBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        paddingBottom: 10,
    },
    instructionItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 10,
    },
    instructionText: {
        fontSize: 16,
        color: '#555',
        lineHeight: 24,
    },
    startButton: {
        width: '80%',
        height: 55,
        backgroundColor: '#E9574A',
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        elevation: 10,
    },
    startButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    backButton: {
        padding: 10,
    },
    backButtonText: {
        color: '#666',
        fontSize: 16,
    }
});

export default ScanSetupScreen;