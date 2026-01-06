import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { View, StyleSheet, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
import { Button, TextInput, Text, useTheme, Surface } from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { MaterialCommunityIcons } from '@expo/vector-icons';

type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

interface Props {
    navigation: LoginScreenNavigationProp;
}

export default function LoginScreen({ navigation }: Props) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const theme = useTheme();
    const { login } = useAuth();

    const [loading, setLoading] = useState(false);

    // For demo using localhost. Setup for Android Emulator in production would be different.
    const API_URL = 'http://localhost:8000';

    const handleLogin = async () => {
        if (!email || !password) return;
        setLoading(true);

        try {
            // Since we are using OAuth2PasswordRequestForm in FastAPI, it expects form data
            const formData = new URLSearchParams();
            formData.append('username', email); // Using email as username for now
            formData.append('password', password);

            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });

            if (!response.ok) {
                // Handle error
                alert("Invalid Credentials");
                setLoading(false);
                return;
            }

            const data = await response.json();

            // Save token and navigate
            await login(data.access_token);
            console.log("Login Success, Token Saved", data);

            navigation.replace('MainTabs');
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
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 500 }}
                    style={styles.content}
                >
                    {/* Logo & Branding */}
                    <View style={styles.brandingContainer}>
                        <View style={[styles.logoContainer, { backgroundColor: theme.colors.primaryContainer }]}>
                            <MaterialCommunityIcons name="silverware-fork-knife" size={48} color={theme.colors.primary} />
                        </View>
                        <Text style={styles.title}>Mess Manager</Text>
                        <Text style={styles.subtitle}>Sign in to continue</Text>
                    </View>

                    {/* Form Card */}
                    <Surface style={styles.card} elevation={1}>
                        <TextInput
                            label="Email"
                            value={email}
                            onChangeText={setEmail}
                            style={styles.input}
                            mode="outlined"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            left={<TextInput.Icon icon="email-outline" />}
                            outlineStyle={styles.inputOutline}
                        />
                        <TextInput
                            label="Password"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry={!showPassword}
                            style={styles.input}
                            mode="outlined"
                            left={<TextInput.Icon icon="lock-outline" />}
                            right={
                                <TextInput.Icon
                                    icon={showPassword ? 'eye-off-outline' : 'eye-outline'}
                                    onPress={() => setShowPassword(!showPassword)}
                                />
                            }
                            outlineStyle={styles.inputOutline}
                        />

                        <Pressable style={styles.forgotPassword}>
                            <Text style={[styles.linkText, { color: theme.colors.primary }]}>Forgot password?</Text>
                        </Pressable>

                        <Button
                            mode="contained"
                            onPress={handleLogin}
                            style={styles.button}
                            contentStyle={styles.buttonContent}
                            labelStyle={styles.buttonLabel}
                        >
                            Sign in
                        </Button>
                    </Surface>

                    {/* Create Account */}
                    <View style={styles.footer}>
                        <Text style={styles.footerText}>Don't have an account? </Text>
                        <Pressable onPress={() => navigation.navigate('Signup')}>
                            <Text style={[styles.linkText, { color: theme.colors.primary }]}>Create account</Text>
                        </Pressable>
                    </View>
                </MotiView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA', // Google Gray 50
    },
    keyboardView: {
        flex: 1,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    brandingContainer: {
        alignItems: 'center',
        marginBottom: 32,
    },
    logoContainer: {
        width: 96,
        height: 96,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: '600',
        color: '#202124', // Google Gray 900
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#5F6368', // Google Gray 700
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
    forgotPassword: {
        alignSelf: 'flex-end',
        marginBottom: 24,
    },
    linkText: {
        fontSize: 14,
        fontWeight: '600',
    },
    button: {
        borderRadius: 24,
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
