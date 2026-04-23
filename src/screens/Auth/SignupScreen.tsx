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

// --- Responsive Scale Helpers ---
const BASE_WIDTH = 375;
const BASE_HEIGHT = 812;
const scale = (size: number) => (width / BASE_WIDTH) * size;
const verticalScale = (size: number) => (height / BASE_HEIGHT) * size;
const moderateScale = (size: number, factor = 0.5) =>
    size + (scale(size) - size) * factor;

type SignupScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'Signup'>;

interface Props {
    navigation: SignupScreenNavigationProp;
}

const SignupScreen: React.FC<Props> = ({ navigation }) => {
    const { t } = useTranslation();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleCreateAccount = async () => {
        if (!email || !password || !confirmPassword) {
            Alert.alert(t('error'), 'Please fill in all fields.');
            return;
        }
        if (password !== confirmPassword) {
            Alert.alert(t('error'), 'Passwords do not match.');
            return;
        }

        setIsLoading(true);
        try {
            const { data, error } = await supabase.auth.signUp({
                email: email,
                password: password,
            });

            if (error) {
                Alert.alert(t('error'), error.message);
                return;
            }

            if (data.user) {
                Alert.alert(t('success'), 'Account created successfully! Please verify your email.');
                navigation.navigate('Login');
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
                    {/* Language Switcher */}
                    <View style={styles.topActionRow}>
                        <LanguageToggle isSmall />
                    </View>

                    {/* Header */}
                    <View style={styles.headerContainer}>
                        <Text style={styles.headerTitle}>{t('sign_up_header')}</Text>
                        <View style={styles.headerLine} />
                    </View>

                    {/* Form Fields */}
                    <View style={styles.formContainer}>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Email</Text>
                            <TextInput
                                style={styles.input}
                                placeholder={t('email_placeholder')}
                                placeholderTextColor="#94A3B8"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                onChangeText={setEmail}
                                value={email}
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Password</Text>
                            <TextInput
                                style={styles.input}
                                placeholder={t('password_placeholder')}
                                placeholderTextColor="#94A3B8"
                                secureTextEntry
                                onChangeText={setPassword}
                                value={password}
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Confirm Password</Text>
                            <TextInput
                                style={styles.input}
                                placeholder={t('confirm_password_placeholder')}
                                placeholderTextColor="#94A3B8"
                                secureTextEntry
                                onChangeText={setConfirmPassword}
                                value={confirmPassword}
                            />
                        </View>

                        <TouchableOpacity 
                            activeOpacity={0.8}
                            style={[styles.createButton, isLoading && { opacity: 0.7 }]} 
                            onPress={handleCreateAccount}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <ActivityIndicator color="#fff" />
                            ) : (
                                <Text style={styles.createButtonText}>{t('create_account')}</Text>
                            )}
                        </TouchableOpacity>

                        <View style={styles.footer}>
                            <Text style={styles.footerText}>{t('already_have_account')} </Text>
                            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                                <Text style={styles.footerLink}>{t('login_link')}</Text>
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
        paddingHorizontal: scale(30),          // was: width * 0.08 (same value, now scale-aware)
        paddingBottom: verticalScale(40),
    },
    topActionRow: {
        alignItems: 'flex-end',
        marginTop: verticalScale(10),
    },
    headerContainer: {
        marginTop: verticalScale(40),           // was: height * 0.08 — now device-proportional
        marginBottom: verticalScale(16),
    },
    headerTitle: {
        fontSize: moderateScale(30),
        fontWeight: '800',
        color: '#1E293B',
        letterSpacing: -0.5,
    },
    headerLine: {
        width: scale(40),
        height: verticalScale(5),
        backgroundColor: '#FA8072',
        borderRadius: 15,
        marginTop: verticalScale(10),
    },
    formContainer: {
        flex: 1,
        justifyContent: 'center',
        paddingBottom: verticalScale(40),       // was: height * 0.05 — consistent offset
    },
    inputGroup: {
        marginBottom: verticalScale(16),        // was: moderateScale(15) — vertical rhythm
    },
    label: {
        fontSize: moderateScale(17),
        color: '#475569',
        marginBottom: verticalScale(7),
        fontWeight: '700',
    },
    input: {
        height: verticalScale(52),              // was: moderateScale(52) — inputs scale vertically
        borderColor: '#F1F5F9',
        borderWidth: 1.5,
        borderRadius: scale(12),
        paddingHorizontal: scale(17),
        fontSize: moderateScale(15),
        color: '#1E293B',
        backgroundColor: '#F8FAFC',
    },
    createButton: {
        height: verticalScale(60),             // was: moderateScale(54)
        backgroundColor: '#FA8072',
        borderRadius: scale(14),
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#FA8072',
        shadowOffset: { width: 0, height: verticalScale(4) },
        shadowOpacity: 0.5,
        shadowRadius: scale(8),
        elevation: 5,
        marginTop: verticalScale(28),          // was: moderateScale(25)
    },
    createButtonText: {
        color: 'white',
        fontWeight: '800',
        fontSize: moderateScale(17),
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: verticalScale(24),          // was: 25 (fixed)
    },
    footerText: {
        fontSize: moderateScale(16),
        color: '#64748B',
    },
    footerLink: {
        fontSize: moderateScale(16),
        color: '#FA8072',
        fontWeight: '800',
    },
});

export default SignupScreen;