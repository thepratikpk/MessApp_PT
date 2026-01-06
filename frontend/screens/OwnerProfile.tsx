import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Pressable, Switch, Alert } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { MotiView } from 'moti';
import {
    ArrowLeft, User, Building2, Phone, Mail, Bell,
    Shield, Moon, LogOut, ChevronRight, MapPin, Clock
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// Mock owner data
const OWNER_DATA = {
    name: 'Rajesh Sharma',
    businessName: 'Sharma Mess & Tiffin',
    phone: '+91 98765 00001',
    email: 'rajesh@sharmamess.com',
    address: '123 Food Street, Mumbai 400001',
    memberSince: 'January 2023',
    totalStudents: 156,
    monthlyRevenue: '₹2.5L avg',
};

export default function OwnerProfile() {
    const theme = useTheme();
    const navigation = useNavigation<NavigationProp>();
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [darkModeEnabled, setDarkModeEnabled] = useState(false);

    const handlePress = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    };

    const handleLogout = () => {
        handlePress();
        Alert.alert('Logout', 'Are you sure you want to logout?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Logout', style: 'destructive', onPress: () => navigation.replace('Login') },
        ]);
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <MotiView
                    from={{ opacity: 0, translateY: -10 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 400 }}
                >
                    <View style={styles.header}>
                        <Pressable
                            onPress={() => { handlePress(); navigation.goBack(); }}
                            style={[styles.backButton, { backgroundColor: theme.colors.surfaceVariant }]}
                        >
                            <ArrowLeft size={22} color={theme.colors.onSurface} />
                        </Pressable>
                        <Text style={[styles.headerTitle, { color: theme.colors.onSurface }]}>Profile</Text>
                        <View style={{ width: 40 }} />
                    </View>
                </MotiView>

                {/* Profile Card */}
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 400, delay: 100 }}
                    style={styles.profileSection}
                >
                    <View style={[styles.profileCard, { backgroundColor: '#FFFFFF' }]}>
                        <View style={[styles.avatarLarge, { backgroundColor: '#1A73E8' }]}>
                            <Text style={styles.avatarText}>{OWNER_DATA.name.split(' ').map(n => n[0]).join('')}</Text>
                        </View>
                        <Text style={[styles.ownerName, { color: theme.colors.onSurface }]}>{OWNER_DATA.name}</Text>
                        <View style={styles.businessRow}>
                            <Building2 size={14} color={theme.colors.onSurfaceVariant} />
                            <Text style={[styles.businessName, { color: theme.colors.onSurfaceVariant }]}>
                                {OWNER_DATA.businessName}
                            </Text>
                        </View>

                        {/* Quick Stats */}
                        <View style={styles.statsRow}>
                            <View style={styles.statItem}>
                                <Text style={[styles.statValue, { color: '#1A73E8' }]}>{OWNER_DATA.totalStudents}</Text>
                                <Text style={[styles.statLabel, { color: theme.colors.onSurfaceVariant }]}>Students</Text>
                            </View>
                            <View style={[styles.statDivider, { backgroundColor: theme.colors.outline }]} />
                            <View style={styles.statItem}>
                                <Text style={[styles.statValue, { color: '#34A853' }]}>{OWNER_DATA.monthlyRevenue}</Text>
                                <Text style={[styles.statLabel, { color: theme.colors.onSurfaceVariant }]}>Revenue</Text>
                            </View>
                        </View>
                    </View>
                </MotiView>

                {/* Contact Info */}
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 400, delay: 150 }}
                    style={styles.section}
                >
                    <Text style={[styles.sectionTitle, { color: theme.colors.onSurfaceVariant }]}>Contact Information</Text>
                    <View style={[styles.card, { backgroundColor: '#FFFFFF' }]}>
                        <View style={styles.infoRow}>
                            <View style={[styles.infoIcon, { backgroundColor: '#E8F0FE' }]}>
                                <Phone size={18} color="#1A73E8" />
                            </View>
                            <View style={styles.infoContent}>
                                <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>Phone</Text>
                                <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>{OWNER_DATA.phone}</Text>
                            </View>
                        </View>
                        <View style={[styles.divider, { backgroundColor: theme.colors.outline }]} />
                        <View style={styles.infoRow}>
                            <View style={[styles.infoIcon, { backgroundColor: '#E8F0FE' }]}>
                                <Mail size={18} color="#1A73E8" />
                            </View>
                            <View style={styles.infoContent}>
                                <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>Email</Text>
                                <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>{OWNER_DATA.email}</Text>
                            </View>
                        </View>
                        <View style={[styles.divider, { backgroundColor: theme.colors.outline }]} />
                        <View style={styles.infoRow}>
                            <View style={[styles.infoIcon, { backgroundColor: '#E8F0FE' }]}>
                                <MapPin size={18} color="#1A73E8" />
                            </View>
                            <View style={styles.infoContent}>
                                <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>Address</Text>
                                <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>{OWNER_DATA.address}</Text>
                            </View>
                        </View>
                        <View style={[styles.divider, { backgroundColor: theme.colors.outline }]} />
                        <View style={styles.infoRow}>
                            <View style={[styles.infoIcon, { backgroundColor: '#E6F4EA' }]}>
                                <Clock size={18} color="#34A853" />
                            </View>
                            <View style={styles.infoContent}>
                                <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>Member Since</Text>
                                <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>{OWNER_DATA.memberSince}</Text>
                            </View>
                        </View>
                    </View>
                </MotiView>

                {/* Settings */}
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 400, delay: 200 }}
                    style={styles.section}
                >
                    <Text style={[styles.sectionTitle, { color: theme.colors.onSurfaceVariant }]}>Settings</Text>
                    <View style={[styles.card, { backgroundColor: '#FFFFFF' }]}>
                        <View style={styles.settingRow}>
                            <View style={[styles.infoIcon, { backgroundColor: '#FEF7E0' }]}>
                                <Bell size={18} color="#F9AB00" />
                            </View>
                            <Text style={[styles.settingLabel, { color: theme.colors.onSurface }]}>Notifications</Text>
                            <Switch
                                value={notificationsEnabled}
                                onValueChange={val => { handlePress(); setNotificationsEnabled(val); }}
                                trackColor={{ false: '#DADCE0', true: '#A8DAB5' }}
                                thumbColor={notificationsEnabled ? '#34A853' : '#F4F4F4'}
                            />
                        </View>
                        <View style={[styles.divider, { backgroundColor: theme.colors.outline }]} />
                        <View style={styles.settingRow}>
                            <View style={[styles.infoIcon, { backgroundColor: '#E8EAED' }]}>
                                <Moon size={18} color="#5F6368" />
                            </View>
                            <Text style={[styles.settingLabel, { color: theme.colors.onSurface }]}>Dark Mode</Text>
                            <Switch
                                value={darkModeEnabled}
                                onValueChange={val => { handlePress(); setDarkModeEnabled(val); }}
                                trackColor={{ false: '#DADCE0', true: '#A8DAB5' }}
                                thumbColor={darkModeEnabled ? '#34A853' : '#F4F4F4'}
                            />
                        </View>
                        <View style={[styles.divider, { backgroundColor: theme.colors.outline }]} />
                        <Pressable
                            onPress={handlePress}
                            style={({ pressed }) => [styles.settingRow, pressed && { backgroundColor: theme.colors.surfaceVariant }]}
                        >
                            <View style={[styles.infoIcon, { backgroundColor: '#E8F0FE' }]}>
                                <Shield size={18} color="#1A73E8" />
                            </View>
                            <Text style={[styles.settingLabel, { color: theme.colors.onSurface, flex: 1 }]}>Privacy & Security</Text>
                            <ChevronRight size={20} color={theme.colors.outline} />
                        </Pressable>
                    </View>
                </MotiView>

                {/* Logout */}
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 400, delay: 250 }}
                    style={styles.section}
                >
                    <Pressable
                        onPress={handleLogout}
                        style={({ pressed }) => [styles.logoutButton, pressed && { opacity: 0.8 }]}
                    >
                        <LogOut size={20} color="#EA4335" />
                        <Text style={styles.logoutText}>Logout</Text>
                    </Pressable>
                </MotiView>

                <View style={{ height: 40 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 8,
        paddingBottom: 16,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
    },
    profileSection: {
        paddingHorizontal: 20,
        marginBottom: 24,
    },
    profileCard: {
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    avatarLarge: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarText: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: '600',
    },
    ownerName: {
        fontSize: 22,
        fontWeight: '600',
        marginBottom: 4,
    },
    businessRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 20,
    },
    businessName: {
        fontSize: 14,
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        paddingTop: 20,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: '#DADCE0',
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statValue: {
        fontSize: 20,
        fontWeight: '600',
    },
    statLabel: {
        fontSize: 12,
        marginTop: 2,
    },
    statDivider: {
        width: 1,
        height: 32,
        opacity: 0.3,
    },
    section: {
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 12,
        marginLeft: 4,
    },
    card: {
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    infoIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    infoContent: {
        flex: 1,
    },
    infoLabel: {
        fontSize: 12,
        marginBottom: 2,
    },
    infoValue: {
        fontSize: 15,
        fontWeight: '500',
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        marginLeft: 70,
        opacity: 0.3,
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    settingLabel: {
        fontSize: 15,
        fontWeight: '500',
        marginLeft: 14,
        flex: 1,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FCE8E6',
        padding: 16,
        borderRadius: 16,
        gap: 10,
    },
    logoutText: {
        color: '#EA4335',
        fontSize: 16,
        fontWeight: '600',
    },
});
