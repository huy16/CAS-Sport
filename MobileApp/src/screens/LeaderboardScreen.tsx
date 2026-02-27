import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { Theme } from '../constants/Theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Trophy, Medal, Users } from 'lucide-react-native';

export default function LeaderboardScreen() {
    const handleFilterPress = () => {
        Alert.alert("Time Filter", "This will open a modal to select Week/Month/Year.");
    };

    const handleClubPress = () => {
        Alert.alert("Club Details", "Opening details for IT Runner Squad...");
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Text style={styles.title}>Leaderboard</Text>
                    <TouchableOpacity style={styles.filterButton} onPress={handleFilterPress} activeOpacity={0.7}>
                        <Text style={styles.filterText}>This Week</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.podium}>
                    <View style={[styles.podiumItem, { height: 120 }]}>
                        <Text style={styles.podiumName}>Sarah</Text>
                        <View style={[styles.podiumBar, { backgroundColor: Theme.colors.textMuted }]}><Text style={styles.podiumRank}>2</Text></View>
                    </View>
                    <View style={[styles.podiumItem, { height: 160 }]}>
                        <Medal color={Theme.colors.warning} size={24} style={styles.goldMedal} />
                        <Text style={styles.podiumName}>Alex (You)</Text>
                        <View style={[styles.podiumBar, { backgroundColor: Theme.colors.primary }]}><Text style={styles.podiumRank}>1</Text></View>
                    </View>
                    <View style={[styles.podiumItem, { height: 100 }]}>
                        <Text style={styles.podiumName}>Nhi</Text>
                        <View style={[styles.podiumBar, { backgroundColor: '#CD7F32' }]}><Text style={styles.podiumRank}>3</Text></View>
                    </View>
                </View>

                <Text style={styles.subTitle}>My Clubs</Text>
                <TouchableOpacity style={styles.clubCard} onPress={handleClubPress} activeOpacity={0.8}>
                    <Users color={Theme.colors.accent} size={24} />
                    <View style={styles.clubInfo}>
                        <Text style={styles.clubName}>IT Runner Squad</Text>
                        <Text style={styles.clubMembers}>15 members • 4 active today</Text>
                    </View>
                </TouchableOpacity>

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
    title: {
        color: Theme.colors.text,
        fontSize: 28,
        fontWeight: 'bold',
    },
    filterButton: {
        backgroundColor: Theme.colors.card,
        paddingHorizontal: Theme.spacing.m,
        paddingVertical: Theme.spacing.s,
        borderRadius: Theme.borderRadius.round,
        borderWidth: 1,
        borderColor: Theme.colors.border,
    },
    filterText: {
        color: Theme.colors.text,
        fontSize: 14,
    },
    podium: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'flex-end',
        marginBottom: Theme.spacing.xxl,
        height: 200,
    },
    podiumItem: {
        width: 80,
        marginHorizontal: Theme.spacing.s,
        alignItems: 'center',
    },
    podiumName: {
        color: Theme.colors.text,
        fontSize: 14,
        marginBottom: Theme.spacing.s,
    },
    podiumBar: {
        width: '100%',
        flex: 1,
        borderTopLeftRadius: Theme.borderRadius.m,
        borderTopRightRadius: Theme.borderRadius.m,
        justifyContent: 'center',
        alignItems: 'center',
    },
    podiumRank: {
        color: Theme.colors.background,
        fontSize: 24,
        fontWeight: 'bold',
    },
    goldMedal: {
        marginBottom: Theme.spacing.xs,
    },
    subTitle: {
        color: Theme.colors.text,
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: Theme.spacing.m,
    },
    clubCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Theme.colors.card,
        borderRadius: Theme.borderRadius.m,
        padding: Theme.spacing.m,
        borderWidth: 1,
        borderColor: Theme.colors.border,
    },
    clubInfo: {
        marginLeft: Theme.spacing.m,
    },
    clubName: {
        color: Theme.colors.text,
        fontSize: 16,
        fontWeight: 'bold',
    },
    clubMembers: {
        color: Theme.colors.textMuted,
        fontSize: 12,
        marginTop: 4,
    }
});
