import { SCREEN_OPTIONS } from '@/utils/constants';
import { Stack } from 'expo-router';

export default function AuthLayout() {
    return (
        <Stack screenOptions={SCREEN_OPTIONS}>
            <Stack.Screen
                name="index"
                options={{
                    headerShown: false,
                }}
            />
            <Stack.Screen
                name="sign-up"
                options={{
                    title: 'Create Account',
                    headerBackTitle: 'Sign In',
                }}
            />
        </Stack>
    );
}
