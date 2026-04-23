import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Dimensions, Platform, StatusBar } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';
import { MainStackParamList } from '../../navigation/AppNavigator';
import Svg, { Path } from 'react-native-svg'; 

const { width, height } = Dimensions.get('window');
const scale = (size: number) => (width / 375) * size;

const WAVE_COLOR = '#FA8072'; 
const HEADER_HEIGHT = height * 0.22; 

/** * ADJUSTED: Increased these values to move the elements lower.
 * TEXT_START_Y now pushes the title further down into the wave.
 */
const TEXT_START_Y = Platform.OS === 'ios' ? scale(90) : scale(80); 
const MENU_START_Y = Platform.OS === 'ios' ? scale(55) : scale(45); 

type MenuScreens = {
    [K in keyof MainStackParamList]: MainStackParamList[K] extends undefined ? K : never
}[keyof MainStackParamList];

type MainScreenNavigationProp = StackNavigationProp<MainStackParamList>;

interface HeaderMenuProps {
    navigation: MainScreenNavigationProp;
    onSignOut: () => void;
    title: string;
}

const HeaderMenu: React.FC<HeaderMenuProps> = ({ navigation, onSignOut, title }) => {
    const { t } = useTranslation();
    const [menuVisible, setMenuVisible] = useState(false);

    const menuItems: { label: string; screen: MenuScreens }[] = [
        { label: t('check_dental_health_title'), screen: 'Home' },
        { label: t('dental_care_header'), screen: 'DentalCare' },
        { label: t('Reports'), screen: 'ReportsList' },
        { label: t('remedies_header'), screen: 'Remedies' },           
        { label: t('clinic_locator_header'), screen: 'ClinicLocator' }, 
        { label: t('about_us_header'), screen: 'AboutUs' },
    ];

    const handleNavigation = (screenName: MenuScreens) => {
        setMenuVisible(false);
        navigation.navigate(screenName); 
    };

    const handleSignOutPress = () => {
        setMenuVisible(false);
        onSignOut();
    };

    return (
        <View style={styles.headerContainer}>
            <StatusBar barStyle="light-content" />
            
            <View style={styles.waveBackground}>
                <Svg
                    height={HEADER_HEIGHT + scale(50)}
                    width={width}             
                    viewBox={`0 0 ${width} ${HEADER_HEIGHT + scale(50)}`}
                >
                    <Path
                        d={`M0 0 H${width} V${HEADER_HEIGHT - scale(50)} C${width * 0.75} ${HEADER_HEIGHT + scale(30)}, ${width * 0.25} ${HEADER_HEIGHT - scale(50)}, 0 ${HEADER_HEIGHT} Z`} 
                        fill={WAVE_COLOR}
                    />
                    <Path
                        d={`M0 0 H${width} V${HEADER_HEIGHT - scale(50)} C${width * 0.75} ${HEADER_HEIGHT + scale(30)}, ${width * 0.25} ${HEADER_HEIGHT - scale(50)}, 0 ${HEADER_HEIGHT} Z`} 
                        fill={'#FA8072'}
                        opacity={0.2}
                    />
                </Svg>
            </View>

            {/* The Title is now moved lower based on the updated TEXT_START_Y */}
            <Text 
                numberOfLines={1} 
                style={[styles.headerTitle, { top: TEXT_START_Y }]}
            >
                {title}
            </Text>

            <View style={[styles.menuIconContainer, { top: MENU_START_Y }]}>
                <TouchableOpacity onPress={() => setMenuVisible(true)} style={styles.menuButton}>
                    <Text style={styles.menuIcon}>☰</Text>
                </TouchableOpacity>
            </View>

            <Modal
                animationType="fade"
                transparent={true}
                visible={menuVisible}
                onRequestClose={() => setMenuVisible(false)}
            >
                <TouchableOpacity 
                    style={styles.modalOverlay} 
                    activeOpacity={1}
                    onPress={() => setMenuVisible(false)}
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
        backgroundColor: 'transparent',
        position: 'relative',
    },
    waveBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
    },
    headerTitle: {
        fontSize: scale(26), // Slightly larger to match the lower position
        fontWeight: 'bold',
        color: 'white', 
        position: 'absolute', 
        left: scale(20),
        width: width * 0.75,
        zIndex: 10,
        // Added text shadow for better readability against the wave
        textShadowColor: 'rgba(0, 0, 0, 0.1)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },
    menuIconContainer: {
        position: 'absolute',
        right: scale(20),
        zIndex: 100,
    },
    menuButton: {
        width: scale(42),
        height: scale(42),
        backgroundColor: 'white',
        borderRadius: scale(21),
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    menuIcon: {
        fontSize: scale(18),
        fontWeight: 'bold',
        color: '#FA8072',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
    },
    dropdown: {
        position: 'absolute',
        top: MENU_START_Y + scale(50), 
        right: scale(20),
        width: width * 0.65, 
        backgroundColor: 'white',
        borderRadius: scale(12),
        paddingVertical: scale(5),
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 5,
    },
    menuItem: {
        padding: scale(15),
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#EEE',
    },
    menuText: {
        fontSize: scale(15),
        color: '#333',
        fontWeight: '500',
    },
    signOutItem: {
        borderBottomWidth: 0,
        backgroundColor: '#FFF5F5',
        borderBottomLeftRadius: scale(12),
        borderBottomRightRadius: scale(12),
    },
    signOutText: {
        fontSize: scale(15),
        fontWeight: 'bold',
        color: '#FA8072',
    }
});

export default HeaderMenu;