import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Appbar, List, Chip, FAB, useTheme } from 'react-native-paper';
import { MOCK_STUDENTS } from '../mockData';
import { Student } from '../types';

export default function StudentsScreen() {
    const theme = useTheme();

    const getSubscriptionColor = (type: Student['subscriptionType']) => {
        switch (type) {
            case 'Both': return '#e8f5e9'; // Greenish
            case 'Lunch Only': return '#fff3e0'; // Orangeish
            case 'Dinner Only': return '#e3f2fd'; // Blueish
            default: return '#f5f5f5';
        }
    };

    const getSubscriptionTextColor = (type: Student['subscriptionType']) => {
        switch (type) {
            case 'Both': return '#2e7d32';
            case 'Lunch Only': return '#ef6c00';
            case 'Dinner Only': return '#1565c0';
            default: return '#616161';
        }
    };

    const renderItem = ({ item }: { item: Student }) => (
        <List.Item
            title={item.name}
            description={`Ph: ${item.phone}`}
            left={(props) => <List.Icon {...props} icon="account-circle" />}
            right={(props) => (
                <View style={{ justifyContent: 'center', marginRight: 10 }}>
                    <Chip
                        style={{ backgroundColor: getSubscriptionColor(item.subscriptionType) }}
                        textStyle={{ color: getSubscriptionTextColor(item.subscriptionType), fontSize: 10 }}
                    >
                        {item.subscriptionType}
                    </Chip>
                </View>
            )}
            style={styles.listItem}
        />
    );

    return (
        <View style={styles.container}>
            <Appbar.Header>
                <Appbar.Content title="Students Directory" />
            </Appbar.Header>
            <FlatList
                data={MOCK_STUDENTS}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
            <FAB
                icon="plus"
                style={styles.fab}
                onPress={() => console.log('Add Student Pressed')}
                label="Add Student"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    listContent: {
        paddingBottom: 80,
    },
    listItem: {
        paddingVertical: 8,
    },
    separator: {
        height: 1,
        backgroundColor: '#f0f0f0',
    },
    fab: {
        position: 'absolute',
        margin: 16,
        right: 0,
        bottom: 0,
    },
});
