import { createMessage } from '@/utils/api';
import { COLORS } from '@/utils/colors';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import Toast from 'react-native-toast-message';

const NewMessagePage = () => {
    const [message, setMessage] = useState('');
    const router = useRouter();
    const queryClient = useQueryClient();

    const { mutate: sendMessage, isPending } = useMutation({
        mutationFn: () => {
            return createMessage({ content: message });
        },
        onSuccess: ({ data }) => {
            queryClient.invalidateQueries({ queryKey: ['messages'] });

            console.log(data);

            if (!data) {
                // Alert.alert('Failed to send message', 'Please try again');
                Toast.show({
                    type: 'error', // or 'error' or 'delete'
                    text1: 'Failed to send message!',
                    text2: 'Please try again',
                });
            } else {
                Alert.alert('Success', 'Message sent successfully!');
                router.back();
            }
        },
        onError: (error) => {
            console.log(error);
            Alert.alert('Error', error.message || 'Failed to send message');
        },
    });

    const handleSubmit = () => {
        sendMessage();
    };

    return (
        <KeyboardAvoidingView style={styles.container}>
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Type your message here..."
                    value={message}
                    onChangeText={setMessage}
                    multiline
                    autoFocus
                    maxLength={500}
                />
                <TouchableOpacity
                    disabled={!message.trim() || isPending}
                    style={[
                        styles.sendButton,
                        !message.trim() || isPending
                            ? styles.sendButtonDisabled
                            : {},
                    ]}
                    onPress={handleSubmit}
                >
                    {isPending ? (
                        <ActivityIndicator size="small" color="#fff" />
                    ) : (
                        <Text style={styles.sendButtonText}>Send</Text>
                    )}
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
};

export default NewMessagePage;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    inputContainer: {
        padding: 16,
        gap: 10,
        // borderTopColor: '#eee',
        // borderTopWidth: 1,
    },

    input: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 12,
        fontSize: 16,
        borderColor: '#a9a9a9',
        borderWidth: 1,
        color: 'black',
    },
    sendButton: {
        backgroundColor: COLORS.primary,
        padding: 12,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    sendButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    sendButtonDisabled: {
        opacity: 0.4,
    },
});
