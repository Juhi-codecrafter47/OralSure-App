// src/screens/Main/HomeScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, Dimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MainStackParamList } from '../../navigation/AppNavigator';
import { StackNavigationProp } from '@react-navigation/stack';
import HeaderMenu from '../../components/common/HeaderMenu'; // <-- IMPORTED

const { width } = Dimensions.get('window');

type HomeScreenNavigationProp = StackNavigationProp<MainStackParamList, 'Home'>;

interface Props {
    navigation: HomeScreenNavigationProp;
    onSignOut: () => void; 
}

// Placeholder icons (using emojis, replace with custom SVG or image assets later)
// const TeethIcon = () => (<Text style={styles.icon}>🦷</Text>);
const LipsIcon = () => (<Text style={styles.icon}>👄</Text>);

const HomeScreen: React.FC<Props> = ({ navigation, onSignOut }) => {
    const { t } = useTranslation();

    const handleCheckTeeth = () => {
        navigation.navigate('ScanSetup', { scanType: 'teeth' }); 
    };

    const handleCheckOralCavity = () => {
        navigation.navigate('ScanSetup', { scanType: 'cavity' }); 
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                
                
                <HeaderMenu 
                    title={t('check_dental_health_title')}
                    navigation={navigation as any}
                    onSignOut={onSignOut}
                />
                <View style={styles.contentArea}>
                    <Text style={styles.subtitle}>{t('quick_self_check_subtitle')}</Text>

                    

                    {/* Check Oral Cavity Card */}
                    <TouchableOpacity style={styles.card} onPress={handleCheckOralCavity}>
                        <LipsIcon />
                        <Text style={styles.cardTitle}>Check my Oral Cavity</Text>
                        <Text style={styles.cardDescription}>
                            {t('check_oral_cavity_description')}
                        </Text>
                    </TouchableOpacity>
                    
                    {/* Placeholder space to account for removed bottom links */}
                    <View style={styles.emptyUtilityLinks} />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};


// --- Styles for the Main Screen Content ---
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#E9574A', // Match header color
    },
    scrollContainer: {
        flexGrow: 1,
        backgroundColor: '#fff',
    },
   
    contentArea: {
        paddingHorizontal: 20,
        marginTop: 50, // Overlap the curved header
        zIndex: 2,
    },
    subtitle: {
        fontSize: 20,
        fontWeight: '500',
        color: '#333',
        marginBottom: 30,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 30,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 8,
        alignItems: 'center',
    },
    icon: {
        fontSize: 80,
        marginBottom: 10,
        color: '#E9574A',
    },
    cardTitle: {
        fontSize: 25,
        fontWeight: '700',
        color: '#333',
        marginTop: 20,
        marginBottom: 20,
        // textAlign: 'center',
    },
    cardDescription: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        paddingHorizontal: 10,
        lineHeight: 20,
    },
    // NEW: Replaced utilityLinks with this spacing placeholder
    emptyUtilityLinks: {
        height: 50, 
    }
});

export default HomeScreen;
