// src/screens/Auth/LoginScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Dimensions, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import LanguageToggle from '../../components/common/LanguageToggle';
import { StackNavigationProp } from '@react-navigation/stack';
import { AuthStackParamList } from '../../navigation/AppNavigator';
import { supabase } from '../../services/Supabase'; // Adjust path based on your structure

type LoginScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'Login'>;

interface Props {
    navigation: LoginScreenNavigationProp;
    onSignIn: () => void; // Function passed from AppNavigator to toggle login state
}

const LoginScreen: React.FC<Props> = ({ navigation, onSignIn }) => {
    const { t } = useTranslation();
    const [aadhaar, setAadhaar] = useState('');
    const [otp, setOtp] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);

    const handleGetOTP = () => {
        // Placeholder for API call to initiate Aadhaar OTP verification for login
        if (aadhaar.length !== 12) {
             Alert.alert(t('error'), 'Please enter a valid 12-digit Aadhaar number.');
             return;
        }
        console.log('API Call: Requesting OTP for Aadhaar Login:', aadhaar);
        Alert.alert(t('otp_sent'), 'Check your registered mobile number for the OTP.');
    };

    const handleLogin = async () => {
        // Placeholder for API call to authenticate user
        if (!email || !password) {
             Alert.alert(t('error'), 'Please enter your Email ID and Password.');
             return;
        }

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email,
                password: password,
            });

            if(error) {
                Alert.alert(t('error'), error.message);
                return;
            }
            if (data.session) {
            Alert.alert(t('login_success'), 'Login successful!');
            onSignIn(); // This triggers the navigation toggle in your AppNavigator
           }
        } catch (err) {
            Alert.alert(t('error'), 'An unexpected error occurred.');
        }
        // console.log('API Call: Attempting Login...');
        // // On success, the user is navigated to the MainNavigator
        // Alert.alert(t('login_success'), 'Simulated login successful!');
        onSignIn(); // This would be passed down from AppNavigator
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
                <LanguageToggle isSmall />

                {/* Header (Figma shows Login and Select Language side-by-side) */}
                <View style={styles.headerContainer}>
                    <View>
                        <Text style={styles.headerTitle}>{t('login_header')}</Text>
                        <View style={styles.headerLine} />
                    </View>
                    {/* The LanguageToggle is absolutely positioned and shows the Select Language text */}
                    <Text style={styles.headerTitleSecondary}>{t('select_language')}</Text>
                </View>

                {/*Aadhaar Input with GET OTP button*/}
                <Text style={styles.label}>Aadhaar</Text>
                <View style={styles.aadhaarGroup}>
                    <TextInput
                        style={styles.aadhaarInput}
                        placeholder={t('aadhaar_placeholder')}
                        keyboardType="numeric"
                        onChangeText={setAadhaar}
                        value={aadhaar}
                        maxLength={12}
                    />
                    <TouchableOpacity style={styles.otpButton} onPress={handleGetOTP}>
                        <Text style={styles.otpButtonText}>{t('get_otp')}</Text>
                    </TouchableOpacity>
                </View>

                {/* OTP Input */}
                <Text style={styles.label}>{t('enter_otp')}</Text>
                <TextInput
                    style={styles.input}
                    placeholder={t('enter_otp_placeholder')}
                    keyboardType="numeric"
                    onChangeText={setOtp}
                    value={otp}
                />
                
                <View style={styles.divider} />

                {/* Email Input */ }
                <Text style={styles.label}>Email</Text>
                <TextInput
                    style={styles.input}
                    placeholder={t('email_placeholder')}
                    keyboardType="email-address"
                    onChangeText={setEmail}
                    value={email}
                />

                {/* Password Input */}
                <Text style={styles.label}>Password</Text>
                <TextInput
                    style={styles.input}
                    placeholder={t('password_placeholder')}
                    secureTextEntry
                    onChangeText={setPassword}
                    value={password}
                />

                {/* Remember Me / Forgot Password Row */}
                <View style={styles.optionsRow}>
                    <TouchableOpacity style={styles.checkboxContainer} onPress={() => setRememberMe(!rememberMe)}>
                        <View style={[styles.checkbox, rememberMe && styles.checkboxActive]} />
                        <Text style={styles.optionsText}>{t('remember_me')}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => console.log('Forgot Password Pressed')}>
                        <Text style={styles.forgotPasswordLink}>{t('forgot_password')}</Text>
                    </TouchableOpacity>
                </View>

                {/* Login Button */}
                <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
                    <Text style={styles.loginButtonText}>{t('login_tab')}</Text>
                </TouchableOpacity>

                {/* Footer Link */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>{t('dont_have_account')}</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                        <Text style={styles.footerLink}>{t('signup_link')}</Text>
                    </TouchableOpacity>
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
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    headerContainer: {
        paddingTop: 40,
        marginBottom: 30,
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between', 
    },
    headerTitle: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#333',
    },
    headerTitleSecondary: {
        fontSize: 16,
        color: '#666',
        fontWeight: '500',
    },
    headerLine: {
        width: 60,
        height: 4,
        backgroundColor: '#FA8072', 
        borderRadius: 2,
        marginTop: 5,
    },
    label: {
        fontSize: 14,
        color: '#666',
        marginTop: 15,
        marginBottom: 5,
        fontWeight: '500',
    },
    input: {
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        fontSize: 16,
        color: '#333',
    },
    aadhaarGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    aadhaarInput: {
        flex: 1,
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        fontSize: 16,
        marginRight: 10,
        color: '#333',
    },
    otpButton: {
        height: 50,
        width: 100,
        backgroundColor: '#FA8072',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 6,
    },
    otpButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 14,
    },
    divider: {
        height: 1,
        backgroundColor: '#eee',
        marginVertical: 25,
    },
    optionsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 15,
        marginBottom: 30,
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        width: 18,
        height: 18,
        borderWidth: 1,
        borderColor: '#FA8072',
        borderRadius: 4,
        marginRight: 8,
    },
    checkboxActive: {
        backgroundColor: '#FA8072',
    },
    optionsText: {
        fontSize: 14,
        color: '#666',
    },
    forgotPasswordLink: {
        fontSize: 14,
        color: '#FA8072',
        fontWeight: '600',
    },
    loginButton: {
        height: 50,
        backgroundColor: '#FA8072',
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 20,
        elevation: 10,
    },
    loginButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 18,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },
    footerText: {
        fontSize: 14,
        color: '#666',
        marginRight: 5,
    },
    footerLink: {
        fontSize: 14,
        color: '#FA8072',
        fontWeight: 'bold',
    },
});

export default LoginScreen;