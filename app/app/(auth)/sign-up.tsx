import { COLORS } from '@/utils/colors';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { zodResolver } from '@hookform/resolvers/zod';

import { useAuth } from '@/context/AuthContext';
import * as z from 'zod';

const schema = z.object({
    name: z.string().optional(),
    email: z.email('Please enter a valid email address'),
    password: z
        .string()
        .min(6, 'Password must be at least 6 characters long')
        .max(32, 'Password must be at most 32 characters long'),
});

type FormData = z.infer<typeof schema>;

const SignUpPage = () => {
    const [isLoading, setIsLoading] = useState(false);
    const {
        control,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
        defaultValues: {
            name: 'Juan',
            email: 'a@a.com',
            password: '123456',
        },
        mode: 'onChange',
    });
    const router = useRouter();
    const { onRegister } = useAuth();

    const onSubmit = async (data: FormData) => {
        setIsLoading(true);
        const result = await onRegister(data.email, data.password, data.name);

        if (result && result.error) {
            Alert.alert('Error', result.message);
        } else {
            router.navigate('/(auth)');
        }

        setIsLoading(false);
    };

    return (
        <View style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1, justifyContent: 'center' }}
            >
                <Controller
                    control={control}
                    name="name"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <View style={styles.inputContainer}>
                            <TextInput
                                placeholder="Name (optional)"
                                placeholderTextColor={COLORS.placeholder}
                                style={styles.input}
                                onChangeText={onChange}
                                onBlur={onBlur}
                                value={value}
                            />
                        </View>
                    )}
                />
                <Controller
                    control={control}
                    name="email"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <View style={styles.inputContainer}>
                            <TextInput
                                placeholder="john.doe@mail.com"
                                autoCapitalize="none"
                                placeholderTextColor={COLORS.placeholder}
                                style={styles.input}
                                onChangeText={onChange}
                                onBlur={onBlur}
                                value={value}
                                keyboardType="email-address"
                            />
                            {errors.email && (
                                <Text style={styles.errorText}>
                                    {errors.email.message}
                                </Text>
                            )}
                        </View>
                    )}
                />
                <Controller
                    control={control}
                    name="password"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <View style={styles.inputContainer}>
                            <TextInput
                                placeholder="Enter your Password"
                                placeholderTextColor={COLORS.placeholder}
                                secureTextEntry
                                style={styles.input}
                                onChangeText={onChange}
                                onBlur={onBlur}
                                value={value}
                            />
                            {errors.password && (
                                <Text style={styles.errorText}>
                                    {errors.password.message}
                                </Text>
                            )}
                        </View>
                    )}
                />
                <TouchableOpacity
                    style={[
                        styles.button,
                        !isValid ? styles.buttonDisabled : {},
                    ]}
                    disabled={!isValid}
                    onPress={handleSubmit(onSubmit)}
                >
                    <Text style={styles.buttonText}>Sign Up</Text>
                </TouchableOpacity>
            </KeyboardAvoidingView>
            {isLoading && (
                <View style={styles.loadingOverlay}>
                    <ActivityIndicator size="large" color="#fff" />
                </View>
            )}
        </View>
    );
};

export default SignUpPage;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
    },
    inputContainer: {
        marginVertical: 8,
    },
    input: {
        backgroundColor: COLORS.input,
        borderWidth: 1,
        padding: 10,
        borderRadius: 4,
        borderColor: COLORS.primary,
        height: 50,
        color: '#fff',
    },
    button: {
        marginTop: 20,
        backgroundColor: COLORS.primary,
        padding: 12,
        borderRadius: 4,
        alignItems: 'center',
    },
    buttonDisabled: {
        opacity: 0.4,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    errorText: {
        color: '#ff6b6b',
        marginTop: 4,
        marginLeft: 4,
        fontSize: 12,
    },
    loadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
});
