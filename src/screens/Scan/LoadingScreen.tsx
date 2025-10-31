// src/screens/Scan/LoadingScreen.tsx (PLACEHOLDER)
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackScreenProps } from '@react-navigation/stack';
import { MainStackParamList } from '../../navigation/AppNavigator';

type LoadingScreenProps = StackScreenProps<MainStackParamList, 'Loading'>;

const LoadingScreen: React.FC<LoadingScreenProps> = ({ navigation }) => {
    const { t } = useTranslation();

    useEffect(() => {
        // --- AI Process Simulation ---
        // In a real app, you would make an API call here.
        // On API success, navigate to the Report screen.
        
        const timer = setTimeout(() => {
            console.log('AI Analysis complete. Navigating to Report.');
            // Using navigation.replace() prevents the user from going back to this loading screen
            navigation.replace('Report'); 
        }, 3000); // Wait 3 seconds to simulate AI processing time

        return () => clearTimeout(timer); // Cleanup timer

    }, [navigation]);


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
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 30,
    },
    indicator: {
        marginBottom: 30,
        transform: [{ scale: 1.5 }],
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
    }
});

export default LoadingScreen;