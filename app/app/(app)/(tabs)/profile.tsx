import { useAuth } from '@/context/AuthContext';
import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

const ProfilePage = () => {
    const { onLogout } = useAuth();
    return (
        <View>
            <Text>Profile</Text>
            <Button title="Logout" onPress={onLogout} />
        </View>
    );
};

export default ProfilePage;

const styles = StyleSheet.create({});
