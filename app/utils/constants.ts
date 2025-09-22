import type { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { ExtendedStackNavigationOptions } from 'expo-router/build/layouts/StackClient';
import { COLORS } from './colors';

// Limitación de Stack.Protected: los estilos deben aplicarse a cada navigator por separado
// Este objeto contiene opciones comunes para navegadores Stack y Tabs
export const SCREEN_OPTIONS: Partial<
    ExtendedStackNavigationOptions & BottomTabNavigationOptions
> = {
    // Opciones para Stack Navigator
    headerStyle: {
        backgroundColor: COLORS.background, // Color de fondo del header
    },
    headerTintColor: '#fff', // Color del texto y botón de retroceso del header
    contentStyle: {
        backgroundColor: COLORS.background, // Fondo de pantalla para Stack screens
    },

    // Opciones para Tabs Navigator
    tabBarStyle: {
        backgroundColor: COLORS.background, // Color de fondo de la barra de tabs
        borderTopWidth: 0, // Al poner en 0, no hay nada visual que separe las tabs del cuerpo
    },
    tabBarActiveTintColor: '#fff', // Color de texto e icono de tab activa
    tabBarInactiveTintColor: '#666', // Color de texto e icono de tab inactiva
    sceneStyle: {
        backgroundColor: COLORS.background, // Fondo de pantalla para Tab screens
    },
};
