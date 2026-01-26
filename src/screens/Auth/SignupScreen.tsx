// src/screens/Auth/SignupScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import LanguageToggle from '../../components/common/LanguageToggle';
import { StackNavigationProp } from '@react-navigation/stack';
import { AuthStackParamList } from '../../navigation/AppNavigator';
import { supabase } from '../../services/Supabase'; // Adjust path based on your structure

type SignupScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'Signup'>;

interface Props {
    navigation: SignupScreenNavigationProp;
}

const SignupScreen: React.FC<Props> = ({ navigation }) => {
    const { t } = useTranslation();
    const [aadhaar, setAadhaar] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [gender, setGender] = useState('');
    const [age, setAge] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleGetOTP = () => {
        // --- Placeholder for Aadhaar Verification Logic ---
        if (aadhaar.length !== 12) {
             Alert.alert(t('error'), 'Please enter a valid 12-digit Aadhaar number.');
             return;
        }
        console.log('API Call: Requesting OTP for Aadhaar:', aadhaar);
        Alert.alert(t('success'), 'OTP request initiated. Check your Aadhaar registered mobile number.');
    };

    const handleCreateAccount = async () => {
        // --- Placeholder for Account Creation Logic ---
        if (password !== confirmPassword) {
        Alert.alert(t('error'), 'Passwords do not match.');
        return;
        }
        if (!email || !password) {
            Alert.alert(t('error'), 'Please fill in all required fields.');
            return;
        }

        try {
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email: email,
                password: password,
            });
            if (authError) {
                Alert.alert(t('error'), authError.message);
                return;
            }

            const user = authData.user;

            if (user) {
                const { error: profileError } = await supabase
                    .from('profiles')
                    .update({
                        // aadhaar: aadhaar,
                        ...(aadhaar ? { aadhaar: aadhaar } : {}),
                        phone: phone,
                        gender: gender,
                        age: parseInt(age),
                    })
                    .eq('id', user.id);
                
                if (profileError) {
                    Alert.alert('Profile Error', profileError.message);
                    return;
                }

                Alert.alert(t('success'), 'Account created successfully! Please verify your email before logging in.');
                navigation.navigate('Login');
            }
        } catch (error) {
            Alert.alert(t('error'), 'An unexpected error occurred. Please try again.');
            console.error('Signup Error:', error);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
                <LanguageToggle isSmall />
                
                {/* Header matching Figma style */}
                <View style={styles.headerContainer}>
                    <Text style={styles.headerTitle}>{t('sign_up_header')}</Text>
                    <View style={styles.headerLine} />
                </View>

                {/* Aadhaar Input with GET OTP button */}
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

                {/* Other Fields */}
                <Text style={styles.label}>Email</Text>
                <TextInput
                    style={styles.input}
                    placeholder={t('email_placeholder')}
                    keyboardType="email-address"
                    onChangeText={setEmail}
                    value={email}
                />

                <Text style={styles.label}>Phone no</Text>
                <TextInput
                    style={styles.input}
                    placeholder={t('phone_placeholder')}
                    keyboardType="phone-pad"
                    onChangeText={setPhone}
                    value={phone}
                />

                <Text style={styles.label}>Gender</Text>
                <TextInput
                    style={styles.input}
                    placeholder={t('gender_placeholder')}
                    onChangeText={setGender}
                    value={gender}
                />

                <Text style={styles.label}>Age</Text>
                <TextInput
                    style={styles.input}
                    placeholder={t('age_placeholder')}
                    keyboardType="numeric"
                    onChangeText={setAge}
                    value={age}
                />

                <Text style={styles.label}>Password</Text>
                <TextInput
                    style={styles.input}
                    placeholder={t('password_placeholder')}
                    secureTextEntry
                    onChangeText={setPassword}
                    value={password}
                />

                <Text style={styles.label}>Confirm Password</Text>
                <TextInput
                    style={styles.input}
                    placeholder={t('confirm_password_placeholder')}
                    secureTextEntry
                    onChangeText={setConfirmPassword}
                    value={confirmPassword}
                />

                {/* Create Account Button */}
                <TouchableOpacity style={styles.createButton} onPress={handleCreateAccount}>
                    <Text style={styles.createButtonText}>{t('create_account')}</Text>
                </TouchableOpacity>

                {/* Footer Link */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>{t('already_have_account')}</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                        <Text style={styles.footerLink}>{t('login_link')}</Text>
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
    },
    headerTitle: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#333',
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
    createButton: {
        height: 50,
        backgroundColor: '#FA8072',
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 30,
        marginBottom: 20,
        elevation: 10,
    },
    createButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 18,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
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

export default SignupScreen;