import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackScreenProps } from '@react-navigation/stack';
import { MainStackParamList } from '../../navigation/AppNavigator';
import { supabase } from '../../services/Supabase';
import { saveScanRecord } from '../../services/aiService';

type ReportScreenProps = StackScreenProps<MainStackParamList, 'Report'>;

const ReportScreen: React.FC<ReportScreenProps> = ({ navigation, route }) => {
    const { t } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    
    const imageUrl = route.params?.imageUrl ?? '';
    const diagnosis = route.params?.diagnosis ?? 'No result found';
    
    const [displayUrl, setDisplayUrl] = useState<string | null>(
        imageUrl.includes('http') ? imageUrl : null
    );

    useEffect(() => {
        const handleReportFlow = async () => {
            const cleanImageUrl = imageUrl.trim();
            if (!cleanImageUrl) return;

            if (cleanImageUrl.includes('token=') || cleanImageUrl.includes('render/sign')) {
                setDisplayUrl(cleanImageUrl);
                return;
            }
            
            setIsSaving(true);
            try {
                const { data: { user } } = await supabase.auth.getUser();
                if (!user) throw new Error("User not authenticated");
                    
                const savedData = await saveScanRecord(user.id, cleanImageUrl, diagnosis, "oral_scan");
                
                let rawPath = savedData[0].image_url.trim();
                let finalPath = rawPath.includes('reports/') ? rawPath.split('reports/')[1].trim() : rawPath;

                const { data: signedData } = await supabase.storage
                    .from('reports')
                    .createSignedUrl(finalPath, 3600);

                if (signedData?.signedUrl) {
                    setDisplayUrl(signedData.signedUrl);
                }
            } catch (error) {
                console.error("Failed to secure report image:", error);
            } finally {
                setIsSaving(false);
            }
        };

        handleReportFlow();
    }, [imageUrl, diagnosis]);

    const displayDiagnosis = typeof diagnosis === 'string' 
        ? diagnosis 
        : (diagnosis.label || "Condition Detected");

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                
                <View style={styles.headerContainer}>
                    <Text style={styles.reportHeader}>{t('report_header')}</Text>
                    <View style={styles.dateRow}>
                        <Text style={styles.scanDate}>Scan Date: {new Date().toLocaleDateString()}</Text>
                        {isSaving && <ActivityIndicator size="small" color="#E9574A" />}
                    </View>
                </View>

                <View style={styles.imageCard}>
                    <Text style={styles.cardTitle}>Annotated Scan Result</Text>
                    {displayUrl ? (
                        <Image 
                            source={{ uri: displayUrl }} 
                            style={styles.analyzedImage} 
                            resizeMode="contain"
                        />
                    ) : (
                        <View style={styles.noImagePlaceholder}>
                            <ActivityIndicator size="large" color="#E9574A" />
                            <Text style={{ marginTop: 10, color: '#999' }}>Securing Result...</Text>
                        </View>
                    )}
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Detected Condition</Text>
                    <Text style={styles.diagnosisText}>{displayDiagnosis}</Text>
                    
                    <View style={styles.scoreContainer}>
                        <Text style={styles.scoreLabel}>Analysis Status:</Text>
                        <Text style={styles.scoreValue}>Complete</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>AI Recommendation</Text>
                    <Text style={styles.recommendationText}>
                        {displayDiagnosis.toLowerCase().includes('healthy') 
                            ? "Great job! Your oral health looks good. Maintain your current routine and visit your dentist for regular checkups."
                            : "The AI has detected potential concerns (likely inflammation or lesion). We recommend scheduling a professional dental exam soon."}
                    </Text>
                </View>

                {/* --- REMEDIES AND CLINIC LOCATOR BUTTONS REMOVED --- */}
                
                <TouchableOpacity 
                    style={styles.homeButton}
                    onPress={() => navigation.navigate('Home')}
                >
                    <Text style={styles.homeButtonText}>Back to Dashboard</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#f8f9fa' },
    scrollContainer: { paddingHorizontal: 20, paddingVertical: 30 },
    headerContainer: { marginBottom: 20, borderBottomWidth: 1, borderBottomColor: '#eee', paddingBottom: 10 },
    dateRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    reportHeader: { fontSize: 28, fontWeight: 'bold', color: '#E9574A' },
    scanDate: { fontSize: 14, color: '#666', marginTop: 5 },
    card: { backgroundColor: 'white', borderRadius: 12, padding: 20, marginBottom: 20, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5 },
    imageCard: { backgroundColor: 'white', borderRadius: 12, padding: 10, marginBottom: 20, elevation: 2, alignItems: 'center' },
    analyzedImage: { width: '100%', height: 280, borderRadius: 8, backgroundColor: '#000' },
    noImagePlaceholder: { height: 280, justifyContent: 'center', alignItems: 'center', width: '100%' },
    cardTitle: { fontSize: 16, fontWeight: '600', color: '#888', textTransform: 'uppercase', marginBottom: 8 },
    diagnosisText: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 15 },
    scoreContainer: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 10 },
    scoreLabel: { color: '#666' },
    scoreValue: { fontWeight: 'bold', color: '#28a745' },
    recommendationText: { fontSize: 16, color: '#444', lineHeight: 24 },
    homeButton: { 
        backgroundColor: '#FA8072', // Changed to match your theme button style
        padding: 18, 
        borderRadius: 12, 
        alignItems: 'center', 
        marginTop: 10 
    },
    homeButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold' }
});

export default ReportScreen;