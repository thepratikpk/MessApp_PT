import React, { useMemo } from 'react';
import { View, FlatList, StyleSheet, Pressable, Linking } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { MOCK_STUDENTS, MOCK_STATS } from '../mockData';
import { MotiView } from 'moti';
import { ArrowLeft, Phone, ChevronRight, Utensils, Moon, Clock, Users } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

type MealStudentsRouteProp = RouteProp<RootStackParamList, 'MealStudents'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function MealStudents() {
    const theme = useTheme();
    const route = useRoute<MealStudentsRouteProp>();
    const navigation = useNavigation<NavigationProp>();
    const { mealType } = route.params;

    const isLunch = mealType === 'lunch';
    const mealTitle = isLunch ? 'Lunch' : 'Dinner';
    const mealTime = isLunch ? MOCK_STATS.lunchTime : MOCK_STATS.dinnerTime;
    const mealCount = isLunch ? MOCK_STATS.lunchCount : MOCK_STATS.dinnerCount;
    const accentColor = isLunch ? '#1A73E8' : '#F9AB00';
    const bgColor = isLunch ? '#E8F0FE' : '#FEF7E0';

    const eligibleStudents = useMemo(() => {
        return MOCK_STUDENTS.filter(student => {
            if (student.status !== 'Active') return false;
            if (student.subscriptionType === 'Both') return true;
            if (isLunch && student.subscriptionType === 'Lunch Only') return true;
            if (!isLunch && student.subscriptionType === 'Dinner Only') return true;
            return false;
        });
    }, [isLunch]);

    const handlePress = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    };

    const handleCall = (phone: string) => {
        handlePress();
        Linking.openURL(`tel:${phone.replace(/\s/g, '')}`);
    };

    const renderItem = ({ item, index }: { item: typeof MOCK_STUDENTS[0], index: number }) => (
        <MotiView
            from={{ opacity: 0, translateX: -20 }}
            animate={{ opacity: 1, translateX: 0 }}
            transition={{ type: 'timing', duration: 300, delay: index * 40 }}
        >
            <Pressable
                onPress={() => { handlePress(); navigation.navigate('StudentDetail', { studentId: item.id }); }}
                style={({ pressed }) => [
                    styles.studentCard,
                    { backgroundColor: '#FFFFFF' },
                    pressed && { backgroundColor: theme.colors.surfaceVariant }
                ]}
            >
                <View style={[styles.avatar, { backgroundColor: item.avatarColor }]}>
                    <Text style={styles.avatarText}>
                        {item.name.split(' ').map(n => n[0]).join('')}
                    </Text>
                </View>
                <View style={styles.studentInfo}>
                    <Text style={[styles.studentName, { color: theme.colors.onSurface }]}>{item.name}</Text>
                    <Text style={[styles.studentMeta, { color: theme.colors.onSurfaceVariant }]}>
                        Room {item.roomNumber} • {item.subscriptionType}
                    </Text>
                </View>
                <Pressable
                    onPress={() => handleCall(item.phone)}
                    style={[styles.callButton, { backgroundColor: bgColor }]}
                >
                    <Phone size={18} color={accentColor} />
                </Pressable>
                <ChevronRight size={20} color={theme.colors.outline} />
            </Pressable>
        </MotiView>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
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
                    <View style={styles.headerTitleContainer}>
                        <Text style={[styles.headerTitle, { color: theme.colors.onSurface }]}>{mealTitle} Requests</Text>
                        <Text style={[styles.headerSubtitle, { color: theme.colors.onSurfaceVariant }]}>{mealTime}</Text>
                    </View>
                </View>
            </MotiView>

            {/* Stats Summary */}
            <MotiView
                from={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'timing', duration: 300, delay: 100 }}
                style={styles.summaryContainer}
            >
                <View style={[styles.summaryCard, { backgroundColor: bgColor }]}>
                    <View style={styles.summaryRow}>
                        <View style={[styles.summaryIcon, { backgroundColor: '#FFFFFF' }]}>
                            {isLunch ? <Utensils size={20} color={accentColor} /> : <Moon size={20} color={accentColor} />}
                        </View>
                        <View>
                            <Text style={[styles.summaryCount, { color: accentColor }]}>{mealCount}</Text>
                            <Text style={[styles.summaryLabel, { color: theme.colors.onSurfaceVariant }]}>Total Requests</Text>
                        </View>
                    </View>
                    <View style={styles.summaryDivider} />
                    <View style={styles.summaryRow}>
                        <View style={[styles.summaryIcon, { backgroundColor: '#FFFFFF' }]}>
                            <Users size={20} color={accentColor} />
                        </View>
                        <View>
                            <Text style={[styles.summaryCount, { color: accentColor }]}>{eligibleStudents.length}</Text>
                            <Text style={[styles.summaryLabel, { color: theme.colors.onSurfaceVariant }]}>Enrolled</Text>
                        </View>
                    </View>
                </View>
            </MotiView>

            {/* Student List */}
            <FlatList
                data={eligibleStudents}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={
                    <Text style={[styles.listHeader, { color: theme.colors.onSurfaceVariant }]}>
                        Enrolled Students
                    </Text>
                }
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={{ color: theme.colors.onSurfaceVariant }}>No students enrolled for {mealTitle.toLowerCase()}</Text>
                    </View>
                }
                ItemSeparatorComponent={() => <View style={[styles.separator, { backgroundColor: theme.colors.outline }]} />}
            />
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
        paddingBottom: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    headerTitleContainer: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '600',
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 14,
        marginTop: 2,
    },
    summaryContainer: {
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    summaryCard: {
        flexDirection: 'row',
        borderRadius: 16,
        padding: 20,
    },
    summaryRow: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    summaryIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    summaryCount: {
        fontSize: 24,
        fontWeight: '600',
    },
    summaryLabel: {
        fontSize: 12,
    },
    summaryDivider: {
        width: 1,
        backgroundColor: 'rgba(0,0,0,0.1)',
        marginHorizontal: 16,
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    listHeader: {
        fontSize: 13,
        fontWeight: '600',
        textTransform: 'uppercase',
        marginBottom: 12,
        letterSpacing: 0.5,
    },
    studentCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    avatarText: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 15,
    },
    studentInfo: {
        flex: 1,
    },
    studentName: {
        fontSize: 16,
        fontWeight: '500',
        marginBottom: 2,
    },
    studentMeta: {
        fontSize: 13,
    },
    callButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    separator: {
        height: StyleSheet.hairlineWidth,
        marginLeft: 74,
        opacity: 0.3,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 60,
    },
});
