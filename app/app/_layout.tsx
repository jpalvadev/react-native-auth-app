import { AuthProvider, useAuth } from '@/context/AuthContext';
import {
    DarkTheme,
    DefaultTheme,
    ThemeProvider,
} from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { useColorScheme } from 'react-native';
import Toast from 'react-native-toast-message';

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            staleTime: 1000 * 60,
        },
    },
});

function RootNavigator() {
    const { token, initialized } = useAuth();
    const colorScheme = useColorScheme();

    console.log({ colorScheme });

    if (!initialized) {
        return null;
    }

    return (
        <ThemeProvider
            value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}
        >
            <Stack>
                <Stack.Protected guard={!!token}>
                    <Stack.Screen
                        name="(app)"
                        options={{ headerShown: false }}
                    />
                </Stack.Protected>
                <Stack.Protected guard={!token}>
                    <Stack.Screen
                        name="(auth)"
                        options={{ headerShown: false }}
                    />
                </Stack.Protected>
                <Stack.Screen
                    name="privacy"
                    options={{
                        title: 'Privacy Policy',
                        presentation: 'modal',
                    }}
                />
            </Stack>
        </ThemeProvider>
    );
}

export default function RootLayout() {
    return (
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <RootNavigator />
                <Toast />
            </AuthProvider>
        </QueryClientProvider>
    );
}
