// src/screens/Results/RemediesScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackScreenProps } from '@react-navigation/stack';
import { MainStackParamList } from '../../navigation/AppNavigator';
import HeaderMenu from '../../components/common/HeaderMenu';

// type RemediesScreenProps = StackScreenProps<MainStackParamList, 'Remedies'>;

interface RemediesProps extends StackScreenProps<MainStackParamList, 'Remedies'> {
    onSignOut: () => void; // <--- ADDED PROP
}

const HomeRemediesScreen: React.FC<RemediesProps> = ({ navigation, onSignOut }) => {
    const { t } = useTranslation();

    // Data structure mirroring the Figma content
    const remedies = [
        { title: t('remedy_saltwater_rinse'), description: "Mix 1 teaspoon salt in a glass of warm water, rinse 2-3 times daily." },
        { title: t('remedy_baking_soda'), description: "Neutralizes acids and reduces irritation (½ teaspoon baking soda in warm water)." },
        { title: t('remedy_honey'), description: "Dab a little honey directly on the ulcer, it has antibacterial + soothing properties." },
        { title: t('remedy_coconut_oil'), description: "Apply gently; helps reduce pain and prevents infection." },
        { title: t('remedy_aloe_vera'), description: "Natural healing and soothing agent." },
        { title: t('remedy_avoid_spicy'), description: "Helps prevent irritation and promotes healing." },
        { title: t('remedy_stay_hydrated'), description: "Drink enough water to avoid dryness which can worsen ulcers." },
        { title: t('remedy_cold_compress'), description: "Ice chips or cold water can numb pain temporarily." },
    ];

    return (
        <SafeAreaView style={styles.safeArea}>

            {/* <View style={styles.menuContainer}>
                <HeaderMenu navigation={navigation as any} onSignOut={onSignOut} />
            </View> */}

            <ScrollView contentContainerStyle={styles.scrollContainer}>
                
                <HeaderMenu 
                    title={t('remedies_header')}
                    navigation={navigation as any}
                    onSignOut={onSignOut}
                />
                {/* Header matching Figma style */}
                {/* <View style={headerStyles.container}>
                    <View style={headerStyles.waveShape} />
                    <Text style={headerStyles.title}>{t('remedies_header')}</Text>
                </View> */}

                <View style={styles.content}>
                    {remedies.map((remedy, index) => (
                        <View key={index} style={styles.remedyItem}>
                            <Text style={styles.remedyTitle}>{remedy.title}: </Text>
                            <Text style={styles.remedyDescription}>{remedy.description}</Text>
                        </View>
                    ))}
                </View>

                {/* Back Button matching Figma style */}
                <TouchableOpacity 
                    style={styles.backButton} 
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.backButtonText}>{t('back_to_report')}</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
};


// Styles for the curved header (reused from HomeScreen structure)
// const headerStyles = StyleSheet.create({
//     container: {
//         backgroundColor: '#fff',
//         paddingBottom: 20,
//     },
//     waveShape: {
//         backgroundColor: '#E9574A',
//         height: 180, 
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


const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContainer: {
        flexGrow: 1,
        paddingBottom: 40,
    },
    content: {
        paddingHorizontal: 20,
        marginTop: 10, // Overlap the curved header
        zIndex: 2,
    },
    remedyItem: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 20,
        alignItems: 'flex-start',
    },
    remedyTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginRight: 5,
    },
    remedyDescription: {
        flexShrink: 1,
        fontSize: 16,
        color: '#555',
        lineHeight: 24,
    },
    backButton: {
        height: 50,
        backgroundColor: '#FA8072',
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 20,
        marginTop: 30,
        elevation: 10,
    },
    backButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 18,
    },
    // menuContainer: {
    //     position: 'absolute',
    //     top: 40, 
    //     right: 20,
    //     zIndex: 100, 
    // },
});

export default HomeRemediesScreen;