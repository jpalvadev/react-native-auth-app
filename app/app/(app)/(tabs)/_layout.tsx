import { SCREEN_OPTIONS } from '@/utils/constants';
import { FontAwesome6 } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';

const Layout = () => {
    return (
        <Tabs screenOptions={SCREEN_OPTIONS}>
            <Tabs.Screen
                name="messages"
                options={{
                    title: 'Messages',
                    tabBarLabel: 'Messages',
                    headerShown: false,

                    tabBarIcon: ({ color, size }) => (
                        <FontAwesome6
                            name="message"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarLabel: 'Profile',

                    tabBarIcon: ({ color, size }) => (
                        <FontAwesome6 name="user" size={size} color={color} />
                    ),
                }}
            />
        </Tabs>
    );
};

export default Layout;

const styles = StyleSheet.create({});
