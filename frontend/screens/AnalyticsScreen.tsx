import React, { useMemo } from 'react';
import { View, ScrollView, Dimensions, StyleSheet, Pressable } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { LineChart, PieChart } from 'react-native-chart-kit';
import { MOCK_FINANCE, MOCK_EXPENSES, MOCK_STATS, MOCK_STUDENTS } from '../mockData';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import {
    TrendingUp, TrendingDown, ShoppingCart, ChevronRight,
    Wallet, Users, Utensils, PieChart as PieIcon, Calendar
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function AnalyticsScreen() {
    const theme = useTheme();
    const screenWidth = Dimensions.get('window').width;

    // Calculate totals
    const totalExpenses = useMemo(() => {
        return MOCK_EXPENSES.reduce((sum, item) => {
            const amount = parseInt(item.amount.replace(/[₹,]/g, ''));
            return sum + amount;
        }, 0);
    }, []);

    const activeStudents = MOCK_STUDENTS.filter(s => s.status === 'Active').length;
    const profitChange = 12; // Mock percentage change

    // Pie chart data for subscription distribution
    const subscriptionData = useMemo(() => {
        const both = MOCK_STUDENTS.filter(s => s.subscriptionType === 'Both').length;
        const lunchOnly = MOCK_STUDENTS.filter(s => s.subscriptionType === 'Lunch Only').length;
        const dinnerOnly = MOCK_STUDENTS.filter(s => s.subscriptionType === 'Dinner Only').length;
        return [
            { name: 'Both', count: both, color: '#1A73E8', legendFontColor: '#5F6368' },
            { name: 'Lunch', count: lunchOnly, color: '#34A853', legendFontColor: '#5F6368' },
            { name: 'Dinner', count: dinnerOnly, color: '#F9AB00', legendFontColor: '#5F6368' },
        ];
    }, []);

    const chartConfig = {
        backgroundGradientFrom: '#FFFFFF',
        backgroundGradientTo: '#FFFFFF',
        color: (opacity = 1) => `rgba(26, 115, 232, ${opacity})`,
        strokeWidth: 2,
        barPercentage: 0.5,
        useShadowColorFromDataset: false,
        labelColor: () => '#5F6368',
        propsForDots: {
            r: '4',
            strokeWidth: '2',
            stroke: '#1A73E8',
        },
        decimalPlaces: 0,
    };

    const handlePress = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <MotiView
                    from={{ opacity: 0, translateY: -10 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 400 }}
                    style={styles.header}
                >
                    <Text style={[styles.title, { color: theme.colors.onSurface }]}>Analytics</Text>
                    <Text style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>Business Overview</Text>
                </MotiView>

                {/* Quick Stats Row */}
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 400, delay: 100 }}
                >
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.statsScroll}
                    >
                        {/* Revenue */}
                        <Pressable
                            onPress={handlePress}
                            style={({ pressed }) => [styles.quickStatCard, { backgroundColor: '#E8F0FE' }, pressed && styles.cardPressed]}
                        >
                            <Wallet size={20} color="#1A73E8" />
                            <Text style={[styles.quickStatValue, { color: '#1A73E8' }]}>
                                ₹{MOCK_STATS.monthlyProfit.toLocaleString()}
                            </Text>
                            <Text style={[styles.quickStatLabel, { color: theme.colors.onSurfaceVariant }]}>Revenue</Text>
                        </Pressable>

                        {/* Expenses */}
                        <Pressable
                            onPress={handlePress}
                            style={({ pressed }) => [styles.quickStatCard, { backgroundColor: '#FCE8E6' }, pressed && styles.cardPressed]}
                        >
                            <ShoppingCart size={20} color="#EA4335" />
                            <Text style={[styles.quickStatValue, { color: '#EA4335' }]}>
                                ₹{totalExpenses.toLocaleString()}
                            </Text>
                            <Text style={[styles.quickStatLabel, { color: theme.colors.onSurfaceVariant }]}>Expenses</Text>
                        </Pressable>

                        {/* Students */}
                        <Pressable
                            onPress={handlePress}
                            style={({ pressed }) => [styles.quickStatCard, { backgroundColor: '#E6F4EA' }, pressed && styles.cardPressed]}
                        >
                            <Users size={20} color="#34A853" />
                            <Text style={[styles.quickStatValue, { color: '#34A853' }]}>{activeStudents}</Text>
                            <Text style={[styles.quickStatLabel, { color: theme.colors.onSurfaceVariant }]}>Active</Text>
                        </Pressable>

                        {/* Today Meals */}
                        <Pressable
                            onPress={handlePress}
                            style={({ pressed }) => [styles.quickStatCard, { backgroundColor: '#FEF7E0' }, pressed && styles.cardPressed]}
                        >
                            <Utensils size={20} color="#F9AB00" />
                            <Text style={[styles.quickStatValue, { color: '#F9AB00' }]}>
                                {MOCK_STATS.lunchCount + MOCK_STATS.dinnerCount}
                            </Text>
                            <Text style={[styles.quickStatLabel, { color: theme.colors.onSurfaceVariant }]}>Today</Text>
                        </Pressable>
                    </ScrollView>
                </MotiView>

                {/* Profit Card */}
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 400, delay: 150 }}
                >
                    <View style={[styles.profitCard, { backgroundColor: '#FFFFFF' }]}>
                        <View style={styles.profitHeader}>
                            <View>
                                <Text style={[styles.profitLabel, { color: theme.colors.onSurfaceVariant }]}>Net Profit</Text>
                                <Text style={[styles.profitAmount, { color: '#34A853' }]}>
                                    ₹{(MOCK_STATS.monthlyProfit - totalExpenses).toLocaleString()}
                                </Text>
                            </View>
                            <View style={[styles.changeBadge, { backgroundColor: profitChange >= 0 ? '#E6F4EA' : '#FCE8E6' }]}>
                                {profitChange >= 0 ?
                                    <TrendingUp size={14} color="#34A853" /> :
                                    <TrendingDown size={14} color="#EA4335" />
                                }
                                <Text style={[styles.changeText, { color: profitChange >= 0 ? '#34A853' : '#EA4335' }]}>
                                    {profitChange >= 0 ? '+' : ''}{profitChange}%
                                </Text>
                            </View>
                        </View>
                        <Text style={[styles.profitSubtext, { color: theme.colors.onSurfaceVariant }]}>
                            vs last month
                        </Text>
                    </View>
                </MotiView>

                {/* Revenue Chart */}
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 400, delay: 200 }}
                >
                    <View style={[styles.chartCard, { backgroundColor: '#FFFFFF' }]}>
                        <View style={styles.chartHeader}>
                            <Text style={[styles.chartTitle, { color: theme.colors.onSurface }]}>Revenue Trend</Text>
                            <View style={[styles.periodBadge, { backgroundColor: theme.colors.surfaceVariant }]}>
                                <Calendar size={12} color={theme.colors.onSurfaceVariant} />
                                <Text style={[styles.periodText, { color: theme.colors.onSurfaceVariant }]}>6 months</Text>
                            </View>
                        </View>
                        <LineChart
                            data={MOCK_FINANCE}
                            width={screenWidth - 72}
                            height={180}
                            chartConfig={chartConfig}
                            bezier
                            style={styles.chart}
                            withHorizontalLines={true}
                            withVerticalLines={false}
                            withInnerLines={false}
                        />
                    </View>
                </MotiView>

                {/* Subscription Distribution */}
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 400, delay: 250 }}
                >
                    <View style={[styles.chartCard, { backgroundColor: '#FFFFFF' }]}>
                        <View style={styles.chartHeader}>
                            <Text style={[styles.chartTitle, { color: theme.colors.onSurface }]}>Meal Plans</Text>
                            <PieIcon size={18} color={theme.colors.onSurfaceVariant} />
                        </View>
                        <View style={styles.pieContainer}>
                            <PieChart
                                data={subscriptionData}
                                width={screenWidth - 72}
                                height={160}
                                chartConfig={chartConfig}
                                accessor="count"
                                backgroundColor="transparent"
                                paddingLeft="15"
                                absolute
                            />
                        </View>
                    </View>
                </MotiView>

                {/* Expenses Breakdown */}
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 400, delay: 300 }}
                    style={styles.section}
                >
                    <View style={styles.sectionHeader}>
                        <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>Expenses Breakdown</Text>
                        <Text style={[styles.totalText, { color: theme.colors.onSurfaceVariant }]}>
                            Total: ₹{totalExpenses.toLocaleString()}
                        </Text>
                    </View>
                    <View style={[styles.expensesCard, { backgroundColor: '#FFFFFF' }]}>
                        {MOCK_EXPENSES.map((item, index) => {
                            const amount = parseInt(item.amount.replace(/[₹,]/g, ''));
                            const percentage = Math.round((amount / totalExpenses) * 100);
                            return (
                                <View key={item.id}>
                                    <Pressable
                                        onPress={handlePress}
                                        style={({ pressed }) => [
                                            styles.expenseItem,
                                            pressed && { backgroundColor: theme.colors.surfaceVariant }
                                        ]}
                                    >
                                        <View style={[styles.expenseIcon, { backgroundColor: '#FEF7E0' }]}>
                                            <ShoppingCart size={18} color="#F9AB00" />
                                        </View>
                                        <View style={styles.expenseContent}>
                                            <Text style={[styles.expenseDescription, { color: theme.colors.onSurface }]}>
                                                {item.description}
                                            </Text>
                                            <View style={styles.progressBar}>
                                                <View style={[styles.progressFill, { width: `${percentage}%`, backgroundColor: '#F9AB00' }]} />
                                            </View>
                                        </View>
                                        <View style={styles.expenseRight}>
                                            <Text style={[styles.expenseAmount, { color: theme.colors.onSurface }]}>
                                                {item.amount}
                                            </Text>
                                            <Text style={[styles.expensePercentage, { color: theme.colors.onSurfaceVariant }]}>
                                                {percentage}%
                                            </Text>
                                        </View>
                                    </Pressable>
                                    {index < MOCK_EXPENSES.length - 1 && (
                                        <View style={[styles.separator, { backgroundColor: theme.colors.outline }]} />
                                    )}
                                </View>
                            );
                        })}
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
    content: {
        paddingBottom: 40,
    },
    header: {
        padding: 20,
        paddingBottom: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: '600',
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 14,
        fontWeight: '400',
        marginTop: 4,
    },
    statsScroll: {
        paddingHorizontal: 20,
        gap: 12,
        marginBottom: 20,
    },
    quickStatCard: {
        width: 100,
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
    },
    cardPressed: {
        opacity: 0.8,
        transform: [{ scale: 0.98 }],
    },
    quickStatValue: {
        fontSize: 18,
        fontWeight: '600',
        marginTop: 8,
    },
    quickStatLabel: {
        fontSize: 11,
        marginTop: 4,
    },
    profitCard: {
        marginHorizontal: 20,
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    profitHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    profitLabel: {
        fontSize: 13,
        marginBottom: 4,
    },
    profitAmount: {
        fontSize: 32,
        fontWeight: '600',
        letterSpacing: -1,
    },
    profitSubtext: {
        fontSize: 12,
        marginTop: 8,
    },
    changeBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 20,
        gap: 4,
    },
    changeText: {
        fontSize: 13,
        fontWeight: '600',
    },
    chartCard: {
        marginHorizontal: 20,
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    chartHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    chartTitle: {
        fontSize: 16,
        fontWeight: '600',
    },
    periodBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 12,
        gap: 4,
    },
    periodText: {
        fontSize: 12,
        fontWeight: '500',
    },
    chart: {
        borderRadius: 12,
        marginLeft: -16,
    },
    pieContainer: {
        alignItems: 'center',
    },
    section: {
        marginBottom: 20,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
    },
    totalText: {
        fontSize: 13,
    },
    expensesCard: {
        marginHorizontal: 20,
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    expenseItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    expenseIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    expenseContent: {
        flex: 1,
    },
    expenseDescription: {
        fontSize: 15,
        fontWeight: '500',
        marginBottom: 6,
    },
    progressBar: {
        height: 4,
        backgroundColor: '#F1F3F4',
        borderRadius: 2,
    },
    progressFill: {
        height: '100%',
        borderRadius: 2,
    },
    expenseRight: {
        alignItems: 'flex-end',
        marginLeft: 12,
    },
    expenseAmount: {
        fontSize: 14,
        fontWeight: '600',
    },
    expensePercentage: {
        fontSize: 12,
        marginTop: 2,
    },
    separator: {
        height: StyleSheet.hairlineWidth,
        marginLeft: 70,
        opacity: 0.3,
    },
});
