import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Theme } from '../constants/Theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Play, QrCode } from 'lucide-react-native';

export default function TrackingScreen() {
    const handleStartWorkout = () => {
        Alert.alert("Workout Starting", "Connecting to GPS...");
    };

    const handleScanQR = () => {
        Alert.alert("Camera Opened", "Scanning for check-in QR code...");
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>New Activity</Text>

                <View style={styles.optionsContainer}>
                    <TouchableOpacity style={styles.optionCard} onPress={handleStartWorkout} activeOpacity={0.7}>
                        <Play color={Theme.colors.primary} size={32} />
                        <Text style={styles.optionTitle}>Start Workout</Text>
                        <Text style={styles.optionDesc}>GPS tracking for outdoor activities</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.optionCard} onPress={handleScanQR} activeOpacity={0.7}>
                        <QrCode color={Theme.colors.accent} size={32} />
                        <Text style={styles.optionTitle}>Scan QR Code</Text>
                        <Text style={styles.optionDesc}>Check-in at sports facilities</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.mapMockup}>
                    <Text style={styles.mapText}>[Map View Placeholder]</Text>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Theme.colors.background,
    },
    content: {
        flex: 1,
        padding: Theme.spacing.m,
    },
    title: {
        color: Theme.colors.text,
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: Theme.spacing.xl,
        marginTop: Theme.spacing.s,
    },
    optionsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: Theme.spacing.xl,
    },
    optionCard: {
        backgroundColor: Theme.colors.card,
        borderRadius: Theme.borderRadius.l,
        padding: Theme.spacing.m,
        width: '48%',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Theme.colors.border,
    },
    optionTitle: {
        color: Theme.colors.text,
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: Theme.spacing.m,
        marginBottom: Theme.spacing.xs,
    },
    optionDesc: {
        color: Theme.colors.textMuted,
        fontSize: 12,
        textAlign: 'center',
    },
    mapMockup: {
        flex: 1,
        backgroundColor: Theme.colors.card,
        borderRadius: Theme.borderRadius.l,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Theme.colors.border,
    },
    mapText: {
        color: Theme.colors.textMuted,
    }
});
