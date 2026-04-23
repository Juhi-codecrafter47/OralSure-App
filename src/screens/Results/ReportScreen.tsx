// src/screens/main/ReportScreen.tsx
import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    Image,
    ActivityIndicator,
    Dimensions,
    Alert
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackScreenProps } from '@react-navigation/stack';
import { MainStackParamList } from '../../navigation/AppNavigator';
import { supabase } from '../../services/Supabase';
import { saveScanRecord } from '../../services/aiService';

const { width } = Dimensions.get('window');

type ReportScreenProps = StackScreenProps<MainStackParamList, 'Report'>;

const ReportScreen: React.FC<ReportScreenProps> = ({ navigation, route }) => {
    const { t } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const [displayUrl, setDisplayUrl] = useState<string | null>(null);

    const imageUrl = route.params?.imageUrl ?? '';
    const diagnosis = route.params?.diagnosis ?? 'No result found';

    const displayDiagnosis = typeof diagnosis === 'string'
        ? diagnosis
        : ((diagnosis as any)?.label || "Condition Detected");

    const isHealthy = displayDiagnosis.toLowerCase().includes('healthy');

    useEffect(() => {
        const handleReportFlow = async () => {
            const cleanImageUrl = imageUrl.trim();
            if (!cleanImageUrl) return;

            // Case 1: Already a signed/public URL — just display it directly
            if (cleanImageUrl.startsWith('https://')) {
                setDisplayUrl(cleanImageUrl);

                // If it's NOT already a signed token URL, we still need to save it
                if (cleanImageUrl.includes('token=') || cleanImageUrl.includes('/sign/')) {
                    return; // Already a signed URL from history list, just show it
                }

                // It's a fresh HuggingFace/external URL — save it
                setIsSaving(true);
                try {
                    const { data: { user } } = await supabase.auth.getUser();
                    if (!user) throw new Error("User not authenticated");

                    const savedData = await saveScanRecord(user.id, cleanImageUrl, diagnosis, "oral_scan");

                    // storagePath from Supabase is already: "uuid/filename.jpg"
                    // No need to strip bucket name — createSignedUrl expects path inside the bucket
                    const storagePath = savedData[0].image_url;

                    const { data: signedData, error: signError } = await supabase.storage
                        .from('reports')
                        .createSignedUrl(storagePath, 3600);

                    if (signError) throw signError;

                    if (signedData?.signedUrl) {
                        setDisplayUrl(signedData.signedUrl);
                    }
                } catch (error: any) {
                    console.error("DETAILED ERROR:", error);
                    Alert.alert(
                        "Backend Error",
                        error.message || "An unknown error occurred while saving."
                    );
                } finally {
                    setIsSaving(false);
                }
                return;
            }

            // Case 2: It's a raw storage path like "uuid/filename.jpg" (from history list)
            setIsSaving(true);
            try {
                const { data: signedData, error: signError } = await supabase.storage
                    .from('reports')
                    .createSignedUrl(cleanImageUrl, 3600);

                if (signError) throw signError;
                if (signedData?.signedUrl) {
                    setDisplayUrl(signedData.signedUrl);
                }
            } catch (error: any) {
                console.error("Signing Error:", error);
                Alert.alert("Image Error", "Could not load image.");
            } finally {
                setIsSaving(false);
            }
        };

        handleReportFlow();
    }, [imageUrl]);

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>

                {/* Header */}
                <View style={styles.headerContainer}>
                    <Text style={styles.reportHeader}>{t('report_header')}</Text>
                    <View style={styles.dateRow}>
                        <Text style={styles.scanDate}>Scan Date: {new Date().toLocaleDateString()}</Text>
                        {isSaving && <ActivityIndicator size="small" color="#FA8072" />}
                    </View>
                </View>

                {/* Scan Image */}
                <View style={styles.imageCard}>
                    <Text style={styles.cardTitle}>Annotated Scan Result</Text>
                    {displayUrl ? (
                        <Image
                            source={{ uri: displayUrl }}
                            style={styles.analyzedImage}
                            resizeMode="cover"
                            onError={(e) => console.warn("Image load error:", e.nativeEvent.error)}
                        />
                    ) : (
                        <View style={styles.noImagePlaceholder}>
                            <ActivityIndicator size="large" color="#FA8072" />
                            <Text style={styles.placeholderText}>Securing Result...</Text>
                        </View>
                    )}
                </View>

                {/* Diagnosis */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Detected Condition</Text>
                    <Text style={[styles.diagnosisText, { color: isHealthy ? '#2ecc71' : '#e74c3c' }]}>
                        {displayDiagnosis}
                    </Text>
                    <View style={styles.scoreContainer}>
                        <Text style={styles.scoreLabel}>Analysis Status:</Text>
                        <Text style={styles.scoreValue}>Complete</Text>
                    </View>
                </View>

                {/* Recommendation */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>AI Recommendation</Text>
                    <Text style={styles.recommendationText}>
                        {isHealthy
                            ? "Excellent! No immediate issues detected. Continue brushing twice daily and maintain your routine checkups."
                            : "Potential concerns detected. We recommend visiting a professional at Government Dental College for a clinical exam."}
                    </Text>
                </View>

                {!isHealthy && (
                    <TouchableOpacity
                        style={styles.clinicButton}
                        onPress={() => navigation.navigate('ClinicLocator')}
                    >
                        <Text style={styles.clinicButtonText}>Visit a Dentist Near You</Text>
                    </TouchableOpacity>
                )}

                <TouchableOpacity
                    style={[styles.homeButton, isHealthy ? styles.homeButtonPrimary : styles.homeButtonSecondary]}
                    onPress={() => navigation.navigate('Home')}
                >
                    <Text style={[styles.homeButtonText, !isHealthy && { color: '#FA8072' }]}>
                        Back to Dashboard
                    </Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#FCFCFC' },
    scrollContainer: { paddingHorizontal: width * 0.05, paddingVertical: 20 },
    headerContainer: { marginBottom: 25, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
    reportHeader: { fontSize: 28, fontWeight: '800', color: '#333' },
    dateRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
    scanDate: { fontSize: 14, color: '#999', fontWeight: '500' },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 }
    },
    imageCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 12, marginBottom: 16, elevation: 3, alignItems: 'center' },
    analyzedImage: { width: '100%', height: width * 0.7, borderRadius: 12, backgroundColor: '#F0F0F0' },
    noImagePlaceholder: { height: width * 0.7, justifyContent: 'center', alignItems: 'center', width: '100%' },
    placeholderText: { marginTop: 12, color: '#AAA', fontWeight: '500' },
    cardTitle: { fontSize: 12, fontWeight: '700', color: '#BBB', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 },
    diagnosisText: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
    scoreContainer: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#F5F5F5', paddingTop: 12 },
    scoreLabel: { color: '#777', fontSize: 14 },
    scoreValue: { fontWeight: '700', color: '#2ecc71', fontSize: 14 },
    recommendationText: { fontSize: 15, color: '#555', lineHeight: 22 },
    clinicButton: {
        backgroundColor: '#FA8072',
        paddingVertical: 18,
        borderRadius: 14,
        alignItems: 'center',
        marginTop: 10,
        elevation: 4
    },
    clinicButtonText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
    homeButton: { paddingVertical: 18, borderRadius: 14, alignItems: 'center', marginTop: 12, borderWidth: 1.5 },
    homeButtonPrimary: { backgroundColor: '#FA8072', borderColor: '#FA8072' },
    homeButtonSecondary: { backgroundColor: 'transparent', borderColor: '#FA8072' },
    homeButtonText: { color: '#FFF', fontSize: 16, fontWeight: '700' }
});

export default ReportScreen;