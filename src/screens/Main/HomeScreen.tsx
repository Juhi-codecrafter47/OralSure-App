// src/screens/Main/HomeScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MainStackParamList } from '../../navigation/AppNavigator';
import { StackNavigationProp } from '@react-navigation/stack';
import HeaderMenu from '../../components/common/HeaderMenu'; // <-- IMPORTED

type HomeScreenNavigationProp = StackNavigationProp<MainStackParamList, 'Home'>;

interface Props {
    navigation: HomeScreenNavigationProp;
    onSignOut: () => void; // <-- NEW PROP for Sign Out logic
}

// Placeholder icons (using emojis, replace with custom SVG or image assets later)
const TeethIcon = () => (<Text style={styles.icon}>🦷</Text>);
const LipsIcon = () => (<Text style={styles.icon}>👄</Text>);

// Mock component for the curved header background
// const WaveHeader: React.FC<{ title: string }> = ({ title }) => (
//     <View style={headerStyles.container}>
//         <View style={headerStyles.waveShape} />
//         <Text style={headerStyles.title}>{title}</Text>
//     </View>
// );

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
                
                {/* 1. Header Menu Container (positioned absolutely) */}
                {/* <View style={styles.menuContainer}>
                    <HeaderMenu navigation={navigation as any} onSignOut={onSignOut} />
                </View> */}

                {/* 2. Wave Header */}
                {/* <WaveHeader title={t('check_dental_health_title')} /> */}
                <HeaderMenu 
                    title={t('check_dental_health_title')}
                    navigation={navigation as any}
                    onSignOut={onSignOut}
                />
                <View style={styles.contentArea}>
                    <Text style={styles.subtitle}>{t('quick_self_check_subtitle')}</Text>

                    {/* Check Teeth Card */}
                    <TouchableOpacity style={styles.card} onPress={handleCheckTeeth}>
                        <TeethIcon />
                        <Text style={styles.cardTitle}>{t('check_my_teeth')}</Text>
                        <Text style={styles.cardDescription}>
                            {t('check_teeth_description')}
                        </Text>
                    </TouchableOpacity>

                    {/* Check Oral Cavity Card */}
                    <TouchableOpacity style={styles.card} onPress={handleCheckOralCavity}>
                        <LipsIcon />
                        <Text style={styles.cardTitle}>{t('check_oral_cavity')}</Text>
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

// --- Styles for the Wave Header Component ---
// const headerStyles = StyleSheet.create({
//     container: {
//         backgroundColor: '#fff', 
//         paddingBottom: 20,
//     },
//     waveShape: {
//         backgroundColor: '#E9574A', // Primary background color
//         height: 200, 
//         borderBottomLeftRadius: 50,
//         borderBottomRightRadius: 50,
//         position: 'absolute',
//         top: 0,
//         left: 0,
//         right: 0,
//         opacity: 0.9, 
//     },
//     title: {
//         fontSize: 28,
//         fontWeight: 'bold',
//         color: '#fff',
//         marginTop: 60, 
//         marginLeft: 20,
//         marginBottom: 50, 
//         zIndex: 10,
//     },
// });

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
    // NEW: Container for the absolute position of the Header Menu
    // menuContainer: {
    //     position: 'absolute',
    //     top: 40, // Adjust based on SafeAreaView padding
    //     right: 0,
    //     zIndex: 100, // Ensure it sits above all other elements
    // },
    contentArea: {
        paddingHorizontal: 20,
        marginTop: 30, // Overlap the curved header
        zIndex: 2,
    },
    subtitle: {
        fontSize: 18,
        fontWeight: '500',
        color: '#333',
        marginBottom: 30,
        textAlign: 'left',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 25,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 8,
        alignItems: 'center',
    },
    icon: {
        fontSize: 50,
        marginBottom: 10,
        color: '#E9574A',
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#333',
        marginTop: 10,
        marginBottom: 5,
        textAlign: 'center',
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
