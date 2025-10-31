// src/screens/Main/DentalCareScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MainStackParamList } from '../../navigation/AppNavigator';
import { StackScreenProps } from '@react-navigation/stack';
import HeaderMenu from '../../components/common/HeaderMenu'; 

type DentalCareScreenProps = StackScreenProps<MainStackParamList, 'DentalCare'>;

interface DentalCareProps extends DentalCareScreenProps {
    onSignOut: () => void; // <--- ADDED PROP
}

// Define placeholder image sources
const IconPlaceholder = "https://placehold.co/60x60/E9574A/fff?text=i";
const BrushIconPlaceholder = require('../../assets/images/tooth-brush.png');
const DietIconPlaceholder = require('../../assets/images/healthy-food.png');
const VisitIconPlaceholder = require('../../assets/images/dental-clinic.png');

const DentalCareScreen: React.FC<DentalCareProps> = ({ navigation, onSignOut }) => {
    const { t } = useTranslation();

    const carePoints = [
        {
            title: t('brushing_flossing_title'),
            details: [
                "Brush twice a day with fluoride toothpaste.",
                "Replace toothbrush every 3 months.",
                "Daily flossing removes plaque between teeth.",
            ],
            image: BrushIconPlaceholder,
        },
        {
            title: t('healthy_diet_title'),
            details: [
                "Limit sugar, eat calcium-rich foods.",
                "Drinking water helps wash away bacteria.",
            ],
            image: DietIconPlaceholder,
        },
        {
            title: t('regular_visits_title'),
            details: [
                "Visit your dentist every 6 months.",
                "Early check up prevents major dental issues.",
            ],
            image: VisitIconPlaceholder,
        },
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            {/* <View style={styles.menuContainer}>
                <HeaderMenu navigation={navigation as any} onSignOut={onSignOut} />
            </View> */}
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                
                
                <HeaderMenu 
                    title={t('dental_care_header')}
                    navigation={navigation as any}
                    onSignOut={onSignOut}
                />

                {/* Header matching Figma style */}
                {/* <View style={headerStyles.container}>
                    <View style={headerStyles.waveShape} />
                    <Text style={headerStyles.title}>{t('dental_care_header')}</Text>
                </View> */}

                <View style={styles.content}>
                    <Text style={styles.mainSubtitle}>{t('why_dental_care')}</Text>
                    <Text style={styles.quote}>{t('dental_care_quote')}</Text>

                    {carePoints.map((point, index) => (
                        <View key={index} style={styles.carePointCard}>
                            <Image 
                                source={point.image} 
                                style={styles.image}
                                onError={() => console.log('Image failed to load')}
                            />
                            <View style={styles.textContainer}>
                                <Text style={styles.pointTitle}>{point.title}</Text>
                                {point.details.map((detail, detailIndex) => (
                                    <Text key={detailIndex} style={styles.pointDetail}>
                                        • {detail}
                                    </Text>
                                ))}
                            </View>
                        </View>
                    ))}
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

// Styles for the curved header (reused)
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
    mainSubtitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
        textAlign: 'center',
    },
    quote: {
        fontSize: 16,
        fontStyle: 'italic',
        color: '#555',
        marginBottom: 30,
        paddingHorizontal: 5,
        textAlign: 'center',
    },
    carePointCard: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 30,
        backgroundColor: '#f9f9f9',
        padding: 15,
        borderRadius: 10,
    },
    image: {
        width: 80,
        height: 80,
        marginRight: 15,
        borderRadius: 10,
    },
    textContainer: {
        flex: 1,
    },
    pointTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    pointDetail: {
        fontSize: 15,
        color: '#666',
        lineHeight: 22,
    },
    menuContainer: {
        position: 'absolute',
        top: 40, 
        right: 20,
        zIndex: 100, 
    },
});

export default DentalCareScreen;