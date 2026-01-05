import React, { useMemo, useState } from 'react';
import { View, ScrollView, StyleSheet, Pressable } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { MOCK_STUDENTS } from '../mockData';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { Calendar } from 'react-native-calendars';
import { ArrowLeft, Phone, Mail, AlertCircle, Wallet, CalendarDays, User } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

type StudentDetailRouteProp = RouteProp<RootStackParamList, 'StudentDetail'>;

export default function StudentDetail() {
    const theme = useTheme();
    const route = useRoute<StudentDetailRouteProp>();
    const navigation = useNavigation();
    const { studentId } = route.params;
    const [activeTab, setActiveTab] = useState<'profile' | 'calendar'>('profile');

    const student = useMemo(() => {
        return MOCK_STUDENTS.find(s => s.id === studentId);
    }, [studentId]);

    const handlePress = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    };

    if (!student) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Student not found</Text>
            </View>
        );
    }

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
                    </View>

                    {/* Profile Header */}
                    <View style={styles.profileSection}>
                        <View style={[styles.avatar, { backgroundColor: student.avatarColor }]}>
                            <Text style={styles.avatarText}>
                                {student.name.split(' ').map(n => n[0]).join('')}
                            </Text>
                        </View>
                        <Text style={[styles.name, { color: theme.colors.onSurface }]}>{student.name}</Text>
                        <Text style={[styles.joinDate, { color: theme.colors.onSurfaceVariant }]}>
                            Active since {student.joinDate}
                        </Text>
                    </View>
                </MotiView>

                {/* Quick Stats */}
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 400, delay: 100 }}
                    style={styles.statsRow}
                >
                    <View style={[styles.statCard, { backgroundColor: '#FFFFFF' }]}>
                        <Wallet size={20} color={student.balance < 0 ? '#EA4335' : '#34A853'} />
                        <Text style={[styles.statLabel, { color: theme.colors.onSurfaceVariant }]}>Balance</Text>
                        <Text style={[styles.statValue, { color: student.balance < 0 ? '#EA4335' : '#34A853' }]}>
                            ₹{student.balance}
                        </Text>
                    </View>
                    <View style={[styles.statCard, { backgroundColor: '#FFFFFF' }]}>
                        <CalendarDays size={20} color="#1A73E8" />
                        <Text style={[styles.statLabel, { color: theme.colors.onSurfaceVariant }]}>Attendance</Text>
                        <Text style={[styles.statValue, { color: '#1A73E8' }]}>
                            {student.attendanceRate || 0}%
                        </Text>
                    </View>
                    <View style={[styles.statCard, { backgroundColor: '#FFFFFF' }]}>
                        <User size={20} color="#F9AB00" />
                        <Text style={[styles.statLabel, { color: theme.colors.onSurfaceVariant }]}>Plan</Text>
                        <Text style={[styles.statValue, { color: '#F9AB00' }]}>
                            {student.subscriptionType === 'Both' ? 'All' : student.subscriptionType.split(' ')[0]}
                        </Text>
                    </View>
                </MotiView>

                {/* Tabs */}
                <MotiView
                    from={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ type: 'timing', duration: 300, delay: 150 }}
                    style={styles.tabContainer}
                >
                    <View style={[styles.tabBar, { backgroundColor: theme.colors.surfaceVariant }]}>
                        <Pressable
                            onPress={() => { handlePress(); setActiveTab('profile'); }}
                            style={[styles.tab, activeTab === 'profile' && styles.tabActive]}
                        >
                            <Text style={[styles.tabText, { color: activeTab === 'profile' ? '#1A73E8' : theme.colors.onSurfaceVariant }]}>
                                Profile
                            </Text>
                        </Pressable>
                        <Pressable
                            onPress={() => { handlePress(); setActiveTab('calendar'); }}
                            style={[styles.tab, activeTab === 'calendar' && styles.tabActive]}
                        >
                            <Text style={[styles.tabText, { color: activeTab === 'calendar' ? '#1A73E8' : theme.colors.onSurfaceVariant }]}>
                                Calendar
                            </Text>
                        </Pressable>
                    </View>
                </MotiView>

                {/* Tab Content */}
                <MotiView
                    key={activeTab}
                    from={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ type: 'timing', duration: 300 }}
                    style={styles.tabContent}
                >
                    {activeTab === 'profile' ? (
                        <View style={[styles.infoCard, { backgroundColor: '#FFFFFF' }]}>
                            <View style={styles.infoRow}>
                                <View style={[styles.infoIcon, { backgroundColor: '#E8F0FE' }]}>
                                    <Phone size={18} color="#1A73E8" />
                                </View>
                                <View style={styles.infoTextContainer}>
                                    <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>Phone</Text>
                                    <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>{student.phone}</Text>
                                </View>
                            </View>
                            <View style={[styles.divider, { backgroundColor: theme.colors.outline }]} />
                            <View style={styles.infoRow}>
                                <View style={[styles.infoIcon, { backgroundColor: '#E8F0FE' }]}>
                                    <Mail size={18} color="#1A73E8" />
                                </View>
                                <View style={styles.infoTextContainer}>
                                    <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>Email</Text>
                                    <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>{student.email || 'N/A'}</Text>
                                </View>
                            </View>
                            <View style={[styles.divider, { backgroundColor: theme.colors.outline }]} />
                            <View style={styles.infoRow}>
                                <View style={[styles.infoIcon, { backgroundColor: '#FCE8E6' }]}>
                                    <AlertCircle size={18} color="#EA4335" />
                                </View>
                                <View style={styles.infoTextContainer}>
                                    <Text style={[styles.infoLabel, { color: '#EA4335' }]}>Emergency</Text>
                                    <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>{student.emergencyContact || 'N/A'}</Text>
                                </View>
                            </View>
                        </View>
                    ) : (
                        <View style={[styles.calendarCard, { backgroundColor: '#FFFFFF' }]}>
                            <Calendar
                                markingType={'dot'}
                                markedDates={Object.keys(student.attendanceHistory || {}).reduce((acc, date) => {
                                    const status = student.attendanceHistory[date];
                                    acc[date] = {
                                        selected: true,
                                        selectedColor: status === 'present' ? '#E6F4EA' : '#FCE8E6',
                                        selectedTextColor: status === 'present' ? '#137333' : '#C5221F',
                                        marked: true,
                                        dotColor: status === 'present' ? '#34A853' : '#EA4335'
                                    };
                                    return acc;
                                }, {} as any)}
                                theme={{
                                    todayTextColor: '#1A73E8',
                                    arrowColor: '#1A73E8',
                                    textDayFontWeight: '500',
                                    textMonthFontWeight: '600',
                                    textDayHeaderFontWeight: '500',
                                    textSectionTitleColor: '#5F6368',
                                }}
                            />
                            <View style={styles.legendRow}>
                                <View style={styles.legendItem}>
                                    <View style={[styles.legendDot, { backgroundColor: '#34A853' }]} />
                                    <Text style={[styles.legendText, { color: theme.colors.onSurfaceVariant }]}>Present</Text>
                                </View>
                                <View style={styles.legendItem}>
                                    <View style={[styles.legendDot, { backgroundColor: '#EA4335' }]} />
                                    <Text style={[styles.legendText, { color: theme.colors.onSurfaceVariant }]}>Absent</Text>
                                </View>
                            </View>
                        </View>
                    )}
                </MotiView>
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
    profileSection: {
        alignItems: 'center',
        paddingBottom: 24,
    },
    avatar: {
        width: 88,
        height: 88,
        borderRadius: 44,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarText: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: '600',
    },
    name: {
        fontSize: 24,
        fontWeight: '600',
        marginBottom: 4,
    },
    joinDate: {
        fontSize: 14,
    },
    statsRow: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        gap: 12,
        marginBottom: 24,
    },
    statCard: {
        flex: 1,
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    statLabel: {
        fontSize: 12,
        marginTop: 8,
        marginBottom: 4,
    },
    statValue: {
        fontSize: 18,
        fontWeight: '600',
    },
    tabContainer: {
        paddingHorizontal: 20,
        marginBottom: 16,
    },
    tabBar: {
        flexDirection: 'row',
        borderRadius: 12,
        padding: 4,
    },
    tab: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 10,
    },
    tabActive: {
        backgroundColor: '#FFFFFF',
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
    },
    tabContent: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    infoCard: {
        borderRadius: 16,
        padding: 4,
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
        marginRight: 16,
    },
    infoTextContainer: {
        flex: 1,
    },
    infoLabel: {
        fontSize: 12,
        marginBottom: 2,
    },
    infoValue: {
        fontSize: 16,
        fontWeight: '500',
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        marginLeft: 72,
        opacity: 0.3,
    },
    calendarCard: {
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    legendRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 32,
        paddingVertical: 16,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: '#DADCE0',
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    legendDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    legendText: {
        fontSize: 13,
    },
});
