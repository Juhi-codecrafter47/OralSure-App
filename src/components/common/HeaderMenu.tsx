// src/components/common/HeaderMenu.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Dimensions, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';
import { MainStackParamList } from '../../navigation/AppNavigator';
import Svg, { Path } from 'react-native-svg'; 

// This utility type filters MainStackParamList keys, keeping only those 
// screens that expect 'undefined' (no required parameters).

const { width } = Dimensions.get('window');
const WAVE_COLOR = '#FA8072'; 
const HEADER_HEIGHT = 200;
const TEXT_START_Y = 60; // Y position for the Title
const MENU_START_Y = 25;

type MenuScreens = {
    [K in keyof MainStackParamList]: MainStackParamList[K] extends undefined ? K : never
}[keyof MainStackParamList];

type MainScreenNavigationProp = StackNavigationProp<MainStackParamList>;

interface HeaderMenuProps {
    navigation: MainScreenNavigationProp;
    onSignOut: () => void;
    title: string;
}

// const { width } = Dimensions.get('window');

const HeaderMenu: React.FC<HeaderMenuProps> = ({ navigation, onSignOut, title }) => {
    const { t } = useTranslation();
    const [menuVisible, setMenuVisible] = useState(false);

    // UPDATED menuItems: Includes all 5 utility pages + Home
    const menuItems: { label: string; screen: MenuScreens }[] = [
        { label: t('check_dental_health_title'), screen: 'Home' },
        { label: t('dental_care_header'), screen: 'DentalCare' },
        { label: t('remedies_header'), screen: 'Remedies' },           
        { label: t('clinic_locator_header'), screen: 'ClinicLocator' }, 
        { label: t('about_us_header'), screen: 'AboutUs' },
        // { label: t('Scan Results'), screen: 'History' },
    ];

    const handleNavigation = (screenName: MenuScreens) => {
        setMenuVisible(false);
        // Use navigate to jump directly between main sections
        navigation.navigate(screenName); 
    };

    const handleSignOutPress = () => {
        setMenuVisible(false);
        onSignOut();
    };

    return (
        <View style={styles.headerContainer}>

            <View style={styles.waveBackground}>
                <Svg
                    height={HEADER_HEIGHT + 50}
                    width={width}             
                    viewBox={`0 0 ${width} ${HEADER_HEIGHT + 50}`}
                >
                    <Path
                        d={`M0 0 H${width} V${HEADER_HEIGHT - 50} C${width * 0.75} ${HEADER_HEIGHT + 30}, ${width * 0.25} ${HEADER_HEIGHT - 50}, 0 ${HEADER_HEIGHT} Z`} 
                        fill={WAVE_COLOR}
                        strokeWidth="0"
                    />

                    <Path
                        d={`M0 0 H${width} V${HEADER_HEIGHT - 50} C${width * 0.75} ${HEADER_HEIGHT + 30}, ${width * 0.25} ${HEADER_HEIGHT - 50}, 0 ${HEADER_HEIGHT} Z`} 
                        fill={'#FA8072'} // A lighter shade of salmon/coral pink to suggest texture
                        opacity={Platform.OS === 'ios' ? 0.3 : 0.15} // Lighter on Android for better visibility
                        strokeWidth="0"
                    />
                </Svg>
            </View>

            <Text style={[styles.headerTitle, { top: TEXT_START_Y}]}>{title}</Text>

            {/* Menu Icon/Button */}
            <View style={[styles.menuIconContainer, { top: MENU_START_Y}]}>
                <TouchableOpacity onPress={() => setMenuVisible(true)} style={styles.menuButton}>
                    <Text style={styles.menuIcon}>☰</Text>
                </TouchableOpacity>
            </View>

            {/* Dropdown Menu Modal */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={menuVisible}
                onRequestClose={() => setMenuVisible(false)}
            >
                <TouchableOpacity 
                    style={styles.modalOverlay} 
                    activeOpacity={1}
                    onPress={() => setMenuVisible(false)} // Close when tapping outside
                >
                    <View style={styles.dropdown}>
                        {menuItems.map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                style={styles.menuItem}
                                onPress={() => handleNavigation(item.screen)}
                            >
                                <Text style={styles.menuText}>{item.label}</Text>
                            </TouchableOpacity>
                        ))}

                        {/* Sign Out Button */}
                        <TouchableOpacity
                            style={[styles.menuItem, styles.signOutItem]}
                            onPress={handleSignOutPress}
                        >
                            <Text style={styles.signOutText}>{t('sign_out')}</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    headerContainer: {
        height: HEADER_HEIGHT,
        backgroundColor: 'white',
        position: 'relative',
    },
    waveBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white', 
        position: 'absolute', 
        top: TEXT_START_Y, // Push title down below status bar/safe area
        left: 20,
        zIndex: 10,
    },
    menuIconContainer: {
        position: 'absolute',
        top: TEXT_START_Y, 
        right: 20,
        zIndex: 100, // Ensure menu button is clickable over everything
    },
    menuButton: {
        width: 40,
        height: 40,
        backgroundColor: 'white',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    menuIcon: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FA8072',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
    },
    dropdown: {
        position: 'absolute',
        top: 100, 
        right: 20,
        width: width * 0.6, 
        backgroundColor: 'white',
        borderRadius: 10,
        paddingVertical: 5,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    menuItem: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    menuText: {
        fontSize: 16,
        color: '#333',
    },
    signOutItem: {
        borderBottomWidth: 0,
        backgroundColor: '#fdebeb',
    },
    signOutText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FA8072',
    }
});

export default HeaderMenu;