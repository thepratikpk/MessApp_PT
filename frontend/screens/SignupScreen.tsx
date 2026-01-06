import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, Pressable, ScrollView } from 'react-native';
import { Button, TextInput, Text, useTheme, Surface } from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { MaterialCommunityIcons } from '@expo/vector-icons';

type SignupScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Signup'>;

interface Props {
    navigation: SignupScreenNavigationProp;
}

export default function SignupScreen({ navigation }: Props) {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const theme = useTheme();
    const API_URL = 'http://localhost:8000';

    const handleSignup = async () => {
        if (!email || !password || !fullName) {
            alert("Please fill all fields");
            return;
        }
        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/auth/signup`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: email,
                    full_name: fullName,
                    password: password
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                alert(errorData.detail || "Signup Failed");
                setLoading(false);
                return;
            }

            const data = await response.json();
            console.log("Signup Success", data);
            alert("Account Created! Please Login.");
            navigation.navigate('Login');
        } catch (error) {
            console.error(error);
            alert("Network Error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <MotiView
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 500 }}
                        style={styles.content}
                    >
                        {/* Back Button */}
                        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
                            <MaterialCommunityIcons name="arrow-left" size={24} color={theme.colors.onBackground} />
                        </Pressable>

                        <Text style={styles.title}>Create Account</Text>
                        <Text style={styles.subtitle}>Sign up to manage your mess</Text>

                        {/* Form Card */}
                        <Surface style={styles.card} elevation={1}>
                            <TextInput
                                label="Full Name"
                                value={fullName}
                                onChangeText={setFullName}
                                style={styles.input}
                                mode="outlined"
                                outlineStyle={styles.inputOutline}
                            />
                            <TextInput
                                label="Email"
                                value={email}
                                onChangeText={setEmail}
                                style={styles.input}
                                mode="outlined"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                outlineStyle={styles.inputOutline}
                            />
                            <TextInput
                                label="Password"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={!showPassword}
                                style={styles.input}
                                mode="outlined"
                                right={
                                    <TextInput.Icon
                                        icon={showPassword ? 'eye-off-outline' : 'eye-outline'}
                                        onPress={() => setShowPassword(!showPassword)}
                                    />
                                }
                                outlineStyle={styles.inputOutline}
                            />
                            <TextInput
                                label="Confirm Password"
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                secureTextEntry={!showPassword}
                                style={styles.input}
                                mode="outlined"
                                outlineStyle={styles.inputOutline}
                            />

                            <Button
                                mode="contained"
                                onPress={handleSignup}
                                loading={loading}
                                disabled={loading}
                                style={styles.button}
                                contentStyle={styles.buttonContent}
                                labelStyle={styles.buttonLabel}
                            >
                                Sign Up
                            </Button>
                        </Surface>

                        {/* Login Link */}
                        <View style={styles.footer}>
                            <Text style={styles.footerText}>Already have an account? </Text>
                            <Pressable onPress={() => navigation.navigate('Login')}>
                                <Text style={[styles.linkText, { color: theme.colors.primary }]}>Sign In</Text>
                            </Pressable>
                        </View>
                    </MotiView>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    content: {
        paddingHorizontal: 24,
        paddingBottom: 24,
    },
    backButton: {
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: '600',
        color: '#202124',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#5F6368',
        marginBottom: 32,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 24,
    },
    input: {
        marginBottom: 16,
        backgroundColor: '#FFFFFF',
    },
    inputOutline: {
        borderRadius: 12,
    },
    linkText: {
        fontSize: 14,
        fontWeight: '600',
    },
    button: {
        borderRadius: 24,
        marginTop: 8,
    },
    buttonContent: {
        height: 52,
    },
    buttonLabel: {
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 32,
    },
    footerText: {
        fontSize: 14,
        color: '#5F6368',
    },
});
