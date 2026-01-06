import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { View, FlatList, StyleSheet, TextInput, Pressable, RefreshControl, Alert } from 'react-native';
import { Text, useTheme, FAB, Portal, Modal, Button } from 'react-native-paper';
import { MotiView } from 'moti';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { Search, ChevronRight } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// Types (should be in types.ts ideally)
interface Customer {
    id: number;
    full_name: string;
    phone_number: string;
    subscription_type: string;
    is_active: boolean;
}

const API_URL = 'http://localhost:8000'; // Logic for Android Emulator (10.0.2.2) vs iOS/Web needed later?

export default function StudentList() {
    const theme = useTheme();
    const navigation = useNavigation<NavigationProp>();
    const [searchQuery, setSearchQuery] = useState('');
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    // Modal State
    const [visible, setVisible] = useState(false);
    const [newName, setNewName] = useState('');
    const [newPhone, setNewPhone] = useState('');
    const [newSubType, setNewSubType] = useState('BOTH');

    const { token } = useAuth();

    const fetchCustomers = useCallback(async () => {
        if (!token) return;
        try {
            const response = await fetch(`${API_URL}/customers/`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (!response.ok) throw new Error("Failed to fetch");
            const data = await response.json();
            setCustomers(data);
        } catch (error) {
            console.error(error);
            // Alert.alert("Error", "Could not fetch customers. Is backend running?");
        }
    }, [token]);

    useEffect(() => {
        setLoading(true);
        fetchCustomers().finally(() => setLoading(false));
    }, [fetchCustomers]);

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchCustomers();
        setRefreshing(false);
    };

    const handleAddCustomer = async () => {
        if (!newName || !newPhone) return;

        console.log("Attempting to add customer. Token:", token);
        if (!token) {
            Alert.alert("Error", "You are not logged in. Please restart the app.");
            return;
        }

        try {
            const response = await fetch(`${API_URL}/customers/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    full_name: newName,
                    phone_number: newPhone,
                    subscription_type: newSubType
                })
            });

            if (response.ok) {
                setVisible(false);
                setNewName('');
                setNewPhone('');
                fetchCustomers();
                Alert.alert("Success", "Customer added!");
            } else {
                Alert.alert("Error", "Failed to add customer.");
            }
        } catch (error) {
            console.error(error);
            Alert.alert("Error", "Network error.");
        }
    };

    const filteredCustomers = customers.filter(c =>
        c.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.phone_number.includes(searchQuery)
    );

    const renderItem = ({ item, index }: { item: Customer, index: number }) => {
        return (
            <MotiView
                from={{ opacity: 0, translateY: 15 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 300, delay: index * 50 }}
            >
                <Pressable
                    onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        // navigation.navigate('StudentDetail', { studentId: item.id.toString() });
                    }}
                    style={({ pressed }) => [
                        styles.listItem,
                        { backgroundColor: '#FFFFFF' },
                        pressed && { backgroundColor: theme.colors.surfaceVariant }
                    ]}
                >
                    {/* Avatar */}
                    <View style={[styles.avatar, { backgroundColor: theme.colors.primaryContainer }]}>
                        <Text style={[styles.avatarText, { color: theme.colors.onPrimaryContainer }]}>
                            {item.full_name ? item.full_name.split(' ').map(n => n[0]).join('').substring(0, 2) : '?'}
                        </Text>
                    </View>

                    {/* Info */}
                    <View style={styles.infoContainer}>
                        <Text style={[styles.name, { color: theme.colors.onSurface }]}>{item.full_name}</Text>
                        <Text style={[styles.details, { color: theme.colors.onSurfaceVariant }]}>
                            {item.phone_number} • {item.subscription_type}
                        </Text>
                    </View>

                    {/* Status Arrow */}
                    <View style={styles.trailingContainer}>
                        <Text style={{ fontSize: 12, marginRight: 8 }}>{item.is_active ? 'Active' : 'Inactive'}</Text>
                        <ChevronRight size={20} color={theme.colors.outline} />
                    </View>
                </Pressable>
            </MotiView>
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['top']}>
            <View style={styles.headerContainer}>
                <Text style={[styles.title, { color: theme.colors.onSurface }]}>Customers</Text>
                <Text style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>
                    {customers.length} enrolled
                </Text>
            </View>

            <View style={styles.searchContainer}>
                <View style={[styles.searchBar, { backgroundColor: '#FFFFFF' }]}>
                    <Search size={20} color={theme.colors.outline} />
                    <TextInput
                        placeholder="Search name or phone..."
                        placeholderTextColor={theme.colors.outline}
                        style={[styles.searchInput, { color: theme.colors.onSurface }]}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
            </View>

            <FlatList
                data={filteredCustomers}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
                ItemSeparatorComponent={() => <View style={[styles.separator, { backgroundColor: theme.colors.outline }]} />}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={{ color: theme.colors.onSurfaceVariant }}>
                            {loading ? "Loading..." : "No customers found"}
                        </Text>
                    </View>
                }
            />

            <FAB
                icon="plus"
                style={[styles.fab, { backgroundColor: theme.colors.primary }]}
                color="white"
                onPress={() => setVisible(true)}
            />

            <Portal>
                <Modal visible={visible} onDismiss={() => setVisible(false)} contentContainerStyle={styles.modalContainer}>
                    <Text style={styles.modalTitle}>Add Customer</Text>
                    <TextInput
                        placeholder="Full Name"
                        value={newName}
                        onChangeText={setNewName}
                        style={styles.input}
                    />
                    <TextInput
                        placeholder="Phone Number"
                        value={newPhone}
                        onChangeText={setNewPhone}
                        keyboardType="phone-pad"
                        style={styles.input}
                    />
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
                        <Button mode={newSubType === 'BOTH' ? 'contained' : 'outlined'} onPress={() => setNewSubType('BOTH')}>Both</Button>
                        <Button mode={newSubType === 'LUNCH' ? 'contained' : 'outlined'} onPress={() => setNewSubType('LUNCH')}>Lunch</Button>
                        <Button mode={newSubType === 'DINNER' ? 'contained' : 'outlined'} onPress={() => setNewSubType('DINNER')}>Dinner</Button>
                    </View>
                    <Button mode="contained" onPress={handleAddCustomer}>Save</Button>
                </Modal>
            </Portal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    headerContainer: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
    title: { fontSize: 28, fontWeight: '600', letterSpacing: -0.5 },
    subtitle: { fontSize: 14, fontWeight: '400', marginTop: 4 },
    searchContainer: { paddingHorizontal: 20, marginBottom: 16 },
    searchBar: { flexDirection: 'row', alignItems: 'center', borderRadius: 12, paddingHorizontal: 16, height: 48, elevation: 2 },
    searchInput: { flex: 1, marginLeft: 12, fontSize: 15 },
    listContent: { paddingHorizontal: 20, paddingBottom: 80 },
    listItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, borderRadius: 12 },
    avatar: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
    avatarText: { fontWeight: '600', fontSize: 15 },
    infoContainer: { flex: 1 },
    name: { fontSize: 16, fontWeight: '500', marginBottom: 2 },
    details: { fontSize: 13 },
    trailingContainer: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    separator: { height: StyleSheet.hairlineWidth, marginLeft: 74, opacity: 0.3 },
    emptyContainer: { alignItems: 'center', marginTop: 60 },
    fab: { position: 'absolute', margin: 16, right: 0, bottom: 0 },
    modalContainer: { backgroundColor: 'white', padding: 20, margin: 20, borderRadius: 8 },
    modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
    input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 4, padding: 10, marginBottom: 12 }
});
