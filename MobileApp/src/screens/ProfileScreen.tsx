import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { Theme } from '../constants/Theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings, Award, History, ChevronRight } from 'lucide-react-native';

export default function ProfileScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.name}>Alex Nguyen</Text>
                        <Text style={styles.department}>Marketing Dept</Text>
                    </View>
                    <Settings color={Theme.colors.textMuted} size={28} />
                </View>

                <View style={styles.statsCard}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>124</Text>
                        <Text style={styles.statLabel}>Total km</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>45</Text>
                        <Text style={styles.statLabel}>Workouts</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>8</Text>
                        <Text style={styles.statLabel}>Badges</Text>
                    </View>
                </View>

                <Text style={styles.sectionTitle}>Achievements</Text>
                <View style={styles.achievementList}>
                    <View style={styles.badgeItem}>
                        <View style={[styles.badgeIcon, { backgroundColor: Theme.colors.warning + '20' }]}>
                            <Award color={Theme.colors.warning} size={32} />
                        </View>
                        <Text style={styles.badgeText}>Early Bird</Text>
                    </View>
                    <View style={styles.badgeItem}>
                        <View style={[styles.badgeIcon, { backgroundColor: Theme.colors.primary + '20' }]}>
                            <Award color={Theme.colors.primary} size={32} />
                        </View>
                        <Text style={styles.badgeText}>5K Finisher</Text>
                    </View>
                    <View style={styles.badgeItem}>
                        <View style={[styles.badgeIcon, { backgroundColor: Theme.colors.accent + '20' }]}>
                            <Award color={Theme.colors.accent} size={32} />
                        </View>
                        <Text style={styles.badgeText}>Team Player</Text>
                    </View>
                </View>

                <View style={styles.actionMenu}>
                    <View style={styles.actionItem}>
                        <View style={styles.actionLeft}>
                            <History color={Theme.colors.text} size={24} />
                            <Text style={styles.actionText}>Activity History</Text>
                        </View>
                        <ChevronRight color={Theme.colors.textMuted} size={24} />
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Theme.spacing.xl,
        marginTop: Theme.spacing.s,
    },
    name: {
        color: Theme.colors.text,
        fontSize: 28,
        fontWeight: 'bold',
    },
    department: {
        color: Theme.colors.primary,
        fontSize: 16,
        fontWeight: '500',
        marginTop: Theme.spacing.xs,
    },
    statsCard: {
        backgroundColor: Theme.colors.card,
        borderRadius: Theme.borderRadius.l,
        padding: Theme.spacing.m,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: Theme.spacing.xl,
        borderWidth: 1,
        borderColor: Theme.colors.border,
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    divider: {
        width: 1,
        backgroundColor: Theme.colors.border,
    },
    statValue: {
        color: Theme.colors.text,
        fontSize: 24,
        fontWeight: 'bold',
    },
    statLabel: {
        color: Theme.colors.textMuted,
        fontSize: 12,
        marginTop: 4,
    },
    sectionTitle: {
        color: Theme.colors.text,
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: Theme.spacing.m,
    },
    achievementList: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: Theme.spacing.xl,
    },
    badgeItem: {
        alignItems: 'center',
        width: '30%',
    },
    badgeIcon: {
        width: 64,
        height: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Theme.spacing.s,
    },
    badgeText: {
        color: Theme.colors.text,
        fontSize: 12,
        textAlign: 'center',
    },
    actionMenu: {
        backgroundColor: Theme.colors.card,
        borderRadius: Theme.borderRadius.m,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: Theme.colors.border,
    },
    actionItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: Theme.spacing.m,
    },
    actionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionText: {
        color: Theme.colors.text,
        fontSize: 16,
        marginLeft: Theme.spacing.m,
    }
});
