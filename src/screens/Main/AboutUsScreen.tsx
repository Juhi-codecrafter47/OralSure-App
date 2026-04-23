import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Image, Dimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MainStackParamList } from '../../navigation/AppNavigator';
import { StackScreenProps } from '@react-navigation/stack';
import HeaderMenu from '../../components/common/HeaderMenu'; 

const { width, height } = Dimensions.get('window');

/**
 * Dynamic Scaling Helper
 * Adjusts sizes based on a standard 375pt width screen
 */
const scale = (size: number) => (width / 375) * size;

type AboutUsScreenProps = StackScreenProps<MainStackParamList, 'AboutUs'>;

interface AboutUsProps extends AboutUsScreenProps {
    onSignOut: () => void;
}

const DentistImage = require('../../assets/images/dentist.jpeg');

const AboutUsScreen: React.FC<AboutUsProps> = ({ navigation, onSignOut }) => {
    const { t } = useTranslation();

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView 
                contentContainerStyle={styles.scrollContainer} 
                showsVerticalScrollIndicator={false}
                bounces={false}
            >
                {/* Header Menu stays consistent as per your current implementation */}
                <HeaderMenu 
                    title={t('about_us_header')}
                    navigation={navigation as any}
                    onSignOut={onSignOut}
                />

                <View style={styles.content}>
                    {/* Centered Image Section */}
                    <View style={styles.imageContainer}>
                        <Image 
                            source={DentistImage} 
                            style={styles.mainImage}
                        />
                    </View>

                    {/* Descriptive Text Block (Second body text only) */}
                    <View style={styles.textBlockContainer}>
                        <Text style={styles.bodyText}>
                            {t('about_us_body_2')}
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContainer: {
        flexGrow: 1,
        paddingBottom: scale(40),
    },
    content: {
        paddingHorizontal: width * 0.05, // 5% of screen width
        // Matches the overlap of your existing UI
        marginTop: -scale(20), 
        zIndex: 2,
    },
    imageContainer: {
        alignItems: 'center',
        paddingVertical: scale(25),
        marginBottom: scale(5),
    },
    mainImage: {
        width: width * 0.9,
        height: width * 0.6,
        borderRadius: scale(16),
        resizeMode: 'cover',
        // Soft shadow for the image
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
    },
    textBlockContainer: {
        backgroundColor: '#f9f9f9',
        borderRadius: scale(16),
        paddingHorizontal: scale(15),
        paddingVertical: scale(20),
        marginBottom: scale(20),
        // Subtle elevation
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    bodyText: {
        fontSize: scale(15),
        color: '#444',
        lineHeight: scale(22),
        textAlign: 'left',
        letterSpacing: 0.3,
    },
});

export default AboutUsScreen;