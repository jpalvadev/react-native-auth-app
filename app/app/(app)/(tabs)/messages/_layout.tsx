import { SCREEN_OPTIONS } from '@/utils/constants';
import { Stack } from 'expo-router';
import React from 'react';

const MessagesLayout = () => {
    return (
        <Stack screenOptions={SCREEN_OPTIONS}>
            <Stack.Screen name="index" options={{ title: 'Messages' }} />
            <Stack.Screen name="[id]" options={{ title: '' }} />
        </Stack>
    );
};

export default MessagesLayout;
