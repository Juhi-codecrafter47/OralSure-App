import React, { useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, PermissionsAndroid, Platform, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackScreenProps } from '@react-navigation/stack';
import { MainStackParamList } from '../../navigation/AppNavigator';
import { launchCamera, CameraOptions, launchImageLibrary, ImageLibraryOptions } from 'react-native-image-picker';

type CameraScreenProps = StackScreenProps<MainStackParamList, 'Camera'>;

const CameraScreen: React.FC<CameraScreenProps> = ({ navigation, route }) => {
    const { t } = useTranslation();
    const { scanType } = route.params;

    // Handle Permissions for Android 13 and below/above
    const requestPermissions = async () => {
        if (Platform.OS === 'android') {
            try {
                const permissions = [PermissionsAndroid.PERMISSIONS.CAMERA];
                
                // Android 13 (API 33) uses READ_MEDIA_IMAGES instead of READ_EXTERNAL_STORAGE
                if (Platform.Version >= 33) {
                    permissions.push(PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES);
                } else {
                    permissions.push(PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE);
                }

                const granted = await PermissionsAndroid.requestMultiple(permissions);
                return (
                    granted[PermissionsAndroid.PERMISSIONS.CAMERA] === PermissionsAndroid.RESULTS.GRANTED
                );
            } catch (err) {
                console.warn(err);
                return false;
            }
        }
        return true;
    };

    const handleRealCapture = async () => {
        const isGranted = await requestPermissions();
        if (!isGranted) {
            Alert.alert("Permission Required", "Please allow camera access to scan.");
            return;
        }

        const options: CameraOptions = {
            mediaType: 'photo',
            includeBase64: true, // Needed for Supabase Upload
            quality: 0.7,        // Lower quality to prevent memory crashes
            maxWidth: 1200,      // Resizing helps AI processing speed
            maxHeight: 1200,
        };

        launchCamera(options, (response) => {
            if (response.didCancel) return;
            if (response.errorCode) {
                Alert.alert("Error", response.errorMessage || "Camera error");
                return;
            }
            if (response.assets && response.assets[0].uri) {
                const img = response.assets[0];
                navigation.replace('Loading', {
                    imageUri: img.uri,
                    base64: img.base64 || '',
                    scanType: scanType
                });
            }
        });
    };

    const handleGalleryUpload = async () => {
        const isGranted = await requestPermissions();
        if (!isGranted) return;

        const options: ImageLibraryOptions = {
            mediaType: 'photo',
            includeBase64: true,
            quality: 0.7,
        };

        launchImageLibrary(options, (response) => {
            if (response.didCancel) return;
            if (response.assets && response.assets[0].uri) {
                const img = response.assets[0];
                navigation.replace('Loading', {
                    imageUri: img.uri,
                    base64: img.base64 || '',
                    scanType: scanType
                });
            }
        });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <Text style={styles.header}>
                    {scanType === 'teeth' ? t('check_my_teeth') : t('check_oral_cavity')}
                </Text>
                
                <View style={styles.cameraView}>
                    <Text style={styles.cameraPlaceholder}>CAMERA READY</Text>
                    <Text style={styles.guideText}>
                        Align {scanType === 'teeth' ? "your teeth" : "the area"} in center.
                    </Text>
                </View>

                <TouchableOpacity style={styles.captureButton} onPress={handleRealCapture}>
                    <Text style={styles.captureText}>Take a Photo</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.galleryButton} onPress={handleGalleryUpload}>
                    <Text style={styles.galleryText}>Upload from Gallery</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#E9574A' },
    container: { flex: 1, alignItems: 'center', paddingTop: 20 },
    header: { fontSize: 22, fontWeight: 'bold', color: 'white', marginBottom: 20 },
    cameraView: { flex: 1, width: '90%', backgroundColor: '#222', borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
    cameraPlaceholder: { color: '#999', fontSize: 18 },
    guideText: { position: 'absolute', bottom: 10, color: 'white', fontSize: 14, fontWeight: '500' },
    captureButton: { width: '80%', height: 55, backgroundColor: 'white', borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
    captureText: { color: '#E9574A', fontSize: 18, fontWeight: 'bold' },
    galleryButton: { width: '80%', height: 55, backgroundColor: 'transparent', borderRadius: 30, borderWidth: 2, borderColor: 'white', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
    galleryText: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});

export default CameraScreen;