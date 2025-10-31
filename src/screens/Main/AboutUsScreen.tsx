// src/screens/Main/AboutUsScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Image, Dimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MainStackParamList } from '../../navigation/AppNavigator';
import { StackScreenProps } from '@react-navigation/stack';
import HeaderMenu from '../../components/common/HeaderMenu'; 


type AboutUsScreenProps = StackScreenProps<MainStackParamList, 'AboutUs'>;

interface AboutUsProps extends AboutUsScreenProps {
    onSignOut: () => void; // <--- ADDED PROP
}
// Placeholder image for the dentist scene (from Figma)
const DentistImage = require('../../assets/images/dentist.jpeg');
const { width } = Dimensions.get('window');

const AboutUsScreen: React.FC<AboutUsProps> = ({ navigation, onSignOut }) => {
    const { t } = useTranslation();

    return (
        <SafeAreaView style={styles.safeArea}>
            {/* <View style={styles.menuContainer}>
                <HeaderMenu navigation={navigation as any} onSignOut={onSignOut} />
            </View> */}
            <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                
                <HeaderMenu 
                    title={t('about_us_header')}
                    navigation={navigation as any}
                    onSignOut={onSignOut}
                />


                <View style={styles.content}>
                    {/* <Text style={styles.bodyText}>{t('about_us_body_1')}</Text> */}
                    {/* Text Block 1 Container (Aligned Left) */}
                    <View style={styles.textBlockContainer}>
                        <Text style={styles.bodyText}>{t('about_us_body_1')}</Text>
                    </View>

                    <View style={styles.imageContainer}>
                        <Image 
                            // --- FIX 2: Pass the ID directly to the source prop ---
                            source={DentistImage} 
                            style={styles.mainImage}
                        />
                    </View>

                    {/* Text Block 2 Container (Aligned Left) */}
                    <View style={styles.textBlockContainer}>
                        <Text style={styles.bodyText}>{t('about_us_body_2')}</Text>
                    </View>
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
        marginTop: -50, // Overlap the curved header
        zIndex: 2,
    },
    textBlockContainer: {
        marginBottom: 20,
        backgroundColor: '#f9f9f9',
        borderRadius: 12,
        paddingHorizontal: 10,
        paddingVertical: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1},
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    bodyText: {
        fontSize: 16,
        color: '#333',
        lineHeight: 24,
        textAlign: 'left',
        // marginBottom: 20,
    },
    imageContainer: {
        alignItems: 'center',
        paddingVertical: 10,
        marginBottom: 20,
    },
    mainImage: {
        width: width * 0.9,
        height: width * 0.55,
        alignSelf: 'center',
        borderRadius: 10,
        resizeMode: 'cover',    
        // marginBottom: 20,
    },
    // menuContainer: {
    //     position: 'absolute',
    //     top: 40, 
    //     right: 20,
    //     zIndex: 100, 
    // }
});

export default AboutUsScreen;