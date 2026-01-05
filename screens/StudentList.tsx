import React, { useState, useMemo } from 'react';
import { View, FlatList, StyleSheet, TextInput, Pressable } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { MotiView } from 'moti';
import { MOCK_STUDENTS } from '../mockData';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { Search, ChevronRight } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function StudentList() {
    const theme = useTheme();
    const navigation = useNavigation<NavigationProp>();
    const [searchQuery, setSearchQuery] = useState('');

    const filteredStudents = useMemo(() => {
        return MOCK_STUDENTS.filter(student =>
            student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            student.roomNumber.includes(searchQuery) ||
            student.phone.includes(searchQuery)
        );
    }, [searchQuery]);

    const handlePress = (studentId: string) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        navigation.navigate('StudentDetail', { studentId });
    };

    const renderItem = ({ item, index }: { item: typeof MOCK_STUDENTS[0], index: number }) => {
        return (
            <MotiView
                from={{ opacity: 0, translateY: 15 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 300, delay: index * 50 }}
            >
                <Pressable
                    onPress={() => handlePress(item.id)}
                    style={({ pressed }) => [
                        styles.listItem,
                        { backgroundColor: '#FFFFFF' },
                        pressed && { backgroundColor: theme.colors.surfaceVariant }
                    ]}
                >
                    {/* Avatar */}
                    <View style={[styles.avatar, { backgroundColor: item.avatarColor }]}>
                        <Text style={styles.avatarText}>
                            {item.name.split(' ').map(n => n[0]).join('')}
                        </Text>
                    </View>

                    {/* Info */}
                    <View style={styles.infoContainer}>
                        <Text style={[styles.name, { color: theme.colors.onSurface }]}>{item.name}</Text>
                        <Text style={[styles.details, { color: theme.colors.onSurfaceVariant }]}>
                            Room {item.roomNumber} • {item.subscriptionType}
                        </Text>
                    </View>

                    {/* Balance & Arrow */}
                    <View style={styles.trailingContainer}>
                        <Text style={[
                            styles.balance,
                            { color: item.balance < 0 ? '#EA4335' : item.balance > 0 ? '#34A853' : theme.colors.onSurfaceVariant }
                        ]}>
                            {item.balance < 0 ? `-₹${Math.abs(item.balance)}` : item.balance > 0 ? `+₹${item.balance}` : '₹0'}
                        </Text>
                        <ChevronRight size={20} color={theme.colors.outline} />
                    </View>
                </Pressable>
            </MotiView>
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
            {/* Header */}
            <MotiView
                from={{ opacity: 0, translateY: -10 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 400 }}
                style={styles.headerContainer}
            >
                <Text style={[styles.title, { color: theme.colors.onSurface }]}>Students</Text>
                <Text style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>
                    {MOCK_STUDENTS.length} enrolled
                </Text>
            </MotiView>

            {/* Search Bar */}
            <MotiView
                from={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'timing', duration: 300, delay: 100 }}
                style={styles.searchContainer}
            >
                <View style={[styles.searchBar, { backgroundColor: '#FFFFFF' }]}>
                    <Search size={20} color={theme.colors.outline} />
                    <TextInput
                        placeholder="Search name, room, or phone..."
                        placeholderTextColor={theme.colors.outline}
                        style={[styles.searchInput, { color: theme.colors.onSurface }]}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
            </MotiView>

            {/* List */}
            <FlatList
                data={filteredStudents}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={[styles.separator, { backgroundColor: theme.colors.outline }]} />}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={{ color: theme.colors.onSurfaceVariant }}>No students found</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerContainer: {
        paddingHorizontal: 20,
        paddingTop: 8,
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
    searchContainer: {
        paddingHorizontal: 20,
        marginBottom: 16,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 12,
        paddingHorizontal: 16,
        height: 48,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    searchInput: {
        flex: 1,
        marginLeft: 12,
        fontSize: 15,
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 24,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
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
    infoContainer: {
        flex: 1,
    },
    name: {
        fontSize: 16,
        fontWeight: '500',
        marginBottom: 2,
    },
    details: {
        fontSize: 13,
    },
    trailingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    balance: {
        fontSize: 14,
        fontWeight: '600',
    },
    separator: {
        height: StyleSheet.hairlineWidth,
        marginLeft: 74,
        opacity: 0.3,
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 60,
    },
});
