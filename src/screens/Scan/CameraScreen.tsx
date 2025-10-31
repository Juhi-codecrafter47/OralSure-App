// src/screens/Scan/CameraScreen.tsx (PLACEHOLDER)
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackScreenProps } from '@react-navigation/stack';
import { MainStackParamList } from '../../navigation/AppNavigator';

type CameraScreenProps = StackScreenProps<MainStackParamList, 'Camera'>;

const CameraScreen: React.FC<CameraScreenProps> = ({ navigation, route }) => {
    const { t } = useTranslation();
    const { scanType } = route.params;

    const handleSimulateCapture = () => {
        // In a real app, this would be a full camera capture function.
        // After capture, we navigate directly to the Loading screen.
        console.log(`Captured image for: ${scanType}. Navigating to Loading.`);
        navigation.replace('Loading');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <Text style={styles.header}>
                    {scanType === 'teeth' ? t('check_my_teeth') : t('check_oral_cavity')}
                </Text>
                
                <View style={styles.cameraView}>
                    <Text style={styles.cameraPlaceholder}>
                        {/* 💡 RNCamera / Expo Camera component will replace this text */}
                        CAMERA FEED GOES HERE
                    </Text>
                    <Text style={styles.guideText}>
                        Align {scanType === 'teeth' ? "your front teeth" : "your tongue/gums"} here.
                    </Text>
                </View>

                <TouchableOpacity style={styles.captureButton} onPress={handleSimulateCapture}>
                    <Text style={styles.captureText}>Capture & Analyze</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#E9574A',
    },
    container: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 20,
    },
    header: {
        fontSize: 22,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 20,
    },
    cameraView: {
        flex: 1,
        width: '90%',
        backgroundColor: '#222',
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        position: 'relative',
    },
    cameraPlaceholder: {
        color: '#999',
        fontSize: 18,
    },
    guideText: {
        position: 'absolute',
        bottom: 10,
        color: 'white',
        fontSize: 14,
        fontWeight: '500',
    },
    captureButton: {
        width: '80%',
        height: 55,
        backgroundColor: 'white',
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        elevation: 10,
    },
    captureText: {
        color: '#E9574A',
        fontSize: 18,
        fontWeight: 'bold',
    }
});

export default CameraScreen;