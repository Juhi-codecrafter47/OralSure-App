import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Dimensions, Platform, StatusBar } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackScreenProps } from '@react-navigation/stack';
import { MainStackParamList } from '../../navigation/AppNavigator';
import HeaderMenu from '../../components/common/HeaderMenu';

// Dynamic Layout Constants
const { width } = Dimensions.get('window');
const scale = (size: number) => (width / 375) * size;

interface RemediesProps extends StackScreenProps<MainStackParamList, 'Remedies'> {
    onSignOut: () => void;
}

const HomeRemediesScreen: React.FC<RemediesProps> = ({ navigation, onSignOut }) => {
    const { t } = useTranslation();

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

    const handleBackToDashboard = () => {
        navigation.navigate('Home');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="light-content" />
            
            {/* Maintaining the HeaderMenu as requested. 
                Since it uses an absolute Svg wave, it will be visible at the top.
            */}
            <HeaderMenu 
                title={t('remedies_header')}
                navigation={navigation as any}
                onSignOut={onSignOut}
            />

            <ScrollView 
                contentContainerStyle={styles.scrollContainer} 
                showsVerticalScrollIndicator={false}
                bounces={true}
            >
                <View style={styles.content}>
                    <Text style={styles.sectionSubtitle}>
                        Simple ways to manage oral discomfort at home.
                    </Text>
                    
                    {remedies.map((remedy, index) => (
                        <View key={index} style={styles.remedyCard}>
                            <View style={styles.textContainer}>
                                <Text style={styles.remedyTitle}>{remedy.title}: </Text>
                                <Text style={styles.remedyDescription}>{remedy.description}</Text>
                            </View>
                        </View>
                    ))}

                    <TouchableOpacity 
                        activeOpacity={0.8}
                        style={styles.backButton} 
                        onPress={handleBackToDashboard}
                    >
                        <Text style={styles.backButtonText}>Back to Dashboard</Text>
                    </TouchableOpacity>
                    
                    <View style={{ height: scale(40) }} />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFF', // Set to white so the content background is seamless
    },
    scrollContainer: {
        flexGrow: 1,
        // Using padding instead of margin ensures the ScrollView 
        // doesn't hide the curve of the HeaderMenu above it.
        paddingTop: scale(10), 
        backgroundColor: '#FFF',
    },
    content: {
        flex: 1,
        paddingHorizontal: width * 0.05,
        backgroundColor: '#FFF',
    },
    sectionSubtitle: {
        fontSize: scale(15),
        color: '#6B7280',
        marginBottom: scale(25),
        fontStyle: 'italic',
        textAlign: 'center',
        paddingHorizontal: scale(10),
    },
    remedyCard: {
        backgroundColor: '#F9FAFB',
        padding: scale(18),
        borderRadius: scale(16),
        marginBottom: scale(14),
        borderLeftWidth: scale(4),
        borderLeftColor: '#FA8072',
        // Responsive shadow for different pixel densities
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,
    },
    textContainer: {
        flexDirection: 'column',
    },
    remedyTitle: {
        fontSize: scale(17),
        fontWeight: 'bold',
        color: '#333',
        marginBottom: scale(6),
    },
    remedyDescription: {
        fontSize: scale(15),
        color: '#4B5563',
        lineHeight: scale(22),
    },
    backButton: {
        height: scale(54),
        backgroundColor: '#FA8072',
        borderRadius: scale(27),
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: scale(20),
        marginBottom: scale(10),
        elevation: 4,
        shadowColor: '#FA8072',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    backButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: scale(17),
        letterSpacing: 0.5,
    },
});

export default HomeRemediesScreen;