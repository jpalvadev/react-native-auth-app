import { COLORS } from '@/utils/colors';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

const FAB = () => {
    return (
        <Link href="/(app)/new-msg" asChild>
            <TouchableOpacity style={styles.fab}>
                <Ionicons name="add" size={24} color="#fff" />
            </TouchableOpacity>
        </Link>
    );
};

export default FAB;

const styles = StyleSheet.create({
    fab: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        backgroundColor: COLORS.primary,
        width: 56,
        height: 56,
        borderRadius: 56,
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: '0px 4px 8px rgba(0,0,0,0.2)',
    },
});
