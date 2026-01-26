import React, { useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ActivityIndicator, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackScreenProps } from '@react-navigation/stack';
import { MainStackParamList } from '../../navigation/AppNavigator';
import { supabase } from '../../services/Supabase'; 
import { decode } from 'base64-arraybuffer';

type LoadingScreenProps = StackScreenProps<MainStackParamList, 'Loading'>;

const LoadingScreen: React.FC<LoadingScreenProps> = ({ navigation, route }) => {
    const { t } = useTranslation();
    const { imageUri, base64, scanType } = route.params;

    useEffect(() => {
        const processImage = async () => {
            try {
                // 1. Authenticate User
                const { data: { user } } = await supabase.auth.getUser();
                if (!user || !base64) throw new Error('Auth or image data missing.');

                // 2. Upload to Supabase Storage
                const filePath = `${user.id}/${Date.now()}.jpg`;

                const { error: uploadError } = await supabase.storage
                    .from('oral-photos')
                    .upload(filePath, decode(base64), { 
                        contentType: 'image/jpeg',
                        upsert: true 
                    });

                if (uploadError) { 
                    console.error("Upload Error:", uploadError.message);
                    throw new Error("Failed to save raw image to vault.");
                }

                // 3. Prepare Gradio API Call
                const base64Image = `data:image/jpeg;base64,${base64}`;

                const response = await fetch('https://juhi-birare-oral-sure-model.hf.space/gradio_api/call/predict_oral_health', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ data: [base64Image]
                        // {
                        //     "path": base64Image,
                        //     "url": base64Image
                        //     // "orig_name": "scan_image.jpg",
                        //     // "meta": { "_type": "gradio.FileData" }
                        // }
                    }),
                });

                const { event_id } = await response.json();
                if (!event_id) throw new Error("Failed to start AI job.");

                // 4. Polling for Result
                let resultData = null;
                let attempts = 0;
                const maxAttempts = 40;

                while (!resultData && attempts < maxAttempts) {
                    const statusRes = await fetch(`https://juhi-birare-oral-sure-model.hf.space/gradio_api/call/predict_oral_health/${event_id}`);
                    const text = await statusRes.text();
            
                    if (text.includes('event: complete')) {
                        const lines = text.split('\n');
                        const dataLine = lines.find(l => l.startsWith('data: '));
                        if(dataLine) {
                            // Extract JSON and handle parsing
                            const parsedData = JSON.parse(dataLine.replace('data: ', ''));
                            resultData = parsedData;
                        }
                    } else if (text.includes('event: error')) {
                        throw new Error("AI Processing failed on server.");
                    }

                    if (!resultData) {
                        attempts++;
                        // Wait 1 second between polls
                        await new Promise(resolve => setTimeout(() => resolve(null), 1000));
                    }
                }

                if (!resultData) throw new Error("AI analysis timed out.");

                // 5. Extract Label and Annotated Image URL
                // resultData[0] is the Diagnosis string
                // resultData[1] is the Image object containing the URL
                const diagnosisLabel = resultData[0];
                const markedImageUrl = resultData[1]?.url || resultData[1];

                if (!markedImageUrl) throw new Error("Could not retrieve analyzed image.");

                // 6. Navigate to Report Screen
                navigation.replace('Report', { 
                    imageUrl: markedImageUrl,
                    diagnosis: diagnosisLabel
                });

            } catch (error: any) {
                console.error('Process error:', error);
                Alert.alert("Analysis Failed", error.message || 'Something went wrong.');
                navigation.goBack();
            }
        };

        // Safety Global Timeout (45s)
        const globalTimeout = setTimeout(() => {
            if(!navigation.isFocused()) return;
            Alert.alert("Timeout", "The server is taking too long to respond.");
            navigation.goBack();
        }, 60000);

        processImage();
        
        return () => clearTimeout(globalTimeout);
    }, [navigation, base64]);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#E9574A" style={styles.indicator} />
                <Text style={styles.header}>{t('loading_diagnosis')}</Text>
                <Text style={styles.subtitle}>{t('loading_subtitle')}</Text>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#fff' },
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30 },
    indicator: { marginBottom: 30, transform: [{ scale: 1.5 }] },
    header: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 10 },
    subtitle: { fontSize: 16, color: '#666', textAlign: 'center' }
});

export default LoadingScreen;