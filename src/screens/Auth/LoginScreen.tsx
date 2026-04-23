import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    Dimensions,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator
} from 'react-native';
import { useTranslation } from 'react-i18next';
import LanguageToggle from '../../components/common/LanguageToggle';
import { StackNavigationProp } from '@react-navigation/stack';
import { AuthStackParamList } from '../../navigation/AppNavigator';
import { supabase } from '../../services/Supabase';

const { width, height } = Dimensions.get('window');
const scale = (size: number) => (width / 375) * size;
const verticalScale = (size: number) => (height / 812) * size;

type LoginScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'Login'>;

interface Props {
    navigation: LoginScreenNavigationProp;
    onSignIn: () => void;
}

const LoginScreen: React.FC<Props> = ({ navigation, onSignIn }) => {
    const { t } = useTranslation();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert(t('error'), 'Please enter your Email ID and Password.');
            return;
        }

        setIsLoading(true);
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email,
                password: password,
            });

            if (error) {
                Alert.alert(t('error'), error.message);
                return;
            }

            if (data.session) {
                onSignIn();
            }
        } catch (err) {
            Alert.alert(t('error'), 'An unexpected error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView 
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
                style={{ flex: 1 }}
            >
                <ScrollView 
                    contentContainerStyle={styles.scrollContainer} 
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {/* 1. Language Toggle - Keep this as the primary language selector */}
                    <View style={styles.topActionRow}>
                        <LanguageToggle isSmall />
                    </View>

                    {/* 2. Header Section - Cleaned up the double label */}
                    <View style={styles.headerContainer}>
                        <View>
                            <Text style={styles.headerTitle}>{t('login_header')}</Text>
                            <View style={styles.headerLine} />
                        </View>
                        {/* REMOVED: headerTitleSecondary (Select Language) was here */}
                    </View>

                    {/* 3. Form Section */}
                    <View style={styles.formContainer}>
                        <View style={styles.inputWrapper}>
                            <Text style={styles.label}>Email</Text>
                            <TextInput
                                style={styles.input}
                                placeholder={t('email_placeholder')}
                                placeholderTextColor="#999"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                onChangeText={setEmail}
                                value={email}
                            />
                        </View>

                        <View style={styles.inputWrapper}>
                            <Text style={styles.label}>Password</Text>
                            <TextInput
                                style={styles.input}
                                placeholder={t('password_placeholder')}
                                placeholderTextColor="#999"
                                secureTextEntry
                                onChangeText={setPassword}
                                value={password}
                            />
                        </View>

                        <View style={styles.optionsRow}>
                            <TouchableOpacity 
                                activeOpacity={0.7}
                                style={styles.checkboxContainer} 
                                onPress={() => setRememberMe(!rememberMe)}
                            >
                                <View style={[styles.checkbox, rememberMe && styles.checkboxActive]}>
                                    {rememberMe && <View style={styles.checkmark} />}
                                </View>
                                <Text style={styles.optionsText}>{t('remember_me')}</Text>
                            </TouchableOpacity>
                            
                            <TouchableOpacity onPress={() => console.log('Forgot Password')}>
                                <Text style={styles.forgotPasswordLink}>{t('forgot_password')}</Text>
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity 
                            activeOpacity={0.8}
                            style={[styles.loginButton, isLoading && { opacity: 0.8 }]} 
                            onPress={handleLogin}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <ActivityIndicator color="#fff" />
                            ) : (
                                <Text style={styles.loginButtonText}>{t('login_tab')}</Text>
                            )}
                        </TouchableOpacity>

                        <View style={styles.footer}>
                            <Text style={styles.footerText}>{t('dont_have_account')} </Text>
                            <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                                <Text style={styles.footerLink}>{t('signup_link')}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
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
        paddingHorizontal: width * 0.08, 
        paddingBottom: verticalScale(40),
    },
    topActionRow: {
        alignItems: 'flex-end',
        marginTop: verticalScale(10),
    },
    headerContainer: {
        marginTop: verticalScale(40),
        marginBottom: verticalScale(40),
        flexDirection: 'row',
        alignItems: 'flex-end',
    },
    headerTitle: {
        fontSize: scale(32),
        fontWeight: '800',
        color: '#1A1A1A',
        letterSpacing: -0.5,
    },
    headerLine: {
        width: scale(45),
        height: scale(5),
        backgroundColor: '#FA8072',
        borderRadius: scale(10),
        marginTop: scale(6),
    },
    formContainer: {
        flex: 1,
    },
    inputWrapper: {
        marginBottom: verticalScale(18),
    },
    label: {
        fontSize: scale(18),
        color: '#444',
        marginBottom: verticalScale(8),
        fontWeight: '700',
    },
    input: {
        height: scale(56),
        borderColor: '#F0F0F0',
        borderWidth: 1.5,
        borderRadius: scale(14),
        paddingHorizontal: scale(18),
        fontSize: scale(16),
        color: '#333',
        backgroundColor: '#FBFBFB',
    },
    optionsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: verticalScale(20),
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        width: scale(22),
        height: scale(22),
        borderWidth: 2,
        borderColor: '#FA8072',
        borderRadius: scale(7),
        marginRight: scale(10),
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxActive: {
        backgroundColor: '#FA8072',
    },
    checkmark: {
        width: scale(10),
        height: scale(5),
        borderLeftWidth: 2,
        borderBottomWidth: 2,
        borderColor: '#fff',
        transform: [{ rotate: '-45deg' }],
        marginBottom: 2,
    },
    optionsText: {
        fontSize: scale(16),
        color: '#777',
        fontWeight: '500',
    },
    forgotPasswordLink: {
        fontSize: scale(16),
        color: '#FA8072',
        fontWeight: '800',
    },
    loginButton: {
        height: scale(60),
        backgroundColor: '#FA8072',
        borderRadius: scale(16),
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#FA8072',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
        elevation: 8,
        marginTop: verticalScale(10),
    },
    loginButtonText: {
        color: 'white',
        fontWeight: '800',
        fontSize: scale(20),
        letterSpacing: 0.5,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: verticalScale(25),
    },
    footerText: {
        fontSize: scale(17),
        color: '#999',
        fontWeight: '500',
    },
    footerLink: {
        fontSize: scale(17),
        color: '#FA8072',
        fontWeight: '800',
    },
});

export default LoginScreen;