import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Theme } from '../constants/Theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Activity, Flame, Zap } from 'lucide-react-native';

export default function HomeScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Text style={styles.greeting}>Good Morning,</Text>
                    <Text style={styles.name}>Alex</Text>
                </View>

                <View style={styles.summaryCard}>
                    <View style={styles.summaryItem}>
                        <Flame color={Theme.colors.warning} size={24} />
                        <Text style={styles.summaryValue}>1,250</Text>
                        <Text style={styles.summaryLabel}>Kcal</Text>
                    </View>
                    <View style={styles.summaryItem}>
                        <Activity color={Theme.colors.primary} size={24} />
                        <Text style={styles.summaryValue}>4.2</Text>
                        <Text style={styles.summaryLabel}>Hours</Text>
                    </View>
                    <View style={styles.summaryItem}>
                        <Zap color={Theme.colors.accent} size={24} />
                        <Text style={styles.summaryValue}>3</Text>
                        <Text style={styles.summaryLabel}>Workouts</Text>
                    </View>
                </View>

                <Text style={styles.sectionTitle}>Active Challenges</Text>
                <View style={styles.challengeCard}>
                    <Text style={styles.challengeTitle}>Spring Marathon</Text>
                    <Text style={styles.challengeSubtitle}>12 / 42 km completed</Text>
                    <View style={styles.progressBar}>
                        <View style={[styles.progressFill, { width: '30%' }]} />
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Theme.colors.background,
    },
    scrollContent: {
        padding: Theme.spacing.m,
    },
    header: {
        marginBottom: Theme.spacing.l,
        marginTop: Theme.spacing.s,
    },
    greeting: {
        color: Theme.colors.textMuted,
        fontSize: 16,
    },
    name: {
        color: Theme.colors.text,
        fontSize: 28,
        fontWeight: 'bold',
        marginTop: Theme.spacing.xs,
    },
    summaryCard: {
        backgroundColor: Theme.colors.card,
        borderRadius: Theme.borderRadius.l,
        padding: Theme.spacing.m,
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: Theme.spacing.xl,
        borderWidth: 1,
        borderColor: Theme.colors.border,
    },
    summaryItem: {
        alignItems: 'center',
    },
    summaryValue: {
        color: Theme.colors.text,
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: Theme.spacing.s,
    },
    summaryLabel: {
        color: Theme.colors.textMuted,
        fontSize: 12,
        marginTop: 2,
    },
    sectionTitle: {
        color: Theme.colors.text,
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: Theme.spacing.m,
    },
    challengeCard: {
        backgroundColor: Theme.colors.primary + '20', // transparent primary
        borderWidth: 1,
        borderColor: Theme.colors.primary + '50',
        borderRadius: Theme.borderRadius.m,
        padding: Theme.spacing.m,
    },
    challengeTitle: {
        color: Theme.colors.primary,
        fontSize: 18,
        fontWeight: 'bold',
    },
    challengeSubtitle: {
        color: Theme.colors.textMuted,
        fontSize: 14,
        marginTop: 4,
        marginBottom: Theme.spacing.m,
    },
    progressBar: {
        height: 8,
        backgroundColor: Theme.colors.card,
        borderRadius: Theme.borderRadius.round,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: Theme.colors.primary,
        borderRadius: Theme.borderRadius.round,
    }
});
