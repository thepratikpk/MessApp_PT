import React, { useCallback, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { View, StyleSheet, ScrollView, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import * as Haptics from 'expo-haptics';
import { MotiView } from 'moti';
import { Bell, ChevronRight, User, Utensils, Moon, Clock, TrendingUp, TrendingDown } from 'lucide-react-native';
import { MOCK_ALERTS, MOCK_STATS, MOCK_STUDENTS } from '../mockData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function Dashboard() {
    const theme = useTheme();
    const navigation = useNavigation<NavigationProp>();

    // State for Real Stats
    const [stats, setStats] = React.useState({
        total_customers: 0,
        active_customers: 0,
        todays_meals: 0,
        monthly_revenue: 0,
        attendance_rate: 0
    });

    const { token } = useAuth(); // Get token
    const API_URL = 'http://localhost:8000';

    React.useEffect(() => {
        if (!token) return; // Wait for token

        // Fetch Dashboard Stats
        fetch(`${API_URL}/stats/dashboard`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
            .then(res => res.json())
            .then(data => setStats(data))
            .catch(err => console.error("Stats Error", err));
    }, [token]);

    const currentDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
    });

    // Calculations for Diff (Placeholder logic since we don't have historical data DB yet)
    const lunchDiff = 5;
    const dinnerDiff = -2;

    // Get first 3 students for avatar preview
    const previewStudents = useMemo(() => {
        return MOCK_STUDENTS.filter(s => s.status === 'Active').slice(0, 3);
    }, []);

    const handlePress = useCallback(() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }, []);

    const navigateToMeal = (mealType: 'lunch' | 'dinner') => {
        handlePress();
        navigation.navigate('MealStudents', { mealType });
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <MotiView
                    from={{ opacity: 0, translateY: -10 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 400 }}
                >
                    <View style={styles.header}>
                        <View>
                            <Text style={[styles.greeting, { color: theme.colors.onSurfaceVariant }]}>Good afternoon</Text>
                            <Text style={[styles.title, { color: theme.colors.onSurface }]}>Dashboard</Text>
                        </View>
                        <Pressable onPress={() => { handlePress(); navigation.navigate('OwnerProfile'); }} style={[styles.avatar, { backgroundColor: theme.colors.primaryContainer }]}>
                            <User size={22} color={theme.colors.primary} />
                        </Pressable>
                    </View>
                </MotiView>

                {/* Date Chip */}
                <MotiView
                    from={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'timing', duration: 300, delay: 100 }}
                >
                    <View style={[styles.dateChip, { backgroundColor: theme.colors.surfaceVariant }]}>
                        <Text style={[styles.dateText, { color: theme.colors.onSurfaceVariant }]}>{currentDate}</Text>
                    </View>
                </MotiView>

                {/* Meal Cards */}
                <View style={styles.statsRow}>
                    {/* Lunch Card */}
                    <MotiView
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 400, delay: 150 }}
                        style={styles.statCardWrapper}
                    >
                        <Pressable
                            onPress={() => navigateToMeal('lunch')}
                            style={({ pressed }) => [styles.statCard, { backgroundColor: '#FFFFFF' }, pressed && styles.cardPressed]}
                        >
                            <View style={styles.cardHeader}>
                                <View style={[styles.iconCircle, { backgroundColor: '#E8F0FE' }]}>
                                    <Utensils size={20} color="#1A73E8" />
                                </View>
                                <View style={[styles.trendBadge, { backgroundColor: lunchDiff >= 0 ? '#E6F4EA' : '#FCE8E6' }]}>
                                    {lunchDiff >= 0 ? <TrendingUp size={12} color="#34A853" /> : <TrendingDown size={12} color="#EA4335" />}
                                    <Text style={[styles.trendText, { color: lunchDiff >= 0 ? '#34A853' : '#EA4335' }]}>
                                        {lunchDiff >= 0 ? '+' : ''}{lunchDiff}
                                    </Text>
                                </View>
                            </View>
                            <Text style={[styles.statLabel, { color: theme.colors.onSurfaceVariant }]}>Active Customers</Text>
                            <Text style={[styles.statNumber, { color: '#1A73E8' }]}>{stats.active_customers}</Text>
                            <View style={styles.timeRow}>
                                <Clock size={12} color={theme.colors.onSurfaceVariant} />
                                <Text style={[styles.timeText, { color: theme.colors.onSurfaceVariant }]}>Now</Text>
                            </View>
                            {/* Avatar Preview */}
                            <View style={styles.avatarPreview}>
                                {previewStudents.map((student, i) => (
                                    <View
                                        key={student.id}
                                        style={[styles.miniAvatar, { backgroundColor: student.avatarColor, marginLeft: i > 0 ? -8 : 0 }]}
                                    >
                                        <Text style={styles.miniAvatarText}>{student.name[0]}</Text>
                                    </View>
                                ))}
                                <Text style={[styles.moreText, { color: theme.colors.onSurfaceVariant }]}>+{stats.active_customers > 3 ? stats.active_customers - 3 : 0}</Text>
                            </View>
                        </Pressable>
                    </MotiView>

                    {/* Dinner Card */}
                    <MotiView
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 400, delay: 200 }}
                        style={styles.statCardWrapper}
                    >
                        <Pressable
                            onPress={() => navigateToMeal('dinner')}
                            style={({ pressed }) => [styles.statCard, { backgroundColor: '#FFFFFF' }, pressed && styles.cardPressed]}
                        >
                            <View style={styles.cardHeader}>
                                <View style={[styles.iconCircle, { backgroundColor: '#FEF7E0' }]}>
                                    <Moon size={20} color="#F9AB00" />
                                </View>
                                <View style={[styles.trendBadge, { backgroundColor: dinnerDiff >= 0 ? '#E6F4EA' : '#FCE8E6' }]}>
                                    {dinnerDiff >= 0 ? <TrendingUp size={12} color="#34A853" /> : <TrendingDown size={12} color="#EA4335" />}
                                    <Text style={[styles.trendText, { color: dinnerDiff >= 0 ? '#34A853' : '#EA4335' }]}>
                                        {dinnerDiff >= 0 ? '+' : ''}{dinnerDiff}
                                    </Text>
                                </View>
                            </View>
                            <Text style={[styles.statLabel, { color: theme.colors.onSurfaceVariant }]}>Total Meals (Tdy)</Text>
                            <Text style={[styles.statNumber, { color: '#F9AB00' }]}>{stats.todays_meals}</Text>
                            <View style={styles.timeRow}>
                                <Clock size={12} color={theme.colors.onSurfaceVariant} />
                                <Text style={[styles.timeText, { color: theme.colors.onSurfaceVariant }]}>Today</Text>
                            </View>
                            {/* Avatar Preview */}
                            <View style={styles.avatarPreview}>
                                {previewStudents.map((student, i) => (
                                    <View
                                        key={student.id}
                                        style={[styles.miniAvatar, { backgroundColor: student.avatarColor, marginLeft: i > 0 ? -8 : 0 }]}
                                    >
                                        <Text style={styles.miniAvatarText}>{student.name[0]}</Text>
                                    </View>
                                ))}
                                <Text style={[styles.moreText, { color: theme.colors.onSurfaceVariant }]}>+</Text>
                            </View>
                        </Pressable>
                    </MotiView>
                </View>

                {/* Kitchen Status */}
                <MotiView
                    from={{ opacity: 0, translateY: 10 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 400, delay: 250 }}
                >
                    <View style={[styles.statusCard, { backgroundColor: '#FFFFFF' }]}>
                        <View style={styles.statusHeader}>
                            <View style={styles.statusRow}>
                                <View style={styles.statusDotContainer}>
                                    <MotiView
                                        from={{ opacity: 0.6, scale: 1 }}
                                        animate={{ opacity: 0, scale: 2.5 }}
                                        transition={{ type: 'timing', duration: 1500, loop: true }}
                                        style={[styles.statusPulse, { backgroundColor: '#34A853' }]}
                                    />
                                    <View style={[styles.statusDot, { backgroundColor: '#34A853' }]} />
                                </View>
                                <View>
                                    <Text style={[styles.statusLabel, { color: theme.colors.onSurface }]}>Kitchen Active</Text>
                                    <Text style={[styles.statusTime, { color: theme.colors.onSurfaceVariant }]}>Since 6:00 AM</Text>
                                </View>
                            </View>
                        </View>
                        <View style={[styles.menuDivider, { backgroundColor: theme.colors.outline }]} />
                        <View style={styles.menuSection}>
                            <Text style={[styles.menuLabel, { color: theme.colors.onSurfaceVariant }]}>Today's Menu</Text>
                            <Text style={[styles.menuText, { color: theme.colors.onSurface }]} numberOfLines={1}>
                                🍛 {MOCK_STATS.todayMenu.lunch}
                            </Text>
                        </View>
                    </View>
                </MotiView>

                {/* Recent Alerts */}
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 400, delay: 300 }}
                    style={styles.section}
                >
                    <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>Recent Alerts</Text>
                    <View style={[styles.alertsCard, { backgroundColor: '#FFFFFF' }]}>
                        {MOCK_ALERTS.map((alert, index) => (
                            <View key={alert.id}>
                                <Pressable
                                    onPress={handlePress}
                                    style={({ pressed }) => [styles.alertItem, pressed && { backgroundColor: theme.colors.surfaceVariant }]}
                                >
                                    <View style={[
                                        styles.alertIcon,
                                        { backgroundColor: alert.type === 'error' ? '#FCE8E6' : alert.type === 'warning' ? '#FEF7E0' : '#E8F0FE' }
                                    ]}>
                                        <Bell size={18} color={alert.type === 'error' ? '#EA4335' : alert.type === 'warning' ? '#F9AB00' : '#1A73E8'} />
                                    </View>
                                    <View style={styles.alertContent}>
                                        <Text style={[styles.alertMessage, { color: theme.colors.onSurface }]}>{alert.message}</Text>
                                        <Text style={[styles.alertTime, { color: theme.colors.onSurfaceVariant }]}>{alert.time}</Text>
                                    </View>
                                    <ChevronRight size={20} color={theme.colors.outline} />
                                </Pressable>
                                {index < MOCK_ALERTS.length - 1 && <View style={[styles.divider, { backgroundColor: theme.colors.outline }]} />}
                            </View>
                        ))}
                    </View>
                </MotiView>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    greeting: {
        fontSize: 14,
        fontWeight: '400',
        marginBottom: 2,
    },
    title: {
        fontSize: 28,
        fontWeight: '600',
        letterSpacing: -0.5,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    dateChip: {
        alignSelf: 'flex-start',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        marginBottom: 24,
    },
    dateText: {
        fontSize: 13,
        fontWeight: '500',
    },
    statsRow: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 20,
    },
    statCardWrapper: {
        flex: 1,
    },
    statCard: {
        padding: 16,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    cardPressed: {
        opacity: 0.9,
        transform: [{ scale: 0.98 }],
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    iconCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    trendBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        gap: 4,
    },
    trendText: {
        fontSize: 12,
        fontWeight: '600',
    },
    statLabel: {
        fontSize: 13,
        fontWeight: '500',
        marginBottom: 4,
    },
    statNumber: {
        fontSize: 28,
        fontWeight: '600',
        letterSpacing: -1,
        marginBottom: 8,
    },
    timeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginBottom: 12,
    },
    timeText: {
        fontSize: 11,
    },
    avatarPreview: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    miniAvatar: {
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    miniAvatarText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '600',
    },
    moreText: {
        fontSize: 11,
        marginLeft: 8,
    },
    statusCard: {
        borderRadius: 16,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
        overflow: 'hidden',
    },
    statusHeader: {
        padding: 16,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusDotContainer: {
        width: 12,
        height: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    statusPulse: {
        position: 'absolute',
        width: 12,
        height: 12,
        borderRadius: 6,
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    statusLabel: {
        fontSize: 15,
        fontWeight: '500',
    },
    statusTime: {
        fontSize: 12,
        marginTop: 2,
    },
    menuDivider: {
        height: StyleSheet.hairlineWidth,
        opacity: 0.3,
    },
    menuSection: {
        padding: 16,
    },
    menuLabel: {
        fontSize: 11,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 6,
    },
    menuText: {
        fontSize: 14,
        fontWeight: '500',
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
    },
    alertsCard: {
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    alertItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    alertIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    alertContent: {
        flex: 1,
    },
    alertMessage: {
        fontSize: 15,
        fontWeight: '500',
        marginBottom: 2,
    },
    alertTime: {
        fontSize: 13,
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        marginLeft: 66,
        opacity: 0.3,
    },
});
