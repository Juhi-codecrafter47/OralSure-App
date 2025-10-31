// src/screens/Results/ReportScreen.tsx (PLACEHOLDER)
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackScreenProps } from '@react-navigation/stack';
import { MainStackParamList } from '../../navigation/AppNavigator';

type ReportScreenProps = StackScreenProps<MainStackParamList, 'Report'>;

const ReportScreen: React.FC<ReportScreenProps> = ({ navigation }) => {
    const { t } = useTranslation();

    // Mock AI Data (In real app, this would be fetched from the backend)
    const mockReport = {
        diagnosis: "Mild Gingivitis (Gum Inflammation)",
        riskScore: 65,
        recommendation: "Increase brushing frequency to three times a day and use an antiseptic mouthwash. Visit a dentist if symptoms persist beyond one week.",
        nextSteps: [
            { label: t('remedies_header'), screen: 'Remedies' as const}, 
            { label: t('clinic_locator_header'), screen: 'ClinicLocator' as const }
        ],        scanDate: new Date().toLocaleDateString(),
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                
                <View style={styles.headerContainer}>
                    <Text style={styles.reportHeader}>{t('report_header')}</Text>
                    <Text style={styles.scanDate}>Scan Date: {mockReport.scanDate}</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Diagnosis Summary</Text>
                    <Text style={styles.diagnosisText}>{mockReport.diagnosis}</Text>
                    
                    <View style={styles.scoreContainer}>
                        <Text style={styles.scoreLabel}>Risk Score:</Text>
                        <Text style={styles.scoreValue}>{mockReport.riskScore}%</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Immediate Recommendations</Text>
                    <Text style={styles.recommendationText}>{mockReport.recommendation}</Text>
                </View>

                <Text style={styles.nextStepsTitle}>Next Steps</Text>
                
                {mockReport.nextSteps.map((step, index) => (
                    <TouchableOpacity 
                        key={index} 
                        style={styles.nextStepButton}
                        onPress={() => navigation.navigate(step.screen as 'Remedies' | 'ClinicLocator')} // Future navigation to Phase 3 screens
                    >
                        <Text style={styles.nextStepText}>{step.label}</Text>
                    </TouchableOpacity>
                ))}

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    scrollContainer: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingVertical: 30,
    },
    headerContainer: {
        marginBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        paddingBottom: 10,
    },
    reportHeader: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#E9574A',
    },
    scanDate: {
        fontSize: 14,
        color: '#666',
        marginTop: 5,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#333',
        marginBottom: 10,
    },
    diagnosisText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#007BFF', // Highlight diagnosis
        marginBottom: 15,
    },
    scoreContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    scoreLabel: {
        fontSize: 16,
        color: '#666',
        fontWeight: '500',
    },
    scoreValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FA8072',
    },
    recommendationText: {
        fontSize: 16,
        color: '#444',
        lineHeight: 24,
    },
    nextStepsTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 10,
        marginBottom: 15,
    },
    nextStepButton: {
        backgroundColor: '#FA8072',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 10,
    },
    nextStepText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    }
});

export default ReportScreen;