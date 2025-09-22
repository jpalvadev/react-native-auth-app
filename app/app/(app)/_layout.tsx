import { SCREEN_OPTIONS } from '@/utils/constants';
import { Stack } from 'expo-router';

export default function AppLayout() {
    return (
        <Stack screenOptions={SCREEN_OPTIONS}>
            <Stack.Screen
                name="(tabs)"
                options={{
                    headerShown: false,
                }}
            />
            <Stack.Screen
                name="new-msg"
                options={{
                    title: 'New Message', // Título que aparece en el header
                    presentation: 'formSheet', // Presenta como hoja desde abajo (bottom sheet)
                    sheetAllowedDetents: [0.3, 0.8], // Posiciones donde puede "engancharse" la hoja (30% y 80% de pantalla)
                    sheetExpandsWhenScrolledToEdge: false, // No se expande automáticamente al hacer scroll
                }}
            />
        </Stack>
    );
}
