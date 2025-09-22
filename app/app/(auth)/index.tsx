import { COLORS } from '@/utils/colors';
import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
    ActivityIndicator,
    Alert,
    Image,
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
    email: z.email('Please enter a valid email address'),
    password: z.string().min(1, 'Password is required'),
});

type FormData = z.infer<typeof schema>;

const SignInPage = () => {
    const [isLoading, setIsLoading] = useState(false);
    const {
        control,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
        defaultValues: {
            email: 'a@a.com',
            password: '123456',
        },
        mode: 'onChange',
    });
    const router = useRouter();
    const { onLogin } = useAuth();

    const onSubmit = async (data: FormData) => {
        setIsLoading(true);
        const result = await onLogin(data.email, data.password);

        if (result && result.error) {
            Alert.alert('Error', result.message);
        }

        setIsLoading(false);
    };

    return (
        <View style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1, justifyContent: 'center' }}
            >
                <Image
                    source={{
                        uri: 'https://galaxies.dev/img/logos/logo--blue.png',
                    }}
                    style={styles.image}
                />

                <Text style={styles.header}>Galaxies</Text>
                <Text style={styles.subHeader}>The app to be</Text>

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
                    <Text style={styles.buttonText}>Sign in</Text>
                </TouchableOpacity>

                <Link href={'/(auth)/sign-up'} asChild>
                    <TouchableOpacity style={styles.outlineButton}>
                        <Text style={styles.outlineButtonText}>Register</Text>
                    </TouchableOpacity>
                </Link>
                <Link href={'/privacy'} asChild>
                    <TouchableOpacity style={{ alignItems: 'center' }}>
                        <Text style={styles.outlineButtonText}>
                            Privacy Policy
                        </Text>
                    </TouchableOpacity>
                </Link>
            </KeyboardAvoidingView>
            {isLoading && (
                <View style={styles.loadingOverlay}>
                    <ActivityIndicator size="large" color="#fff" />
                </View>
            )}
        </View>
    );
};

export default SignInPage;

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
    outlineButton: {
        marginVertical: 8,
        alignItems: 'center',
        padding: 12,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: COLORS.primary,
    },
    outlineButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    image: {
        width: '100%',
        height: 100,
        resizeMode: 'contain',
    },
    header: {
        fontSize: 40,
        textAlign: 'center',
        marginBottom: 10,
        color: '#fff',
    },
    subHeader: {
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 40,
        color: '#fff',
    },
});