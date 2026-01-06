import React from 'react';
import { View, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { Appbar, Card, Text, Button, Icon, useTheme, Avatar, List } from 'react-native-paper';
import { MOCK_ALERTS, MOCK_STATS, MOCK_FINANCE } from '../mockData';
import { LineChart } from 'react-native-chart-kit';
import { MotiView } from 'moti';

export default function DashboardScreen() {
    const theme = useTheme();

    return (
        <View style={styles.container}>
            <Appbar.Header>
                <Appbar.Content title="Mess Control Center" />
            </Appbar.Header>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.heroSection}>
                    <Card style={[styles.card, { backgroundColor: '#e3f2fd' }]} mode="elevated">
                        <Card.Content>
                            <Text variant="titleMedium" style={{ color: '#1565c0' }}>Lunch</Text>
                            <Text variant="displayMedium" style={{ fontWeight: 'bold', color: '#0d47a1' }}>142</Text>
                            <Text variant="bodySmall" style={{ color: '#546e7a' }}>Deadline 9:30 AM</Text>
                        </Card.Content>
                    </Card>
                    <Card style={[styles.card, { backgroundColor: '#fce4ec' }]} mode="elevated">
                        <Card.Content>
                            <Text variant="titleMedium" style={{ color: '#c2185b' }}>Dinner</Text>
                            <Text variant="displayMedium" style={{ fontWeight: 'bold', color: '#880e4f' }}>135</Text>
                            <Text variant="bodySmall" style={{ color: '#546e7a' }}>Deadline 5:30 PM</Text>
                        </Card.Content>
                    </Card>
                </View>

                <Text variant="titleLarge" style={styles.sectionTitle}>Recent Alerts</Text>
                <Card mode="outlined" style={styles.alertsCard}>
                    {MOCK_ALERTS.map((alert, index) => (
                        <React.Fragment key={alert.id}>
                            <List.Item
                                title={alert.message}
                                description={alert.time}
                                left={(props: any) => <Avatar.Icon {...props} icon="bell-ring-outline" size={40} style={{ backgroundColor: theme.colors.secondaryContainer }} />}
                            />
                            {index < MOCK_ALERTS.length - 1 && <View style={styles.separator} />}
                        </React.Fragment>
                    ))}
                </Card>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f6f6f6',
    },
    content: {
        padding: 16,
    },
    heroSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    card: {
        flex: 0.48,
        borderRadius: 16,
    },
    sectionTitle: {
        marginBottom: 12,
        fontWeight: 'bold',
    },
    alertsCard: {
        backgroundColor: 'white',
        borderRadius: 12,
    },
    separator: {
        height: 1,
        backgroundColor: '#eee',
        marginLeft: 16,
    },
});
